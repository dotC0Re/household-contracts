"""Offer comparison (DAT-17, CAL-19 to CAL-21, DLN-10).

An offer is typed in the panel and compared with the service's current
contract, continued at its stored prices, on the household's own consumption.
Nothing here is stored or cached [F-52]. Amounts are exact `Fraction`s
(CAL-01) and floats only in the response; nothing here logs (SEC-10).

The offer is read into a `Contract` with one price period from its start and
its bonuses, inside a stand-in service with the real service's master data,
tax periods and conversion periods. That contract is validated with the
checks of DAT-12 (`check_service`), its gross entries are converted as the
flows do (CFG-04, D-52), and it is returned in the export format for the
follow-up contract of CFG-18 [D-78].
"""

from __future__ import annotations

from collections.abc import Iterable, Mapping, Sequence
from dataclasses import dataclass, field
from datetime import date, timedelta
from decimal import Decimal
from fractions import Fraction
from typing import Any, Final

from .calculator import (
    ONE_DAY,
    CalculationError,
    PeriodSpan,
    add_duration,
    add_months,
    component_day_net,
    conversion_factor_on,
    gross,
    has_term,
    last_notice_day,
    period_spans,
    renewal_notice,
    tax_rate_on,
    term_end,
)
from .domain_const import (
    CATEGORY_ELECTRICITY,
    CATEGORY_GAS,
    CATEGORY_HEAT,
    CATEGORY_INSURANCE,
    CATEGORY_INTERNET,
    CATEGORY_MOBILE,
    CATEGORY_OTHER,
    DEADLINE_SPECIAL_CANCEL_BY,
    ERR_NO_TAX_PERIOD,
    ERR_NOT_POSITIVE,
    ERR_REQUIRED,
    ERR_TERM_REQUIRED,
    GAS_UNIT_M3,
    KIND_UNIT_PRICE,
    RENEWAL_FIXED,
    RENEWAL_INDEFINITE,
    RENEWAL_NONE,
    UNIT_MONTHS,
)
from .flow_forms import EntryError, entered_decimal, gross_of, gross_to_net, show
from .forecast import (
    PROJECTION_AVERAGE,
    PROJECTION_FIXED_ONLY,
    PROJECTION_PREVIOUS_YEAR,
    PROJECTION_UNAVAILABLE,
    SOURCES,
    average_daily,
    counterpart_days,
)
from .model import (
    Bonus,
    Component,
    Contract,
    Duration,
    PricePeriod,
    Problem,
    Service,
    _bool,
    _date,
    _int,
    _list,
    _mapping,
    _str,
    check_service,
)

# PAR-17: months over which the cumulative saving is followed, at least T.
OFFER_HORIZON_MONTHS: Final = 36
# PAR-18: the most months of a minimum term, a guarantee, a bonus and of the
# start ahead of today.
OFFER_MONTHS_MAX: Final = 60
# PAR-19: the most bonuses of one offer.
OFFER_BONUSES_MAX: Final = 10
# The first comparison year and the shortest term (CAL-21).
YEAR_MONTHS: Final = 12

# Categories an offer can be compared for (DAT-17): water cannot be switched
# and feed-in is income.
OFFER_CATEGORIES: Final = frozenset(
    {
        CATEGORY_ELECTRICITY,
        CATEGORY_GAS,
        CATEGORY_HEAT,
        CATEGORY_INTERNET,
        CATEGORY_MOBILE,
        CATEGORY_INSURANCE,
        CATEGORY_OTHER,
    }
)

# Values of `basis.source` (CAL-19): the CAL-13 values and a typed consumption.
BASIS_TYPED: Final = "typed"

# Error codes of IFC-20 beyond the common ones, and finding codes of DAT-17;
# all are translation keys (`exceptions`).
ERR_OFFER_NOT_POSSIBLE: Final = "offer_not_possible"
ERR_METER_UNREADABLE: Final = "meter_unreadable"
ERR_SCALE_NOT_POSSIBLE: Final = "scale_not_possible"
ERR_CALCULATION_FAILED: Final = "calculation_failed"
ERR_OFFER_START: Final = "offer_start_out_of_range"
ERR_OFFER_MONTHS: Final = "offer_months_out_of_range"
ERR_OFFER_BONUSES: Final = "offer_too_many_bonuses"

