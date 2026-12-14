"""Data model (DAT-01 to DAT-18): services, contracts, prices, notices, bonuses,
advance payments, billing periods and bills.

Pure Python without Home Assistant imports. `from_dict` and `to_dict` use
the field names of chapter 3; keys they do not know are kept in `extra` and
written back unchanged (STO-02). Dates are ISO strings, amounts `Decimal`
strings, durations `{"number": n, "unit": "days" | "weeks" | "months"}`.
"""

from __future__ import annotations

import uuid
from collections.abc import Mapping
from dataclasses import dataclass, field
from datetime import date
from decimal import Decimal, InvalidOperation
from fractions import Fraction
from typing import Any

from .calculator import (
    contract_last_day,
    has_term,
    period_spans,
    sorted_contracts,
)
from .domain_const import (
    ADVANCE_INTERVALS,
    AMOUNT_MAX_DIGITS,
    BASIS_PER_UNIT,
    BILL_RANGE_MAX,
    BILL_UNITS,
    BILLING_MONTHS_MAX,
    BILLING_MONTHS_MIN,
    BONUS_EARLY_DAYS_MAX,
    CATEGORIES,
    CATEGORY_GAS,
    COMPONENT_KINDS,
    DATE_MAX,
    DATE_MIN,
    DEADLINE_KINDS,
    DECIMALS_MAX,
    DEFAULT_ADVANCE_INTERVAL,
    DEFAULT_BILLING_MONTHS,
    DEFAULT_PRESET,
    DEFAULT_SPECIAL_WINDOW,
    DURATION_UNITS,
    ERR_ADVANCE_OUTSIDE_CONTRACT,
    ERR_BASIS_INVALID,
    ERR_BILL_OUTSIDE_CONTRACT,
    ERR_BILL_PERIOD_NOT_CLOSED,
    ERR_BONUS_BEFORE_CONTRACT,
    ERR_COMPONENTS_REQUIRED,
    ERR_CONTRACT_OVERLAP,
    ERR_DATE_OUT_OF_RANGE,
    ERR_DUPLICATE_DATE,
    ERR_DUPLICATE_ID,
    ERR_END_BEFORE_START,
    ERR_GAS_UNIT_NOT_ALLOWED,
    ERR_GAS_UNIT_REQUIRED,
    ERR_GRID_REDUCTION_NOT_NEGATIVE,
    ERR_INVALID_VALUE,
    ERR_NEGATIVE,
    ERR_NO_CONVERSION_PERIOD,
    ERR_NO_TAX_PERIOD,
    ERR_NOT_POSITIVE,
    ERR_NOTICE_PERIOD_REQUIRED,
    ERR_PERIOD_BEFORE_CONTRACT,
    ERR_PERIOD_OVERLAP,
    ERR_RANGE_TOO_LONG,
    ERR_RATE_OUT_OF_RANGE,
    ERR_RECEIVED_TOO_EARLY,
    ERR_RENEWAL_MONTHS_REQUIRED,
    ERR_REQUIRED,
    ERR_SPECIAL_WINDOW_REQUIRED,
    ERR_TERM_CONFLICT,
    ERR_TERM_REQUIRED,
    ERR_TEXT_TOO_LONG,
    ERR_TOO_MANY_DECIMALS,
    ERR_UNIT_PRICE_NOT_ALLOWED,
    FIXED_BASES,
    GAP_CONTRACT,
    GAP_PERIOD,
    GAS_UNIT_M3,
    GAS_UNITS,
    GUARANTEE_FIXED_PRICE,
    GUARANTEE_TYPES,
    KIND_GRID_REDUCTION,
    KIND_UNIT_PRICE,
    LABEL_MAX,
    LEAD_DAYS_MAX,
    NOTICE_DECREASE,
    NOTICE_INCREASE,
    NOTICE_KINDS,
    NOTICE_SHORT_ID_LENGTH,
    OUTCOMES,
    PRESET_NONE,
    PRESET_WINDOW,
    PRESETS,
    PRICE_ENTITY_CATEGORIES,
    RENEWAL_FIXED,
    RENEWAL_INDEFINITE,
    RENEWAL_NONE,
    RENEWALS,
    SOURCE_REF_MAX,
    STORED_DECIMALS_MAX,
    UNIT_PRICE_CATEGORIES,
)

# Keys of the service master data held by the subentry (DAT-02).
MASTER_KEYS = ("service_id", "name", "category", "gas_unit")


def new_id() -> str:
    """A new UUID for a service, contract, price period, notice, bonus or
    advance payment entry."""
    return str(uuid.uuid4())


def make_contract_key(category: str, number: int) -> str:
    """`<category>_<n>` with the installation's running number (ARC-05)."""
    return f"{category}_{number}"


# --- Problems -------------------------------------------------------------------------


@dataclass(frozen=True, slots=True)
class Problem:
    """One validation finding: an error code and the path of the field.

    `path` uses the chapter 3 field names with list indexes, for example
    `contracts[0].price_periods[1].components[0].net`; `field` is its last
    field name, which the flows map to the form field.
    """

    code: str
    path: str

    @property
    def field(self) -> str:
        """Last field name of the path, without an index."""
        return self.path.rsplit(".", 1)[-1].split("[", 1)[0]


class ValidationError(ValueError):
    """A service failed validation (DAT-12); `problems` lists every finding."""

    def __init__(self, problems: list[Problem]) -> None:
        """Keep the problems; the message holds codes and paths only."""
        self.problems = problems
        super().__init__(", ".join(f"{p.path}: {p.code}" for p in problems))


class DataError(ValidationError):
    """A stored or imported mapping is malformed and cannot be read."""

    def __init__(self, code: str, path: str) -> None:
        """One problem for the field that could not be read."""
        super().__init__([Problem(code, path)])


# --- Parsing helpers ------------------------------------------------------------------


def _join(path: str, name: str) -> str:
    return f"{path}.{name}" if path else name


def _mapping(value: Any, path: str) -> Mapping[str, Any]:
    if not isinstance(value, Mapping):
        raise DataError(ERR_INVALID_VALUE, path)
    return value


def _list(data: Mapping[str, Any], name: str, path: str) -> list[Any]:
    value = data.get(name)
    if value is None:
        return []
    if not isinstance(value, list):
        raise DataError(ERR_INVALID_VALUE, _join(path, name))
    return value


