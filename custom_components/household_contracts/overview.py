"""Household cost overview of a calendar year (CAL-15 to CAL-18).

Pure Python without Home Assistant imports. Amounts are exact `Fraction`s
(CAL-01) and floats only in the response; nothing here logs them (SEC-09).
The months of a service reuse the day figures of `compute_costs`
(`costs.range_costs`, CAL-11), so they add up to the year exactly [D-66];
the current year is projected with CAL-13 (`forecast.project`).

A year of a service is computed in two steps: the *base* of a year holds the
actual figures of its months and depends only on the service's stored data
and its meter, so the base of a past year can be cached (IFC-19). The figures
of the response are assembled from the bases of the year and the year before,
the projection of the current year and the previous year's figures up to the
same day.

Signs: costs and income are both positive. A bonus reduces costs and adds to
income (CAL-18); the household total is costs − income.
"""

from __future__ import annotations

from collections.abc import Iterable, Mapping, Sequence
from dataclasses import dataclass
from datetime import date
from fractions import Fraction
from typing import TYPE_CHECKING, Any, Final

from .calculator import ONE_DAY, CalculationError, contract_last_day
from .core.constants import (
    CATEGORY_ELECTRICITY,
    CATEGORY_ELECTRICITY_FEED_IN,
    CATEGORY_GAS,
    CATEGORY_HEAT,
    CATEGORY_INSURANCE,
    CATEGORY_INTERNET,
    CATEGORY_MOBILE,
    CATEGORY_WATER,
)
from .costs import RangeCosts, range_costs
from .forecast import (
    PROJECTION_AVERAGE,
    PROJECTION_FIXED_ONLY,
    PROJECTION_PREVIOUS_YEAR,
    PROJECTION_UNAVAILABLE,
    SOURCES,
    Projection,
    project,
)

if TYPE_CHECKING:
    from .consumption import DayConsumption
    from .model import Bonus, Service

# Category groups (CAL-15), in the order of the response.
GROUP_ENERGY_WATER: Final = "energy_water"
GROUP_TELECOMMUNICATION: Final = "telecommunication"
GROUP_INSURANCE: Final = "insurance"
GROUP_OTHER: Final = "other"
GROUPS: Final = (
    GROUP_ENERGY_WATER,
    GROUP_TELECOMMUNICATION,
    GROUP_INSURANCE,
    GROUP_OTHER,
)
_CATEGORY_GROUPS: Final = {
    CATEGORY_ELECTRICITY: GROUP_ENERGY_WATER,
    CATEGORY_ELECTRICITY_FEED_IN: GROUP_ENERGY_WATER,
    CATEGORY_GAS: GROUP_ENERGY_WATER,
    CATEGORY_HEAT: GROUP_ENERGY_WATER,
    CATEGORY_WATER: GROUP_ENERGY_WATER,
    CATEGORY_INTERNET: GROUP_TELECOMMUNICATION,
    CATEGORY_MOBILE: GROUP_TELECOMMUNICATION,
    CATEGORY_INSURANCE: GROUP_INSURANCE,
}

# `kind` of a month (CAL-16).
KIND_ACTUAL: Final = "actual"
KIND_MIXED: Final = "mixed"
KIND_PROJECTED: Final = "projected"

MONTHS: Final = 12


def category_group(category: str) -> str:
    """The group of a category (CAL-15); unknown categories are `other`."""
    return _CATEGORY_GROUPS.get(category, GROUP_OTHER)


def is_income(service: Service) -> bool:
    """Whether the service's amounts are income: feed-in (CAL-18)."""
    return service.category == CATEGORY_ELECTRICITY_FEED_IN


def month_range(year: int, month: int) -> tuple[date, date]:
    """The first and the last day of a month."""
    first = date(year, month, 1)
    following = date(year + 1, 1, 1) if month == MONTHS else date(year, month + 1, 1)
    return first, following - ONE_DAY


def year_before(day: date) -> date:
    """The same day one year earlier; 29 February gives 28 February."""
    try:
        return day.replace(year=day.year - 1)
    except ValueError:
        return date(day.year - 1, 2, 28)


def has_contract_in(service: Service, first: date, last: date) -> bool:
    """Whether a contract of the service is in force on a day of the range."""
    for contract in service.contracts:
        end = contract_last_day(contract)
        if contract.start <= last and (end is None or end >= first):
            return True
    return False


