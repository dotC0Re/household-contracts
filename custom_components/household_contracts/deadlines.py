"""Deadlines (DLN-01 to DLN-05, DLN-07, DLN-09, DLN-11) and the effects of
IFC-04 and IFC-08.

Pure Python without Home Assistant imports and without events: the
evaluation returns the deadlines listed today; the caller compares it with
its previous result to fire events (IFC-02, DLN-06) and stores
`first_listed` and `due_fired` when it fires them.
"""

from __future__ import annotations

from collections.abc import Mapping
from dataclasses import dataclass, field
from datetime import date, timedelta
from typing import Any

from .billing import (
    BillingPeriod,
    iter_billing_periods,
    period_ending,
    period_instalments,
)
from .calculator import (
    add_duration,
    add_months,
    contract_last_day,
    has_term,
    last_notice_day,
    term_end,
)
from .domain_const import (
    BILL_CHECK_DAYS_OTHER,
    BILL_CHECK_DAYS_OTHER_KEY,
    BILL_CHECK_WEEKS,
    BILL_CHECK_WEEKS_MONTHLY,
    DEADLINE_ADVANCE_CHECK,
    DEADLINE_BILL_CHECK,
    DEADLINE_BONUS_CHECK,
    DEADLINE_CANCEL_BY,
    DEADLINE_KINDS,
    DEADLINE_PRICE_GUARANTEE_END,
    DEADLINE_SPECIAL_CANCEL_BY,
    DEADLINE_TERM_END,
    DECISION_KEEP,
    DECISIONS,
    DEFAULT_LEAD_DAYS,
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
    PRESET_ENERGY_DE,
    PRESET_TELECOM_DE,
    PRESET_WINDOW,
    RENEWAL_FIXED,
    RENEWAL_INDEFINITE,
    TELECOM_WINDOW_MONTHS,
)
from .model import Bonus, Contract, PriceNotice, Service, validate_service

ONE_DAY = timedelta(days=1)
# Safety bound for the cycles of a `fixed` renewal (100 years of monthly
# renewals); valid data never reaches it.
MAX_CYCLES = 1200

# Kinds removed once their chance is gone (DLN-04); the others stay listed
# until completed.
_EXPIRING_KINDS = (DEADLINE_CANCEL_BY, DEADLINE_SPECIAL_CANCEL_BY)
# Kinds whose key ends with a suffix (DLN-03, DLN-07, DLN-09, DLN-11).
_SUFFIX_KINDS = (
    DEADLINE_CANCEL_BY,
    DEADLINE_SPECIAL_CANCEL_BY,
    DEADLINE_BONUS_CHECK,
    DEADLINE_BILL_CHECK,
    DEADLINE_ADVANCE_CHECK,
)
# Kinds whose key suffix is a period end `YYYYMMDD` (DLN-09, DLN-11).
_PERIOD_KINDS = (DEADLINE_BILL_CHECK, DEADLINE_ADVANCE_CHECK)
# Kinds completed only with `keep`; `switched` and `cancelled` are rejected.
_KEEP_ONLY_KINDS = (DEADLINE_BONUS_CHECK, DEADLINE_BILL_CHECK, DEADLINE_ADVANCE_CHECK)
# Format of the period end in a bill or advance check key (DLN-09, DLN-11).
_PERIOD_END_FORMAT = "%Y%m%d"


class DeadlineError(ValueError):
    """A deadline action was rejected; `code` is the translation key."""

    def __init__(self, code: str, key: str | None = None) -> None:
        """Keep the code; the message names the code and the key only."""
        self.code = code
        self.key = key
        super().__init__(code if key is None else f"{code}: {key}")


# --- Keys (DLN-03) --------------------------------------------------------------------


def deadline_key(contract_key: str, kind: str, suffix: str | int | None = None) -> str:
    """`<contract_key>.<kind>` or `<contract_key>.<kind>.<suffix>`."""
    key = f"{contract_key}.{kind}"
    return key if suffix is None else f"{key}.{suffix}"


