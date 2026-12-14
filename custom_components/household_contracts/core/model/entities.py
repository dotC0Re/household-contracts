"""The data model (DAT-01 to DAT-18): services, contracts, prices, notices,
bonuses, advance payments, billing periods and bills.

`from_dict` and `to_dict` use the field names of chapter 3; keys they do not
know are kept in `extra` and written back unchanged. Dates are ISO
strings, amounts `Decimal` strings, durations
`{"number": n, "unit": "days" | "weeks" | "months"}`.

Spec: STO-02.
"""

from __future__ import annotations

from collections.abc import Mapping
from dataclasses import dataclass, field
from datetime import date
from decimal import Decimal
from fractions import Fraction
from typing import Any

from ..categories import policy
from ..constants import (
    DEFAULT_ADVANCE_INTERVAL,
    DEFAULT_BILLING_MONTHS,
    DEFAULT_PRESET,
    DEFAULT_SPECIAL_WINDOW,
    GUARANTEE_FIXED_PRICE,
    NOTICE_DECREASE,
    NOTICE_INCREASE,
    PRESET_NONE,
)
from ..errors import (
    ERR_INVALID_VALUE,
    ERR_REQUIRED,
    DataError,
)
from ..terms import contract_last_day, sorted_contracts
from .keys import MASTER_KEYS, short_ids
from .parsing import (
    decimal_text,
    extra_keys,
    iso,
    join_path,
    read_bool,
    read_date,
    read_decimal,
    read_int,
    read_list,
    read_mapping,
    read_str,
    require_date,
    require_str,
)

# --- Data classes ---------------------------------------------------------------------


@dataclass(slots=True)
class Duration:
    """A number with a unit: notice period, renewal notice, special window."""

    KEYS = ("number", "unit")

    number: int
    unit: str
    extra: dict[str, Any] = field(default_factory=dict)

    @classmethod
    def from_value(cls, value: Any, path: str) -> Duration | None:
        """Read `{"number": n, "unit": u}`; None stays None."""
        if value is None:
            return None
        data = read_mapping(value, path)
        number = read_int(data, "number", path)
        if number is None:
            raise DataError(ERR_REQUIRED, join_path(path, "number"))
        return cls(
            number=number,
            unit=require_str(data, "unit", path),
            extra=extra_keys(data, cls.KEYS),
        )

    def to_dict(self) -> dict[str, Any]:
        """Stored mapping."""
        return {**self.extra, "number": self.number, "unit": self.unit}


@dataclass(slots=True)
class TaxPeriod:
    """Tax rate in percent from `valid_from` on. Spec: DAT-04."""

    KEYS = ("valid_from", "rate", "source_ref")

    valid_from: date
    rate: Decimal
    source_ref: str | None = None
    extra: dict[str, Any] = field(default_factory=dict)

    @classmethod
    def from_dict(cls, value: Any, path: str = "") -> TaxPeriod:
        """Read the stored mapping."""
        data = read_mapping(value, path)
        return cls(
            valid_from=require_date(data, "valid_from", path),
            rate=read_decimal(data, "rate", path),
            source_ref=read_str(data, "source_ref", path),
            extra=extra_keys(data, cls.KEYS),
        )

    def to_dict(self) -> dict[str, Any]:
        """Stored mapping."""
        return {
            **self.extra,
            "valid_from": self.valid_from.isoformat(),
            "rate": decimal_text(self.rate),
            "source_ref": self.source_ref,
        }


@dataclass(slots=True)
class ConversionPeriod:
    """Gas conversion values from `valid_from` on. Spec: DAT-05."""

    KEYS = ("valid_from", "calorific_value", "z_number", "source_ref")

    valid_from: date
    calorific_value: Decimal
    z_number: Decimal
    source_ref: str | None = None
    extra: dict[str, Any] = field(default_factory=dict)

    @property
    def factor(self) -> Fraction:
        """Calorific value × z-number, not rounded."""
        return Fraction(self.calorific_value) * Fraction(self.z_number)

    @classmethod
    def from_dict(cls, value: Any, path: str = "") -> ConversionPeriod:
        """Read the stored mapping."""
        data = read_mapping(value, path)
        return cls(
            valid_from=require_date(data, "valid_from", path),
            calorific_value=read_decimal(data, "calorific_value", path),
            z_number=read_decimal(data, "z_number", path),
            source_ref=read_str(data, "source_ref", path),
            extra=extra_keys(data, cls.KEYS),
        )

    def to_dict(self) -> dict[str, Any]:
        """Stored mapping."""
        return {
            **self.extra,
            "valid_from": self.valid_from.isoformat(),
            "calorific_value": decimal_text(self.calorific_value),
            "z_number": decimal_text(self.z_number),
            "source_ref": self.source_ref,
        }