OFFER = "offer"
_CONTRACT_ID = "offer"
_PERIOD_ID = "offer-period"


class ScaleError(ValueError):
    """The profile's total is not positive, so Q cannot be distributed."""


# --- Reading the offer (DAT-17) -------------------------------------------------------


@dataclass(slots=True)
class OfferEntry:
    """The typed fields of an offer, read but not yet checked.

    Raw components and bonuses are kept: their amounts are converted once
    the start, and with it the tax rate, is known.
    """

    supplier: str | None
    tariff: str | None
    start: date | None
    components: list[Any]
    minimum_term: int
    notice_period: Duration | None
    renewal: str
    renewal_notice: Duration | None
    renewal_months: int | None
    guarantee_type: str | None
    guarantee_months: int
    bonuses: list[Any]


def read_offer(value: Any) -> OfferEntry:
    """Read the offer mapping; raise `DataError` for a malformed field.

    As in `import_history`, a wrong type or an unparsable date stops reading,
    and only that finding is reported (IFC-16).
    """
    data = _mapping(value, OFFER)
    return OfferEntry(
        supplier=_str(data, "supplier", OFFER),
        tariff=_str(data, "tariff", OFFER),
        start=_date(data, "start", OFFER),
        components=_list(data, "components", OFFER),
        minimum_term=_int(data, "minimum_term", OFFER) or 0,
        notice_period=Duration.from_value(
            data.get("notice_period"), f"{OFFER}.notice_period"
        ),
        renewal=_str(data, "renewal", OFFER) or RENEWAL_INDEFINITE,
        renewal_notice=Duration.from_value(
            data.get("renewal_notice"), f"{OFFER}.renewal_notice"
        ),
        renewal_months=_int(data, "renewal_months", OFFER),
        guarantee_type=_str(data, "guarantee_type", OFFER),
        guarantee_months=_int(data, "guarantee_months", OFFER) or 0,
        bonuses=_list(data, "bonuses", OFFER),
    )


def read_consumption(value: Any) -> tuple[Fraction | None, list[Problem]]:
    """The typed annual consumption Q of CAL-19 (> 0), or None if not given."""
    if value is None:
        return None, []
    try:
        number = entered_decimal(value, "consumption")
    except EntryError as err:
        return None, [Problem(err.code, "consumption")]
    if number <= 0:
        return None, [Problem(ERR_NOT_POSITIVE, "consumption")]
    return Fraction(number), []


@dataclass(slots=True)
class Offer:
    """A checked offer as a contract, with the components as typed.

    `typed` holds per component the `gross` shown and whether it was entered
    gross (`includes_tax`), for the follow-up contract of CFG-18.
    """

    contract: Contract
    typed: list[tuple[str | None, bool]] = field(default_factory=list)

    @property
    def start(self) -> date:
        """The offer start S."""
        return self.contract.start

    @property
    def period(self) -> PricePeriod:
        """The one price period of the offer."""
        return self.contract.price_periods[0]


def _months_in_range(value: int, path: str, problems: list[Problem]) -> None:
    if not 0 <= value <= OFFER_MONTHS_MAX:
        problems.append(Problem(ERR_OFFER_MONTHS, path))


def _component(
    raw: Any, index: int, rate: Decimal | None
) -> tuple[Component, tuple[str | None, bool], list[Problem]]:
    """One component with its net; a failed amount gets a stand-in net.

    With `includes_tax` true the amount is `gross`, converted with the tax
    rate on the offer start, rounded half-even to 10 places (CFG-04, D-52);
    otherwise it is `net`. Amounts take at most PAR-10 decimal places.
    """
    path = f"{OFFER}.components[{index}]"
    data = _mapping(raw, path)
    taxed = _bool(data, "taxed", path)
    includes_tax = _bool(data, "includes_tax", path) is True
    component = Component(
        kind=_str(data, "kind", path) or "",
        net=Decimal(0),
        basis=_str(data, "basis", path) or "",
        taxed=True if taxed is None else taxed,
        label=_str(data, "label", path),
    )
    name = "gross" if includes_tax else "net"
    problems: list[Problem] = []
    entered = data.get(name)
    value: Decimal | None = None
    if entered is None:
        problems.append(Problem(ERR_REQUIRED, f"{path}.{name}"))
    else:
        try:
            value = entered_decimal(entered, name)
        except EntryError as err:
            problems.append(Problem(err.code, f"{path}.{name}"))
    if value is not None and component.taxed and rate is None:
        # A taxed amount needs a tax period on the start (as gross entry in
        # the flows); the check of the stand-in service is dropped for it.
        problems.append(Problem(ERR_NO_TAX_PERIOD, f"{path}.{name}"))
        value = None
    shown: str | None = None
    if value is not None:
        if not includes_tax:
            component.net = value
            found = gross_of(value, component.taxed, rate)
            shown = None if found is None else show(found)
        else:
            shown = show(value)
            component.net = (
                gross_to_net(value, rate)
                if component.taxed and rate is not None
                else value
            )
    return component, (shown, includes_tax), problems


