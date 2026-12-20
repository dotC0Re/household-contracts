"""Projection of costs for future days.

Pure Python without Home Assistant imports. Amounts and consumption are exact
`Fraction`s; nothing here logs them. The meter's daily
consumption is read by the caller (`consumption.py`) and passed in.

Method:

- Fixed costs of a future day are exact.
- The consumption of a future day is the meter's consumption on the same
  calendar day of the latest year before `as_of`; 29 February without a
  counterpart is the mean of 28 February and 1 March of that year.
- Without that meter data, the average of the days with meter data among the
  365 days before `as_of` is used, provided there are at least 30. Otherwise
  the projection is not available.
- The unit price of a future day is the one stored for it,
  else the last one in force before it (`assumed_prices`).

Only meter data from before `as_of` is used, so a past `as_of` gives a
backtest.

Spec: CAL-13, CAL-01, SEC-07, F-32, CAL-07, CAL-04, CAL-05.
"""

from __future__ import annotations

from collections.abc import Mapping
from dataclasses import dataclass
from datetime import date, timedelta
from fractions import Fraction
from typing import TYPE_CHECKING, Final

from .constants import KIND_UNIT_PRICE
from .dates import ONE_DAY, add_months
from .pricing import fixed_cost_on, fixed_credits_on, unit_price_or_none
from .terms import period_spans

if TYPE_CHECKING:
    from .model.entities import Service

# Values of `projection` (CAL-13).
PROJECTION_PREVIOUS_YEAR: Final = "previous_year"
PROJECTION_AVERAGE: Final = "average"
PROJECTION_FIXED_ONLY: Final = "fixed_only"
PROJECTION_UNAVAILABLE: Final = "unavailable"
# The sources counted in `basis_days`.
SOURCES: Final = (PROJECTION_PREVIOUS_YEAR, PROJECTION_AVERAGE)

# The fallback: days before `as_of` it averages over, and the fewest it needs.
AVERAGE_WINDOW_DAYS: Final = 365
AVERAGE_MIN_DAYS: Final = 30
# The earliest meter day a projection can use: a counterpart one year back
# lies at most 366 days before `as_of`.
BASIS_DAYS_BACK: Final = 366


@dataclass(frozen=True, slots=True)
class ProjectedDay:
    """The projected figures of one future day, gross.

    `consumption` is None where it is not projected (`fixed_only`,
    `unavailable`); `source` is then None, too. `price` is the gross unit
    price used, `assumed_price` whether it was taken from an earlier day.
    `credits` is the part of `fixed` from negative components, without its
    sign (F-104).
    """

    day: date
    fixed: Fraction
    consumption: Fraction | None
    source: str | None
    price: Fraction | None
    assumed_price: bool
    credits: Fraction = Fraction(0)

    @property
    def consumption_cost(self) -> Fraction:
        """Gross consumption costs; zero where not projected or unpriced."""
        if self.consumption is None or self.price is None:
            return Fraction(0)
        return self.consumption * self.price

    @property
    def cost(self) -> Fraction:
        """Gross costs of the day: fixed plus consumption."""
        return self.fixed + self.consumption_cost


@dataclass(frozen=True, slots=True)
class Projection:
    """The projection of the days from `first` through `last`.

    Without a projection (`unavailable`) the days carry their fixed costs
    only. `basis_days` counts the days projected from each source.

    Spec: CAL-13.
    """

    as_of: date
    first: date
    last: date
    days: tuple[ProjectedDay, ...]
    projection: str
    basis_days: Mapping[str, int]
    assumed_prices: bool

    @property
    def available(self) -> bool:
        """Whether the projection is available (CAL-14 needs it)."""
        return self.projection != PROJECTION_UNAVAILABLE

    @property
    def fixed_costs(self) -> Fraction:
        """Gross fixed costs of all days."""
        return sum((d.fixed for d in self.days), Fraction(0))

    @property
    def fixed_credits(self) -> Fraction:
        """The negative fixed components of all days, without their sign (F-104)."""
        return sum((d.credits for d in self.days), Fraction(0))

    @property
    def consumption(self) -> Fraction | None:
        """Projected consumption of all days, or None if not projected."""
        if self.projection in (PROJECTION_FIXED_ONLY, PROJECTION_UNAVAILABLE):
            return None
        return sum((d.consumption or Fraction(0) for d in self.days), Fraction(0))

    @property
    def consumption_costs(self) -> Fraction:
        """Gross projected consumption costs of all days."""
        return sum((d.consumption_cost for d in self.days), Fraction(0))

    @property
    def costs(self) -> Fraction:
        """Gross projected costs of all days."""
        return self.fixed_costs + self.consumption_costs


# --- Basis ----------------------------------------------------------------------------


def basis_window(as_of: date) -> tuple[date, date]:
    """The meter days a projection as of `as_of` can use, first and last."""
    return as_of - timedelta(days=BASIS_DAYS_BACK), as_of - ONE_DAY


def counterpart_days(day: date, as_of: date) -> tuple[date, ...]:
    """The days whose consumption projects `day`: same calendar day earlier.

    The latest year before `as_of` that has the calendar day of `day` (a day
    more than a year ahead steps back as many years as needed). 29 February
    in a year without it gives 28 February and 1 March of that year.
    """
    years = 1
    while True:
        year = day.year - years
        if day.month == 2 and day.day == 29:
            try:
                found: tuple[date, ...] = (date(year, 2, 29),)
            except ValueError:
                found = (date(year, 2, 28), date(year, 3, 1))
        else:
            found = (day.replace(year=year),)
        if max(found) < as_of:
            return found
        years += 1


