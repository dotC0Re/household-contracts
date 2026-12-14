"""Evaluation of the deadlines of a service (DLN-01 to DLN-05, DLN-07, DLN-09).

Pure and without events: the evaluation returns the deadlines listed today;
the runtime compares it with its previous result to fire events (IFC-02,
DLN-06) and stores `first_listed` and `due_fired` when it fires them.
"""

from __future__ import annotations

import datetime
from collections.abc import Mapping
from dataclasses import dataclass, field
from datetime import date, timedelta
from typing import Any

from ..billing import (
    BillingPeriod,
    iter_billing_periods,
    period_ending,
    period_instalments,
)
from ..constants import (
    BILL_CHECK_DAYS_OTHER,
    BILL_CHECK_DAYS_OTHER_KEY,
    BILL_CHECK_WEEKS,
    BILL_CHECK_WEEKS_MONTHLY,
    DEADLINE_ADVANCE_CHECK,
    DEADLINE_BILL_CHECK,
    DEADLINE_BONUS_CHECK,
    DEADLINE_CANCEL_BY,
    DEADLINE_PRICE_GUARANTEE_END,
    DEADLINE_SPECIAL_CANCEL_BY,
    DEADLINE_TERM_END,
    DEFAULT_LEAD_DAYS,
    PRESET_ENERGY_DE,
    PRESET_TELECOM_DE,
    PRESET_WINDOW,
    RENEWAL_FIXED,
    RENEWAL_INDEFINITE,
    TELECOM_WINDOW_MONTHS,
)
from ..dates import ONE_DAY, add_duration, add_months, last_notice_day
from ..model.entities import Bonus, Contract, PriceNotice, Service
from ..terms import contract_last_day, has_term, term_end
from .keys import PERIOD_END_FORMAT, deadline_key, parse_key, period_end

# Safety bound for the cycles of a `fixed` renewal (100 years of monthly
# renewals); valid data never reaches it.
MAX_CYCLES = 1200

# Kinds removed once their chance is gone (DLN-04); the others stay listed
# until completed.
_EXPIRING_KINDS = (DEADLINE_CANCEL_BY, DEADLINE_SPECIAL_CANCEL_BY)


# --- Deadlines (DLN-01, DLN-05) -------------------------------------------------------


@dataclass(frozen=True, slots=True)
class Deadline:
    """One deadline computed from the stored data.

    `cycle` is k for `cancel_by`; `notice_id` is set for `special_cancel_by`,
    `guarantee_type` for `price_guarantee_end`, `bonus_id` for
    `bonus_check`; a `bill_check`'s `effective` is the period end, as an
    `advance_check`'s, which also carries `balance_direction`.
    `source_ref` is the notice's for `special_cancel_by` and the bonus's for
    `bonus_check` if set, else the contract's.

    Spec: DLN-01, DLN-02, DLN-11.
    """

    key: str
    kind: str
    date: datetime.date
    effective: datetime.date
    remind_on: datetime.date
    service_id: str
    contract_id: str
    contract_key: str
    cycle: int | None = None
    notice_id: str | None = None
    guarantee_type: str | None = None
    bonus_id: str | None = None
    source_ref: str | None = None
    balance_direction: str | None = None

    def is_due(self, today: datetime.date) -> bool:
        """`remind_on` ≤ today."""
        return self.remind_on <= today

    def is_overdue(self, today: datetime.date) -> bool:
        """`date` < today."""
        return self.date < today

    def is_gone(self, today: datetime.date) -> bool:
        """Whether the chance has passed, so a listed deadline is removed.

        `cancel_by` and `special_cancel_by` are removed once their
        `effective` and their `date` have passed; a `telecom_de`
        or `window` date may lie after `effective`. The other kinds stay.

        Spec: DLN-04.
        """
        if self.kind not in _EXPIRING_KINDS:
            return False
        return max(self.date, self.effective) < today


def lead_days(
    contract: Contract, kind: str, defaults: Mapping[str, int] | None = None
) -> int:
    """Lead days: the contract override, else the hub default.

    `defaults` maps deadline kinds to the hub's lead days; throughout this
    module it may also hold `bill_check_days_other`.

    Spec: DLN-05, PAR-14.
    """
    if kind in contract.lead_days:
        return contract.lead_days[kind]
    if defaults is not None and kind in defaults:
        return defaults[kind]
    return DEFAULT_LEAD_DAYS[kind]