@dataclass(slots=True)
class Component:
    """One price component of a price period. Spec: DAT-09."""

    KEYS = ("kind", "net", "basis", "taxed", "label")

    kind: str
    net: Decimal
    basis: str
    taxed: bool = True
    label: str | None = None
    extra: dict[str, Any] = field(default_factory=dict)

    @classmethod
    def from_dict(cls, value: Any, path: str = "") -> Component:
        """Read the stored mapping; `taxed` defaults to true."""
        data = read_mapping(value, path)
        taxed = read_bool(data, "taxed", path)
        return cls(
            kind=require_str(data, "kind", path),
            net=read_decimal(data, "net", path),
            basis=require_str(data, "basis", path),
            taxed=True if taxed is None else taxed,
            label=read_str(data, "label", path),
            extra=extra_keys(data, cls.KEYS),
        )

    def to_dict(self) -> dict[str, Any]:
        """Stored mapping."""
        return {
            **self.extra,
            "kind": self.kind,
            "net": decimal_text(self.net),
            "basis": self.basis,
            "taxed": self.taxed,
            "label": self.label,
        }


@dataclass(slots=True)
class PricePeriod:
    """Dated prices of a contract. Spec: DAT-08."""

    KEYS = ("period_id", "valid_from", "valid_to", "components", "source_ref")

    period_id: str
    valid_from: date
    valid_to: date | None = None
    components: list[Component] = field(default_factory=list)
    source_ref: str | None = None
    extra: dict[str, Any] = field(default_factory=dict)

    @classmethod
    def from_dict(cls, value: Any, path: str = "") -> PricePeriod:
        """Read the stored mapping."""
        data = read_mapping(value, path)
        return cls(
            period_id=require_str(data, "period_id", path),
            valid_from=require_date(data, "valid_from", path),
            valid_to=read_date(data, "valid_to", path),
            components=[
                Component.from_dict(item, f"{join_path(path, 'components')}[{index}]")
                for index, item in enumerate(read_list(data, "components", path))
            ],
            source_ref=read_str(data, "source_ref", path),
            extra=extra_keys(data, cls.KEYS),
        )

    def to_dict(self) -> dict[str, Any]:
        """Stored mapping."""
        return {
            **self.extra,
            "period_id": self.period_id,
            "valid_from": self.valid_from.isoformat(),
            "valid_to": iso(self.valid_to),
            "components": [component.to_dict() for component in self.components],
            "source_ref": self.source_ref,
        }


@dataclass(slots=True)
class PriceNotice:
    """A price or terms notice of a contract.

    `special_cancellation` None means the default of DAT-10, resolved by
    `Service.special_cancellation`.

    Spec: DAT-10.
    """

    KEYS = (
        "notice_id",
        "received",
        "effective",
        "kind",
        "special_cancellation",
        "period_id",
        "source_ref",
    )

    notice_id: str
    received: date
    effective: date
    kind: str
    special_cancellation: bool | None = None
    period_id: str | None = None
    source_ref: str | None = None
    extra: dict[str, Any] = field(default_factory=dict)

    @classmethod
    def from_dict(cls, value: Any, path: str = "") -> PriceNotice:
        """Read the stored mapping."""
        data = read_mapping(value, path)
        return cls(
            notice_id=require_str(data, "notice_id", path),
            received=require_date(data, "received", path),
            effective=require_date(data, "effective", path),
            kind=require_str(data, "kind", path),
            special_cancellation=read_bool(data, "special_cancellation", path),
            period_id=read_str(data, "period_id", path),
            source_ref=read_str(data, "source_ref", path),
            extra=extra_keys(data, cls.KEYS),
        )

    def to_dict(self) -> dict[str, Any]:
        """Stored mapping."""
        return {
            **self.extra,
            "notice_id": self.notice_id,
            "received": self.received.isoformat(),
            "effective": self.effective.isoformat(),
            "kind": self.kind,
            "special_cancellation": self.special_cancellation,
            "period_id": self.period_id,
            "source_ref": self.source_ref,
        }


