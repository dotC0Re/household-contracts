"""The monthly cost of a service: the cost projection of CAL-27.

The next 365 days are priced as the current contract "continued" (CAL-20,
D-75): each day uses its stored active period, a day after the last
period, in a gap or after the contract's known last day the last active
period before it, unchanged. The consumption of each day comes from the
meter profile of CAL-19: the counterpart day of the latest year before
today, else the average of the 365 days up to yesterday. Bonuses are not
counted. Everything is exact (`Fraction`) until the record; nothing here
logs.

Spec: CAL-01, D-159, D-160.
"""

from __future__ import annotations

from collections.abc import Mapping, Sequence
from dataclasses import dataclass
from datetime import date, timedelta
from fractions import Fraction
from typing import Any, Final

from .categories import consumption_unit
from .constants import YEAR_MONTHS
from .dates import ONE_DAY
from .errors import CalculationError
from .forecast import (
    PROJECTION_AVERAGE,
    PROJECTION_FIXED_ONLY,
    PROJECTION_PREVIOUS_YEAR,
    SOURCES,
    average_daily,
    day_consumption,
)
from .model.entities import PricePeriod, Service
from .pricing import (
    gas_factor,
    has_unit_price,
    period_daily_fixed,
    period_unit_gross,
    tax_rate_on,
)
from .terms import PeriodSpan, contract_on, period_spans

# The days a monthly cost covers, from today on (CAL-27).
PROJECTION_DAYS: Final = 365


# --- Consumption profile (CAL-19) -----------------------------------------------------


@dataclass(frozen=True, slots=True)
class Profile:
    """The projected consumption of each day and its weakest source.

    `days` is None where consumption is not projected (`fixed_only`).
    """

    source: str
    days: Mapping[date, Fraction] | None
    basis_days: Mapping[str, int]


def consumption_profile(
    service: Service,
    days: Sequence[date],
    meter_days: Mapping[date, Fraction] | None,
    today: date,
) -> Profile:
    """The consumption of `days` from the meter's profile.

    `meter_days` is the meter's consumption per local day of the basis window
    (`basis_read_window`), None without a bound meter. Each day takes its
    counterpart of the latest year before `today`, else the average of at
    least 30 days; if a day has neither, nothing is projected and the
    source is `fixed_only`, as without a meter or unit prices.

    Spec: CAL-19, CAL-13.
    """
    zero = {source: 0 for source in SOURCES}
    if not service.has_unit_prices or meter_days is None:
        return Profile(PROJECTION_FIXED_ONLY, None, zero)
    history = {d: v for d, v in meter_days.items() if d < today}
    average = average_daily(history, today)
    counts = dict(zero)
    values: dict[date, Fraction] = {}
    for day in days:
        found = day_consumption(history, day, today, average)
        if found is None:
            return Profile(PROJECTION_FIXED_ONLY, None, zero)
        values[day], source = found
        counts[source] += 1
    source = (
        PROJECTION_AVERAGE if counts[PROJECTION_AVERAGE] else PROJECTION_PREVIOUS_YEAR
    )
    return Profile(source, values, counts)


def basis_read_window(today: date) -> tuple[date, date]:
    """The meter days a profile reads: counterparts lie at most 366 days
    back, the average uses the 365 days ending yesterday.

    Spec: CAL-13.
    """
    return today - timedelta(days=366), today - ONE_DAY


# --- Pricing of the current contract, continued (CAL-20) ------------------------------


def continued_period(spans: Sequence[PeriodSpan], day: date) -> PricePeriod | None:
    """The active period stored for `day`, else the last one before it,
    continued unchanged; None before the first.

    Spec: D-75.
    """
    earlier = None
    for span in spans:
        if span.covers(day):
            return span.period
        if span.first <= day and (earlier is None or span.first > earlier.first):
            earlier = span
    return None if earlier is None else earlier.period


def day_costs(
    service: Service, period: PricePeriod, day: date, consumption: Fraction | None
) -> tuple[Fraction, Fraction, bool]:
    """Fixed and consumption costs of a day with `period`, and whether priced.

    A day whose tax rate or gas factor is missing costs nothing; a day
    without a `unit_price` component has no consumption costs and counts as
    unpriced where consumption is projected. `consumption` is None where it
    is not projected.

    Spec: CAL-04, CAL-02, CAL-05.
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


# --- Monthly cost (CAL-27) ------------------------------------------------------------


@dataclass(frozen=True, slots=True)
class MonthlyCost:
    """The cost per month of the next 365 days, exact.

    `amount` is positive also for income (`income`); `consumption_per_year`
    is None where consumption is not projected.
    """

    amount: Fraction
    basis: str
    consumption_per_year: Fraction | None
    unit: str | None
    days_without_price: int
    income: bool

    @property
    def incomplete(self) -> bool:
        """Whether a day's price could not be computed."""
        return self.days_without_price > 0

    def record(self) -> dict[str, Any]:
        """The IFC-14 field `monthly_cost`."""
        return {
            "amount": float(self.amount),
            "basis": self.basis,
            "consumption_per_year": (
                None
                if self.consumption_per_year is None
                else float(self.consumption_per_year)
            ),
            "unit": self.unit,
            "incomplete": self.incomplete,
            "income": self.income,
        }


def monthly_cost(
    service: Service,
    today: date,
    meter_days: Mapping[date, Fraction] | None,
) -> MonthlyCost | None:
    """The monthly cost of `service` on `today`; None without a contract today.

    `meter_days` is the meter's consumption per local day of
    `basis_read_window(today)`, None without a bound meter.

    Spec: CAL-27.
    """
    current = contract_on(service, today)
    if current is None:
        return None
    days = [today + timedelta(days=offset) for offset in range(PROJECTION_DAYS)]
    profile = consumption_profile(service, days, meter_days, today)
    spans = [span for span in period_spans(current) if span.active]
    total = Fraction(0)
    unpriced = 0
    for day in days:
        consumption = None if profile.days is None else profile.days[day]
        period = continued_period(spans, day)
        if period is None:
            unpriced += 1
            continue
        fixed, cost, priced = day_costs(service, period, day, consumption)
        total += fixed + cost
        unpriced += not priced
    projected = (
        None if profile.days is None else sum(profile.days.values(), Fraction(0))
    )
    return MonthlyCost(
        amount=total / YEAR_MONTHS,
        basis=profile.source,
        consumption_per_year=projected,
        unit=(
            consumption_unit(service.category, service.gas_unit)
            if service.has_unit_prices
            else None
        ),
        days_without_price=unpriced,
        income=service.is_income,
    )
