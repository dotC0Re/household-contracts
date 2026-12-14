"""Comparing an offer with the current contract (CAL-19 to CAL-21).

The current contract is continued at its stored prices, on the household's
own consumption. The comparison is computed as exact `Fraction`s per month
and only then turned into the response with floats; nothing here
logs.

Spec: CAL-01, SEC-10.
"""

from __future__ import annotations

from collections.abc import Mapping, Sequence
from dataclasses import dataclass
from datetime import date, timedelta
from fractions import Fraction
from typing import Any

from ..constants import (
    YEAR_MONTHS,
)
from ..dates import ONE_DAY, add_months
from ..errors import (
    CalculationError,
    ScaleError,
)
from ..forecast import (
    PROJECTION_AVERAGE,
    PROJECTION_FIXED_ONLY,
    PROJECTION_PREVIOUS_YEAR,
    PROJECTION_UNAVAILABLE,
    SOURCES,
    average_daily,
    day_consumption,
)
from ..model.entities import (
    Bonus,
    Contract,
    PricePeriod,
    Service,
)
from ..pricing import (
    gas_factor,
    has_unit_price,
    period_daily_fixed,
    period_unit_gross,
    tax_rate_on,
)
from ..terms import PeriodSpan, period_spans
from .input import BASIS_TYPED, OFFER_HORIZON_MONTHS, Offer, offer_contract
from .switch import switch_dates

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
        found = day_consumption(meter_days, day, today, average)
        if found is None:
            return None
        values[day], source = found
        counts[source] += 1
    return values, counts


def consumption_basis(
    service: Service,
    days: Sequence[date],
    first_year: int,
    meter_days: Mapping[date, Fraction] | None,
    typed: Fraction | None,
    today: date,
) -> Basis:
    """The consumption of the comparison days.

    `days` are the comparison days, the first `first_year` of them the first
    year; `meter_days` the meter's consumption per local day of the basis
    window (None without a bound meter). Raises `ScaleError` when a typed
    consumption cannot be distributed on the meter profile.

    Spec: CAL-19.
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
    without a `unit_price` component has no consumption costs.
    `consumption` is None where consumption costs are not compared.

    Spec: CAL-04.
    """
    rate = tax_rate_on(service, day)
    try:
        fixed = period_daily_fixed(period, day, rate)
        if consumption is None:
            return fixed, Fraction(0), True
        if not has_unit_price(period):
            return fixed, Fraction(0), False
        price = period_unit_gross(period, rate, gas_factor(service, day))
    except CalculationError:
        return Fraction(0), Fraction(0), False
    return fixed, consumption * price, True


def _continued(
    spans: Sequence[PeriodSpan], day: date
) -> tuple[PricePeriod | None, bool]:
    """The active period stored for `day`, else the last one before it,
    continued unchanged (assumed).

    Spec: D-75.
    """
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
    """`break_even` and `advantage_ends` as month numbers. Spec: CAL-21."""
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


@dataclass(frozen=True, slots=True)
class _Horizon:
    """The months compared: `bounds[m]` is the first day of month m + 1."""

    start: date
    term: int
    months: int
    bounds: list[date]
    days: list[date]

    @classmethod
    def of(cls, offer: Offer) -> _Horizon:
        """At least a year and the offer's minimum term, at least PAR-17."""
        start = offer.start
        term = max(offer.contract.minimum_term or 0, YEAR_MONTHS)
        months = max(OFFER_HORIZON_MONTHS, term)
        bounds = [add_months(start, m) for m in range(months + 1)]
        days: list[date] = []
        day = start
        while day < bounds[-1]:
            days.append(day)
            day += ONE_DAY
        return cls(start, term, months, bounds, days)

    def last(self, month: int) -> date:
        """The last day of the month with index `month`."""
        return self.bounds[month + 1] - ONE_DAY


def _sides(
    service: Service,
    current: Contract | None,
    offer: Offer,
    horizon: _Horizon,
    basis: Basis,
) -> tuple[_Side, _Side | None]:
    """The costs of the offer and of the current contract per month. Spec: CAL-20."""
    contract = offer.contract
    offer_side = _Side.empty(horizon.months)
    current_side = None if current is None else _Side.empty(horizon.months)
    spans = (
        []
        if current is None
        else [span for span in period_spans(current) if span.active]
    )
    month = 0
    for day in horizon.days:
        while day >= horizon.bounds[month + 1]:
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
    return offer_side, current_side


