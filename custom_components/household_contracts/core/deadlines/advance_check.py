"""Advance checks (DLN-11, release 0.7.0): raised, kept and withdrawn.

Pure Python without Home Assistant imports. An advance check depends on the
expected balance of today, which needs the meter, so it is
not part of `evaluate_service` and of no deadline preview; the runtime
evaluates it in the same recomputation, after the balances. Its stored state
says whether it is listed: `raised` set and neither completed nor skipped.
The day raised and the direction are stored, so the `date` stays a
function of stored data, also after a restart.

Spec: CAL-12, CAL-24, D-89, DAT-11, D-91.
"""

from __future__ import annotations

from collections.abc import Mapping
from dataclasses import dataclass, field
from datetime import date
from typing import TYPE_CHECKING

from ..billing import BillingPeriod, billing_period_on
from ..constants import DEADLINE_ADVANCE_CHECK
from ..errors import DeadlineError
from ..terms import contract_on
from .evaluation import (
    Deadline,
    advance_check_key,
    advance_check_period,
    build_advance_check,
)
from .keys import parse_key

if TYPE_CHECKING:
    from ..balance import Balance
    from ..model.entities import Contract, DeadlineState, Service


@dataclass(slots=True)
class AdvanceEvaluation:
    """The listed advance checks of a service and whether a state changed."""

    listed: list[Deadline] = field(default_factory=list)
    changed: bool = False


def _states(contract: Contract) -> list[tuple[str, DeadlineState]]:
    """The contract's states of advance check keys."""
    result = []
    for key, state in contract.deadline_states.items():
        try:
            kind = parse_key(key).kind
        except DeadlineError:
            continue
        if kind == DEADLINE_ADVANCE_CHECK:
            result.append((key, state))
    return result


def _withdraw(state: DeadlineState) -> None:
    """Clear `raised` and the direction; the caller fires `removed`. Spec: DLN-11."""
    state.raised = None
    state.balance_direction = None


def evaluate_advance_checks(
    service: Service,
    today: date,
    balance: Balance | None,
    *,
    failed: bool = False,
    enabled: bool = True,
    lead_defaults: Mapping[str, int] | None = None,
) -> AdvanceEvaluation:
    """Raise, keep and withdraw the advance checks of a service.

    `balance` is the expected balance of today with the hub's warning
    settings, None when it is not available; `failed` says that computing it
    failed, which keeps listed checks as they are, like an `unavailable`
    projection. `enabled` is the hub option "Advance warning". Changes the
    deadline states in place.

    Spec: DLN-11.
    """
    result = AdvanceEvaluation()
    current = contract_on(service, today)
    period = None if current is None else billing_period_on(current, today)
    context = _Context(
        service, today, balance, failed, enabled, lead_defaults, current, period
    )
    for contract in service.contracts:
        for key, state in _states(contract):
            if state.raised is None or state.is_completed or state.skipped:
                continue
            before = (state.raised, state.balance_direction)
            if not context.keep(contract, key, state):
                _withdraw(state)
            if (state.raised, state.balance_direction) != before:
                result.changed = True
    if (
        enabled
        and current is not None
        and period is not None
        and balance is not None
        and balance.period_end == period.end
    ):
        warning = balance.warning
        if warning is not None:
            key = advance_check_key(current, period)
            existing = current.state(key)
            if existing is None or (
                existing.raised is None
                and not existing.is_completed
                and not existing.skipped
            ):
                state = current.ensure_state(key)
                state.raised = today
                state.balance_direction = warning
                result.changed = True
    for contract in service.contracts:
        for key, state in _states(contract):
            if state.raised is None or state.is_completed or state.skipped:
                continue
            found = advance_check_period(contract, key)
            if found is None:
                continue
            result.listed.append(
                build_advance_check(
                    service,
                    contract,
                    found,
                    state.raised,
                    state.balance_direction,
                    lead_defaults,
                )
            )
    result.listed.sort(key=lambda deadline: (deadline.date, deadline.key))
    return result


@dataclass(frozen=True, slots=True)
class _Context:
    """What deciding on a listed advance check needs."""

    service: Service
    today: date
    balance: Balance | None
    failed: bool
    enabled: bool
    lead_defaults: Mapping[str, int] | None
    current: Contract | None
    current_period: BillingPeriod | None

    def keep(self, contract: Contract, key: str, state: DeadlineState) -> bool:
        """Whether a listed advance check stays listed; may change its
        direction.

        Withdrawn while the option is off, when its billing period is gone,
        when its `date` and its `effective` have passed (as F-24), and, for
        the period of today, when its warning is resolved (release level of
        CAL-24) or the balance is not available. While the projection
        is `unavailable` or the balance failed, it stays as it is. A warning
        in the other direction sets `raised` to today.

        Spec: D-90, DLN-11.
        """
        if not self.enabled:
            return False
        period = advance_check_period(contract, key)
        if period is None or state.raised is None:
            return False
        deadline = build_advance_check(
            self.service,
            contract,
            period,
            state.raised,
            state.balance_direction,
            self.lead_defaults,
        )
        if max(deadline.date, deadline.effective) < self.today:
            return False
        if not (
            self.current is not None
            and self.current.contract_id == contract.contract_id
            and self.current_period is not None
            and self.current_period.end == period.end
        ):
            # A past period: it stays until its dates have passed.
            return True
        balance = self.balance
        if balance is None:
            return self.failed
        if balance.uncertainty is None:
            # The projection is `unavailable`: no range, nothing decided.
            return True
        warning = balance.warning
        if warning is not None and warning != state.balance_direction:
            # Only after an edit of the data (DLN-11).
            state.raised = self.today
            state.balance_direction = warning
            return True
        return not balance.resolved(state.balance_direction or "")