def first_year(services: Iterable[Service], today: date) -> int:
    """The year of the earliest contract start, at most the current year."""
    starts = [c.start.year for s in services for c in s.contracts]
    return min([*starts, today.year])


def _received(bonuses: Iterable[Bonus], first: date, last: date) -> Fraction:
    return sum(
        (
            Fraction(b.amount)
            for b in bonuses
            if b.received is not None and first <= b.received <= last
        ),
        Fraction(0),
    )


def _bonuses(service: Service) -> list[Bonus]:
    return [b for c in service.contracts for b in c.bonuses]


# --- Base of a year (CAL-15) ----------------------------------------------------------


@dataclass(frozen=True, slots=True)
class MonthBase:
    """The actual figures of a month: costs through the last actual day and
    the bonuses received in the month. `costs` is None without actual days."""

    costs: RangeCosts | None
    bonuses: Fraction


@dataclass(frozen=True, slots=True)
class YearBase:
    """The actual figures of the months of a year for one service.

    `active` is false when no contract is in force on any day of the year;
    `months` is then empty.
    """

    year: int
    active: bool
    months: tuple[MonthBase, ...]


def year_base(
    service: Service,
    year: int,
    meter_days: Mapping[date, DayConsumption] | None,
    through: date,
) -> YearBase:
    """The base of `year`; actual days end on `through` (CAL-15).

    `meter_days` holds the meter's days of the year while a meter is bound,
    else None. Raises `CalculationError` where the data cannot be computed.
    """
    if not has_contract_in(service, date(year, 1, 1), date(year, 12, 31)):
        return YearBase(year, False, ())
    bonuses = _bonuses(service)
    months = []
    for month in range(1, MONTHS + 1):
        first, last = month_range(year, month)
        actual_last = min(last, through)
        costs = (
            range_costs(service, first, actual_last, meter_days)
            if first <= actual_last
            else None
        )
        months.append(MonthBase(costs, _received(bonuses, first, last)))
    return YearBase(year, True, tuple(months))


# --- Figures --------------------------------------------------------------------------


@dataclass(frozen=True, slots=True)
class Amounts:
    """Gross amounts of a month or a year, exact.

    `consumption_costs` and `consumption` are None without a meter (for
    aggregates: `consumption` always, as units differ). `complete` says
    whether every day had a contract, a price and, with a meter, a reading.
    """

    fixed: Fraction = Fraction(0)
    consumption_costs: Fraction | None = None
    consumption: Fraction | None = None
    bonuses: Fraction = Fraction(0)
    complete: bool = True

    @property
    def total(self) -> Fraction:
        """Before bonuses: fixed plus consumption costs."""
        return self.fixed + (self.consumption_costs or Fraction(0))

    def after_bonuses(self, income: bool) -> Fraction:
        """After bonuses: costs minus bonuses, income plus bonuses (CAL-18)."""
        return self.total + self.bonuses if income else self.total - self.bonuses


def _optional_sum(values: Iterable[Fraction | None]) -> Fraction | None:
    present = [v for v in values if v is not None]
    return sum(present, Fraction(0)) if present else None


def add_amounts(items: Sequence[Amounts], *, consumption: bool) -> Amounts:
    """The sum; `consumption` only within one service (one unit)."""
    return Amounts(
        fixed=sum((a.fixed for a in items), Fraction(0)),
        consumption_costs=_optional_sum(a.consumption_costs for a in items),
        consumption=_optional_sum(a.consumption for a in items)
        if consumption
        else None,
        bonuses=sum((a.bonuses for a in items), Fraction(0)),
        complete=all(a.complete for a in items),
    )


def _optional_amounts(
    items: Sequence[Amounts | None], *, consumption: bool
) -> Amounts | None:
    present = [a for a in items if a is not None]
    return add_amounts(present, consumption=consumption) if present else None


def is_complete(costs: RangeCosts, meter_bound: bool) -> bool:
    """No day without a contract or price, nor, with a meter, a reading."""
    return (
        costs.days_without_contract == 0
        and costs.days_without_price == 0
        and (not meter_bound or costs.days_without_meter == 0)
    )


