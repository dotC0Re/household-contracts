"""Synthetic meter statistics for the release 0.2 tests (DAT-13, CAL-08, ENE-07).

Meters are external statistics of the made-up source `test`; their IDs, sums
and units are synthetic.
"""

from __future__ import annotations

from collections.abc import Iterable
from datetime import UTC, datetime, timedelta
from types import MappingProxyType
from typing import Any

from homeassistant.components.recorder import get_instance
from homeassistant.components.recorder.models import (
    StatisticData,
    StatisticMeanType,
    StatisticMetaData,
)
from homeassistant.components.recorder.statistics import (
    async_add_external_statistics,
    statistics_during_period,
)
from homeassistant.config_entries import ConfigSubentry
from homeassistant.core import HomeAssistant
from homeassistant.util import dt as dt_util
from pytest_homeassistant.components.recorder.common import async_wait_recording_done

from custom_components.household_contracts.const import (
    CONF_SERVICE_ID,
    SUBENTRY_TYPE_SERVICE,
)

from .test_store import service_id

POWER_METER = "test:synthetic_power_meter"
POWER_METER_WH = "test:synthetic_power_meter_wh"
FEED_IN_METER = "test:synthetic_feed_in_meter"
GAS_METER = "test:synthetic_gas_meter"
WATER_METER = "test:synthetic_water_meter"
NO_SUM_METER = "test:synthetic_temperature"

ONE_HOUR = timedelta(hours=1)


def utc(moment: str) -> datetime:
    """A UTC time from `YYYY-MM-DDTHH:MM`."""
    return datetime.fromisoformat(moment).replace(tzinfo=UTC)


def meter_subentry(
    number: int,
    name: str = "Synthetic power",
    category: str = "electricity",
    meter: str | None = POWER_METER,
    gas_unit: str | None = None,
) -> ConfigSubentry:
    """A service subentry with master data and a bound meter (DAT-13)."""
    data: dict[str, Any] = {
        CONF_SERVICE_ID: service_id(number),
        "name": name,
        "category": category,
    }
    if gas_unit is not None:
        data["gas_unit"] = gas_unit
    if meter is not None:
        data["meter"] = meter
    return ConfigSubentry(
        data=MappingProxyType(data),
        subentry_type=SUBENTRY_TYPE_SERVICE,
        title=name,
        unique_id=service_id(number),
    )


def hourly(
    first: datetime, changes: Iterable[float], before: float = 0.0
) -> list[tuple[datetime, float]]:
    """Consecutive hours from `first` with these changes, as (start, sum)."""
    rows = []
    total = before
    start = first
    for change in changes:
        total += change
        rows.append((start, total))
        start += ONE_HOUR
    return rows


async def add_meter(
    hass: HomeAssistant,
    stat_id: str,
    rows: Iterable[tuple[datetime, float]],
    unit: str = "kWh",
    unit_class: str | None = "energy",
    *,
    has_sum: bool = True,
) -> None:
    """Import meter rows (start, sum) and wait until they are stored."""
    metadata = StatisticMetaData(
        statistic_id=stat_id,
        source=stat_id.split(":", 1)[0],
        name=None,
        unit_of_measurement=unit,
        unit_class=unit_class,
        mean_type=StatisticMeanType.ARITHMETIC
        if not has_sum
        else StatisticMeanType.NONE,
        has_sum=has_sum,
    )
    data = [
        StatisticData(start=start, sum=total, state=total)
        if has_sum
        else StatisticData(start=start, mean=total, min=total, max=total)
        for start, total in rows
    ]
    async_add_external_statistics(hass, metadata, data)
    await async_wait_recording_done(hass)


async def read_rows(hass: HomeAssistant, stat_id: str) -> list[tuple[datetime, float]]:
    """Stored hourly rows of a statistic as (UTC start, sum)."""
    await async_wait_recording_done(hass)
    found = await get_instance(hass).async_add_executor_job(
        statistics_during_period,
        hass,
        datetime(1990, 1, 1, tzinfo=UTC),
        None,
        {stat_id},
        "hour",
        None,
        {"state", "sum"},
    )
    rows = []
    for row in found.get(stat_id, []):
        assert row["state"] == row["sum"]
        rows.append((dt_util.utc_from_timestamp(row["start"]), row["sum"]))
    return rows