@dataclass(slots=True)
class Bonus:
    """A bonus of a contract: an amount as paid, no tax added.

    Without `received` it has a `bonus_check` deadline.

    Spec: DAT-14, DLN-07.
    """

    KEYS = ("bonus_id", "label", "amount", "expected", "received", "source_ref")

    bonus_id: str
    label: str
    amount: Decimal
    expected: date
    received: date | None = None
    source_ref: str | None = None
    extra: dict[str, Any] = field(default_factory=dict)

    @classmethod
    def from_dict(cls, value: Any, path: str = "") -> Bonus:
        """Read the stored mapping."""
        data = read_mapping(value, path)
        return cls(
            bonus_id=require_str(data, "bonus_id", path),
            label=require_str(data, "label", path),
            amount=read_decimal(data, "amount", path),
            expected=require_date(data, "expected", path),
            received=read_date(data, "received", path),
            source_ref=read_str(data, "source_ref", path),
            extra=extra_keys(data, cls.KEYS),
        )

    def to_dict(self) -> dict[str, Any]:
        """Stored mapping."""
        return {
            **self.extra,
            "bonus_id": self.bonus_id,
            "label": self.label,
            "amount": decimal_text(self.amount),
            "expected": self.expected.isoformat(),
            "received": iso(self.received),
            "source_ref": self.source_ref,
        }


@dataclass(slots=True)
class Advance:
    """An entry of a contract's advance payment schedule.

    A planned schedule, not a record of payments: an instalment of `amount`
    (gross, as paid; received for feed-in) is due on `valid_from` and every
    `interval_months` months after it, until the next entry's `valid_from`
    or the contract end (`billing.instalments`). With `in_arrears` each
    instalment pays for the interval before its due date and is attributed
    to the start of that interval.

    Spec: DAT-15, F-36.
    """

    KEYS = (
        "advance_id",
        "valid_from",
        "amount",
        "interval_months",
        "in_arrears",
        "source_ref",
    )

    advance_id: str
    valid_from: date
    amount: Decimal
    interval_months: int = DEFAULT_ADVANCE_INTERVAL
    source_ref: str | None = None
    in_arrears: bool = False
    extra: dict[str, Any] = field(default_factory=dict)

    @classmethod
    def from_dict(cls, value: Any, path: str = "") -> Advance:
        """Read the stored mapping; `interval_months` defaults to 1 and
        `in_arrears` to false (a 1.3 store has no `in_arrears`)."""
        data = read_mapping(value, path)
        interval = read_int(data, "interval_months", path)
        return cls(
            advance_id=require_str(data, "advance_id", path),
            valid_from=require_date(data, "valid_from", path),
            amount=read_decimal(data, "amount", path),
            interval_months=DEFAULT_ADVANCE_INTERVAL if interval is None else interval,
            in_arrears=bool(read_bool(data, "in_arrears", path)),
            source_ref=read_str(data, "source_ref", path),
            extra=extra_keys(data, cls.KEYS),
        )

    def to_dict(self) -> dict[str, Any]:
        """Stored mapping."""
        return {
            **self.extra,
            "advance_id": self.advance_id,
            "valid_from": self.valid_from.isoformat(),
            "amount": decimal_text(self.amount),
            "interval_months": self.interval_months,
            "in_arrears": self.in_arrears,
            "source_ref": self.source_ref,
        }