def actual_amounts(
    costs: RangeCosts | None, bonuses: Fraction, meter_bound: bool
) -> Amounts:
    """The amounts of actual days; zero without any."""
    if costs is None:
        return Amounts(
            consumption_costs=Fraction(0) if meter_bound else None,
            consumption=Fraction(0) if meter_bound else None,
            bonuses=bonuses,
        )
    return Amounts(
        fixed=costs.fixed,
        consumption_costs=costs.consumption_costs if meter_bound else None,
        consumption=costs.consumption if meter_bound else None,
        bonuses=bonuses,
        complete=is_complete(costs, meter_bound),
    )


@dataclass(frozen=True, slots=True)
class Projected:
    """The projected part of a month or of the rest of the year (CAL-16)."""

    days: int
    fixed: Fraction
    consumption_costs: Fraction | None
    consumption: Fraction | None
    projection: str
    basis_days: Mapping[str, int]
    assumed_prices: bool

    @property
    def total(self) -> Fraction:
        """Gross projected costs."""
        return self.fixed + (self.consumption_costs or Fraction(0))

    @property
    def available(self) -> bool:
        """Whether the projection is available (CAL-13)."""
        return self.projection != PROJECTION_UNAVAILABLE

    @classmethod
    def of(cls, projection: Projection) -> Projected:
        """The figures of a CAL-13 projection."""
        consumption = projection.consumption
        return cls(
            days=len(projection.days),
            fixed=projection.fixed_costs,
            consumption_costs=None
            if consumption is None
            else projection.consumption_costs,
            consumption=consumption,
            projection=projection.projection,
            basis_days=dict(projection.basis_days),
            assumed_prices=projection.assumed_prices,
        )


def combined_projection(values: Iterable[str]) -> str:
    """The projection value of several parts: the weakest one."""
    found = set(values)
    for value in (
        PROJECTION_UNAVAILABLE,
        PROJECTION_AVERAGE,
        PROJECTION_PREVIOUS_YEAR,
    ):
        if value in found:
            return value
    return PROJECTION_FIXED_ONLY


def add_projected(
    items: Sequence[Projected | None], *, consumption: bool
) -> Projected | None:
    """The sum of the projected parts, None if there is none."""
    present = [p for p in items if p is not None]
    if not present:
        return None
    return Projected(
        days=sum(p.days for p in present),
        fixed=sum((p.fixed for p in present), Fraction(0)),
        consumption_costs=_optional_sum(p.consumption_costs for p in present),
        consumption=_optional_sum(p.consumption for p in present)
        if consumption
        else None,
        projection=combined_projection(p.projection for p in present),
        basis_days={
            source: sum(p.basis_days.get(source, 0) for p in present)
            for source in SOURCES
        },
        assumed_prices=any(p.assumed_prices for p in present),
    )


@dataclass(frozen=True, slots=True)
class MonthFigures:
    """A month of a service or an aggregate (CAL-15 to CAL-17).

    `coverage` exists for a service month with actual days only. `complete`
    covers the actual days and, for a projected part, the projection.
    """

    month: int
    kind: str
    coverage: RangeCosts | None
    actual: Amounts
    projected: Projected | None
    previous: Amounts | None
    complete: bool

    @property
    def expected_total(self) -> Fraction:
        """Actual plus projected costs."""
        return self.actual.total + (
            Fraction(0) if self.projected is None else self.projected.total
        )


@dataclass(frozen=True, slots=True)
class YearFigures:
    """The totals of a year of a service or an aggregate (CAL-15 to CAL-17).

    `actual` is the year so far for the current year; `year_to_date` is the
    previous year through the same day, for the current year only.
    """

    actual: Amounts
    projected: Projected | None
    previous: Amounts | None
    incomplete_months: int
    year_to_date: Amounts | None
    bonuses_expected: Fraction

    @property
    def complete(self) -> bool:
        """Whether every month is complete."""
        return self.incomplete_months == 0

    @property
    def expected_total(self) -> Fraction:
        """Actual so far plus the projected rest (CAL-16)."""
        return self.actual.total + (
            Fraction(0) if self.projected is None else self.projected.total
        )


