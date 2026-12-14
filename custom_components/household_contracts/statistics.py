"""Fixed-cost statistic per service (ENE-02, ENE-04 to ENE-06).

One external statistic per service with fixed components: a row per local day
from the first contract start through today, holding the cumulative gross
fixed costs. The recorder's write functions only queue a job, and the queue is
worked off in order, so a clear queued before an import is done first.

What was written is remembered per runtime object, so that a later update
writes only from the first changed day. The first update of a runtime (setup,
reload) has nothing to compare with and reads the last stored row (ENE-05).
"""

from __future__ import annotations

import logging
import uuid
from dataclasses import dataclass
from datetime import UTC, date, datetime, timedelta
from typing import TYPE_CHECKING
from weakref import WeakKeyDictionary

from homeassistant.components.recorder import get_instance
from homeassistant.components.recorder.models import (
    StatisticData,
    StatisticMeanType,
    StatisticMetaData,
)
from homeassistant.components.recorder.statistics import (
    async_add_external_statistics,
    async_list_statistic_ids,
    get_last_statistics,
)
from homeassistant.components.recorder.tasks import SynchronizeTask
from homeassistant.core import CoreState, HomeAssistant, callback
from homeassistant.helpers.translation import async_get_translations
from homeassistant.util import dt as dt_util

from .const import CONF_CURRENCY, DOMAIN, KEY_FIXED_COSTS
from .core.constants import SERVICES
from .core.pricing import (
    DailyCost,
    first_contract_start,
    fixed_cost_series,
    has_fixed_components,
)
from .model import Service

if TYPE_CHECKING:
    from .runtime import HouseholdRuntime, ServiceInfo

_LOGGER = logging.getLogger(__name__)

# Translation of "fixed costs" in the statistic name (ENE-02).
LABEL_CATEGORY = "entity"
LABEL_KEY = f"component.{DOMAIN}.{LABEL_CATEGORY}.sensor.{KEY_FIXED_COSTS}.name"
LABEL_FALLBACK = "fixed costs"

# Lower bound of a ranged clear: before any row (the recorder wants both bounds).
_BEFORE_ALL_ROWS = datetime(1970, 1, 1, tzinfo=UTC)


@dataclass(frozen=True, slots=True)
class _Written:
    """What a runtime last wrote for a service; no `sums` means cleared."""

    time_zone: str
    name: str
    first: date | None = None
    sums: tuple[float, ...] = ()


@dataclass(frozen=True, slots=True)
class Stored:
    """The last row and the name the recorder has for a statistic."""

    start: datetime | None
    total: float | None
    name: str | None


_WRITTEN: WeakKeyDictionary[HouseholdRuntime, dict[str, _Written]] = WeakKeyDictionary()


def statistic_id(service_id: str) -> str:
    """The statistic ID of a service; it contains no name (ENE-02)."""
    return f"{DOMAIN}:fixed_costs_{uuid.UUID(service_id).hex}"


async def async_update_statistics(runtime: HouseholdRuntime) -> None:
    """Bring the statistic of every service up to date (ENE-02, ENE-04, ENE-05)."""
    hass = runtime.hass
    translations = await async_get_translations(
        hass, hass.config.language, LABEL_CATEGORY, {DOMAIN}
    )
    label = translations.get(LABEL_KEY, LABEL_FALLBACK)
    written = _WRITTEN.setdefault(runtime, {})
    for service_id, info in list(runtime.services.items()):
        try:
            stored = None
            if service_id not in written:
                stored = await async_read_stored(hass, statistic_id(service_id))
            # No await from here to the queued writes: a removal in between
            # would otherwise be followed by rows of the removed service.
            _async_update_service(
                runtime, info, f"{info.name} {label}", written, stored
            )
        except Exception as err:
            # A recorder or computation error of one service must not stop the
            # others (ARC-02, B-06). IDs and classes only (SEC-03).
            _LOGGER.warning(
                "No statistic for service %s: %s", service_id, type(err).__name__
            )


async def async_clear_statistic(hass: HomeAssistant, service_id: str) -> None:
    """Clear the statistic of a removed service (ENE-06)."""
    for written in _WRITTEN.values():
        written.pop(service_id, None)
    get_instance(hass).async_clear_statistics([statistic_id(service_id)])


async def async_clear_all_statistics(hass: HomeAssistant) -> None:
    """Clear every statistic of the integration (hub removal, time zone).

    The next update of a runtime then finds no rows and writes them in full.
    """
    await async_wait_for_queue(hass)
    ids = [
        found["statistic_id"]
        for found in await async_list_statistic_ids(hass)
        if found["source"] == DOMAIN
    ]
    if ids:
        get_instance(hass).async_clear_statistics(ids)
    _WRITTEN.clear()