def _bonus(raw: Any, index: int, start: date) -> tuple[Bonus, list[Problem]]:
    """A bonus expected on start + `after_months` months (CAL-06)."""
    path = f"{OFFER}.bonuses[{index}]"
    data = _mapping(raw, path)
    after = _int(data, "after_months", path) or 0
    problems: list[Problem] = []
    _months_in_range(after, f"{path}.after_months", problems)
    amount = Decimal(1)  # a stand-in for a failed amount
    entered = data.get("amount")
    if entered is None:
        problems.append(Problem(ERR_REQUIRED, f"{path}.amount"))
    else:
        try:
            amount = entered_decimal(entered, "amount")
        except EntryError as err:
            problems.append(Problem(err.code, f"{path}.amount"))
    months = after if 0 <= after <= OFFER_MONTHS_MAX else 0
    bonus = Bonus(
        bonus_id=f"offer-bonus-{index}",
        label=_str(data, "label", path) or "",
        amount=amount,
        expected=add_months(start, months),
    )
    return bonus, problems


def _offer_path(path: str) -> str:
    """The offer field of a finding of the stand-in service."""
    prefix = "contracts[0]."
    if not path.startswith(prefix):
        return OFFER
    rest = path.removeprefix(prefix)
    period = "price_periods[0]."
    if rest.startswith(period + "components"):
        return f"{OFFER}.{rest.removeprefix(period)}"
    if rest.startswith("price_periods"):
        return f"{OFFER}.start"
    if rest.startswith("bonuses[") and rest.endswith(".expected"):
        return f"{OFFER}.{rest.removesuffix('.expected')}.after_months"
    if rest == "guarantee_until":
        return f"{OFFER}.guarantee_months"
    return f"{OFFER}.{rest}"


def build_offer(
    service: Service, entry: OfferEntry, start: date, today: date
) -> tuple[Offer, list[Problem]]:
    """The offer as a contract from `start`, and every finding (DAT-17).

    Raises `DataError` for a malformed component or bonus.
    """
    problems: list[Problem] = []
    if entry.start is not None and not (
        today + ONE_DAY <= entry.start <= add_months(today, OFFER_MONTHS_MAX)
    ):
        problems.append(Problem(ERR_OFFER_START, f"{OFFER}.start"))
    _months_in_range(entry.minimum_term, f"{OFFER}.minimum_term", problems)
    _months_in_range(entry.guarantee_months, f"{OFFER}.guarantee_months", problems)
    if len(entry.bonuses) > OFFER_BONUSES_MAX:
        problems.append(Problem(ERR_OFFER_BONUSES, f"{OFFER}.bonuses"))

    rate = tax_rate_on(service, start)
    components: list[Component] = []
    typed: list[tuple[str | None, bool]] = []
    failed: set[str] = set()
    for index, raw in enumerate(entry.components):
        component, shown, found = _component(raw, index, rate)
        components.append(component)
        typed.append(shown)
        if found:
            failed.add(f"{OFFER}.components[{index}].net")
            problems.extend(found)
    bonuses: list[Bonus] = []
    for index, raw in enumerate(entry.bonuses):
        bonus, found = _bonus(raw, index, start)
        bonuses.append(bonus)
        problems.extend(found)

    term = entry.minimum_term if 0 < entry.minimum_term <= OFFER_MONTHS_MAX else None
    months = entry.guarantee_months
    guarantee_until = (
        add_months(start, months) - ONE_DAY if 0 < months <= OFFER_MONTHS_MAX else None
    )
    contract = Contract(
        contract_id=_CONTRACT_ID,
        contract_key=f"{service.category}_offer",
        supplier=entry.supplier or "",
        tariff=entry.tariff,
        start=start,
        renewal=entry.renewal,
        minimum_term=term,
        notice_period=entry.notice_period or Duration(1, UNIT_MONTHS),
        renewal_notice=entry.renewal_notice,
        renewal_months=entry.renewal_months,
        guarantee_type=entry.guarantee_type,
        guarantee_until=guarantee_until,
        price_periods=[PricePeriod(_PERIOD_ID, start, None, components)],
        bonuses=bonuses,
    )
    stand_in = Service(
        service_id=service.service_id,
        name=service.name,
        category=service.category,
        gas_unit=service.gas_unit,
        tax_periods=service.tax_periods,
        conversion_periods=service.conversion_periods,
        contracts=[contract],
    )
    for problem in check_service(stand_in):
        path = _offer_path(problem.path)
        if problem.code == ERR_NO_TAX_PERIOD or path in failed:
            continue  # reported at the component (see `_component`)
        if problem.code == ERR_TERM_REQUIRED and entry.minimum_term != 0:
            continue  # the term is out of range and reported as such
        problems.append(Problem(problem.code, path))
    return Offer(contract, typed), _unique(problems)