def average_daily(
    meter_days: Mapping[date, Fraction], as_of: date
) -> tuple[Fraction, int] | None:
    """Mean consumption of the meter days among the 365 before `as_of`.

    None with fewer than 30 such days.
    """
    first = as_of - timedelta(days=AVERAGE_WINDOW_DAYS)
    values = [v for day, v in meter_days.items() if first <= day < as_of]
    if len(values) < AVERAGE_MIN_DAYS:
        return None
    return sum(values, Fraction(0)) / len(values), len(values)


# --- Prices ---------------------------------------------------------------------------


def last_priced_day(service: Service, before: date) -> date | None:
    """The latest day before `before` with a unit price period, or None.

    A day counts when a contract is in force and its active period has a
    `unit_price` component.

    Spec: CAL-04.
    """
    best: date | None = None
    limit = before - ONE_DAY
    for contract in service.contracts:
        for span in period_spans(contract):
            if not span.active or span.first > limit:
                continue
            if not any(c.kind == KIND_UNIT_PRICE for c in span.period.components):
                continue
            last = limit if span.last is None else min(span.last, limit)
            if best is None or last > best:
                best = last
    return best


class _Prices:
    """Unit prices of consecutive future days, with the assumed fallback."""

    def __init__(self, service: Service, first: date) -> None:
        self._service = service
        self._first = first
        self._last: Fraction | None = None
        self._started = False

    def on(self, day: date) -> tuple[Fraction | None, bool]:
        """The gross unit price of `day` and whether it is assumed."""
        if not self._started:
            self._started = True
            earlier = last_priced_day(self._service, self._first)
            if earlier is not None:
                price = unit_price_or_none(self._service, earlier)
                self._last = None if price is None else price.gross
        price = unit_price_or_none(self._service, day)
        if price is not None:
            self._last = price.gross
            return price.gross, False
        return self._last, self._last is not None


# --- Projection (CAL-13) -------------------------------------------------------------


def day_consumption(
    meter_days: Mapping[date, Fraction],
    day: date,
    as_of: date,
    average: tuple[Fraction, int] | None,
) -> tuple[Fraction, str] | None:
    """The assumed consumption of `day` and its source.

    The mean of the day's counterparts in earlier years, else the average of
    `average_daily`; None with neither. The forecast and the monthly
    cost share this rule.

    Spec: CAL-13, CAL-19.
    """
    values = [meter_days.get(d) for d in counterpart_days(day, as_of)]
    if all(v is not None for v in values):
        found = sum((v for v in values if v is not None), Fraction(0))
        return found / len(values), PROJECTION_PREVIOUS_YEAR
    if average is not None:
        return average[0], PROJECTION_AVERAGE
    return None


def project(
    service: Service,
    first: date,
    last: date,
    meter_days: Mapping[date, Fraction] | None,
    as_of: date,
) -> Projection:
    """Project the gross costs of the days from `first` through `last`.

    `meter_days` is the consumption per local day while a meter is bound
    (days without meter rows are absent), else None; only days before
    `as_of` are used. The days must not lie before `as_of`. Raises
    `CalculationError` where fixed costs cannot be computed.
    """
    if first < as_of:
        raise ValueError("a projection starts on or after as_of")
    consumption_based = service.has_unit_prices and meter_days is not None
    basis = {source: 0 for source in SOURCES}
    prices = _Prices(service, first) if service.has_unit_prices else None
    average = None
    if consumption_based and meter_days is not None:
        meter_days = {d: v for d, v in meter_days.items() if d < as_of}
        average = average_daily(meter_days, as_of)
    unavailable = False
    days: list[ProjectedDay] = []
    assumed = False
    day = first
    while day <= last:
        price, is_assumed = (None, False) if prices is None else prices.on(day)
        consumption = source = None
        if consumption_based and meter_days is not None:
            found = day_consumption(meter_days, day, as_of, average)
            if found is None:
                unavailable = True
            else:
                consumption, source = found
        if source is not None:
            basis[source] += 1
        # An assumed price only matters where consumption is priced.
        assumed = assumed or (is_assumed and consumption is not None)
        days.append(
            ProjectedDay(
                day=day,
                fixed=fixed_cost_on(service, day),
                consumption=consumption,
                source=source,
                price=price,
                assumed_price=is_assumed,
                credits=fixed_credits_on(service, day),
            )
        )
        day += ONE_DAY

    if not consumption_based:
        kind = PROJECTION_FIXED_ONLY
    elif unavailable:
        kind = PROJECTION_UNAVAILABLE
    elif basis[PROJECTION_AVERAGE]:
        kind = PROJECTION_AVERAGE
    else:
        kind = PROJECTION_PREVIOUS_YEAR
    if kind == PROJECTION_UNAVAILABLE:
        # The balance is reported without the consumption part (CAL-13).
        days = [
            ProjectedDay(
                d.day, d.fixed, None, None, d.price, d.assumed_price, d.credits
            )
            for d in days
        ]
        basis = {source: 0 for source in SOURCES}
        assumed = False
    return Projection(
        as_of=as_of,
        first=first,
        last=last,
        days=tuple(days),
        projection=kind,
        basis_days=basis,
        assumed_prices=assumed,
    )


def twelve_months_after(day: date) -> tuple[date, date]:
    """The 12 months after `day`: the next day through the same day a year on.

    The range CAL-14 projects after the end of the current billing period.
    """
    return day + ONE_DAY, add_months(day + ONE_DAY, 12) - ONE_DAY