@dataclass(frozen=True, slots=True)
class ServiceYear:
    """The overview of one service in one year."""

    service: Service
    meter_bound: bool
    income: bool
    months: tuple[MonthFigures, ...]
    totals: YearFigures
    average_unit_price: Fraction | None
    bonuses_expected: tuple[Bonus, ...]


def month_kind(first: date, last: date, today: date) -> str:
    """`actual`, `mixed` or `projected` (CAL-16)."""
    if last < today:
        return KIND_ACTUAL
    if first <= today:
        return KIND_MIXED
    return KIND_PROJECTED


def _previous_totals(previous: YearBase | None, meter_bound: bool) -> Amounts | None:
    if previous is None or not previous.active:
        return None
    return add_amounts(
        [actual_amounts(m.costs, m.bonuses, meter_bound) for m in previous.months],
        consumption=True,
    )


def average_unit_price(months: Iterable[MonthFigures]) -> Fraction | None:
    """(Fixed + consumption costs) ÷ consumption of the complete actual months."""
    used = [
        m.actual
        for m in months
        if m.kind == KIND_ACTUAL and m.complete and m.actual.consumption is not None
    ]
    consumption = sum((a.consumption or Fraction(0) for a in used), Fraction(0))
    if not used or consumption == 0:
        return None
    return sum((a.total for a in used), Fraction(0)) / consumption


def service_year(
    service: Service,
    year: int,
    today: date,
    base: YearBase,
    previous: YearBase | None,
    meter_days: Mapping[date, DayConsumption] | None,
    *,
    meter_bound: bool,
) -> ServiceYear | None:
    """The overview of a service in `year`, None when it is not active then.

    For the current year, `meter_days` must hold the meter's days from the
    first day the projection and the previous year's comparison need
    (`read_start`) through yesterday. Raises `CalculationError`.
    """
    if not base.active:
        return None
    income = is_income(service)
    current = year == today.year
    consumption = (
        None
        if meter_days is None
        else {d: m.consumption for d, m in meter_days.items()}
    )
    previous_active = previous is not None and previous.active
    months = []
    for index, month_base in enumerate(base.months):
        number = index + 1
        first, last = month_range(year, number)
        kind = month_kind(first, last, today) if current else KIND_ACTUAL
        actual = actual_amounts(month_base.costs, month_base.bonuses, meter_bound)
        projected = None
        if kind != KIND_ACTUAL:
            projected = Projected.of(
                project(service, max(first, today), last, consumption, today)
            )
        before = None
        if previous is not None and previous_active:
            prev = previous.months[index]
            before = actual_amounts(prev.costs, prev.bonuses, meter_bound)
        months.append(
            MonthFigures(
                month=number,
                kind=kind,
                coverage=month_base.costs,
                actual=actual,
                projected=projected,
                previous=before,
                complete=actual.complete and (projected is None or projected.available),
            )
        )
    year_to_date = None
    expected: tuple[Bonus, ...] = ()
    if current:
        year_start = date(year, 1, 1)
        if today > year_start and previous_active:
            prev_first = date(year - 1, 1, 1)
            prev_last = year_before(today - ONE_DAY)
            year_to_date = actual_amounts(
                range_costs(service, prev_first, prev_last, meter_days),
                _received(_bonuses(service), prev_first, prev_last),
                meter_bound,
            )
        expected = tuple(
            sorted(
                (
                    b
                    for b in _bonuses(service)
                    if b.received is None and today <= b.expected <= date(year, 12, 31)
                ),
                key=lambda b: (b.expected, b.bonus_id),
            )
        )
    totals = YearFigures(
        actual=add_amounts([m.actual for m in months], consumption=True),
        projected=add_projected([m.projected for m in months], consumption=True),
        previous=_previous_totals(previous, meter_bound),
        incomplete_months=sum(not m.complete for m in months),
        year_to_date=year_to_date,
        bonuses_expected=sum((Fraction(b.amount) for b in expected), Fraction(0)),
    )
    return ServiceYear(
        service=service,
        meter_bound=meter_bound,
        income=income,
        months=tuple(months),
        totals=totals,
        average_unit_price=average_unit_price(months) if meter_bound else None,
        bonuses_expected=expected,
    )


