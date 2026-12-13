"""Meter binding and consumption costs per hour (DAT-13, CAL-08, CAL-09).

A service of a meter category may name a long-term statistic with a sum as its
meter: the subentry key `meter` (D-33). This module checks such a binding,
reads the consumption per hour in the service unit and prices each hour with
the gross unit price of the local date on which the hour starts. It is the
shared base of the consumption cost statistic (ENE-07) and of cost figures per
local day.

Reads wait for the recorder's queue (D-30) and run in the recorder's executor.
Consumption and costs are exact `Fraction`s (CAL-01); nothing here logs them
(SEC-06).
"""

from __future__ import annotations

from bisect import bisect_right
from collections.abc import Iterable, Mapping
from dataclasses import dataclass
from datetime import UTC, date, datetime, timedelta
from fractions import Fraction
from typing import Any, Final

from homeassistant.components.recorder import get_instance
from homeassistant.components.recorder.statistics import (
    STATISTIC_UNIT_TO_UNIT_CONVERTER,
    UNIT_CLASS_TO_UNIT_CONVERTER,
    async_list_statistic_ids,
    statistics_during_period,
)
from homeassistant.const import UnitOfEnergy, UnitOfVolume
from homeassistant.core import HomeAssistant
from homeassistant.util import dt as dt_util

from .calculator import (
    ONE_DAY,
    CalculationError,
    UnitPrice,
    contract_last_day,
    period_spans,
    unit_price_on,
)
from .domain_const import (
    CATEGORY_ELECTRICITY,
    CATEGORY_ELECTRICITY_FEED_IN,
    CATEGORY_GAS,
    CATEGORY_WATER,
    GAS_UNIT_KWH,
    GAS_UNIT_M3,
)
from .model import Service
from .statistics import async_wait_for_queue

# Subentry key of the meter's statistic ID (DAT-13).
CONF_METER: Final = "meter"

# Categories that may have a meter (DAT-13).
METER_CATEGORIES: Final = frozenset(
    {CATEGORY_ELECTRICITY, CATEGORY_ELECTRICITY_FEED_IN, CATEGORY_GAS, CATEGORY_WATER}
)

UNIT_CLASS_ENERGY: Final = "energy"
UNIT_CLASS_VOLUME: Final = "volume"

# Problems of a meter binding (DAT-13); flow errors and repair causes.
ERR_METER_UNKNOWN: Final = "meter_unknown"
ERR_METER_NO_SUM: Final = "meter_no_sum"
ERR_METER_UNIT_CLASS: Final = "meter_unit_class"

# Before any row: the lower bound of a read of the whole history.
_BEFORE_ALL_ROWS = datetime(1970, 1, 1, tzinfo=UTC)
ONE_HOUR = timedelta(hours=1)


@dataclass(frozen=True, slots=True)
class Meter:
    """A bound meter: its statistic and the unit consumption is read in."""

    statistic_id: str
    unit_class: str
    unit: str


@dataclass(frozen=True, slots=True)
class MeterHour:
    """The consumption of one hour with a meter row (CAL-08)."""

    start: datetime
    consumption: Fraction


@dataclass(frozen=True, slots=True)
class PricedHour:
    """An hour's consumption and its price (CAL-09).

    `price` is the unit price of the local date `day` on which the hour
    starts; None if that date has no price (the hour is unpriced).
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


# --- Binding (DAT-13) -----------------------------------------------------------------


def meter_unit(category: str | None, gas_unit: str | None) -> tuple[str, str] | None:
    """Unit class and unit consumption is read in; None if no meter is allowed."""
    if category in (CATEGORY_ELECTRICITY, CATEGORY_ELECTRICITY_FEED_IN):
        return UNIT_CLASS_ENERGY, UnitOfEnergy.KILO_WATT_HOUR
    if category == CATEGORY_GAS and gas_unit == GAS_UNIT_KWH:
        return UNIT_CLASS_ENERGY, UnitOfEnergy.KILO_WATT_HOUR
    if category == CATEGORY_GAS and gas_unit == GAS_UNIT_M3:
        return UNIT_CLASS_VOLUME, UnitOfVolume.CUBIC_METERS
    if category == CATEGORY_WATER:
        return UNIT_CLASS_VOLUME, UnitOfVolume.CUBIC_METERS
    return None


def service_meter(data: Mapping[str, Any]) -> Meter | None:
    """The meter of a service from its subentry data, or None."""
    statistic_id = data.get(CONF_METER)
    unit = meter_unit(data.get("category"), data.get("gas_unit"))
    if not statistic_id or unit is None:
        return None
    return Meter(statistic_id, *unit)


def effective_unit_class(metadata: Mapping[str, Any]) -> str | None:
    """The unit class the recorder converts a statistic with.

    As the recorder does: the stored unit class if the unit belongs to it,
    else the class of the unit (statistics written before unit classes).
    """
    unit = metadata.get("statistics_unit_of_measurement")
    converter = UNIT_CLASS_TO_UNIT_CONVERTER.get(metadata.get("unit_class"))
    if converter is not None and unit in converter.VALID_UNITS:
        return converter.UNIT_CLASS
    converter = STATISTIC_UNIT_TO_UNIT_CONVERTER.get(unit)
    return None if converter is None else converter.UNIT_CLASS


def meter_problem(metadata: Mapping[str, Any] | None, unit_class: str) -> str | None:
    """The DAT-13 problem of a statistic's metadata, or None if it fits."""
    if metadata is None:
        return ERR_METER_UNKNOWN
    if not metadata.get("has_sum"):
        return ERR_METER_NO_SUM
    if effective_unit_class(metadata) != unit_class:
        return ERR_METER_UNIT_CLASS
    return None