def special_cancel_date(
    service: Service, contract: Contract, notice: PriceNotice
) -> date | None:
    """Last day to declare a special cancellation, or None. Spec: DAT-07."""
    preset = service.preset(contract)
    if preset == PRESET_ENERGY_DE:
        return notice.effective - ONE_DAY
    if preset == PRESET_TELECOM_DE:
        return add_months(notice.received, TELECOM_WINDOW_MONTHS)
    if preset == PRESET_WINDOW:
        window = service.special_window(contract)
        return None if window is None else add_duration(notice.received, window)
    return None


def special_cancel_end(notice: PriceNotice, today: date) -> date:
    """Default contract end of a special cancellation.

    The day before the later of the notice `effective` and tomorrow.

    Spec: IFC-04, DAT-07.
    """
    return max(notice.effective, today + ONE_DAY) - ONE_DAY


class _Builder:
    """Builds the deadlines of one contract from its basis."""

    def __init__(
        self,
        service: Service,
        contract: Contract,
        defaults: Mapping[str, int] | None,
    ) -> None:
        self.service = service
        self.contract = contract
        self.defaults = defaults

    def _make(
        self,
        kind: str,
        suffix: str | int | None,
        day: date,
        effective: date,
        **extra: Any,
    ) -> Deadline:
        remind_on = day - timedelta(days=lead_days(self.contract, kind, self.defaults))
        notice = extra.pop("notice", None)
        bonus = extra.pop("bonus", None)
        raised = extra.pop("raised", None)
        if raised is not None:
            # Not before the day it was raised (DLN-05, DLN-11).
            remind_on = max(remind_on, raised)
        source_ref = self.contract.source_ref
        if notice is not None:
            # Not before the notice was received (implementation note).
            remind_on = max(remind_on, notice.received)
            source_ref = notice.source_ref or source_ref
        if bonus is not None:
            source_ref = bonus.source_ref or source_ref
        return Deadline(
            key=deadline_key(self.contract.contract_key, kind, suffix),
            kind=kind,
            date=day,
            effective=effective,
            remind_on=remind_on,
            service_id=self.service.service_id,
            contract_id=self.contract.contract_id,
            contract_key=self.contract.contract_key,
            source_ref=source_ref,
            **extra,
        )

    def cancel_by(self, k: int) -> Deadline | None:
        end = term_end(self.contract, k)
        if end is None or self.contract.notice_period is None:
            return None
        day = last_notice_day(end, self.contract.notice_period)
        return self._make(DEADLINE_CANCEL_BY, k, day, end, cycle=k)

    def special(self, notice: PriceNotice) -> Deadline | None:
        day = special_cancel_date(self.service, self.contract, notice)
        if day is None:
            return None
        short = self.contract.notice_short_ids()[notice.notice_id]
        return self._make(
            DEADLINE_SPECIAL_CANCEL_BY,
            short,
            day,
            notice.effective,
            notice=notice,
            notice_id=notice.notice_id,
        )

    def guarantee(self) -> Deadline | None:
        until = self.contract.guarantee_until
        if until is None:
            return None
        return self._make(
            DEADLINE_PRICE_GUARANTEE_END,
            None,
            until,
            until + ONE_DAY,
            guarantee_type=self.contract.guarantee_type,
        )

    def term_end(self) -> Deadline | None:
        last = contract_last_day(self.contract)
        if last is None:
            return None
        return self._make(DEADLINE_TERM_END, None, last, last)

    def bill_check(self, period: BillingPeriod) -> Deadline:
        """The bill check of a billing period.

        `date` = period end + 6 weeks, + 3 weeks with monthly billing
        (§ 40c Abs. 2 EnWG), + PAR-14 days for a category without unit
        prices; `effective` = period end.

        Spec: DLN-09.
        """
        end = period.end
        if not self.service.has_unit_prices:
            days = BILL_CHECK_DAYS_OTHER
            if self.defaults is not None:
                days = self.defaults.get(BILL_CHECK_DAYS_OTHER_KEY, days)
            day = end + timedelta(days=days)
        elif self.contract.billing_months == 1:
            day = end + timedelta(weeks=BILL_CHECK_WEEKS_MONTHLY)
        else:
            day = end + timedelta(weeks=BILL_CHECK_WEEKS)
        return self._make(
            DEADLINE_BILL_CHECK, end.strftime(PERIOD_END_FORMAT), day, end
        )

    def bill_checks(self, today: date) -> list[Deadline]:
        """The bill checks of the billing periods started by `today`.

        Only a contract with an advance or a `billing_first_end` has them,
        and only for periods without a matched bill.

        Spec: DLN-09, D-92.
        """
        if not self.contract.has_billing_data:
            return []
        settled = {bill.period_end for bill in self.contract.bills}
        result: list[Deadline] = []
        for period in iter_billing_periods(self.contract):
            if period.start > today:
                break
            if period.end not in settled:
                result.append(self.bill_check(period))
        return result

    def advance_check(
        self, period: BillingPeriod, raised: date, direction: str | None
    ) -> Deadline:
        """The advance check of a billing period raised on `raised`.

        `date` = the due date of the period's first instalment (by attributed
        day) due after `raised`, else the period end; `effective` =
        the period end; `remind_on` not before `raised`.

        Spec: DLN-11, D-91.
        """
        due = [
            instalment.due
            for instalment in period_instalments(
                self.contract, period.start, period.end
            )
            if instalment.due > raised
        ]
        day = min(due) if due else period.end
        return self._make(
            DEADLINE_ADVANCE_CHECK,
            period.end.strftime(PERIOD_END_FORMAT),
            day,
            period.end,
            raised=raised,
            balance_direction=direction,
        )

    def bonus(self, bonus: Bonus) -> Deadline:
        short = self.contract.bonus_short_ids()[bonus.bonus_id]
        return self._make(
            DEADLINE_BONUS_CHECK,
            short,
            bonus.expected,
            bonus.expected,
            bonus=bonus,
            bonus_id=bonus.bonus_id,
        )