def read_start(year: int, today: date) -> date:
    """The first meter day the overview of `year` needs.

    The year before (CAL-17) and, for the current year, the basis of the
    projection (CAL-13: up to 366 days before today).
    """
    first = date(year - 1, 1, 1)
    if year == today.year:
        first = min(first, today - 366 * ONE_DAY)
    return first


def read_end(year: int, today: date) -> date:
    """The last meter day the overview of `year` needs: through yesterday."""
    return min(date(year, 12, 31), today - ONE_DAY)


# --- Aggregates (CAL-15, CAL-18) ------------------------------------------------------


@dataclass(frozen=True, slots=True)
class Aggregate:
    """The sum of several services of one sign (costs or income)."""

    income: bool
    service_ids: tuple[str, ...]
    months: tuple[MonthFigures, ...]
    totals: YearFigures


def aggregate(items: Sequence[ServiceYear], *, income: bool) -> Aggregate:
    """Months and totals of the services, summed."""
    months = []
    for index in range(MONTHS):
        parts = [item.months[index] for item in items]
        months.append(
            MonthFigures(
                month=index + 1,
                kind=parts[0].kind if parts else KIND_ACTUAL,
                coverage=None,
                actual=add_amounts([p.actual for p in parts], consumption=False),
                projected=add_projected(
                    [p.projected for p in parts], consumption=False
                ),
                previous=_optional_amounts(
                    [p.previous for p in parts], consumption=False
                ),
                complete=all(p.complete for p in parts),
            )
        )
    totals = YearFigures(
        actual=add_amounts([i.totals.actual for i in items], consumption=False),
        projected=add_projected([i.totals.projected for i in items], consumption=False),
        previous=_optional_amounts(
            [i.totals.previous for i in items], consumption=False
        ),
        incomplete_months=sum(not m.complete for m in months),
        year_to_date=_optional_amounts(
            [i.totals.year_to_date for i in items], consumption=False
        ),
        bonuses_expected=sum((i.totals.bonuses_expected for i in items), Fraction(0)),
    )
    return Aggregate(
        income=income,
        service_ids=tuple(i.service.service_id for i in items),
        months=tuple(months),
        totals=totals,
    )


# --- Response (IFC-19) ----------------------------------------------------------------


def _num(value: Fraction | None) -> float | None:
    return None if value is None else float(value)


def comparison(
    current: tuple[Fraction, Fraction],
    previous: tuple[Fraction, Fraction] | None,
    complete: bool,
) -> dict[str, Any]:
    """`delta` and `delta_percent` before and after bonuses (CAL-17).

    `delta_percent` is None when the previous value is zero. The comparison
    is complete only when both sides are complete and a previous value exists.
    """

    def percent(now: Fraction, before: Fraction) -> float | None:
        return None if before == 0 else float((now - before) / abs(before) * 100)

    if previous is None:
        return {
            "delta": None,
            "delta_percent": None,
            "delta_after_bonuses": None,
            "delta_percent_after_bonuses": None,
            "comparison_complete": False,
        }
    return {
        "delta": float(current[0] - previous[0]),
        "delta_percent": percent(current[0], previous[0]),
        "delta_after_bonuses": float(current[1] - previous[1]),
        "delta_percent_after_bonuses": percent(current[1], previous[1]),
        "comparison_complete": complete,
    }


def amounts_record(
    amounts: Amounts, income: bool, *, consumption: bool
) -> dict[str, Any]:
    """The amounts of IFC-19; `consumption` for a service only."""
    record: dict[str, Any] = {
        "fixed": float(amounts.fixed),
        "consumption_costs": _num(amounts.consumption_costs),
    }
    if consumption:
        record["consumption"] = _num(amounts.consumption)
    record |= {
        "bonuses": float(amounts.bonuses),
        "total": float(amounts.total),
        "total_after_bonuses": float(amounts.after_bonuses(income)),
    }
    return record


def _previous_record(
    amounts: Amounts | None, income: bool, *, consumption: bool
) -> dict[str, Any] | None:
    if amounts is None:
        return None
    return {
        **amounts_record(amounts, income, consumption=consumption),
        "complete": amounts.complete,
    }


def _pair(amounts: Amounts, income: bool) -> tuple[Fraction, Fraction]:
    return amounts.total, amounts.after_bonuses(income)