@dataclass(frozen=True, slots=True)
class ParsedKey:
    """The parts of a deadline key."""

    contract_key: str
    kind: str
    suffix: str | None


def parse_key(key: str) -> ParsedKey:
    """Split a deadline key; raise `DeadlineError(unknown_key)` if malformed."""
    parts = key.split(".")
    if len(parts) not in (2, 3) or parts[1] not in DEADLINE_KINDS or not parts[0]:
        raise DeadlineError(ERR_UNKNOWN_KEY, key)
    kind = parts[1]
    suffix = parts[2] if len(parts) == 3 else None
    needs_suffix = kind in _SUFFIX_KINDS
    if needs_suffix != (suffix is not None) or suffix == "":
        raise DeadlineError(ERR_UNKNOWN_KEY, key)
    if kind == DEADLINE_CANCEL_BY and not (suffix or "").isdigit():
        raise DeadlineError(ERR_UNKNOWN_KEY, key)
    if kind in _PERIOD_KINDS and _period_end(suffix or "") is None:
        raise DeadlineError(ERR_UNKNOWN_KEY, key)
    return ParsedKey(parts[0], kind, suffix)


def _period_end(suffix: str) -> date | None:
    """The period end of a bill check key suffix `YYYYMMDD`, or None."""
    if len(suffix) != 8 or not suffix.isdigit():
        return None
    try:
        return date(int(suffix[:4]), int(suffix[4:6]), int(suffix[6:]))
    except ValueError:
        return None


# --- Deadlines (DLN-01, DLN-05) -------------------------------------------------------


@dataclass(frozen=True, slots=True)
class Deadline:
    """One deadline computed from the stored data (DLN-01, DLN-02).

    `cycle` is k for `cancel_by`; `notice_id` is set for `special_cancel_by`,
    `guarantee_type` for `price_guarantee_end`, `bonus_id` for
    `bonus_check`; a `bill_check`'s `effective` is the period end, as an
    `advance_check`'s, which also carries `balance_direction` (DLN-11).
    `source_ref` is the notice's for `special_cancel_by` and the bonus's for
    `bonus_check` if set, else the contract's.
    """

    key: str
    kind: str
    date: date
    effective: date
    remind_on: date
    service_id: str
    contract_id: str
    contract_key: str
    cycle: int | None = None
    notice_id: str | None = None
    guarantee_type: str | None = None
    bonus_id: str | None = None
    source_ref: str | None = None
    balance_direction: str | None = None

    def is_due(self, today: date) -> bool:
        """`remind_on` ≤ today."""
        return self.remind_on <= today

    def is_overdue(self, today: date) -> bool:
        """`date` < today."""
        return self.date < today

    def is_gone(self, today: date) -> bool:
        """Whether the chance has passed, so a listed deadline is removed.

        `cancel_by` and `special_cancel_by` are removed once their
        `effective` and their `date` have passed (DLN-04); a `telecom_de`
        or `window` date may lie after `effective`. The other kinds stay.
        """
        if self.kind not in _EXPIRING_KINDS:
            return False
        return max(self.date, self.effective) < today


def lead_days(
    contract: Contract, kind: str, defaults: Mapping[str, int] | None = None
) -> int:
    """Lead days: the contract override, else the hub default (DLN-05).

    `defaults` maps deadline kinds to the hub's lead days; throughout this
    module it may also hold `bill_check_days_other` (PAR-14).
    """
    if kind in contract.lead_days:
        return contract.lead_days[kind]
    if defaults is not None and kind in defaults:
        return defaults[kind]
    return DEFAULT_LEAD_DAYS[kind]