def existing_deadlines(
    service: Service,
    contract: Contract,
    lead_defaults: Mapping[str, int] | None = None,
) -> list[Deadline]:
    """The one-off deadlines a contract has by DLN-01, without `fixed` cycles.

    For renewal `fixed` without `end` the `cancel_by` cycles are infinite;
    `evaluate_contract` picks the one to list.
    """
    build = _Builder(service, contract, lead_defaults)
    last = contract_last_day(contract)
    result: list[Deadline] = []
    if (
        contract.end is None
        and contract.renewal == RENEWAL_INDEFINITE
        and has_term(contract)
    ):
        deadline = build.cancel_by(1)
        if deadline is not None:
            result.append(deadline)
    for notice in contract.notices:
        if not service.special_cancellation(contract, notice):
            continue
        if last is not None and notice.effective > last:
            continue
        deadline = build.special(notice)
        if deadline is not None:
            result.append(deadline)
    guarantee = build.guarantee()
    if guarantee is not None and (last is None or guarantee.date <= last):
        result.append(guarantee)
    if service.following_contract(contract) is None:
        deadline = build.term_end()
        if deadline is not None:
            result.append(deadline)
    # A bonus may be expected after the contract end (DAT-14, DLN-07).
    result.extend(build.bonus(b) for b in contract.bonuses if b.received is None)
    return result


def resolve_deadline(
    service: Service, key: str, lead_defaults: Mapping[str, int] | None = None
) -> Deadline | None:
    """The deadline for a key computed from its basis, ignoring its state
    and whether it exists today; None if the basis is gone.

    Used for the response of a repeated `complete_deadline` and for keys
    that are no longer listed.
    """
    parsed = parse_key(key)
    contract = service.contract_by_key(parsed.contract_key)
    if contract is None:
        return None
    build = _Builder(service, contract, lead_defaults)
    if parsed.kind == DEADLINE_CANCEL_BY:
        k = int(parsed.suffix or "0")
        return build.cancel_by(k) if k >= 1 else None
    if parsed.kind == DEADLINE_SPECIAL_CANCEL_BY:
        shorts = contract.notice_short_ids()
        for notice in contract.notices:
            if shorts[notice.notice_id] == parsed.suffix:
                return build.special(notice)
        return None
    if parsed.kind == DEADLINE_BONUS_CHECK:
        shorts = contract.bonus_short_ids()
        for bonus in contract.bonuses:
            if shorts[bonus.bonus_id] == parsed.suffix:
                return build.bonus(bonus)
        return None
    if parsed.kind == DEADLINE_BILL_CHECK:
        end = period_end(parsed.suffix or "")
        if not contract.has_billing_data or end is None:
            return None
        for period in iter_billing_periods(contract):
            if period.end >= end:
                return build.bill_check(period) if period.end == end else None
        return None
    if parsed.kind == DEADLINE_ADVANCE_CHECK:
        return _advance_check(build, contract, key, parsed.suffix or "")
    if parsed.kind == DEADLINE_PRICE_GUARANTEE_END:
        return build.guarantee()
    return build.term_end()


def _advance_check(
    build: _Builder, contract: Contract, key: str, suffix: str
) -> Deadline | None:
    """The advance check of a key from its stored `raised`, or None
    when it was never raised or its billing period is gone.

    Spec: DLN-11.
    """
    state = contract.state(key)
    end = period_end(suffix)
    if state is None or state.raised is None or end is None:
        return None
    period = period_ending(contract, end)
    if period is None:
        return None
    return build.advance_check(period, state.raised, state.balance_direction)