def _unique(problems: Iterable[Problem]) -> list[Problem]:
    seen: set[Problem] = set()
    result = []
    for problem in problems:
        if problem not in seen:
            seen.add(problem)
            result.append(problem)
    return result


def offer_contract(offer: Offer) -> dict[str, Any]:
    """The offer as a contract in the export format, without IDs (CFG-18).

    One price period from the start with the components as typed (`gross`
    with `includes_tax`), and the bonuses with their `expected` dates.
    """
    data = offer.contract.to_dict()
    for key in ("contract_id", "contract_key", "deadline_states"):
        data.pop(key, None)
    for period in data["price_periods"]:
        period.pop("period_id", None)
        for component, (shown, includes_tax) in zip(
            period["components"], offer.typed, strict=True
        ):
            component["gross"] = shown
            component["includes_tax"] = includes_tax
    for bonus in data["bonuses"]:
        bonus.pop("bonus_id", None)
    return data


# --- Switch dates (DLN-10) ------------------------------------------------------------


@dataclass(frozen=True, slots=True)
class _End:
    """An end the current contract can reach and the last day to cancel."""

    end: date | None
    cancel: date | None
    # Ended any day by `renewal_notice` (`indefinite` after E₁ or without M).
    open_ended: bool


def _regular_end(contract: Contract, today: date) -> _End:
    """`next_possible_end` (IFC-01) with its last day to cancel."""
    if contract.end is not None:
        return _End(contract.end, None, False)
    if contract.renewal == RENEWAL_NONE:
        return _End(term_end(contract, 1), None, False)
    if has_term(contract) and contract.notice_period is not None:
        k = 1
        while (end := term_end(contract, k)) is not None:
            cancel = last_notice_day(end, contract.notice_period)
            if cancel >= today:
                return _End(end, cancel, False)
            k += 1
    if contract.renewal == RENEWAL_INDEFINITE:
        notice = renewal_notice(contract)
        end = add_duration(today, notice)
        first = term_end(contract, 1) if has_term(contract) else None
        if first is not None:
            end = max(end, first)
        return _End(end, max(today, last_notice_day(end, notice)), True)
    return _End(None, None, False)


def earliest_start(current: Contract | None, today: date) -> date:
    """The day after the current contract's earliest end, else tomorrow."""
    if current is None:
        return today + ONE_DAY
    end = _regular_end(current, today).end
    return today + ONE_DAY if end is None else end + ONE_DAY