def _str(data: Mapping[str, Any], name: str, path: str, *, required: bool = False):
    value = data.get(name)
    if value is None:
        if required:
            raise DataError(ERR_REQUIRED, _join(path, name))
        return None
    if not isinstance(value, str):
        raise DataError(ERR_INVALID_VALUE, _join(path, name))
    return value


def _req_str(data: Mapping[str, Any], name: str, path: str) -> str:
    value = _str(data, name, path, required=True)
    assert value is not None
    return value


def _date(data: Mapping[str, Any], name: str, path: str, *, required: bool = False):
    value = data.get(name)
    if value is None:
        if required:
            raise DataError(ERR_REQUIRED, _join(path, name))
        return None
    if isinstance(value, date):
        return value
    if not isinstance(value, str):
        raise DataError(ERR_INVALID_VALUE, _join(path, name))
    try:
        return date.fromisoformat(value)
    except ValueError:
        raise DataError(ERR_INVALID_VALUE, _join(path, name)) from None


def _req_date(data: Mapping[str, Any], name: str, path: str) -> date:
    value = _date(data, name, path, required=True)
    assert value is not None
    return value


def _decimal(data: Mapping[str, Any], name: str, path: str) -> Decimal:
    value = data.get(name)
    if value is None:
        raise DataError(ERR_REQUIRED, _join(path, name))
    if isinstance(value, bool) or not isinstance(value, str | int | Decimal):
        raise DataError(ERR_INVALID_VALUE, _join(path, name))
    try:
        result = Decimal(value)
    except InvalidOperation:
        raise DataError(ERR_INVALID_VALUE, _join(path, name)) from None
    if not result.is_finite():
        raise DataError(ERR_INVALID_VALUE, _join(path, name))
    return result


def _int(data: Mapping[str, Any], name: str, path: str) -> int | None:
    value = data.get(name)
    if value is None:
        return None
    if isinstance(value, bool) or not isinstance(value, int):
        raise DataError(ERR_INVALID_VALUE, _join(path, name))
    return value


def _bool(data: Mapping[str, Any], name: str, path: str) -> bool | None:
    value = data.get(name)
    if value is None:
        return None
    if not isinstance(value, bool):
        raise DataError(ERR_INVALID_VALUE, _join(path, name))
    return value


def _extra(data: Mapping[str, Any], known: tuple[str, ...]) -> dict[str, Any]:
    return {key: value for key, value in data.items() if key not in known}


def _iso(value: date | None) -> str | None:
    return None if value is None else value.isoformat()


def _dec(value: Decimal) -> str:
    return format(value, "f")


def within_bound(value: Decimal) -> bool:
    """Whether a finite value is below 10⁹ in absolute value (PAR-26).

    Decided on the exponent, so that a value such as `1E+999999` is never
    expanded into its digits.
    """
    return value.is_finite() and (
        value.is_zero() or value.adjusted() < AMOUNT_MAX_DIGITS
    )


def decimal_places(value: Decimal) -> int:
    """Decimal places of a value, ignoring trailing zeros."""
    exponent = value.normalize().as_tuple().exponent
    return -exponent if isinstance(exponent, int) and exponent < 0 else 0


def short_ids(ids: Any) -> dict[str, str]:
    """Short ID per UUID in the given order (ARC-05).

    The first 8 hex digits; an ID whose prefix collides with an earlier one
    gets further digits, so earlier short IDs never change.
    """
    result: dict[str, str] = {}
    taken: set[str] = set()
    for ident in ids:
        digits = ident.replace("-", "").lower()
        length = NOTICE_SHORT_ID_LENGTH
        while digits[:length] in taken and length < len(digits):
            length += 1
        short = digits[:length]
        taken.add(short)
        result[ident] = short
    return result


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
        data = _mapping(value, path)
        number = _int(data, "number", path)
        if number is None:
            raise DataError(ERR_REQUIRED, _join(path, "number"))
        return cls(
            number=number,
            unit=_req_str(data, "unit", path),
            extra=_extra(data, cls.KEYS),
        )

    def to_dict(self) -> dict[str, Any]:
        """Stored mapping."""
        return {**self.extra, "number": self.number, "unit": self.unit}


@dataclass(slots=True)
class TaxPeriod:
    """Tax rate in percent from `valid_from` on (DAT-04)."""

    KEYS = ("valid_from", "rate", "source_ref")

    valid_from: date
    rate: Decimal
    source_ref: str | None = None
    extra: dict[str, Any] = field(default_factory=dict)

    @classmethod
    def from_dict(cls, value: Any, path: str = "") -> TaxPeriod:
        """Read the stored mapping."""
        data = _mapping(value, path)
        return cls(
            valid_from=_req_date(data, "valid_from", path),
            rate=_decimal(data, "rate", path),
            source_ref=_str(data, "source_ref", path),
            extra=_extra(data, cls.KEYS),
        )

    def to_dict(self) -> dict[str, Any]:
        """Stored mapping."""
        return {
            **self.extra,
            "valid_from": self.valid_from.isoformat(),
            "rate": _dec(self.rate),
            "source_ref": self.source_ref,
        }


@dataclass(slots=True)
class ConversionPeriod:
    """Gas conversion values from `valid_from` on (DAT-05)."""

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
        data = _mapping(value, path)
        return cls(
            valid_from=_req_date(data, "valid_from", path),
            calorific_value=_decimal(data, "calorific_value", path),
            z_number=_decimal(data, "z_number", path),
            source_ref=_str(data, "source_ref", path),
            extra=_extra(data, cls.KEYS),
        )

    def to_dict(self) -> dict[str, Any]:
        """Stored mapping."""
        return {
            **self.extra,
            "valid_from": self.valid_from.isoformat(),
            "calorific_value": _dec(self.calorific_value),
            "z_number": _dec(self.z_number),
            "source_ref": self.source_ref,
        }


@dataclass(slots=True)
class Component:
    """One price component of a price period (DAT-09)."""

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
        data = _mapping(value, path)
        taxed = _bool(data, "taxed", path)
        return cls(
            kind=_req_str(data, "kind", path),
            net=_decimal(data, "net", path),
            basis=_req_str(data, "basis", path),
            taxed=True if taxed is None else taxed,
            label=_str(data, "label", path),
            extra=_extra(data, cls.KEYS),
        )

    def to_dict(self) -> dict[str, Any]:
        """Stored mapping."""
        return {
            **self.extra,
            "kind": self.kind,
            "net": _dec(self.net),
            "basis": self.basis,
            "taxed": self.taxed,
            "label": self.label,
        }