@dataclass(slots=True)
class Bill:
    """The key figures of one bill of a billing period (DAT-18, 0.7.0).

    Amounts are gross, as billed. `period_end` identifies the
    billing period it settles; a bill whose contract has no billing period
    ending then is kept as unmatched. `consumption_unit` is set only
    for a gas service in m³: `m3` or `kWh`, as the bill states it.
    `total` is the sum of the bill's cost lines before advances and credits;
    `balance` is signed as F-33.

    Spec: D-62, D-93, F-65, F-67.
    """

    KEYS = (
        "bill_id",
        "period_end",
        "billed_from",
        "billed_to",
        "issued",
        "consumption",
        "consumption_unit",
        "total",
        "credits",
        "advances",
        "balance",
        "new_advance",
        "new_advance_from",
        "source_ref",
    )

    bill_id: str
    period_end: date
    total: Decimal
    billed_from: date | None = None
    billed_to: date | None = None
    issued: date | None = None
    consumption: Decimal | None = None
    consumption_unit: str | None = None
    credits: Decimal | None = None
    advances: Decimal | None = None
    balance: Decimal | None = None
    new_advance: Decimal | None = None
    new_advance_from: date | None = None
    source_ref: str | None = None
    extra: dict[str, Any] = field(default_factory=dict)

    @property
    def has_billed_dates(self) -> bool:
        """Whether the bill states its own range (both dates)."""
        return self.billed_from is not None and self.billed_to is not None

    @classmethod
    def from_dict(cls, value: Any, path: str = "") -> Bill:
        """Read the stored mapping."""
        data = read_mapping(value, path)

        def optional(name: str) -> Decimal | None:
            return None if data.get(name) is None else read_decimal(data, name, path)

        return cls(
            bill_id=require_str(data, "bill_id", path),
            period_end=require_date(data, "period_end", path),
            billed_from=read_date(data, "billed_from", path),
            billed_to=read_date(data, "billed_to", path),
            issued=read_date(data, "issued", path),
            consumption=optional("consumption"),
            consumption_unit=read_str(data, "consumption_unit", path),
            total=read_decimal(data, "total", path),
            credits=optional("credits"),
            advances=optional("advances"),
            balance=optional("balance"),
            new_advance=optional("new_advance"),
            new_advance_from=read_date(data, "new_advance_from", path),
            source_ref=read_str(data, "source_ref", path),
            extra=extra_keys(data, cls.KEYS),
        )

    def to_dict(self) -> dict[str, Any]:
        """Stored mapping."""

        def amount(value: Decimal | None) -> str | None:
            return None if value is None else decimal_text(value)

        return {
            **self.extra,
            "bill_id": self.bill_id,
            "period_end": self.period_end.isoformat(),
            "billed_from": iso(self.billed_from),
            "billed_to": iso(self.billed_to),
            "issued": iso(self.issued),
            "consumption": amount(self.consumption),
            "consumption_unit": self.consumption_unit,
            "total": decimal_text(self.total),
            "credits": amount(self.credits),
            "advances": amount(self.advances),
            "balance": amount(self.balance),
            "new_advance": amount(self.new_advance),
            "new_advance_from": iso(self.new_advance_from),
            "source_ref": self.source_ref,
        }