def _end_before(contract: Contract, regular: _End, day: date, today: date) -> _End:
    """The latest end the contract can reach on or before `day`.

    `day` lies after the regular end. An `indefinite` contract can end on
    `day` itself when the renewal notice still reaches it; a `fixed` one at
    its latest term end on or before `day`. Otherwise the regular end.
    """
    if contract.end is not None or regular.end is None:
        return regular
    if contract.renewal == RENEWAL_INDEFINITE:
        notice = renewal_notice(contract)
        cancel = last_notice_day(day, notice)
        if cancel >= today:
            return _End(day, cancel, True)
        return regular
    if contract.renewal == RENEWAL_FIXED and contract.notice_period is not None:
        best = regular
        k = 1
        while (end := term_end(contract, k)) is not None and end <= day:
            cancel = last_notice_day(end, contract.notice_period)
            if cancel >= today and best.end is not None and end >= best.end:
                best = _End(end, cancel, False)
            k += 1
        return best
    return regular


def _special(
    records: Iterable[Mapping[str, Any]], contract: Contract, start: date, today: date
) -> tuple[str, date] | None:
    """An open `special_cancel_by` of the contract reaching an end before S.

    Its end is the day before the later of the notice `effective` and
    tomorrow (IFC-04, DAT-07); an overdue one is no longer open.
    """
    found: list[tuple[date, str]] = []
    for record in records:
        if (
            record.get("kind") != DEADLINE_SPECIAL_CANCEL_BY
            or record.get("contract_key") != contract.contract_key
        ):
            continue
        day = date.fromisoformat(record["date"])
        effective = date.fromisoformat(record["effective"])
        if day < today:
            continue
        if max(effective, today + ONE_DAY) - ONE_DAY < start:
            found.append((day, record["key"]))
    if not found:
        return None
    day, key = min(found)
    return key, day


def switch_dates(
    current: Contract | None,
    offer: Contract,
    start: date,
    today: date,
    records: Iterable[Mapping[str, Any]],
) -> dict[str, Any]:
    """The switch dates of DLN-10 as the response shows them.

    `records` are the listed deadline records of the service (DLN-02).
    All dates are last days for a notice to arrive; no lead days apply.
    """
    first_end = term_end(offer, 1) if has_term(offer) else None
    first_cancel = None
    if first_end is not None and offer.renewal != RENEWAL_NONE:
        first_cancel = (
            None
            if offer.notice_period is None
            else last_notice_day(first_end, offer.notice_period)
        )
    result: dict[str, Any] = {
        "current_end": None,
        "cancelled": False,
        "last_cancel_day": None,
        "earliest_start": (today + ONE_DAY).isoformat(),
        "gap_days": None,
        "overlap_days": None,
        "special_cancellation": None,
        "offer_first_end": None if first_end is None else first_end.isoformat(),
        "offer_first_cancel_by": (
            None if first_cancel is None else first_cancel.isoformat()
        ),
    }
    if current is None:
        return result
    regular = _regular_end(current, today)
    reached = regular
    gap = overlap = 0
    special = None
    if regular.end is not None:
        result["earliest_start"] = (regular.end + ONE_DAY).isoformat()
        if start - ONE_DAY > regular.end:
            reached = _end_before(current, regular, start - ONE_DAY, today)
            gap = (start - (reached.end or regular.end)).days - 1
        elif start <= regular.end:
            special = _special(records, current, start, today)
            if special is None:
                overlap = (regular.end - start).days + 1
    result |= {
        "current_end": None if reached.end is None else reached.end.isoformat(),
        "cancelled": current.end is not None,
        "last_cancel_day": None
        if reached.cancel is None
        else reached.cancel.isoformat(),
        "gap_days": gap,
        "overlap_days": overlap,
        "special_cancellation": (
            None
            if special is None
            else {"key": special[0], "date": special[1].isoformat()}
        ),
    }
    return result


# --- Consumption basis (CAL-19) -------------------------------------------------------


@dataclass(frozen=True, slots=True)
class Basis:
    """The consumption of each comparison day, or None when not compared."""

    source: str
    days: Mapping[date, Fraction] | None
    basis_days: Mapping[str, int]
    scale: Fraction | None
    consumption: Fraction | None


