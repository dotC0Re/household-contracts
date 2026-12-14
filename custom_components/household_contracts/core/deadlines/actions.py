"""Completing and reopening a deadline.

Both work on a copy of the contract and validate the service with it, so a
rejected change leaves nothing behind.

Spec: IFC-04, IFC-08, D-24, B-16.
"""

from __future__ import annotations

from collections.abc import Callable, Mapping
from copy import copy, deepcopy
from dataclasses import dataclass, fields
from datetime import date
from typing import Any

from ..constants import (
    DEADLINE_ADVANCE_CHECK,
    DEADLINE_BILL_CHECK,
    DEADLINE_BONUS_CHECK,
    DEADLINE_CANCEL_BY,
    DEADLINE_SPECIAL_CANCEL_BY,
    DEADLINE_TERM_END,
    DECISION_KEEP,
    DECISIONS,
)
from ..errors import (
    ERR_DECISION_CONFLICT,
    ERR_DECISION_NOT_ALLOWED,
    ERR_END_BEFORE_START,
    ERR_END_NOT_ALLOWED,
    ERR_END_REQUIRED,
    ERR_INVALID_VALUE,
    ERR_KEEP_NOT_ALLOWED,
    ERR_NOT_COMPLETED,
    ERR_NOT_LISTED,
    ERR_UNKNOWN_KEY,
    DeadlineError,
)
from ..model.entities import Contract, Service
from ..model.validation import validate_service
from .evaluation import (
    Deadline,
    evaluate_contract,
    resolve_deadline,
    special_cancel_end,
)
from .keys import parse_key

# Kinds completed only with `keep`; `switched` and `cancelled` are rejected.
_KEEP_ONLY_KINDS = (DEADLINE_BONUS_CHECK, DEADLINE_BILL_CHECK, DEADLINE_ADVANCE_CHECK)


# --- Completion and reopening (IFC-04, IFC-08) ----------------------------------------


@dataclass(frozen=True, slots=True)
class Completion:
    """Result of `complete_deadline`.

    `deadline` is the completed deadline; `end` and `outcome` are the
    contract's values afterwards. `repeated` is true for a repeated call
    with the same decision, which changes nothing.
    """

    deadline: Deadline
    decision: str
    end: date | None
    outcome: str | None
    changed_contract: bool
    repeated: bool


def complete_deadline(
    service: Service,
    key: str,
    decision: str,
    *,
    today: date,
    end: date | None = None,
    lead_defaults: Mapping[str, int] | None = None,
) -> Completion:
    """Complete a listed deadline and apply the decision.

    Changes the model in place: the key's state and, for `switched` and
    `cancelled`, the contract's `end` and `outcome`; `keep` of a
    `bonus_check` sets the bonus's `received` to today. Periods
    after a new `end` become inactive by themselves. The service is
    validated; on a `ValidationError` nothing is changed. Raises
    `DeadlineError`.

    Spec: IFC-04, D-24, DLN-07, D-19.
    """
    if decision not in DECISIONS:
        raise DeadlineError(ERR_INVALID_VALUE, key)
    parsed = parse_key(key)
    contract = service.contract_by_key(parsed.contract_key)
    if contract is None:
        raise DeadlineError(ERR_UNKNOWN_KEY, key)
    state = contract.state(key)
    if state is not None and state.is_completed:
        if state.decision != decision:
            raise DeadlineError(ERR_DECISION_CONFLICT, key)
        deadline = resolve_deadline(service, key, lead_defaults)
        if deadline is None:
            raise DeadlineError(ERR_UNKNOWN_KEY, key)
        return Completion(
            deadline,
            decision,
            contract.end,
            contract.outcome,
            state.changed_contract,
            repeated=True,
        )
    if parsed.kind == DEADLINE_ADVANCE_CHECK:
        # Listed while raised and not completed or skipped; the runtime
        # keeps the state current (DLN-11).
        deadline = None
        if state is not None and not state.skipped:
            deadline = resolve_deadline(service, key, lead_defaults)
    else:
        listed = evaluate_contract(service, contract, today, lead_defaults).listed
        deadline = next((d for d in listed if d.key == key), None)
    if deadline is None:
        raise DeadlineError(ERR_NOT_LISTED, key)

    new_end = _decided_end(contract, deadline, decision, end, today)
    if new_end is not None and new_end < contract.start:
        raise DeadlineError(ERR_END_BEFORE_START, key)

    bonus_id = deadline.bonus_id

    def change(work: Contract) -> bool:
        previous = (work.end, work.outcome)
        if decision != DECISION_KEEP:
            work.end = new_end
            work.outcome = decision
        bonus = work.bonus(bonus_id) if bonus_id else None
        if bonus is not None:
            # Listed only while `received` is unset (DLN-07).
            bonus.received = today
        changed = (work.end, work.outcome) != previous
        state = work.ensure_state(key)
        state.completed = today
        state.decision = decision
        state.changed_contract = changed
        state.previous_end = previous[0] if changed else None
        state.previous_outcome = previous[1] if changed else None
        state.set_received = bonus is not None
        return changed

    changed = _change_contract(service, contract, change)
    return Completion(
        deadline, decision, contract.end, contract.outcome, changed, repeated=False
    )