@dataclass(slots=True)
class DeadlineState:
    """Stored state of one deadline key.

    `first_listed` and `due_fired` are the local dates the `added` and `due`
    events were fired. `changed_contract` says whether the completion
    changed the contract; then `previous_end` and `previous_outcome` hold
    the values before it, restored by `reopen_deadline`. `set_received`
    says whether the completion of a `bonus_check` set the bonus's
    `received`, which `reopen_deadline` clears again.
    `raised` is the day an `advance_check` was raised and `balance_direction`
    its direction; both are set while it is listed, kept when it is
    completed and cleared when it is withdrawn.

    Spec: DAT-11, DLN-04, IFC-04, IFC-08, DLN-07, DLN-11.
    """

    KEYS = (
        "first_listed",
        "due_fired",
        "completed",
        "decision",
        "skipped",
        "changed_contract",
        "previous_end",
        "previous_outcome",
        "set_received",
        "raised",
        "balance_direction",
    )

    first_listed: date | None = None
    due_fired: date | None = None
    completed: date | None = None
    decision: str | None = None
    skipped: bool = False
    changed_contract: bool = False
    previous_end: date | None = None
    previous_outcome: str | None = None
    set_received: bool = False
    raised: date | None = None
    balance_direction: str | None = None
    extra: dict[str, Any] = field(default_factory=dict)

    @property
    def is_completed(self) -> bool:
        """Whether the key is completed."""
        return self.completed is not None

    @classmethod
    def from_dict(cls, value: Any, path: str = "") -> DeadlineState:
        """Read the stored mapping."""
        data = read_mapping(value, path)
        return cls(
            first_listed=read_date(data, "first_listed", path),
            due_fired=read_date(data, "due_fired", path),
            completed=read_date(data, "completed", path),
            decision=read_str(data, "decision", path),
            skipped=bool(read_bool(data, "skipped", path)),
            changed_contract=bool(read_bool(data, "changed_contract", path)),
            previous_end=read_date(data, "previous_end", path),
            previous_outcome=read_str(data, "previous_outcome", path),
            set_received=bool(read_bool(data, "set_received", path)),
            raised=read_date(data, "raised", path),
            balance_direction=read_str(data, "balance_direction", path),
            extra=extra_keys(data, cls.KEYS),
        )

    def to_dict(self) -> dict[str, Any]:
        """Stored mapping."""
        result = {
            **self.extra,
            "first_listed": iso(self.first_listed),
            "due_fired": iso(self.due_fired),
            "completed": iso(self.completed),
            "decision": self.decision,
            "skipped": self.skipped,
            "changed_contract": self.changed_contract,
            "previous_end": iso(self.previous_end),
            "previous_outcome": self.previous_outcome,
            "set_received": self.set_received,
        }
        # Written only while set, so a state without an advance check stays
        # as release 0.6.0 wrote it.
        if self.raised is not None:
            result["raised"] = self.raised.isoformat()
        if self.balance_direction is not None:
            result["balance_direction"] = self.balance_direction
        return result