def _bonus_months(bonuses: Sequence[Bonus], horizon: _Horizon) -> list[Fraction]:
    """The offer's bonuses per month of their expected day."""
    months = [Fraction(0)] * horizon.months
    for bonus in bonuses:
        for index in range(horizon.months):
            if horizon.bounds[index] <= bonus.expected < horizon.bounds[index + 1]:
                months[index] += Fraction(bonus.amount)
    return months


def _month_records(
    horizon: _Horizon,
    offer_side: _Side,
    current_side: _Side | None,
    bonus_months: Sequence[Fraction],
) -> tuple[list[dict[str, Any]], list[Fraction]]:
    """The month rows of the response and the cumulative saving. Spec: CAL-21."""
    months: list[dict[str, Any]] = []
    cumulative: list[Fraction] = []
    running = Fraction(0)
    for index in range(horizon.months):
        offer_total = offer_side.total(index)
        record: dict[str, Any] = {
            "month": index + 1,
            "first": horizon.bounds[index].isoformat(),
            "last": horizon.last(index).isoformat(),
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
    return months, cumulative


def _iso(day: date | None) -> str | None:
    return None if day is None else day.isoformat()


def _current_record(
    current: Contract, side: _Side, compared: bool, term: int
) -> dict[str, Any]:
    return {
        "contract_key": current.contract_key,
        "supplier": current.supplier,
        "tariff": current.tariff,
        **_side_record(side, compared, term),
        "assumed_prices": side.assumed_days > 0,
        "assumed_days": side.assumed_days,
        "guarantee_until": _iso(current.guarantee_until),
    }


def _offer_record(
    offer: Offer, side: _Side, compared: bool, term: int, bonuses: Sequence[Bonus]
) -> dict[str, Any]:
    return {
        **_side_record(side, compared, term),
        "bonuses": [
            {
                "label": b.label,
                "amount": float(b.amount),
                "expected": b.expected.isoformat(),
            }
            for b in bonuses
        ],
        "guarantee_until": _iso(offer.contract.guarantee_until),
    }


def _difference(current: _Side, offer: _Side, months: int) -> Fraction:
    """What the offer saves over the first `months` months, without bonuses."""
    return sum((current.total(i) - offer.total(i) for i in range(months)), Fraction(0))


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
    service's listed deadline records. Raises `ScaleError` and
    `CalculationError`.

    Spec: DLN-10.
    """
    horizon = _Horizon.of(offer)
    start, term = horizon.start, horizon.term
    first_year = (horizon.bounds[YEAR_MONTHS] - start).days
    basis = consumption_basis(
        service, horizon.days, first_year, meter_days, typed, today
    )
    compared = basis.days is not None
    offer_side, current_side = _sides(service, current, offer, horizon, basis)
    bonuses = sorted(offer.contract.bonuses, key=lambda b: (b.expected, b.bonus_id))
    bonus_months = _bonus_months(bonuses, horizon)
    bonuses_in_term = sum(bonus_months[:term], Fraction(0))
    months, cumulative = _month_records(horizon, offer_side, current_side, bonus_months)

    current_record = None
    saving_per_year = saving_over_term = None
    break_even = ends = None
    if current is not None and current_side is not None:
        current_record = _current_record(current, current_side, compared, term)
        saving_per_year = _difference(current_side, offer_side, YEAR_MONTHS)
        saving_over_term = _difference(current_side, offer_side, term) + bonuses_in_term
        break_even, ends = _break_even(cumulative)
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
            "last": horizon.last(YEAR_MONTHS - 1).isoformat(),
        },
        "term_months": term,
        "horizon_months": horizon.months,
        "basis": {
            "source": basis.source,
            "consumption": _num(basis.consumption),
            "basis_days": dict(basis.basis_days),
            "scale": _num(basis.scale),
        },
        "current": current_record,
        "offer": _offer_record(offer, offer_side, compared, term, bonuses),
        "saving_per_year": _num(saving_per_year),
        "bonuses_in_term": float(bonuses_in_term),
        "saving_over_term": _num(saving_over_term),
        "break_even": _month_ref(start, break_even),
        "advantage_ends": _month_ref(start, ends),
        "complete": not incomplete,
        "months": months,
        "switch": switch_dates(current, offer.contract, start, today, records),
        "contract": offer_contract(offer),
    }


def basis_read_window(today: date) -> tuple[date, date]:
    """The meter days a comparison reads: counterparts lie at most 366 days
    back, the average uses the 365 days ending yesterday.

    Spec: CAL-13.
    """
    return today - timedelta(days=366), today - ONE_DAY