def _profile(
    days: Sequence[date], meter_days: Mapping[date, Fraction], today: date
) -> tuple[dict[date, Fraction], dict[str, int]] | None:
    """Each day's counterpart in the basis window, as CAL-13; None if a day
    has neither its counterpart nor the average of at least 30 days."""
    average = average_daily(meter_days, today)
    counts = {source: 0 for source in SOURCES}
    values: dict[date, Fraction] = {}
    for day in days:
        found = [meter_days.get(d) for d in counterpart_days(day, today)]
        if all(v is not None for v in found):
            values[day] = sum((v for v in found if v is not None), Fraction(0)) / len(
                found
            )
            counts[PROJECTION_PREVIOUS_YEAR] += 1
        elif average is not None:
            values[day] = average[0]
            counts[PROJECTION_AVERAGE] += 1
        else:
            return None
    return values, counts


def consumption_basis(
    service: Service,
    days: Sequence[date],
    first_year: int,
    meter_days: Mapping[date, Fraction] | None,
    typed: Fraction | None,
    today: date,
) -> Basis:
    """The consumption of the comparison days (CAL-19).

    `days` are the comparison days, the first `first_year` of them the first
    year; `meter_days` the meter's consumption per local day of the basis
    window (None without a bound meter). Raises `ScaleError` when a typed
    consumption cannot be distributed on the meter profile.
    """
    zero = {source: 0 for source in SOURCES}
    if not service.has_unit_prices:
        return Basis(PROJECTION_FIXED_ONLY, None, zero, None, None)
    profile = None if meter_days is None else _profile(days, meter_days, today)
    if typed is not None:
        if profile is None:
            per_day = typed / first_year
            values = dict.fromkeys(days, per_day)
            return Basis(BASIS_TYPED, values, zero, None, typed)
        values, counts = profile
        total = sum((values[d] for d in days[:first_year]), Fraction(0))
        if total <= 0:
            raise ScaleError("the profile has no positive consumption")
        scale = typed / total
        values = {d: v * scale for d, v in values.items()}
        return Basis(BASIS_TYPED, values, counts, scale, typed)
    if meter_days is None:
        return Basis(PROJECTION_FIXED_ONLY, None, zero, None, None)
    if profile is None:
        return Basis(PROJECTION_UNAVAILABLE, None, zero, None, None)
    values, counts = profile
    source = (
        PROJECTION_AVERAGE if counts[PROJECTION_AVERAGE] else PROJECTION_PREVIOUS_YEAR
    )
    consumption = sum((values[d] for d in days[:first_year]), Fraction(0))
    return Basis(source, values, counts, None, consumption)


# --- Costs (CAL-20) -------------------------------------------------------------------


def _taxed(net: Fraction, taxed: bool, rate: Decimal | None) -> Fraction:
    if not taxed:
        return net
    if rate is None:
        raise CalculationError("taxed component on a day without a tax period")
    return gross(net, rate)


@dataclass(slots=True)
class _Side:
    """The exact costs of one side per month and its day counts."""

    fixed: list[Fraction]
    consumption: list[Fraction]
    days_without_price: int = 0
    assumed_days: int = 0
    days_beyond_guarantee: int = 0

    @classmethod
    def empty(cls, months: int) -> _Side:
        return cls([Fraction(0)] * months, [Fraction(0)] * months)

    def total(self, month: int) -> Fraction:
        return self.fixed[month] + self.consumption[month]

    def sums(self, months: int) -> tuple[Fraction, Fraction]:
        return sum(self.fixed[:months], Fraction(0)), sum(
            self.consumption[:months], Fraction(0)
        )


def _day_costs(
    service: Service, period: PricePeriod, day: date, consumption: Fraction | None
) -> tuple[Fraction, Fraction, bool]:
    """Fixed and consumption costs of a day with `period`, and whether priced.

    A day whose tax rate or gas factor is missing costs nothing; a day
    without a `unit_price` component has no consumption costs (CAL-04).
    `consumption` is None where consumption costs are not compared.
    """
    rate = tax_rate_on(service, day)
    try:
        fixed = sum(
            (
                _taxed(component_day_net(c, day), c.taxed, rate)
                for c in period.components
                if c.kind != KIND_UNIT_PRICE
            ),
            Fraction(0),
        )
        if consumption is None:
            return fixed, Fraction(0), True
        units = [c for c in period.components if c.kind == KIND_UNIT_PRICE]
        if not units:
            return fixed, Fraction(0), False
        price = sum(
            (_taxed(Fraction(c.net), c.taxed, rate) for c in units), Fraction(0)
        )
        if service.gas_unit == GAS_UNIT_M3:
            factor = conversion_factor_on(service, day)
            if factor is None:
                raise CalculationError("gas in m³ on a day without a conversion period")
            price *= factor
    except CalculationError:
        return Fraction(0), Fraction(0), False
    return fixed, consumption * price, True