async def async_meter_problem(
    hass: HomeAssistant, statistic_id: str, unit_class: str
) -> str | None:
    """Check a meter against the recorder's metadata (DAT-13, IFC-11)."""
    found = await async_list_statistic_ids(hass, {statistic_id})
    metadata = next((m for m in found if m["statistic_id"] == statistic_id), None)
    return meter_problem(metadata, unit_class)


async def async_first_meter_day(hass: HomeAssistant, statistic_id: str) -> date | None:
    """The local date of the meter's first row, or None without rows (CFG-06)."""
    await async_wait_for_queue(hass)
    return await get_instance(hass).async_add_executor_job(
        _first_meter_day, hass, statistic_id
    )


def _first_meter_day(hass: HomeAssistant, statistic_id: str) -> date | None:
    """Find the first month with rows, then its first hour."""
    months = statistics_during_period(
        hass, _BEFORE_ALL_ROWS, None, {statistic_id}, "month", None, {"sum"}
    ).get(statistic_id)
    if not months:
        return None
    month = dt_util.utc_from_timestamp(months[0]["start"])
    hours = statistics_during_period(
        hass,
        month,
        month + timedelta(days=32),
        {statistic_id},
        "hour",
        None,
        {"sum"},
    ).get(statistic_id)
    first = hours[0]["start"] if hours else months[0]["start"]
    return dt_util.as_local(dt_util.utc_from_timestamp(first)).date()


# --- Reading (CAL-08) -----------------------------------------------------------------


def local_midnight(day: date) -> datetime:
    """Local midnight of `day` in UTC."""
    return dt_util.as_utc(dt_util.start_of_local_day(day))


def first_hour_of(day: date) -> datetime:
    """The first full UTC hour starting on or after local midnight of `day`.

    Meter rows start on full hours, so the rows of `day` start here or later.
    """
    start = local_midnight(day)
    hour = start.replace(minute=0, second=0, microsecond=0)
    return hour if hour == start else hour + ONE_HOUR


def current_hour() -> datetime:
    """Start of the current UTC hour: rows before it are complete."""
    return dt_util.utcnow().replace(minute=0, second=0, microsecond=0)


async def async_read_hours(
    hass: HomeAssistant, meter: Meter, start: datetime, end: datetime | None
) -> list[MeterHour]:
    """The meter's hours starting in [start, end), in the service unit (CAL-08).

    The change of the first hour is relative to the last sum before `start`.
    A negative change is kept.
    """
    await async_wait_for_queue(hass)
    return await get_instance(hass).async_add_executor_job(
        _read_hours, hass, meter, start, end
    )


def _read_hours(
    hass: HomeAssistant, meter: Meter, start: datetime, end: datetime | None
) -> list[MeterHour]:
    rows = statistics_during_period(
        hass,
        start,
        end,
        {meter.statistic_id},
        "hour",
        {meter.unit_class: meter.unit},
        {"change"},
    ).get(meter.statistic_id, [])
    return [
        # The float is converted exactly (CAL-09).
        MeterHour(dt_util.utc_from_timestamp(row["start"]), Fraction(row["change"]))
        for row in rows
        if row.get("change") is not None
    ]


# --- Pricing (CAL-09) -----------------------------------------------------------------


def unit_price_or_none(service: Service, day: date) -> UnitPrice | None:
    """The unit price of `day`; None without one or where it cannot be computed.

    Validation (DAT-12) prevents data that cannot be computed; such a day
    counts as unpriced.
    """
    try:
        return unit_price_on(service, day)
    except CalculationError:
        return None


def price_hours(
    service: Service,
    hours: Iterable[MeterHour],
    cache: dict[date, UnitPrice | None] | None = None,
) -> list[PricedHour]:
    """Price each hour with the unit price of its local start date (CAL-09)."""
    prices = {} if cache is None else cache
    priced: list[PricedHour] = []
    for hour in hours:
        day = dt_util.as_local(hour.start).date()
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


async def async_daily_consumption(
    hass: HomeAssistant, service: Service, meter: Meter, first: date, last: date
) -> dict[date, DayConsumption]:
    """Consumption and its costs per local day from `first` through `last`.

    Only days with meter rows are included; the change of the first hour is
    relative to the meter's sum before `first`.
    """
    hours = await async_read_hours(
        hass, meter, first_hour_of(first), first_hour_of(last + ONE_DAY)
    )
    return daily_totals(price_hours(service, hours))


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
