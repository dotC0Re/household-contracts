"""The meter of a service: binding checks and hourly reads.

A service of a meter category may name a long-term statistic with a sum as
its meter: the subentry key `meter`. This module checks such a
binding against the recorder's metadata and reads the consumption per hour
in the service unit; `core.consumption` prices it. Reads wait for the
recorder's queue and run in the recorder's executor.

Spec: DAT-13, CAL-08, D-33, D-30.
"""

from __future__ import annotations

from collections.abc import Iterable, Mapping
from dataclasses import dataclass
from datetime import date, datetime, timedelta
from fractions import Fraction
from typing import TYPE_CHECKING, Any, Final

from homeassistant.components.recorder import get_instance
from homeassistant.components.recorder.statistics import (
    STATISTIC_UNIT_TO_UNIT_CONVERTER,
    UNIT_CLASS_TO_UNIT_CONVERTER,
    async_list_statistic_ids,
    statistics_during_period,
)
from homeassistant.core import HomeAssistant
from homeassistant.util import dt as dt_util

from ...core.categories import meter_unit
from ...core.consumption import (
    DayConsumption,
    MeterHour,
    PricedHour,
    daily_totals,
    price_hours,
)
from ...core.dates import ONE_DAY
from ...core.errors import ERR_METER_NO_SUM, ERR_METER_UNIT_CLASS, ERR_METER_UNKNOWN
from .time import BEFORE_ALL_ROWS, async_wait_for_queue, first_hour_of, local_date

if TYPE_CHECKING:
    from ...core.model.entities import Service
    from ...core.pricing import UnitPrice

# Subentry key of the meter's statistic ID (DAT-13).
CONF_METER: Final = "meter"


@dataclass(frozen=True, slots=True)
class Meter:
    """A bound meter: its statistic and the unit consumption is read in."""

    statistic_id: str
    unit_class: str
    unit: str


# --- Binding (DAT-13) -----------------------------------------------------------------


def service_meter(data: Mapping[str, Any]) -> Meter | None:
    """The meter of a service from its subentry data, or None."""
    statistic_id = data.get(CONF_METER)
    unit = meter_unit(data.get("category"), data.get("gas_unit"))
    if not statistic_id or unit is None:
        return None
    return Meter(statistic_id, *unit)


def calculation_meter(data: Mapping[str, Any] | None, service: Service) -> Meter | None:
    """The meter a calculation reads for `service`, or None.

    Only a category with unit prices prices its consumption, so a
    meter of another category is never read; `data` is the subentry data.
    One rule for the balance, the costs, the overview and the comparisons.

    Spec: CAL-09, B-07.
    """
    if data is None or not service.has_unit_prices:
        return None
    return service_meter(data)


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
    """Check a meter against the recorder's metadata. Spec: DAT-13, IFC-11."""
    found = await async_list_statistic_ids(hass, {statistic_id})
    metadata = next((m for m in found if m["statistic_id"] == statistic_id), None)
    return meter_problem(metadata, unit_class)


async def async_first_meter_day(hass: HomeAssistant, statistic_id: str) -> date | None:
    """The local date of the meter's first row, or None without rows. Spec: CFG-06."""
    await async_wait_for_queue(hass)
    return await get_instance(hass).async_add_executor_job(
        _first_meter_day, hass, statistic_id
    )


def _first_meter_day(hass: HomeAssistant, statistic_id: str) -> date | None:
    """Find the first month with rows, then its first hour."""
    months = statistics_during_period(
        hass, BEFORE_ALL_ROWS, None, {statistic_id}, "month", None, {"sum"}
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
    return local_date(dt_util.utc_from_timestamp(first))


# --- Reading (CAL-08) -----------------------------------------------------------------


async def async_read_hours(
    hass: HomeAssistant, meter: Meter, start: datetime, end: datetime | None
) -> list[MeterHour]:
    """The meter's hours starting in [start, end), in the service unit.

    The change of the first hour is relative to the last sum before `start`.
    A negative change is kept.

    Spec: CAL-08.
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
        MeterHour(dt_util.utc_from_timestamp(row["start"]), Fraction(change))
        for row in rows
        if (change := row.get("change")) is not None
    ]


def price_meter_hours(
    service: Service,
    hours: Iterable[MeterHour],
    cache: dict[date, UnitPrice | None] | None = None,
) -> list[PricedHour]:
    """`price_hours` with the local date of Home Assistant's time zone, the
    one every recorder hour is priced by.

    Spec: CAL-08.
    """
    return price_hours(service, hours, local_date, cache)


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
    return daily_totals(price_meter_hours(service, hours))