def projected_record(
    projected: Projected | None, *, consumption: bool
) -> dict[str, Any] | None:
    """The projected part (CAL-16)."""
    if projected is None:
        return None
    record: dict[str, Any] = {
        "days": projected.days,
        "fixed": float(projected.fixed),
        "consumption_costs": _num(projected.consumption_costs),
    }
    if consumption:
        record["consumption"] = _num(projected.consumption)
    record |= {
        "total": float(projected.total),
        "projection": projected.projection,
        "basis_days": dict(projected.basis_days),
        "assumed_prices": projected.assumed_prices,
    }
    return record


def _expected_pair(
    total: Fraction, bonuses: Fraction, income: bool
) -> tuple[Fraction, Fraction]:
    return total, total + bonuses if income else total - bonuses


def month_record(
    month: MonthFigures,
    year: int,
    income: bool,
    *,
    service: bool,
    meter_bound: bool,
) -> dict[str, Any]:
    """A month of IFC-19; coverage and consumption for a service only."""
    record: dict[str, Any] = {
        "month": f"{year:04d}-{month.month:02d}",
        "kind": month.kind,
    }
    if service:
        coverage = month.coverage
        record |= {
            "days": 0 if coverage is None else coverage.days,
            "days_without_contract": 0
            if coverage is None
            else coverage.days_without_contract,
            "days_without_price": 0
            if coverage is None
            else coverage.days_without_price,
        }
        if meter_bound:
            record["days_without_meter"] = (
                0 if coverage is None else coverage.days_without_meter
            )
    expected = _expected_pair(month.expected_total, month.actual.bonuses, income)
    record |= {
        "complete": month.complete,
        **amounts_record(month.actual, income, consumption=service),
        "projected": projected_record(month.projected, consumption=service),
        "expected_total": float(expected[0]),
        "expected_total_after_bonuses": float(expected[1]),
        "previous": _previous_record(month.previous, income, consumption=service),
        **comparison(
            expected,
            None if month.previous is None else _pair(month.previous, income),
            month.complete and month.previous is not None and month.previous.complete,
        ),
    }
    return record


def totals_record(
    totals: YearFigures, income: bool, *, service: bool
) -> dict[str, Any]:
    """The totals of a year of IFC-19 (CAL-15 to CAL-17)."""
    expected = _expected_pair(totals.expected_total, totals.actual.bonuses, income)
    previous = totals.previous
    record: dict[str, Any] = {
        **amounts_record(totals.actual, income, consumption=service),
        "incomplete_months": totals.incomplete_months,
        "complete": totals.complete,
        "projected": projected_record(totals.projected, consumption=service),
        "expected_total": float(expected[0]),
        "expected_total_after_bonuses": float(expected[1]),
        "bonuses_expected": float(totals.bonuses_expected),
        "previous": _previous_record(previous, income, consumption=service),
        **comparison(
            expected,
            None if previous is None else _pair(previous, income),
            totals.complete and previous is not None and previous.complete,
        ),
        "year_to_date": None,
    }
    ytd = totals.year_to_date
    if ytd is not None:
        record["year_to_date"] = {
            "previous": _previous_record(ytd, income, consumption=service),
            **comparison(
                _pair(totals.actual, income),
                _pair(ytd, income),
                totals.actual.complete and ytd.complete,
            ),
        }
    return record


def service_record(item: ServiceYear, year: int, unit: str | None) -> dict[str, Any]:
    """A service of IFC-19."""
    service = item.service
    return {
        "service_id": service.service_id,
        "name": service.name,
        "category": service.category,
        "group": category_group(service.category),
        "unit": unit,
        "meter": item.meter_bound,
        "income": item.income,
        "months": [
            month_record(
                m, year, item.income, service=True, meter_bound=item.meter_bound
            )
            for m in item.months
        ],
        "total": totals_record(item.totals, item.income, service=True),
        "average_unit_price": _num(item.average_unit_price),
        "incomplete_months": item.totals.incomplete_months,
        "bonuses_expected": [
            {
                "bonus_id": b.bonus_id,
                "label": b.label,
                "amount": float(b.amount),
                "expected": b.expected.isoformat(),
            }
            for b in item.bonuses_expected
        ],
    }