def advance_check_period(contract: Contract, key: str) -> BillingPeriod | None:
    """The billing period of an advance check key, or None if it is gone."""
    end = period_end(key.rsplit(".", 1)[-1])
    return None if end is None else period_ending(contract, end)


def advance_check_key(contract: Contract, period: BillingPeriod) -> str:
    """`<contract_key>.advance_check.<period end>`. Spec: DLN-03, DLN-11."""
    return deadline_key(
        contract.contract_key,
        DEADLINE_ADVANCE_CHECK,
        period.end.strftime(PERIOD_END_FORMAT),
    )


def build_advance_check(
    service: Service,
    contract: Contract,
    period: BillingPeriod,
    raised: date,
    direction: str | None,
    lead_defaults: Mapping[str, int] | None = None,
) -> Deadline:
    """The advance check of a period raised on `raised`. Spec: DLN-11."""
    return _Builder(service, contract, lead_defaults).advance_check(
        period, raised, direction
    )


# --- Evaluation (DLN-04, DLN-06) ------------------------------------------------------


@dataclass(slots=True)
class Evaluation:
    """Result of one evaluation.

    `listed`: the deadlines listed today, sorted by `date`, then `key`.
    `skip`: deadlines first computed with `date` already past; the caller
    stores them as skipped (`apply_skips`), without event and decision.
    """

    listed: list[Deadline] = field(default_factory=list)
    skip: list[Deadline] = field(default_factory=list)

    def sort(self) -> None:
        """Order both lists by `date`, then `key`."""
        self.listed.sort(key=lambda d: (d.date, d.key))
        self.skip.sort(key=lambda d: (d.date, d.key))


def evaluate_contract(
    service: Service,
    contract: Contract,
    today: date,
    lead_defaults: Mapping[str, int] | None = None,
) -> Evaluation:
    """The listed and newly skipped deadlines of one contract.

    A key without state is new: listed if its `date` is not past, else
    skipped. A key with a listed state stays listed, also overdue, until
    it is gone. Completed and skipped keys are not listed. Bill checks
    exist for the billing periods started by today.

    Spec: DLN-04, DLN-09.
    """
    result = Evaluation()
    build = _Builder(service, contract, lead_defaults)
    for deadline in (
        *existing_deadlines(service, contract, lead_defaults),
        *build.bill_checks(today),
    ):
        state = contract.state(deadline.key)
        if state is None:
            if deadline.date < today:
                result.skip.append(deadline)
            else:
                result.listed.append(deadline)
        elif not (state.is_completed or state.skipped or deadline.is_gone(today)):
            result.listed.append(deadline)
    if contract.end is None and contract.renewal == RENEWAL_FIXED:
        cycle = _fixed_cycle(service, contract, today, lead_defaults)
        if cycle is not None:
            result.listed.append(cycle)
    result.sort()
    return result


def _fixed_cycle(
    service: Service,
    contract: Contract,
    today: date,
    lead_defaults: Mapping[str, int] | None,
) -> Deadline | None:
    """The one `cancel_by` cycle of a `fixed` renewal to list, or None.

    Cycles completed, skipped or gone are passed; earlier cycles never
    listed whose `date` is past get no record.

    Spec: DLN-04.
    """
    build = _Builder(service, contract, lead_defaults)
    for k in range(1, MAX_CYCLES + 1):
        deadline = build.cancel_by(k)
        if deadline is None:
            return None
        state = contract.state(deadline.key)
        if state is None:
            if deadline.date >= today:
                return deadline
        elif not (state.is_completed or state.skipped or deadline.is_gone(today)):
            return deadline
    return None


def evaluate_service(
    service: Service,
    today: date,
    lead_defaults: Mapping[str, int] | None = None,
) -> Evaluation:
    """Evaluation of all contracts of a service. Spec: DLN-06."""
    result = Evaluation()
    for contract in service.contracts:
        part = evaluate_contract(service, contract, today, lead_defaults)
        result.listed.extend(part.listed)
        result.skip.extend(part.skip)
    result.sort()
    return result


def apply_skips(service: Service, evaluation: Evaluation) -> list[str]:
    """Store the evaluation's skipped deadlines; return their keys."""
    keys: list[str] = []
    for deadline in evaluation.skip:
        contract = service.contract(deadline.contract_id)
        if contract is None:
            continue
        contract.ensure_state(deadline.key).skipped = True
        keys.append(deadline.key)
    return keys