def _continued(
    spans: Sequence[PeriodSpan], day: date
) -> tuple[PricePeriod | None, bool]:
    """The active period stored for `day`, else the last one before it,
    continued unchanged (assumed) [D-75]."""
    earlier = None
    for span in spans:
        if span.covers(day):
            return span.period, False
        if span.first <= day and (earlier is None or span.first > earlier.first):
            earlier = span
    return (None, False) if earlier is None else (earlier.period, True)


# --- Comparison (CAL-21) --------------------------------------------------------------


def _num(value: Fraction | None) -> float | None:
    return None if value is None else float(value)


def _month_ref(start: date, month: int | None) -> dict[str, Any] | None:
    if month is None:
        return None
    return {
        "month": month,
        "last": (add_months(start, month) - ONE_DAY).isoformat(),
    }


def _break_even(cumulative: Sequence[Fraction]) -> tuple[int | None, int | None]:
    """`break_even` and `advantage_ends` as month numbers (CAL-21)."""
    last_negative = max(
        (i for i, value in enumerate(cumulative) if value < 0), default=-1
    )
    last_positive = max(
        (i for i, value in enumerate(cumulative) if value >= 0), default=-1
    )
    count = len(cumulative)
    break_even = None if last_negative == count - 1 else last_negative + 2
    ends = None
    if 0 <= last_positive < count - 1:
        ends = last_positive + 2
    return break_even, ends


def _side_record(side: _Side, compared: bool, term: int) -> dict[str, Any]:
    fixed, consumption = side.sums(YEAR_MONTHS)
    term_fixed, term_consumption = side.sums(term)
    return {
        "fixed": float(fixed),
        "consumption_costs": float(consumption) if compared else None,
        "total": float(fixed + consumption),
        "term_total": float(term_fixed + term_consumption),
        "days_without_price": side.days_without_price,
        "days_beyond_guarantee": side.days_beyond_guarantee,
    }