def aggregate_record(item: Aggregate | None, year: int) -> dict[str, Any] | None:
    """The months and totals of an aggregate, None if there is none."""
    if item is None:
        return None
    return {
        "service_ids": list(item.service_ids),
        "months": [
            month_record(m, year, item.income, service=False, meter_bound=False)
            for m in item.months
        ],
        "total": totals_record(item.totals, item.income, service=False),
        "incomplete_months": item.totals.incomplete_months,
    }


def _split(items: Sequence[ServiceYear]) -> tuple[Aggregate, Aggregate | None]:
    costs = aggregate([i for i in items if not i.income], income=False)
    found = [i for i in items if i.income]
    return costs, aggregate(found, income=True) if found else None


def _difference(
    costs: tuple[Fraction, Fraction] | None, income: tuple[Fraction, Fraction] | None
) -> tuple[Fraction, Fraction] | None:
    if costs is None and income is None:
        return None
    a = costs or (Fraction(0), Fraction(0))
    b = income or (Fraction(0), Fraction(0))
    return a[0] - b[0], a[1] - b[1]


def _pair_of(amounts: Amounts | None, income: bool) -> tuple[Fraction, Fraction] | None:
    return None if amounts is None else _pair(amounts, income)


def _all_complete(*amounts: Amounts | None) -> bool:
    return all(a is None or a.complete for a in amounts)


def net_record(costs: Aggregate, income: Aggregate | None) -> dict[str, Any]:
    """The household total net of income (CAL-18)."""
    c = costs.totals
    i = None if income is None else income.totals
    actual = _difference(
        _pair(c.actual, False), None if i is None else _pair(i.actual, True)
    )
    expected = _difference(
        _expected_pair(c.expected_total, c.actual.bonuses, False),
        None if i is None else _expected_pair(i.expected_total, i.actual.bonuses, True),
    )
    assert actual is not None and expected is not None
    previous = _difference(
        _pair_of(c.previous, False), None if i is None else _pair_of(i.previous, True)
    )
    complete = c.complete and (i is None or i.complete)
    record: dict[str, Any] = {
        "total": float(actual[0]),
        "total_after_bonuses": float(actual[1]),
        "expected_total": float(expected[0]),
        "expected_total_after_bonuses": float(expected[1]),
        "previous": None
        if previous is None
        else {"total": float(previous[0]), "total_after_bonuses": float(previous[1])},
        **comparison(
            expected,
            previous,
            complete and _all_complete(c.previous, None if i is None else i.previous),
        ),
        "year_to_date": None,
    }
    ytd_income = None if i is None else i.year_to_date
    ytd = _difference(_pair_of(c.year_to_date, False), _pair_of(ytd_income, True))
    if ytd is not None:
        record["year_to_date"] = {
            "previous": {"total": float(ytd[0]), "total_after_bonuses": float(ytd[1])},
            **comparison(
                actual,
                ytd,
                _all_complete(c.actual, None if i is None else i.actual)
                and _all_complete(c.year_to_date, ytd_income),
            ),
        }
    return record


def overview_record(
    year: int,
    today: date,
    items: Sequence[ServiceYear],
    units: Mapping[str, str | None],
) -> dict[str, Any]:
    """`services`, `groups`, `household` and `previous` of IFC-19."""
    ordered = sorted(
        items,
        key=lambda i: (
            GROUPS.index(category_group(i.service.category)),
            i.service.category,
            i.service.name.casefold(),
            i.service.service_id,
        ),
    )
    groups = []
    for group in GROUPS:
        members = [i for i in ordered if category_group(i.service.category) == group]
        if not members:
            continue
        found = [i for i in members if not i.income]
        income = [i for i in members if i.income]
        groups.append(
            {
                "group": group,
                "service_ids": [i.service.service_id for i in members],
                "costs": aggregate_record(
                    aggregate(found, income=False) if found else None, year
                ),
                "income": aggregate_record(
                    aggregate(income, income=True) if income else None, year
                ),
            }
        )
    costs, income = _split(ordered)
    previous = None
    if costs.totals.previous is not None or (
        income is not None and income.totals.previous is not None
    ):
        net = _difference(
            None
            if costs.totals.previous is None
            else _pair(costs.totals.previous, False),
            None
            if income is None or income.totals.previous is None
            else _pair(income.totals.previous, True),
        )
        assert net is not None
        previous = {
            "year": year - 1,
            "costs": _previous_record(costs.totals.previous, False, consumption=False),
            "income": None
            if income is None
            else _previous_record(income.totals.previous, True, consumption=False),
            "net": {"total": float(net[0]), "total_after_bonuses": float(net[1])},
        }
    return {
        "services": [
            service_record(i, year, units.get(i.service.service_id)) for i in ordered
        ],
        "groups": groups,
        "household": {
            "costs": aggregate_record(costs, year),
            "income": aggregate_record(income, year),
            "net": net_record(costs, income),
        },
        "previous": previous,
    }