async def async_wait_for_queue(hass: HomeAssistant) -> None:
    """Wait for queued writes, so that a read sees them.

    A task of its own in the queue: `async_block_till_done` returns at once
    while the recorder is still working on the last job it took. Only while
    running: during the start the recorder does not work off its queue yet,
    and nothing has been queued before.
    """
    if hass.state is CoreState.running:
        done = hass.loop.create_future()
        get_instance(hass).queue_task(SynchronizeTask(done))
        await done


async def async_read_stored(hass: HomeAssistant, stat_id: str) -> Stored:
    """Read the last stored row and the name of a statistic (ENE-05)."""
    await async_wait_for_queue(hass)
    rows = await get_instance(hass).async_add_executor_job(
        get_last_statistics, hass, 1, stat_id, False, {"sum"}
    )
    metadata = await async_list_statistic_ids(hass, {stat_id})
    name = metadata[0]["name"] if metadata else None
    if not (last := rows.get(stat_id)):
        return Stored(None, None, name)
    return Stored(dt_util.utc_from_timestamp(last[0]["start"]), last[0]["sum"], name)


def _row_start(day: date) -> datetime:
    """Local midnight of `day` in UTC, rounded up to the full hour (ENE-02)."""
    start = dt_util.as_utc(dt_util.start_of_local_day(day))
    hour = start.replace(minute=0, second=0, microsecond=0)
    return hour if hour == start else hour + timedelta(hours=1)


@callback
def _async_update_service(
    runtime: HouseholdRuntime,
    info: ServiceInfo,
    name: str,
    written: dict[str, _Written],
    stored: Stored | None,
) -> None:
    """Queue what one service needs: nothing, a clear or rows from a day on.

    `stored` is given when the runtime has not written the service yet.
    """
    hass = runtime.hass
    stat_id = statistic_id(info.service_id)
    time_zone = hass.config.time_zone
    previous = written.get(info.service_id)
    service = Service.from_parts(info.data, runtime.data[SERVICES].get(info.service_id))
    today = runtime.today()
    first = first_contract_start(service)

    if first is None or first > today or not has_fixed_components(service):
        if previous is None or previous.sums:
            get_instance(hass).async_clear_statistics([stat_id])
        written[info.service_id] = _Written(time_zone, name)
        return

    days = list(fixed_cost_series(service, today))
    sums = tuple(float(entry.cumulative) for entry in days)
    # Index of the first day to write; None rewrites the whole statistic.
    since: int | None
    if previous is None:
        assert stored is not None
        since = _resume_index(days, sums, stored)
        old_name = stored.name
    else:
        since = _changed_index(previous, time_zone, first, sums, today)
        old_name = previous.name
        if since is not None and previous.first and previous.first < first:
            get_instance(hass).async_clear_statistics(
                [stat_id], start_time=_BEFORE_ALL_ROWS, end_time=_row_start(first)
            )

    if since is None:
        get_instance(hass).async_clear_statistics([stat_id])
        since = 0
    elif since == len(days) and old_name != name:
        # The name is updated by an import, so the last row is written again.
        since -= 1

    if since < len(days):
        metadata = StatisticMetaData(
            statistic_id=stat_id,
            source=DOMAIN,
            name=name,
            unit_of_measurement=runtime.entry.data[CONF_CURRENCY],
            unit_class=None,
            mean_type=StatisticMeanType.NONE,
            has_sum=True,
        )
        async_add_external_statistics(
            hass,
            metadata,
            [
                StatisticData(start=_row_start(entry.day), state=total, sum=total)
                for entry, total in zip(days[since:], sums[since:], strict=True)
            ],
        )
    written[info.service_id] = _Written(time_zone, name, first, sums)


def _resume_index(
    days: list[DailyCost], sums: tuple[float, ...], stored: Stored
) -> int | None:
    """Where to continue after the last stored row (ENE-05).

    None if there is no row, or if it is not one the data gives today.
    """
    if stored.start is None:
        return None
    for index in range(len(days) - 1, -1, -1):
        start = _row_start(days[index].day)
        if start == stored.start:
            return index + 1 if sums[index] == stored.total else None
        if start < stored.start:
            break
    return None


def _changed_index(
    previous: _Written,
    time_zone: str,
    first: date,
    sums: tuple[float, ...],
    today: date,
) -> int | None:
    """First day whose row differs from what was written (ENE-04).

    None if the rows cannot be corrected in place: another time zone, or rows
    after today.
    """
    if previous.time_zone != time_zone:
        return None
    if previous.first is None:
        return 0
    if previous.first + timedelta(days=len(previous.sums) - 1) > today:
        return None
    if previous.first != first:
        return 0
    for index, (old, new) in enumerate(zip(previous.sums, sums, strict=False)):
        if old != new:
            return index
    return len(previous.sums)