def compare(
    service: Service,
    current: Contract | None,
    offer: Offer,
    today: date,
    meter_days: Mapping[date, Fraction] | None,
    typed: Fraction | None,
    records: Sequence[Mapping[str, Any]],
) -> dict[str, Any]:
    """The comparison of an offer with the current contract (CAL-19 to CAL-21).

    `current` is the contract in force today, or None; `meter_days` the
    meter's consumption per local day of the basis window (None without a
    bound meter); `typed` the annual consumption Q, or None; `records` the
    service's listed deadline records (DLN-10). Raises `ScaleError` and
    `CalculationError`.
    """
    start = offer.start
    contract = offer.contract
    term = max(contract.minimum_term or 0, YEAR_MONTHS)
    horizon = max(OFFER_HORIZON_MONTHS, term)
    bounds = [add_months(start, m) for m in range(horizon + 1)]
    days: list[date] = []
    day = start
    while day < bounds[-1]:
        days.append(day)
        day += ONE_DAY
    first_year = (bounds[YEAR_MONTHS] - start).days
    basis = consumption_basis(service, days, first_year, meter_days, typed, today)
    compared = basis.days is not None

    offer_side = _Side.empty(horizon)
    current_side = None if current is None else _Side.empty(horizon)
    spans = (
        []
        if current is None
        else [span for span in period_spans(current) if span.active]
    )
    month = 0
    for day in days:
        while day >= bounds[month + 1]:
            month += 1
        consumption = None if basis.days is None else basis.days[day]
        fixed, cost, priced = _day_costs(service, offer.period, day, consumption)
        offer_side.fixed[month] += fixed
        offer_side.consumption[month] += cost
        offer_side.days_without_price += not priced
        if contract.guarantee_until is None or day > contract.guarantee_until:
            offer_side.days_beyond_guarantee += 1
        if current is None or current_side is None:
            continue
        period, assumed = _continued(spans, day)
        if period is None:
            current_side.days_without_price += 1
        else:
            fixed, cost, priced = _day_costs(service, period, day, consumption)
            current_side.fixed[month] += fixed
            current_side.consumption[month] += cost
            current_side.days_without_price += not priced
            current_side.assumed_days += assumed
        if current.guarantee_until is None or day > current.guarantee_until:
            current_side.days_beyond_guarantee += 1

    bonuses = sorted(contract.bonuses, key=lambda b: (b.expected, b.bonus_id))
    bonus_months = [Fraction(0)] * horizon
    for bonus in bonuses:
        for index in range(horizon):
            if bounds[index] <= bonus.expected < bounds[index + 1]:
                bonus_months[index] += Fraction(bonus.amount)
    bonuses_in_term = sum(bonus_months[:term], Fraction(0))

    months: list[dict[str, Any]] = []
    cumulative: list[Fraction] = []
    running = Fraction(0)
    for index in range(horizon):
        offer_total = offer_side.total(index)
        record: dict[str, Any] = {
            "month": index + 1,
            "first": bounds[index].isoformat(),
            "last": (bounds[index + 1] - ONE_DAY).isoformat(),
            "current": None,
            "offer": float(offer_total),
            "bonuses": float(bonus_months[index]),
            "saving": None,
            "cumulative": None,
        }
        if current_side is not None:
            current_total = current_side.total(index)
            saving = current_total - offer_total + bonus_months[index]
            running += saving
            cumulative.append(running)
            record |= {
                "current": float(current_total),
                "saving": float(saving),
                "cumulative": float(running),
            }
        months.append(record)

    offer_record = _side_record(offer_side, compared, term)
    current_record = None
    saving_per_year = saving_over_term = None
    break_even = ends = None
    if current is not None and current_side is not None:
        current_record = {
            "contract_key": current.contract_key,
            "supplier": current.supplier,
            "tariff": current.tariff,
            **_side_record(current_side, compared, term),
            "assumed_prices": current_side.assumed_days > 0,
            "assumed_days": current_side.assumed_days,
            "guarantee_until": (
                None
                if current.guarantee_until is None
                else current.guarantee_until.isoformat()
            ),
        }
        year = sum(
            (current_side.total(i) - offer_side.total(i) for i in range(YEAR_MONTHS)),
            Fraction(0),
        )
        saving_per_year = year
        saving_over_term = (
            sum(
                (current_side.total(i) - offer_side.total(i) for i in range(term)),
                Fraction(0),
            )
            + bonuses_in_term
        )
        break_even, ends = _break_even(cumulative)
    offer_record |= {
        "bonuses": [
            {
                "label": b.label,
                "amount": float(b.amount),
                "expected": b.expected.isoformat(),
            }
            for b in bonuses
        ],
        "guarantee_until": (
            None
            if contract.guarantee_until is None
            else contract.guarantee_until.isoformat()
        ),
    }
    incomplete = (
        offer_side.days_without_price > 0
        or (current_side is not None and current_side.days_without_price > 0)
        or (
            service.has_unit_prices
            and basis.source in (PROJECTION_FIXED_ONLY, PROJECTION_UNAVAILABLE)
        )
    )
    return {
        "start": start.isoformat(),
        "first_year": {
            "first": start.isoformat(),
            "last": (bounds[YEAR_MONTHS] - ONE_DAY).isoformat(),
        },
        "term_months": term,
        "horizon_months": horizon,
        "basis": {
            "source": basis.source,
            "consumption": _num(basis.consumption),
            "basis_days": dict(basis.basis_days),
            "scale": _num(basis.scale),
        },
        "current": current_record,
        "offer": offer_record,
        "saving_per_year": _num(saving_per_year),
        "bonuses_in_term": float(bonuses_in_term),
        "saving_over_term": _num(saving_over_term),
        "break_even": _month_ref(start, break_even),
        "advantage_ends": _month_ref(start, ends),
        "complete": not incomplete,
        "months": months,
        "switch": switch_dates(current, contract, start, today, records),
        "contract": offer_contract(offer),
    }


def basis_read_window(today: date) -> tuple[date, date]:
    """The meter days a comparison reads: counterparts lie at most 366 days
    back (CAL-13), the average uses the 365 days ending yesterday."""
    return today - timedelta(days=366), today - ONE_DAY