# --- Computation and cache (IFC-19) ---------------------------------------------------

# PAR-16: the years whose bases the cache holds.
COSTS_CACHE_YEARS: Final = 10


@dataclass(frozen=True, slots=True)
class ServiceInput:
    """What the computation of one service needs.

    `meter_days` covers `read_start` through `read_end` while a meter is
    bound and a base must be computed or the year is current, else None.
    `base` and `previous` are the cached bases of the year and the year
    before, or None.
    """

    service: Service
    meter_bound: bool
    meter_days: Mapping[date, DayConsumption] | None
    base: YearBase | None
    previous: YearBase | None


@dataclass(frozen=True, slots=True)
class ServiceOutput:
    """The overview of a service, the bases used and the error class, if any."""

    service_id: str
    item: ServiceYear | None
    base: YearBase | None
    previous: YearBase | None
    error: str | None


def compute_service(entry: ServiceInput, year: int, today: date) -> ServiceOutput:
    """The overview of one service; a `CalculationError` is returned as such."""
    service = entry.service
    days = entry.meter_days if entry.meter_bound else None
    base = entry.base
    previous = entry.previous
    if (
        entry.meter_bound
        and days is None
        and (base is None or previous is None or year == today.year)
    ):
        raise ValueError("a meter service needs its meter days")
    try:
        if base is None:
            base = year_base(
                service, year, days, min(date(year, 12, 31), today - ONE_DAY)
            )
        if previous is None:
            previous = year_base(service, year - 1, days, date(year - 1, 12, 31))
        item = service_year(
            service, year, today, base, previous, days, meter_bound=entry.meter_bound
        )
    except CalculationError as err:
        return ServiceOutput(service.service_id, None, None, None, type(err).__name__)
    return ServiceOutput(service.service_id, item, base, previous, None)


def compute_overview(
    entries: Sequence[ServiceInput], year: int, today: date
) -> list[ServiceOutput]:
    """The overview of every service; runs in the executor (ARC-03)."""
    return [compute_service(entry, year, today) for entry in entries]


class YearCache:
    """Bases of past years per service and store revision (IFC-19, D-65).

    Holds at most `years` years; the least recently used year goes first.
    `generation` changes with every drop, so a computation that overlapped a
    drop does not store what it read before it.
    """

    def __init__(self, years: int = COSTS_CACHE_YEARS) -> None:
        """Start empty."""
        self._years = years
        self._entries: dict[int, dict[str, tuple[str, YearBase]]] = {}
        self.generation = 0

    def __len__(self) -> int:
        """The number of years held."""
        return len(self._entries)

    def get(self, year: int, service_id: str, revision: str) -> YearBase | None:
        """The base of a service's year at this revision, or None."""
        entries = self._entries.get(year)
        found = None if entries is None else entries.get(service_id)
        if found is None or found[0] != revision:
            return None
        self._entries[year] = self._entries.pop(year)
        return found[1]

    def put(self, year: int, service_id: str, revision: str, base: YearBase) -> None:
        """Store a base; drop the least recently used years beyond the limit."""
        entries = self._entries.pop(year, {})
        entries[service_id] = (revision, base)
        self._entries[year] = entries
        while len(self._entries) > self._years:
            del self._entries[next(iter(self._entries))]

    def drop(self, service_id: str | None = None, since: date | None = None) -> None:
        """Forget the years from `since` on (all without), of one or all services."""
        self.generation += 1
        for year in list(self._entries):
            if since is not None and year < since.year:
                continue
            if service_id is None:
                del self._entries[year]
            else:
                self._entries[year].pop(service_id, None)
                if not self._entries[year]:
                    del self._entries[year]
