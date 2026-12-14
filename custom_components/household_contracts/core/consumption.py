"""Consumption per hour and per day, priced.

Pure: the hours come from the meter reads of `infra.recorder.meter`, and the
local date of an hour is a function the caller passes in. Each hour is
priced with the gross unit price of the local date on which it starts.
Consumption and costs are exact `Fraction`s; nothing here logs them.

Spec: CAL-08, CAL-09, ENE-08, CAL-01, SEC-06.
"""

from __future__ import annotations

from bisect import bisect_right
from collections.abc import Callable, Iterable
from dataclasses import dataclass
from datetime import date, datetime
from fractions import Fraction
from typing import TYPE_CHECKING

from .dates import ONE_DAY
from .pricing import UnitPrice, unit_price_or_none
from .terms import contract_last_day, period_spans

if TYPE_CHECKING:
    from .model.entities import Service


@dataclass(frozen=True, slots=True)
class MeterHour:
    """The consumption of one hour with a meter row. Spec: CAL-08."""

    start: datetime
    consumption: Fraction


@dataclass(frozen=True, slots=True)
class PricedHour:
    """An hour's consumption and its price.

    `price` is the unit price of the local date `day` on which the hour
    starts; None if that date has no price (the hour is unpriced).

    Spec: CAL-09.
    """

    start: datetime
    day: date
    consumption: Fraction
    price: UnitPrice | None

    @property
    def cost(self) -> Fraction:
        """Gross cost; zero if unpriced."""
        return (
            Fraction(0) if self.price is None else self.consumption * self.price.gross
        )

    @property
    def net(self) -> Fraction:
        """Net cost; zero if unpriced."""
        return Fraction(0) if self.price is None else self.consumption * self.price.net


@dataclass(frozen=True, slots=True)
class DayConsumption:
    """Consumption and its costs on one local day: the sum over its hours.

    `price` is the unit price of the day (prices change only at local
    midnight, ARC-06); None if the day has no price.
    """

    day: date
    consumption: Fraction
    cost: Fraction
    net: Fraction
    hours: int
    price: UnitPrice | None

    @property
    def priced(self) -> bool:
        """Whether the day has a price."""
        return self.price is not None


# --- Pricing (CAL-09) -----------------------------------------------------------------


def price_hours(
    service: Service,
    hours: Iterable[MeterHour],
    local_date: Callable[[datetime], date],
    cache: dict[date, UnitPrice | None] | None = None,
) -> list[PricedHour]:
    """Price each hour with the unit price of its local start date.

    `local_date` maps an hour's start to its local date; the time zone is
    the caller's, so that this stays pure. `cache` keeps the prices per day
    across calls.

    Spec: CAL-09.
    """
    prices = {} if cache is None else cache
    priced: list[PricedHour] = []
    for hour in hours:
        day = local_date(hour.start)
        if day not in prices:
            prices[day] = unit_price_or_none(service, day)
        priced.append(PricedHour(hour.start, day, hour.consumption, prices[day]))
    return priced


def daily_totals(hours: Iterable[PricedHour]) -> dict[date, DayConsumption]:
    """Sum priced hours per local day; days without a meter row are absent."""
    totals: dict[date, DayConsumption] = {}
    for hour in hours:
        old = totals.get(hour.day)
        if old is None:
            totals[hour.day] = DayConsumption(
                hour.day, hour.consumption, hour.cost, hour.net, 1, hour.price
            )
        else:
            totals[hour.day] = DayConsumption(
                hour.day,
                old.consumption + hour.consumption,
                old.cost + hour.cost,
                old.net + hour.net,
                old.hours + 1,
                old.price,
            )
    return totals


# --- Price changes (ENE-08) -----------------------------------------------------------


type PriceSegments = tuple[tuple[date, Fraction | None], ...]


def price_segments(service: Service, first: date, last: date) -> PriceSegments:
    """The gross unit price from `first` through `last` as constant segments.

    Each entry is the first day of a segment and the price from then on.
    The price can change only at a contract start or end, a price period
    boundary, a tax period or a conversion period; it is evaluated there.
    """
    points = {first}
    for contract in service.contracts:
        points.add(contract.start)
        if (end := contract_last_day(contract)) is not None:
            points.add(end + ONE_DAY)
        for span in period_spans(contract):
            points.add(span.first)
            if span.last is not None:
                points.add(span.last + ONE_DAY)
    points.update(period.valid_from for period in service.tax_periods)
    points.update(period.valid_from for period in service.conversion_periods)
    segments: list[tuple[date, Fraction | None]] = []
    for day in sorted(p for p in points if first <= p <= last):
        price = unit_price_or_none(service, day)
        value = None if price is None else price.gross
        if not segments or segments[-1][1] != value:
            segments.append((day, value))
    return tuple(segments)


def _segment_value(segments: PriceSegments, day: date) -> Fraction | None:
    index = bisect_right(segments, day, key=lambda segment: segment[0]) - 1
    return segments[index][1] if index >= 0 else None


def first_price_change(
    old: PriceSegments, new: PriceSegments, last: date
) -> date | None:
    """The first day through `last` on which the two prices differ, or None."""
    for day in sorted({s[0] for s in old} | {s[0] for s in new}):
        if day > last:
            break
        if _segment_value(old, day) != _segment_value(new, day):
            return day
    return None