def special_cancel_date(
    service: Service, contract: Contract, notice: PriceNotice
) -> date | None:
    """Last day to declare a special cancellation (DAT-07), or None."""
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
    """Default contract end of a special cancellation (IFC-04, DAT-07).

    The day before the later of the notice `effective` and tomorrow.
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
        self, kind: str, suffix: str | int | None, day: date, effective: date, **extra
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
        """The bill check of a billing period (DLN-09).

        `date` = period end + 6 weeks, + 3 weeks with monthly billing
        (§ 40c Abs. 2 EnWG), + PAR-14 days for a category without unit
        prices; `effective` = period end.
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
            DEADLINE_BILL_CHECK, end.strftime(_PERIOD_END_FORMAT), day, end
        )

    def bill_checks(self, today: date) -> list[Deadline]:
        """The bill checks of the billing periods started by `today`.

        Only a contract with an advance or a `billing_first_end` has them,
        and only for periods without a matched bill (DLN-09, D-92).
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
        """The advance check of a billing period raised on `raised` (DLN-11).

        `date` = the due date of the period's first instalment (by attributed
        day) due after `raised`, else the period end [D-91]; `effective` =
        the period end; `remind_on` not before `raised`.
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
            period.end.strftime(_PERIOD_END_FORMAT),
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
        end = _period_end(parsed.suffix or "")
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
    """The advance check of a key from its stored `raised` (DLN-11), or None
    when it was never raised or its billing period is gone."""
    state = contract.state(key)
    end = _period_end(suffix)
    if state is None or state.raised is None or end is None:
        return None
    period = period_ending(contract, end)
    if period is None:
        return None
    return build.advance_check(period, state.raised, state.balance_direction)


def advance_check_period(contract: Contract, key: str) -> BillingPeriod | None:
    """The billing period of an advance check key, or None if it is gone."""
    end = _period_end(key.rsplit(".", 1)[-1])
    return None if end is None else period_ending(contract, end)


def advance_check_key(contract: Contract, period: BillingPeriod) -> str:
    """`<contract_key>.advance_check.<period end>` (DLN-03, DLN-11)."""
    return deadline_key(
        contract.contract_key,
        DEADLINE_ADVANCE_CHECK,
        period.end.strftime(_PERIOD_END_FORMAT),
    )