@dataclass(slots=True)
class Contract:
    """One contract of a service with its periods, notices, states.

    From 0.3 also its advance payment schedule and billing periods:
    `billing_first_end` is the last day of the first billing period
    (None: periods follow the contract start), `billing_months` their length.

    Spec: DAT-06, DAT-15, DAT-16.
    """

    KEYS = (
        "contract_id",
        "contract_key",
        "supplier",
        "tariff",
        "start",
        "end",
        "minimum_term",
        "first_term_end",
        "notice_period",
        "renewal",
        "renewal_notice",
        "renewal_months",
        "guarantee_type",
        "guarantee_until",
        "special_preset",
        "special_window",
        "lead_days",
        "outcome",
        "source_ref",
        "price_periods",
        "notices",
        "bonuses",
        "advances",
        "billing_first_end",
        "billing_months",
        "bills",
        "deadline_states",
    )

    contract_id: str
    contract_key: str
    supplier: str
    start: date
    renewal: str
    tariff: str | None = None
    end: date | None = None
    minimum_term: int | None = None
    first_term_end: date | None = None
    notice_period: Duration | None = None
    renewal_notice: Duration | None = None
    renewal_months: int | None = None
    guarantee_type: str | None = None
    guarantee_until: date | None = None
    special_preset: str | None = None
    special_window: Duration | None = None
    lead_days: dict[str, int] = field(default_factory=dict)
    outcome: str | None = None
    source_ref: str | None = None
    price_periods: list[PricePeriod] = field(default_factory=list)
    notices: list[PriceNotice] = field(default_factory=list)
    bonuses: list[Bonus] = field(default_factory=list)
    advances: list[Advance] = field(default_factory=list)
    billing_first_end: date | None = None
    billing_months: int = DEFAULT_BILLING_MONTHS
    bills: list[Bill] = field(default_factory=list)
    deadline_states: dict[str, DeadlineState] = field(default_factory=dict)
    extra: dict[str, Any] = field(default_factory=dict)

    @property
    def label(self) -> str:
        """`supplier` and `tariff` as shown for the contract. Spec: IFC-01, DLN-02."""
        return f"{self.supplier} {self.tariff}" if self.tariff else self.supplier

    @property
    def last_day(self) -> date | None:
        """Known last day: `end`, else E₁ for renewal `none`."""
        return contract_last_day(self)

    def period(self, period_id: str) -> PricePeriod | None:
        """The price period with this ID, or None."""
        return next((p for p in self.price_periods if p.period_id == period_id), None)

    def notice(self, notice_id: str) -> PriceNotice | None:
        """The notice with this ID, or None."""
        return next((n for n in self.notices if n.notice_id == notice_id), None)

    def notice_short_ids(self) -> dict[str, str]:
        """Short ID per notice ID.

        The first 8 hex digits of the UUID; a notice whose prefix collides
        with an earlier notice of the contract gets further digits, so
        earlier keys never change.

        Spec: ARC-05.
        """
        return short_ids(notice.notice_id for notice in self.notices)

    def bonus(self, bonus_id: str) -> Bonus | None:
        """The bonus with this ID, or None."""
        return next((b for b in self.bonuses if b.bonus_id == bonus_id), None)

    def bonus_short_ids(self) -> dict[str, str]:
        """Short ID per bonus ID, built like a notice's. Spec: DLN-07, ARC-05."""
        return short_ids(bonus.bonus_id for bonus in self.bonuses)

    def advance(self, advance_id: str) -> Advance | None:
        """The advance payment entry with this ID, or None."""
        return next((a for a in self.advances if a.advance_id == advance_id), None)

    def bill(self, bill_id: str) -> Bill | None:
        """The bill with this ID, or None."""
        return next((b for b in self.bills if b.bill_id == bill_id), None)

    def bill_for(self, period_end: date) -> Bill | None:
        """The bill with this `period_end`, or None. Spec: DAT-18."""
        return next((b for b in self.bills if b.period_end == period_end), None)

    @property
    def has_billing_data(self) -> bool:
        """Whether the contract has an advance or a `billing_first_end`.

        Only such contracts have bill checks.

        Spec: DLN-09.
        """
        return bool(self.advances) or self.billing_first_end is not None

    def state(self, key: str) -> DeadlineState | None:
        """Stored state of a deadline key, or None if never listed."""
        return self.deadline_states.get(key)

    def ensure_state(self, key: str) -> DeadlineState:
        """Stored state of a deadline key, created empty if missing."""
        state = self.deadline_states.get(key)
        if state is None:
            state = self.deadline_states[key] = DeadlineState()
        return state

    @classmethod
    def from_dict(cls, value: Any, path: str = "") -> Contract:
        """Read the stored mapping."""
        data = read_mapping(value, path)
        lead = data.get("lead_days") or {}
        lead_path = join_path(path, "lead_days")
        lead_days: dict[str, int] = {}
        for kind, days in read_mapping(lead, lead_path).items():
            if isinstance(days, bool) or not isinstance(days, int):
                raise DataError(ERR_INVALID_VALUE, f"{lead_path}.{kind}")
            lead_days[str(kind)] = days
        states_path = join_path(path, "deadline_states")
        states = read_mapping(data.get("deadline_states") or {}, states_path)
        billing_months = read_int(data, "billing_months", path)
        return cls(
            contract_id=require_str(data, "contract_id", path),
            contract_key=require_str(data, "contract_key", path),
            supplier=require_str(data, "supplier", path),
            tariff=read_str(data, "tariff", path),
            start=require_date(data, "start", path),
            end=read_date(data, "end", path),
            minimum_term=read_int(data, "minimum_term", path),
            first_term_end=read_date(data, "first_term_end", path),
            notice_period=Duration.from_value(
                data.get("notice_period"), join_path(path, "notice_period")
            ),
            renewal=require_str(data, "renewal", path),
            renewal_notice=Duration.from_value(
                data.get("renewal_notice"), join_path(path, "renewal_notice")
            ),
            renewal_months=read_int(data, "renewal_months", path),
            guarantee_type=read_str(data, "guarantee_type", path),
            guarantee_until=read_date(data, "guarantee_until", path),
            special_preset=read_str(data, "special_preset", path),
            special_window=Duration.from_value(
                data.get("special_window"), join_path(path, "special_window")
            ),
            lead_days=lead_days,
            outcome=read_str(data, "outcome", path),
            source_ref=read_str(data, "source_ref", path),
            price_periods=[
                PricePeriod.from_dict(
                    item, f"{join_path(path, 'price_periods')}[{index}]"
                )
                for index, item in enumerate(read_list(data, "price_periods", path))
            ],
            notices=[
                PriceNotice.from_dict(item, f"{join_path(path, 'notices')}[{index}]")
                for index, item in enumerate(read_list(data, "notices", path))
            ],
            bonuses=[
                Bonus.from_dict(item, f"{join_path(path, 'bonuses')}[{index}]")
                for index, item in enumerate(read_list(data, "bonuses", path))
            ],
            advances=[
                Advance.from_dict(item, f"{join_path(path, 'advances')}[{index}]")
                for index, item in enumerate(read_list(data, "advances", path))
            ],
            billing_first_end=read_date(data, "billing_first_end", path),
            billing_months=(
                DEFAULT_BILLING_MONTHS if billing_months is None else billing_months
            ),
            bills=[
                Bill.from_dict(item, f"{join_path(path, 'bills')}[{index}]")
                for index, item in enumerate(read_list(data, "bills", path))
            ],
            deadline_states={
                str(key): DeadlineState.from_dict(state, f"{states_path}.{key}")
                for key, state in states.items()
            },
            extra=extra_keys(data, cls.KEYS),
        )

    def to_dict(self) -> dict[str, Any]:
        """Stored mapping."""

        def duration(value: Duration | None) -> dict[str, Any] | None:
            return None if value is None else value.to_dict()

        return {
            **self.extra,
            "contract_id": self.contract_id,
            "contract_key": self.contract_key,
            "supplier": self.supplier,
            "tariff": self.tariff,
            "start": self.start.isoformat(),
            "end": iso(self.end),
            "minimum_term": self.minimum_term,
            "first_term_end": iso(self.first_term_end),
            "notice_period": duration(self.notice_period),
            "renewal": self.renewal,
            "renewal_notice": duration(self.renewal_notice),
            "renewal_months": self.renewal_months,
            "guarantee_type": self.guarantee_type,
            "guarantee_until": iso(self.guarantee_until),
            "special_preset": self.special_preset,
            "special_window": duration(self.special_window),
            "lead_days": dict(self.lead_days),
            "outcome": self.outcome,
            "source_ref": self.source_ref,
            "price_periods": [period.to_dict() for period in self.price_periods],
            "notices": [notice.to_dict() for notice in self.notices],
            "bonuses": [bonus.to_dict() for bonus in self.bonuses],
            "advances": [advance.to_dict() for advance in self.advances],
            "billing_first_end": iso(self.billing_first_end),
            "billing_months": self.billing_months,
            "bills": [bill.to_dict() for bill in self.bills],
            "deadline_states": {
                key: state.to_dict() for key, state in self.deadline_states.items()
            },
        }