@dataclass(slots=True)
class PricePeriod:
    """Dated prices of a contract (DAT-08)."""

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
        data = _mapping(value, path)
        return cls(
            period_id=_req_str(data, "period_id", path),
            valid_from=_req_date(data, "valid_from", path),
            valid_to=_date(data, "valid_to", path),
            components=[
                Component.from_dict(item, f"{_join(path, 'components')}[{index}]")
                for index, item in enumerate(_list(data, "components", path))
            ],
            source_ref=_str(data, "source_ref", path),
            extra=_extra(data, cls.KEYS),
        )

    def to_dict(self) -> dict[str, Any]:
        """Stored mapping."""
        return {
            **self.extra,
            "period_id": self.period_id,
            "valid_from": self.valid_from.isoformat(),
            "valid_to": _iso(self.valid_to),
            "components": [component.to_dict() for component in self.components],
            "source_ref": self.source_ref,
        }


@dataclass(slots=True)
class PriceNotice:
    """A price or terms notice of a contract (DAT-10).

    `special_cancellation` None means the default of DAT-10, resolved by
    `Service.special_cancellation`.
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
        data = _mapping(value, path)
        return cls(
            notice_id=_req_str(data, "notice_id", path),
            received=_req_date(data, "received", path),
            effective=_req_date(data, "effective", path),
            kind=_req_str(data, "kind", path),
            special_cancellation=_bool(data, "special_cancellation", path),
            period_id=_str(data, "period_id", path),
            source_ref=_str(data, "source_ref", path),
            extra=_extra(data, cls.KEYS),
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
    """A bonus of a contract (DAT-14): an amount as paid, no tax added.

    Without `received` it has a `bonus_check` deadline (DLN-07).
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
        data = _mapping(value, path)
        return cls(
            bonus_id=_req_str(data, "bonus_id", path),
            label=_req_str(data, "label", path),
            amount=_decimal(data, "amount", path),
            expected=_req_date(data, "expected", path),
            received=_date(data, "received", path),
            source_ref=_str(data, "source_ref", path),
            extra=_extra(data, cls.KEYS),
        )

    def to_dict(self) -> dict[str, Any]:
        """Stored mapping."""
        return {
            **self.extra,
            "bonus_id": self.bonus_id,
            "label": self.label,
            "amount": _dec(self.amount),
            "expected": self.expected.isoformat(),
            "received": _iso(self.received),
            "source_ref": self.source_ref,
        }


@dataclass(slots=True)
class Advance:
    """An entry of a contract's advance payment schedule (DAT-15).

    A planned schedule, not a record of payments: an instalment of `amount`
    (gross, as paid; received for feed-in) is due on `valid_from` and every
    `interval_months` months after it, until the next entry's `valid_from`
    or the contract end (`billing.instalments`). With `in_arrears` each
    instalment pays for the interval before its due date and is attributed
    to the start of that interval [F-36].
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
        data = _mapping(value, path)
        interval = _int(data, "interval_months", path)
        return cls(
            advance_id=_req_str(data, "advance_id", path),
            valid_from=_req_date(data, "valid_from", path),
            amount=_decimal(data, "amount", path),
            interval_months=DEFAULT_ADVANCE_INTERVAL if interval is None else interval,
            in_arrears=bool(_bool(data, "in_arrears", path)),
            source_ref=_str(data, "source_ref", path),
            extra=_extra(data, cls.KEYS),
        )

    def to_dict(self) -> dict[str, Any]:
        """Stored mapping."""
        return {
            **self.extra,
            "advance_id": self.advance_id,
            "valid_from": self.valid_from.isoformat(),
            "amount": _dec(self.amount),
            "interval_months": self.interval_months,
            "in_arrears": self.in_arrears,
            "source_ref": self.source_ref,
        }


@dataclass(slots=True)
class Bill:
    """The key figures of one bill of a billing period (DAT-18, 0.7.0).

    Amounts are gross, as billed (D-62). `period_end` identifies the
    billing period it settles; a bill whose contract has no billing period
    ending then is kept as unmatched (D-93). `consumption_unit` is set only
    for a gas service in m³: `m3` or `kWh`, as the bill states it [F-65].
    `total` is the sum of the bill's cost lines before advances and credits
    [F-67]; `balance` is signed as F-33.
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
        data = _mapping(value, path)

        def optional(name: str) -> Decimal | None:
            return None if data.get(name) is None else _decimal(data, name, path)

        return cls(
            bill_id=_req_str(data, "bill_id", path),
            period_end=_req_date(data, "period_end", path),
            billed_from=_date(data, "billed_from", path),
            billed_to=_date(data, "billed_to", path),
            issued=_date(data, "issued", path),
            consumption=optional("consumption"),
            consumption_unit=_str(data, "consumption_unit", path),
            total=_decimal(data, "total", path),
            credits=optional("credits"),
            advances=optional("advances"),
            balance=optional("balance"),
            new_advance=optional("new_advance"),
            new_advance_from=_date(data, "new_advance_from", path),
            source_ref=_str(data, "source_ref", path),
            extra=_extra(data, cls.KEYS),
        )

    def to_dict(self) -> dict[str, Any]:
        """Stored mapping."""

        def amount(value: Decimal | None) -> str | None:
            return None if value is None else _dec(value)

        return {
            **self.extra,
            "bill_id": self.bill_id,
            "period_end": self.period_end.isoformat(),
            "billed_from": _iso(self.billed_from),
            "billed_to": _iso(self.billed_to),
            "issued": _iso(self.issued),
            "consumption": amount(self.consumption),
            "consumption_unit": self.consumption_unit,
            "total": _dec(self.total),
            "credits": amount(self.credits),
            "advances": amount(self.advances),
            "balance": amount(self.balance),
            "new_advance": amount(self.new_advance),
            "new_advance_from": _iso(self.new_advance_from),
            "source_ref": self.source_ref,
        }