def _decided_end(
    contract: Contract,
    deadline: Deadline,
    decision: str,
    end: date | None,
    today: date,
) -> date | None:
    """The contract `end` after the decision, by the IFC-04 table."""
    key = deadline.key
    if deadline.kind in _KEEP_ONLY_KINDS:
        # `keep` means "received" or "bill checked"; there is nothing to
        # switch or cancel.
        if decision != DECISION_KEEP:
            raise DeadlineError(ERR_DECISION_NOT_ALLOWED, key)
        if end is not None:
            raise DeadlineError(ERR_END_NOT_ALLOWED, key)
        return None
    if deadline.kind == DEADLINE_TERM_END:
        if decision == DECISION_KEEP:
            raise DeadlineError(ERR_KEEP_NOT_ALLOWED, key)
        if end is not None:
            raise DeadlineError(ERR_END_NOT_ALLOWED, key)
        return contract.end if contract.end is not None else deadline.date
    if decision == DECISION_KEEP:
        if end is not None:
            raise DeadlineError(ERR_END_NOT_ALLOWED, key)
        return None
    if end is not None:
        return end
    if deadline.kind == DEADLINE_CANCEL_BY:
        return deadline.effective
    if deadline.kind == DEADLINE_SPECIAL_CANCEL_BY:
        notice = contract.notice(deadline.notice_id or "")
        assert notice is not None
        return special_cancel_end(notice, today)
    raise DeadlineError(ERR_END_REQUIRED, key)


@dataclass(frozen=True, slots=True)
class Reopening:
    """Result of `reopen_deadline`: whether the contract was restored."""

    key: str
    contract_id: str
    restored_contract: bool
    end: date | None
    outcome: str | None


def reopen_deadline(service: Service, key: str) -> Reopening:
    """Clear the completion of a completed key.

    Restores the contract's `end` and `outcome` stored at completion if the
    completion changed them, and clears a bonus's `received` that the
    completion set, then validates the service; on a
    `ValidationError` nothing is changed. The key is listed again by the
    next evaluation unless DLN-04 removes it. Listed, skipped and unknown
    keys are rejected with `not_completed` or `unknown_key`.

    Spec: IFC-08, F-19, DLN-07.
    """
    parsed = parse_key(key)
    contract = service.contract_by_key(parsed.contract_key)
    if contract is None:
        raise DeadlineError(ERR_UNKNOWN_KEY, key)
    state = contract.state(key)
    if state is None or not state.is_completed:
        raise DeadlineError(ERR_NOT_COMPLETED, key)
    reset_bonus = parsed.kind == DEADLINE_BONUS_CHECK and state.set_received
    restored = state.changed_contract

    def change(work: Contract) -> None:
        stored = work.ensure_state(key)
        if restored:
            work.end = stored.previous_end
            work.outcome = stored.previous_outcome
        if reset_bonus:
            shorts = work.bonus_short_ids()
            bonus = next(
                (b for b in work.bonuses if shorts[b.bonus_id] == parsed.suffix), None
            )
            if bonus is not None:
                bonus.received = None
        stored.completed = None
        stored.decision = None
        stored.changed_contract = False
        stored.previous_end = None
        stored.previous_outcome = None
        stored.set_received = False

    _change_contract(service, contract, change)
    return Reopening(
        key, contract.contract_id, restored, contract.end, contract.outcome
    )


# --- Copy-on-write (B-16) -------------------------------------------------------------


def _change_contract[T](
    service: Service, contract: Contract, change: Callable[[Contract], T]
) -> T:
    """Apply `change` to a copy of `contract`; keep it only if the service
    stays valid.

    The service is validated with the changed copy in place of the
    contract; a `ValidationError` leaves the contract untouched. On success
    the copy's values are written back into the existing objects, whose
    identity callers may rely on.
    """
    work = deepcopy(contract)
    result = change(work)
    trial = copy(service)
    trial.contracts = [work if c is contract else c for c in service.contracts]
    validate_service(trial)
    _copy_back(contract, work)
    return result


def _assign(target: Any, source: Any) -> None:
    """Every field of the dataclass `source` into `target`."""
    for item in fields(target):
        setattr(target, item.name, getattr(source, item.name))


def _copy_back(target: Contract, source: Contract) -> None:
    """Make `target` equal to `source`, keeping its states and bonuses.

    The actions change the contract's `end` and `outcome`, its deadline
    states and a bonus's `received`; the other fields are not touched.
    """
    target.end, target.outcome = source.end, source.outcome
    for bonus in target.bonuses:
        if (changed := source.bonus(bonus.bonus_id)) is not None:
            _assign(bonus, changed)
    for key in [k for k in target.deadline_states if k not in source.deadline_states]:
        del target.deadline_states[key]
    for key, state in source.deadline_states.items():
        if (old := target.deadline_states.get(key)) is None:
            target.deadline_states[key] = state
        else:
            _assign(old, state)