@dataclass(slots=True)
class Service:
    """A service: master data from the subentry plus its store record.

    DAT-02 master data (`service_id`, `name`, `category`, `gas_unit`) lives
    in the subentry; tax periods, conversion periods and contracts in the
    store.

    Spec: D-18.
    """

    RECORD_KEYS = ("tax_periods", "conversion_periods", "contracts")
    KEYS = MASTER_KEYS + RECORD_KEYS

    service_id: str
    name: str
    category: str
    gas_unit: str | None = None
    tax_periods: list[TaxPeriod] = field(default_factory=list)
    conversion_periods: list[ConversionPeriod] = field(default_factory=list)
    contracts: list[Contract] = field(default_factory=list)
    extra: dict[str, Any] = field(default_factory=dict)

    @property
    def has_price_entity(self) -> bool:
        """Whether the category has a price entity in 0.1. Spec: DAT-03."""
        return policy(self.category).price_entity

    @property
    def has_unit_prices(self) -> bool:
        """Whether `unit_price` components are allowed. Spec: DAT-03."""
        return policy(self.category).unit_prices

    @property
    def is_income(self) -> bool:
        """Whether amounts are received, not paid: feed-in. Spec: DAT-15, CAL-18."""
        return policy(self.category).income

    def contract(self, contract_id: str) -> Contract | None:
        """The contract with this ID, or None."""
        return next((c for c in self.contracts if c.contract_id == contract_id), None)

    def contract_by_key(self, contract_key: str) -> Contract | None:
        """The contract with this `contract_key`, or None."""
        return next((c for c in self.contracts if c.contract_key == contract_key), None)

    def sorted_contracts(self) -> list[Contract]:
        """Contracts ordered by `start`."""
        return sorted_contracts(self)

    def following_contract(self, contract: Contract) -> Contract | None:
        """The next contract of the chain after `contract`, or None."""
        later = [c for c in self.contracts if c.start > contract.start]
        return min(later, key=lambda c: c.start, default=None)

    def preset(self, contract: Contract) -> str:
        """Special-cancellation preset: the contract's, else the category's."""
        if contract.special_preset is not None:
            return contract.special_preset
        return DEFAULT_PRESET.get(self.category, PRESET_NONE)

    def special_window(self, contract: Contract) -> Duration | None:
        """`special_window`, else the category default (insurance: 1 month)."""
        if contract.special_window is not None:
            return contract.special_window
        default = DEFAULT_SPECIAL_WINDOW.get(self.category)
        return None if default is None else Duration(*default)

    def special_cancellation(self, contract: Contract, notice: PriceNotice) -> bool:
        """Whether a notice opens a special cancellation.

        An explicit value wins. Default: false for a decrease, for preset
        `none`, and for an increase effective on or before `guarantee_until`
        of a `fixed_price` contract (§ 41a Abs. 4 S. 4 EnWG); true otherwise.

        Spec: DAT-10.
        """
        if notice.special_cancellation is not None:
            return notice.special_cancellation
        if notice.kind == NOTICE_DECREASE or self.preset(contract) == PRESET_NONE:
            return False
        return not (
            notice.kind == NOTICE_INCREASE
            and contract.guarantee_type == GUARANTEE_FIXED_PRICE
            and contract.guarantee_until is not None
            and notice.effective <= contract.guarantee_until
        )

    @classmethod
    def from_dict(cls, value: Any, path: str = "") -> Service:
        """Read a mapping holding master data and the store record."""
        data = read_mapping(value, path)
        return cls(
            service_id=require_str(data, "service_id", path),
            name=require_str(data, "name", path),
            category=require_str(data, "category", path),
            gas_unit=read_str(data, "gas_unit", path),
            tax_periods=[
                TaxPeriod.from_dict(item, f"{join_path(path, 'tax_periods')}[{index}]")
                for index, item in enumerate(read_list(data, "tax_periods", path))
            ],
            conversion_periods=[
                ConversionPeriod.from_dict(
                    item, f"{join_path(path, 'conversion_periods')}[{index}]"
                )
                for index, item in enumerate(
                    read_list(data, "conversion_periods", path)
                )
            ],
            contracts=[
                Contract.from_dict(item, f"{join_path(path, 'contracts')}[{index}]")
                for index, item in enumerate(read_list(data, "contracts", path))
            ],
            extra=extra_keys(data, cls.KEYS),
        )

    @classmethod
    def from_parts(
        cls, master: Mapping[str, Any], record: Mapping[str, Any] | None
    ) -> Service:
        """Build from the subentry data and the service's store record.

        Keys of the subentry data other than the master keys are ignored;
        unknown keys of the record are kept.
        """
        data = {key: master.get(key) for key in MASTER_KEYS}
        record = record or {}
        data.update({k: v for k, v in record.items() if k not in MASTER_KEYS})
        return cls.from_dict(data)

    def record_dict(self) -> dict[str, Any]:
        """The store record: everything except the master data."""
        return {
            **self.extra,
            "tax_periods": [period.to_dict() for period in self.tax_periods],
            "conversion_periods": [p.to_dict() for p in self.conversion_periods],
            "contracts": [contract.to_dict() for contract in self.contracts],
        }

    def master_dict(self) -> dict[str, Any]:
        """The master data as the subentry holds it. Spec: DAT-02."""
        return {
            "service_id": self.service_id,
            "name": self.name,
            "category": self.category,
            "gas_unit": self.gas_unit,
        }

    def to_dict(self) -> dict[str, Any]:
        """Master data and store record in one mapping."""
        return {**self.record_dict(), **self.master_dict()}