@dataclass(slots=True)
class DeadlineState:
    """Stored state of one deadline key (DAT-11, DLN-04, IFC-04, IFC-08).

    `first_listed` and `due_fired` are the local dates the `added` and `due`
    events were fired. `changed_contract` says whether the completion
    changed the contract; then `previous_end` and `previous_outcome` hold
    the values before it, restored by `reopen_deadline`. `set_received`
    says whether the completion of a `bonus_check` set the bonus's
    `received`, which `reopen_deadline` clears again (DLN-07, IFC-08).
    `raised` is the day an `advance_check` was raised and `balance_direction`
    its direction; both are set while it is listed, kept when it is
    completed and cleared when it is withdrawn (DAT-11, DLN-11).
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
        data = _mapping(value, path)
        return cls(
            first_listed=_date(data, "first_listed", path),
            due_fired=_date(data, "due_fired", path),
            completed=_date(data, "completed", path),
            decision=_str(data, "decision", path),
            skipped=bool(_bool(data, "skipped", path)),
            changed_contract=bool(_bool(data, "changed_contract", path)),
            previous_end=_date(data, "previous_end", path),
            previous_outcome=_str(data, "previous_outcome", path),
            set_received=bool(_bool(data, "set_received", path)),
            raised=_date(data, "raised", path),
            balance_direction=_str(data, "balance_direction", path),
            extra=_extra(data, cls.KEYS),
        )

    def to_dict(self) -> dict[str, Any]:
        """Stored mapping."""
        result = {
            **self.extra,
            "first_listed": _iso(self.first_listed),
            "due_fired": _iso(self.due_fired),
            "completed": _iso(self.completed),
            "decision": self.decision,
            "skipped": self.skipped,
            "changed_contract": self.changed_contract,
            "previous_end": _iso(self.previous_end),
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
    """One contract of a service (DAT-06) with its periods, notices, states.

    From 0.3 also its advance payment schedule (DAT-15) and billing periods
    (DAT-16): `billing_first_end` is the last day of the first billing period
    (None: periods follow the contract start), `billing_months` their length.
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
        """`supplier` and `tariff` as shown for the contract (IFC-01, DLN-02)."""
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
        """Short ID per notice ID (ARC-05).

        The first 8 hex digits of the UUID; a notice whose prefix collides
        with an earlier notice of the contract gets further digits, so
        earlier keys never change.
        """
        return short_ids(notice.notice_id for notice in self.notices)

    def bonus(self, bonus_id: str) -> Bonus | None:
        """The bonus with this ID, or None."""
        return next((b for b in self.bonuses if b.bonus_id == bonus_id), None)

    def bonus_short_ids(self) -> dict[str, str]:
        """Short ID per bonus ID, built like a notice's (DLN-07, ARC-05)."""
        return short_ids(bonus.bonus_id for bonus in self.bonuses)

    def advance(self, advance_id: str) -> Advance | None:
        """The advance payment entry with this ID, or None."""
        return next((a for a in self.advances if a.advance_id == advance_id), None)

    def bill(self, bill_id: str) -> Bill | None:
        """The bill with this ID, or None."""
        return next((b for b in self.bills if b.bill_id == bill_id), None)

    def bill_for(self, period_end: date) -> Bill | None:
        """The bill with this `period_end`, or None (DAT-18)."""
        return next((b for b in self.bills if b.period_end == period_end), None)

    @property
    def has_billing_data(self) -> bool:
        """Whether the contract has an advance or a `billing_first_end`.

        Only such contracts have bill checks (DLN-09).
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
        data = _mapping(value, path)
        lead = data.get("lead_days") or {}
        lead_path = _join(path, "lead_days")
        lead_days: dict[str, int] = {}
        for kind, days in _mapping(lead, lead_path).items():
            if isinstance(days, bool) or not isinstance(days, int):
                raise DataError(ERR_INVALID_VALUE, f"{lead_path}.{kind}")
            lead_days[str(kind)] = days
        states_path = _join(path, "deadline_states")
        states = _mapping(data.get("deadline_states") or {}, states_path)
        billing_months = _int(data, "billing_months", path)
        return cls(
            contract_id=_req_str(data, "contract_id", path),
            contract_key=_req_str(data, "contract_key", path),
            supplier=_req_str(data, "supplier", path),
            tariff=_str(data, "tariff", path),
            start=_req_date(data, "start", path),
            end=_date(data, "end", path),
            minimum_term=_int(data, "minimum_term", path),
            first_term_end=_date(data, "first_term_end", path),
            notice_period=Duration.from_value(
                data.get("notice_period"), _join(path, "notice_period")
            ),
            renewal=_req_str(data, "renewal", path),
            renewal_notice=Duration.from_value(
                data.get("renewal_notice"), _join(path, "renewal_notice")
            ),
            renewal_months=_int(data, "renewal_months", path),
            guarantee_type=_str(data, "guarantee_type", path),
            guarantee_until=_date(data, "guarantee_until", path),
            special_preset=_str(data, "special_preset", path),
            special_window=Duration.from_value(
                data.get("special_window"), _join(path, "special_window")
            ),
            lead_days=lead_days,
            outcome=_str(data, "outcome", path),
            source_ref=_str(data, "source_ref", path),
            price_periods=[
                PricePeriod.from_dict(item, f"{_join(path, 'price_periods')}[{index}]")
                for index, item in enumerate(_list(data, "price_periods", path))
            ],
            notices=[
                PriceNotice.from_dict(item, f"{_join(path, 'notices')}[{index}]")
                for index, item in enumerate(_list(data, "notices", path))
            ],
            bonuses=[
                Bonus.from_dict(item, f"{_join(path, 'bonuses')}[{index}]")
                for index, item in enumerate(_list(data, "bonuses", path))
            ],
            advances=[
                Advance.from_dict(item, f"{_join(path, 'advances')}[{index}]")
                for index, item in enumerate(_list(data, "advances", path))
            ],
            billing_first_end=_date(data, "billing_first_end", path),
            billing_months=(
                DEFAULT_BILLING_MONTHS if billing_months is None else billing_months
            ),
            bills=[
                Bill.from_dict(item, f"{_join(path, 'bills')}[{index}]")
                for index, item in enumerate(_list(data, "bills", path))
            ],
            deadline_states={
                str(key): DeadlineState.from_dict(state, f"{states_path}.{key}")
                for key, state in states.items()
            },
            extra=_extra(data, cls.KEYS),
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
            "end": _iso(self.end),
            "minimum_term": self.minimum_term,
            "first_term_end": _iso(self.first_term_end),
            "notice_period": duration(self.notice_period),
            "renewal": self.renewal,
            "renewal_notice": duration(self.renewal_notice),
            "renewal_months": self.renewal_months,
            "guarantee_type": self.guarantee_type,
            "guarantee_until": _iso(self.guarantee_until),
            "special_preset": self.special_preset,
            "special_window": duration(self.special_window),
            "lead_days": dict(self.lead_days),
            "outcome": self.outcome,
            "source_ref": self.source_ref,
            "price_periods": [period.to_dict() for period in self.price_periods],
            "notices": [notice.to_dict() for notice in self.notices],
            "bonuses": [bonus.to_dict() for bonus in self.bonuses],
            "advances": [advance.to_dict() for advance in self.advances],
            "billing_first_end": _iso(self.billing_first_end),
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
    store (D-18).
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
        """Whether the category has a price entity in 0.1 (DAT-03)."""
        return self.category in PRICE_ENTITY_CATEGORIES

    @property
    def has_unit_prices(self) -> bool:
        """Whether `unit_price` components are allowed (DAT-03)."""
        return self.category in UNIT_PRICE_CATEGORIES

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
        """Whether a notice opens a special cancellation (DAT-10).

        An explicit value wins. Default: false for a decrease, for preset
        `none`, and for an increase effective on or before `guarantee_until`
        of a `fixed_price` contract (§ 41a Abs. 4 S. 4 EnWG); true otherwise.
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
        data = _mapping(value, path)
        return cls(
            service_id=_req_str(data, "service_id", path),
            name=_req_str(data, "name", path),
            category=_req_str(data, "category", path),
            gas_unit=_str(data, "gas_unit", path),
            tax_periods=[
                TaxPeriod.from_dict(item, f"{_join(path, 'tax_periods')}[{index}]")
                for index, item in enumerate(_list(data, "tax_periods", path))
            ],
            conversion_periods=[
                ConversionPeriod.from_dict(
                    item, f"{_join(path, 'conversion_periods')}[{index}]"
                )
                for index, item in enumerate(_list(data, "conversion_periods", path))
            ],
            contracts=[
                Contract.from_dict(item, f"{_join(path, 'contracts')}[{index}]")
                for index, item in enumerate(_list(data, "contracts", path))
            ],
            extra=_extra(data, cls.KEYS),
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
        """The master data as the subentry holds it (DAT-02)."""
        return {
            "service_id": self.service_id,
            "name": self.name,
            "category": self.category,
            "gas_unit": self.gas_unit,
        }

    def to_dict(self) -> dict[str, Any]:
        """Master data and store record in one mapping."""
        return {**self.record_dict(), **self.master_dict()}


# --- Validation (DAT-12) --------------------------------------------------------------


class _Checker:
    """Collects the problems of one service."""

    def __init__(self) -> None:
        self.problems: list[Problem] = []

    def add(self, code: str, path: str) -> None:
        self.problems.append(Problem(code, path))

    def date(self, value: date | None, path: str) -> None:
        if value is not None and not DATE_MIN <= value <= DATE_MAX:
            self.add(ERR_DATE_OUT_OF_RANGE, path)

    def text(self, value: str | None, limit: int, path: str, *, required=False):
        if value is None or not value.strip():
            if required:
                self.add(ERR_REQUIRED, path)
            return
        if len(value) > limit:
            self.add(ERR_TEXT_TOO_LONG, path)

    def decimals(self, value: Decimal, limit: int, path: str) -> None:
        """Decimal places and the bound of PAR-26, which only a writer
        checks: values already in the store are not checked on reading."""
        if not within_bound(value):
            self.add(ERR_INVALID_VALUE, path)
        elif decimal_places(value) > limit:
            self.add(ERR_TOO_MANY_DECIMALS, path)

    def duration(self, value: Duration | None, path: str, minimum: int) -> None:
        if value is None:
            return
        if value.unit not in DURATION_UNITS:
            self.add(ERR_INVALID_VALUE, f"{path}.unit")
        if value.number < minimum:
            self.add(ERR_NOT_POSITIVE, f"{path}.number")

    def choice(self, value: str | None, allowed, path: str) -> None:
        if value is not None and value not in allowed:
            self.add(ERR_INVALID_VALUE, path)


def check_service(service: Service, today: date | None = None) -> list[Problem]:
    """All rejection findings of DAT-12 for a service; empty if valid.

    Field checks run first; the relations between contracts, periods, tax
    and conversion periods are checked only when the fields are valid,
    since they rely on them. With `today`, the bills' dates are also checked
    against it (DAT-18: a bill settles a closed period); a writer passes it,
    while stored data is checked without, since time only closes periods.
    """
    check = _Checker()
    _check_master(check, service)
    _check_dated(check, service)
    for index, contract in enumerate(service.contracts):
        path = f"contracts[{index}]"
        _check_contract(check, service, contract, path)
        seen: set[date] = set()
        for b_index, bill in enumerate(contract.bills):
            bill_path = f"{path}.bills[{b_index}]"
            for problem in check_bill(service, contract, bill, bill_path, today):
                check.problems.append(problem)
            if bill.period_end in seen:
                check.add(ERR_DUPLICATE_DATE, f"{bill_path}.period_end")
            seen.add(bill.period_end)
    _check_ids(check, service)
    if not check.problems:
        _check_relations(check, service)
    return check.problems


def validate_service(service: Service, today: date | None = None) -> None:
    """Raise `ValidationError` with every finding if the service is invalid."""
    problems = check_service(service, today)
    if problems:
        raise ValidationError(problems)


def _check_master(check: _Checker, service: Service) -> None:
    check.text(service.name, LABEL_MAX, "name", required=True)
    if service.category not in CATEGORIES:
        check.add(ERR_INVALID_VALUE, "category")
    if service.category == CATEGORY_GAS:
        if service.gas_unit is None:
            check.add(ERR_GAS_UNIT_REQUIRED, "gas_unit")
        else:
            check.choice(service.gas_unit, GAS_UNITS, "gas_unit")
    elif service.gas_unit is not None:
        check.add(ERR_GAS_UNIT_NOT_ALLOWED, "gas_unit")


def _check_dated(check: _Checker, service: Service) -> None:
    seen: set[date] = set()
    for index, tax in enumerate(service.tax_periods):
        path = f"tax_periods[{index}]"
        check.date(tax.valid_from, f"{path}.valid_from")
        if tax.valid_from in seen:
            check.add(ERR_DUPLICATE_DATE, f"{path}.valid_from")
        seen.add(tax.valid_from)
        if not Decimal(0) <= tax.rate <= Decimal(100):
            check.add(ERR_RATE_OUT_OF_RANGE, f"{path}.rate")
        check.decimals(tax.rate, DECIMALS_MAX, f"{path}.rate")
        check.text(tax.source_ref, SOURCE_REF_MAX, f"{path}.source_ref")
    seen = set()
    for index, conversion in enumerate(service.conversion_periods):
        path = f"conversion_periods[{index}]"
        check.date(conversion.valid_from, f"{path}.valid_from")
        if conversion.valid_from in seen:
            check.add(ERR_DUPLICATE_DATE, f"{path}.valid_from")
        seen.add(conversion.valid_from)
        for name in ("calorific_value", "z_number"):
            value = getattr(conversion, name)
            if value <= 0:
                check.add(ERR_NOT_POSITIVE, f"{path}.{name}")
            check.decimals(value, DECIMALS_MAX, f"{path}.{name}")
        check.text(conversion.source_ref, SOURCE_REF_MAX, f"{path}.source_ref")


def _check_contract(
    check: _Checker, service: Service, contract: Contract, path: str
) -> None:
    check.text(contract.supplier, LABEL_MAX, f"{path}.supplier", required=True)
    check.text(contract.tariff, LABEL_MAX, f"{path}.tariff")
    check.text(contract.source_ref, SOURCE_REF_MAX, f"{path}.source_ref")
    for name in ("start", "end", "first_term_end", "guarantee_until"):
        check.date(getattr(contract, name), f"{path}.{name}")
    if contract.end is not None and contract.end < contract.start:
        check.add(ERR_END_BEFORE_START, f"{path}.end")
    _check_renewal(check, contract, path)
    check.choice(contract.guarantee_type, GUARANTEE_TYPES, f"{path}.guarantee_type")
    check.choice(contract.special_preset, PRESETS, f"{path}.special_preset")
    check.duration(contract.special_window, f"{path}.special_window", 1)
    if service.preset(contract) == PRESET_WINDOW and not service.special_window(
        contract
    ):
        check.add(ERR_SPECIAL_WINDOW_REQUIRED, f"{path}.special_window")
    for kind, days in contract.lead_days.items():
        if kind not in DEADLINE_KINDS or not 0 <= days <= LEAD_DAYS_MAX:
            check.add(ERR_INVALID_VALUE, f"{path}.lead_days.{kind}")
    check.choice(contract.outcome, OUTCOMES, f"{path}.outcome")
    for index, period in enumerate(contract.price_periods):
        _check_period(
            check, service, contract, period, f"{path}.price_periods[{index}]"
        )
    for index, notice in enumerate(contract.notices):
        notice_path = f"{path}.notices[{index}]"
        check.date(notice.received, f"{notice_path}.received")
        check.date(notice.effective, f"{notice_path}.effective")
        check.choice(notice.kind, NOTICE_KINDS, f"{notice_path}.kind")
        check.text(notice.source_ref, SOURCE_REF_MAX, f"{notice_path}.source_ref")
    for index, bonus in enumerate(contract.bonuses):
        _check_bonus(check, contract, bonus, f"{path}.bonuses[{index}]")
    _check_billing(check, contract, path)
    seen: set[date] = set()
    for index, advance in enumerate(contract.advances):
        advance_path = f"{path}.advances[{index}]"
        _check_advance(check, contract, advance, advance_path)
        if advance.valid_from in seen:
            check.add(ERR_DUPLICATE_DATE, f"{advance_path}.valid_from")
        seen.add(advance.valid_from)


def _check_billing(check: _Checker, contract: Contract, path: str) -> None:
    """Billing period fields (DAT-16).

    `billing_first_end` may lie after the contract end: the last period ends
    at the contract end anyway, and setting an end must not fail on it.
    """
    check.date(contract.billing_first_end, f"{path}.billing_first_end")
    if (
        contract.billing_first_end is not None
        and contract.billing_first_end < contract.start
    ):
        check.add(ERR_END_BEFORE_START, f"{path}.billing_first_end")
    if not BILLING_MONTHS_MIN <= contract.billing_months <= BILLING_MONTHS_MAX:
        check.add(ERR_INVALID_VALUE, f"{path}.billing_months")


def _check_advance(
    check: _Checker, contract: Contract, advance: Advance, path: str
) -> None:
    """Fields of an advance payment entry (DAT-15).

    `valid_from` on or after the contract start; `in_arrears` a boolean. An
    entry after the contract end is accepted and inactive: it has no
    instalments, so setting an end never fails on it (as D-19 for price
    periods).
    """
    check.date(advance.valid_from, f"{path}.valid_from")
    if advance.valid_from < contract.start:
        check.add(ERR_ADVANCE_OUTSIDE_CONTRACT, f"{path}.valid_from")
    if advance.amount <= 0:
        check.add(ERR_NOT_POSITIVE, f"{path}.amount")
    check.decimals(advance.amount, DECIMALS_MAX, f"{path}.amount")
    if advance.interval_months not in ADVANCE_INTERVALS:
        check.add(ERR_INVALID_VALUE, f"{path}.interval_months")
    if not isinstance(advance.in_arrears, bool):
        check.add(ERR_INVALID_VALUE, f"{path}.in_arrears")
    check.text(advance.source_ref, SOURCE_REF_MAX, f"{path}.source_ref")


def check_bill(
    service: Service,
    contract: Contract,
    bill: Bill,
    path: str,
    today: date | None = None,
) -> list[Problem]:
    """The field findings of one bill (DAT-18), without the duplicate check.

    `path` is the bill's path, for example `contracts[0].bills[1]` or
    `bill`. Nothing depends on the billing periods: an unmatched bill is
    valid (D-93). Dates are checked against `today` only when it is given.
    """
    check = _Checker()
    check.date(bill.period_end, f"{path}.period_end")
    if bill.period_end < contract.start:
        check.add(ERR_BILL_OUTSIDE_CONTRACT, f"{path}.period_end")
    if today is not None and bill.period_end >= today:
        check.add(ERR_BILL_PERIOD_NOT_CLOSED, f"{path}.period_end")
    for name in ("billed_from", "billed_to", "issued", "new_advance_from"):
        check.date(getattr(bill, name), f"{path}.{name}")
    if (bill.billed_from is None) != (bill.billed_to is None):
        missing = "billed_to" if bill.billed_to is None else "billed_from"
        check.add(ERR_REQUIRED, f"{path}.{missing}")
    if bill.billed_from is not None and bill.billed_to is not None:
        if bill.billed_to < bill.billed_from:
            check.add(ERR_END_BEFORE_START, f"{path}.billed_to")
        elif (bill.billed_to - bill.billed_from).days > BILL_RANGE_MAX:
            check.add(ERR_RANGE_TOO_LONG, f"{path}.billed_to")
        if today is not None and bill.billed_to >= today:
            check.add(ERR_BILL_PERIOD_NOT_CLOSED, f"{path}.billed_to")
    if bill.consumption is not None:
        if not service.has_unit_prices:
            check.add(ERR_INVALID_VALUE, f"{path}.consumption")
        elif bill.consumption < 0:
            check.add(ERR_NEGATIVE, f"{path}.consumption")
        check.decimals(bill.consumption, DECIMALS_MAX, f"{path}.consumption")
    if bill.consumption_unit is not None and (
        bill.consumption_unit not in BILL_UNITS
        or service.category != CATEGORY_GAS
        or service.gas_unit != GAS_UNIT_M3
    ):
        check.add(ERR_INVALID_VALUE, f"{path}.consumption_unit")
    for name in ("total", "credits", "advances"):
        value = getattr(bill, name)
        if value is None:
            continue
        if value < 0:
            check.add(ERR_NEGATIVE, f"{path}.{name}")
        check.decimals(value, DECIMALS_MAX, f"{path}.{name}")
    if bill.balance is not None:
        check.decimals(bill.balance, DECIMALS_MAX, f"{path}.balance")
    if bill.new_advance is not None:
        if bill.new_advance <= 0:
            check.add(ERR_NOT_POSITIVE, f"{path}.new_advance")
        check.decimals(bill.new_advance, DECIMALS_MAX, f"{path}.new_advance")
    if (bill.new_advance is None) != (bill.new_advance_from is None):
        missing = "new_advance" if bill.new_advance is None else "new_advance_from"
        check.add(ERR_REQUIRED, f"{path}.{missing}")
    if bill.new_advance_from is not None and bill.new_advance_from <= bill.period_end:
        check.add(ERR_END_BEFORE_START, f"{path}.new_advance_from")
    check.text(bill.source_ref, SOURCE_REF_MAX, f"{path}.source_ref")
    return check.problems


def _check_bonus(check: _Checker, contract: Contract, bonus: Bonus, path: str) -> None:
    """Fields of a bonus (DAT-14); it may lie after the contract end."""
    check.text(bonus.label, LABEL_MAX, f"{path}.label", required=True)
    if bonus.amount <= 0:
        check.add(ERR_NOT_POSITIVE, f"{path}.amount")
    check.decimals(bonus.amount, DECIMALS_MAX, f"{path}.amount")
    check.date(bonus.expected, f"{path}.expected")
    check.date(bonus.received, f"{path}.received")
    if bonus.expected < contract.start:
        check.add(ERR_BONUS_BEFORE_CONTRACT, f"{path}.expected")
    if (
        bonus.received is not None
        and bonus.expected.toordinal() - bonus.received.toordinal()
        > BONUS_EARLY_DAYS_MAX
    ):
        # Paid early is allowed, a typo of the year is not.
        check.add(ERR_RECEIVED_TOO_EARLY, f"{path}.received")
    check.text(bonus.source_ref, SOURCE_REF_MAX, f"{path}.source_ref")


def _check_renewal(check: _Checker, contract: Contract, path: str) -> None:
    """Term and renewal rules of DAT-06 (D-25)."""
    if contract.renewal not in RENEWALS:
        check.add(ERR_INVALID_VALUE, f"{path}.renewal")
        return
    if contract.minimum_term is not None and contract.first_term_end is not None:
        check.add(ERR_TERM_CONFLICT, f"{path}.first_term_end")
    if contract.minimum_term is not None and contract.minimum_term < 1:
        check.add(ERR_NOT_POSITIVE, f"{path}.minimum_term")
    if contract.first_term_end is not None and contract.first_term_end < contract.start:
        check.add(ERR_END_BEFORE_START, f"{path}.first_term_end")
    if (
        contract.renewal in (RENEWAL_FIXED, RENEWAL_NONE)
        and not has_term(contract)
        and contract.end is None
    ):
        check.add(ERR_TERM_REQUIRED, f"{path}.minimum_term")
    if contract.renewal == RENEWAL_FIXED:
        if contract.renewal_months is None:
            check.add(ERR_RENEWAL_MONTHS_REQUIRED, f"{path}.renewal_months")
        elif contract.renewal_months < 1:
            check.add(ERR_NOT_POSITIVE, f"{path}.renewal_months")
    needs_notice = contract.renewal == RENEWAL_FIXED or (
        contract.renewal == RENEWAL_INDEFINITE and has_term(contract)
    )
    if needs_notice and contract.notice_period is None:
        check.add(ERR_NOTICE_PERIOD_REQUIRED, f"{path}.notice_period")
    check.duration(contract.notice_period, f"{path}.notice_period", 0)
    check.duration(contract.renewal_notice, f"{path}.renewal_notice", 0)


def _check_period(
    check: _Checker,
    service: Service,
    contract: Contract,
    period: PricePeriod,
    path: str,
) -> None:
    check.date(period.valid_from, f"{path}.valid_from")
    check.date(period.valid_to, f"{path}.valid_to")
    check.text(period.source_ref, SOURCE_REF_MAX, f"{path}.source_ref")
    if period.valid_from < contract.start:
        check.add(ERR_PERIOD_BEFORE_CONTRACT, f"{path}.valid_from")
    if period.valid_to is not None and period.valid_to < period.valid_from:
        check.add(ERR_END_BEFORE_START, f"{path}.valid_to")
    if not period.components:
        check.add(ERR_COMPONENTS_REQUIRED, f"{path}.components")
    for index, component in enumerate(period.components):
        component_path = f"{path}.components[{index}]"
        if component.kind not in COMPONENT_KINDS:
            check.add(ERR_INVALID_VALUE, f"{component_path}.kind")
            continue
        if component.kind == KIND_UNIT_PRICE:
            if not service.has_unit_prices:
                check.add(ERR_UNIT_PRICE_NOT_ALLOWED, f"{component_path}.kind")
            if component.basis != BASIS_PER_UNIT:
                check.add(ERR_BASIS_INVALID, f"{component_path}.basis")
        elif component.basis not in FIXED_BASES:
            check.add(ERR_BASIS_INVALID, f"{component_path}.basis")
        if component.kind == KIND_GRID_REDUCTION and component.net >= 0:
            check.add(ERR_GRID_REDUCTION_NOT_NEGATIVE, f"{component_path}.net")
        check.decimals(component.net, STORED_DECIMALS_MAX, f"{component_path}.net")
        check.text(component.label, LABEL_MAX, f"{component_path}.label")


def _check_ids(check: _Checker, service: Service) -> None:
    """IDs and keys are unique within the service; short IDs per contract."""
    seen_contracts: set[str] = set()
    seen_keys: set[str] = set()
    seen_periods: set[str] = set()
    seen_notices: set[str] = set()
    seen_bonuses: set[str] = set()
    seen_advances: set[str] = set()
    seen_bills: set[str] = set()
    for index, contract in enumerate(service.contracts):
        path = f"contracts[{index}]"
        if contract.contract_id in seen_contracts:
            check.add(ERR_DUPLICATE_ID, f"{path}.contract_id")
        seen_contracts.add(contract.contract_id)
        if contract.contract_key in seen_keys:
            check.add(ERR_DUPLICATE_ID, f"{path}.contract_key")
        elif not contract.contract_key or "." in contract.contract_key:
            # The key is the first part of every deadline key (DLN-03).
            check.add(ERR_INVALID_VALUE, f"{path}.contract_key")
        seen_keys.add(contract.contract_key)
        for p_index, period in enumerate(contract.price_periods):
            if period.period_id in seen_periods:
                check.add(
                    ERR_DUPLICATE_ID, f"{path}.price_periods[{p_index}].period_id"
                )
            seen_periods.add(period.period_id)
        for n_index, notice in enumerate(contract.notices):
            if notice.notice_id in seen_notices:
                check.add(ERR_DUPLICATE_ID, f"{path}.notices[{n_index}].notice_id")
            seen_notices.add(notice.notice_id)
        for b_index, bonus in enumerate(contract.bonuses):
            if bonus.bonus_id in seen_bonuses:
                check.add(ERR_DUPLICATE_ID, f"{path}.bonuses[{b_index}].bonus_id")
            seen_bonuses.add(bonus.bonus_id)
        for a_index, advance in enumerate(contract.advances):
            if advance.advance_id in seen_advances:
                check.add(ERR_DUPLICATE_ID, f"{path}.advances[{a_index}].advance_id")
            seen_advances.add(advance.advance_id)
        for b_index, bill in enumerate(contract.bills):
            if bill.bill_id in seen_bills:
                check.add(ERR_DUPLICATE_ID, f"{path}.bills[{b_index}].bill_id")
            seen_bills.add(bill.bill_id)


def _check_relations(check: _Checker, service: Service) -> None:
    """Overlaps and tax and conversion coverage (DAT-06, DAT-08, DAT-12)."""
    index_of = {id(contract): i for i, contract in enumerate(service.contracts)}
    previous: Contract | None = None
    for contract in sorted_contracts(service):
        if previous is not None:
            last = contract_last_day(previous)
            if last is None or contract.start <= last:
                check.add(
                    ERR_CONTRACT_OVERLAP, f"contracts[{index_of[id(contract)]}].start"
                )
        previous = contract
    for contract in service.contracts:
        path = f"contracts[{index_of[id(contract)]}]"
        period_index = {id(p): i for i, p in enumerate(contract.price_periods)}
        spans = period_spans(contract)
        for before, after in zip(spans, spans[1:], strict=False):
            if before.first == after.first or (
                before.period.valid_to is not None
                and before.period.valid_to >= after.first
            ):
                index = period_index[id(after.period)]
                check.add(
                    ERR_PERIOD_OVERLAP, f"{path}.price_periods[{index}].valid_from"
                )
        for span in spans:
            if not span.active:
                continue
            index = period_index[id(span.period)]
            period_path = f"{path}.price_periods[{index}].valid_from"
            components = span.period.components
            if any(c.taxed for c in components) and not any(
                tax.valid_from <= span.first for tax in service.tax_periods
            ):
                check.add(ERR_NO_TAX_PERIOD, period_path)
            if (
                service.category == CATEGORY_GAS
                and service.gas_unit == GAS_UNIT_M3
                and any(c.kind == KIND_UNIT_PRICE for c in components)
                and not any(
                    conv.valid_from <= span.first for conv in service.conversion_periods
                )
            ):
                check.add(ERR_NO_CONVERSION_PERIOD, period_path)


# --- Gaps accepted with a repair issue (DAT-12, IFC-07) -------------------------------


@dataclass(frozen=True, slots=True)
class Gap:
    """Days without an active price period inside a contract (`period_gap`),
    or between two contracts of a service with a price entity
    (`contract_gap`, `contract_id` of the later contract). `last` is None
    for a trailing gap of an open-ended contract.
    """

    kind: str
    contract_id: str
    first: date
    last: date | None


def find_gaps(service: Service) -> list[Gap]:
    """Gaps of a valid service, ordered by contract start and date."""
    gaps: list[Gap] = []
    contracts = sorted_contracts(service)
    for contract in contracts:
        cursor: date | None = contract.start
        end = contract_last_day(contract)
        for span in period_spans(contract):
            if not span.active or cursor is None:
                continue
            if span.first > cursor:
                gaps.append(
                    Gap(
                        GAP_PERIOD,
                        contract.contract_id,
                        cursor,
                        _day_before(span.first),
                    )
                )
            cursor = None if span.last is None else max(cursor, _day_after(span.last))
        if cursor is not None and (end is None or cursor <= end):
            gaps.append(Gap(GAP_PERIOD, contract.contract_id, cursor, end))
    if service.has_price_entity:
        for before, after in zip(contracts, contracts[1:], strict=False):
            last = contract_last_day(before)
            if last is not None and after.start > _day_after(last):
                gaps.append(
                    Gap(
                        GAP_CONTRACT,
                        after.contract_id,
                        _day_after(last),
                        _day_before(after.start),
                    )
                )
    return gaps


def _day_before(day: date) -> date:
    return date.fromordinal(day.toordinal() - 1)


def _day_after(day: date) -> date:
    return date.fromordinal(day.toordinal() + 1)