def build_advance_check(
    service: Service,
    contract: Contract,
    period: BillingPeriod,
    raised: date,
    direction: str | None,
    lead_defaults: Mapping[str, int] | None = None,
) -> Deadline:
    """The advance check of a period raised on `raised` (DLN-11)."""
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
    """The listed and newly skipped deadlines of one contract (DLN-04).

    A key without state is new: listed if its `date` is not past, else
    skipped. A key with a listed state stays listed, also overdue, until
    it is gone. Completed and skipped keys are not listed. Bill checks
    exist for the billing periods started by today (DLN-09).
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
    listed whose `date` is past get no record (DLN-04).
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
    """Evaluation of all contracts of a service (DLN-06)."""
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


def deadline_record(
    service: Service, deadline: Deadline, kind_label: str, today: date
) -> dict[str, Any]:
    """The DLN-02 record of a deadline, dates as `YYYY-MM-DD`.

    `kind_label` is the translated kind label in the system language; the
    title is "<service>: <kind label> (<supplier>)".
    """
    contract = service.contract(deadline.contract_id)
    supplier = contract.supplier if contract is not None else ""
    record: dict[str, Any] = {
        "key": deadline.key,
        "kind": deadline.kind,
        "title": f"{service.name}: {kind_label} ({supplier})",
        "date": deadline.date.isoformat(),
        "remind_on": deadline.remind_on.isoformat(),
        "effective": deadline.effective.isoformat(),
        "service": service.name,
        "service_id": service.service_id,
        "contract": contract.label if contract is not None else "",
        "contract_key": deadline.contract_key,
        "contract_id": deadline.contract_id,
    }
    if deadline.kind == DEADLINE_PRICE_GUARANTEE_END:
        record["guarantee_type"] = deadline.guarantee_type
    if deadline.kind == DEADLINE_SPECIAL_CANCEL_BY:
        record["notice_id"] = deadline.notice_id
    if deadline.kind == DEADLINE_BONUS_CHECK:
        record["bonus_id"] = deadline.bonus_id
    if deadline.kind == DEADLINE_ADVANCE_CHECK:
        # A direction, not an amount (SEC-11).
        record["balance_direction"] = deadline.balance_direction
    if deadline.source_ref:
        record["source_ref"] = deadline.source_ref
    record["due"] = deadline.is_due(today)
    record["overdue"] = deadline.is_overdue(today)
    return record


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
    """Complete a listed deadline and apply the decision (IFC-04, D-24).

    Changes the model in place: the key's state and, for `switched` and
    `cancelled`, the contract's `end` and `outcome`; `keep` of a
    `bonus_check` sets the bonus's `received` to today (DLN-07). Periods
    after a new `end` become inactive by themselves (D-19). The service is
    validated; on a `ValidationError` nothing is changed. Raises
    `DeadlineError`.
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

    previous_end, previous_outcome = contract.end, contract.outcome
    bonus = contract.bonus(deadline.bonus_id) if deadline.bonus_id else None
    existed = state is not None
    state = contract.ensure_state(key)
    snapshot = (
        state.completed,
        state.decision,
        state.changed_contract,
        state.previous_end,
        state.previous_outcome,
        state.set_received,
    )
    if decision != DECISION_KEEP:
        contract.end = new_end
        contract.outcome = decision
    if bonus is not None:
        # Listed only while `received` is unset (DLN-07).
        bonus.received = today
    changed = (contract.end, contract.outcome) != (previous_end, previous_outcome)
    state.completed = today
    state.decision = decision
    state.changed_contract = changed
    state.previous_end = previous_end if changed else None
    state.previous_outcome = previous_outcome if changed else None
    state.set_received = bonus is not None
    try:
        validate_service(service)
    except Exception:
        contract.end, contract.outcome = previous_end, previous_outcome
        if bonus is not None:
            bonus.received = None
        if existed:
            (
                state.completed,
                state.decision,
                state.changed_contract,
                state.previous_end,
                state.previous_outcome,
                state.set_received,
            ) = snapshot
        else:
            del contract.deadline_states[key]
        raise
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
    """Clear the completion of a completed key (IFC-08, F-19).

    Restores the contract's `end` and `outcome` stored at completion if the
    completion changed them, and clears a bonus's `received` that the
    completion set (DLN-07), then validates the service; on a
    `ValidationError` nothing is changed. The key is listed again by the
    next evaluation unless DLN-04 removes it. Listed, skipped and unknown
    keys are rejected with `not_completed` or `unknown_key`.
    """
    parsed = parse_key(key)
    contract = service.contract_by_key(parsed.contract_key)
    if contract is None:
        raise DeadlineError(ERR_UNKNOWN_KEY, key)
    state = contract.state(key)
    if state is None or not state.is_completed:
        raise DeadlineError(ERR_NOT_COMPLETED, key)
    bonus = None
    if parsed.kind == DEADLINE_BONUS_CHECK and state.set_received:
        shorts = contract.bonus_short_ids()
        bonus = next(
            (b for b in contract.bonuses if shorts[b.bonus_id] == parsed.suffix), None
        )
    snapshot = (
        contract.end,
        contract.outcome,
        state.completed,
        state.decision,
        state.changed_contract,
        state.previous_end,
        state.previous_outcome,
        state.set_received,
    )
    received = None if bonus is None else bonus.received
    restored = state.changed_contract
    if restored:
        contract.end = state.previous_end
        contract.outcome = state.previous_outcome
    if bonus is not None:
        bonus.received = None
    state.completed = None
    state.decision = None
    state.changed_contract = False
    state.previous_end = None
    state.previous_outcome = None
    state.set_received = False
    try:
        validate_service(service)
    except Exception:
        (
            contract.end,
            contract.outcome,
            state.completed,
            state.decision,
            state.changed_contract,
            state.previous_end,
            state.previous_outcome,
            state.set_received,
        ) = snapshot
        if bonus is not None:
            bonus.received = received
        raise
    return Reopening(
        key, contract.contract_id, restored, contract.end, contract.outcome
    )
