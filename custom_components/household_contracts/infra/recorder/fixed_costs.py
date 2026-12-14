"""Fixed-cost statistic per service (ENE-02, ENE-04 to ENE-06).

One external statistic per service with fixed components: a row per local day
from the first contract start through today, holding the cumulative gross
fixed costs. The recorder's write functions only queue a job, and the queue is
worked off in order, so a clear queued before an import is done first.

`FixedCosts` belongs to one runtime and remembers what it wrote, so that a
later update writes only from the first changed day. A new runtime (setup,
reload) has nothing to compare with and reads the last stored row.
Clearing all statistics of the integration makes every writer forget, through
a counter in `hass.data`, because the hub removal clears them without a
runtime. The day series is computed in the executor, since it grows
with the years of contract history.

Spec: ENE-05, B-20, ARC-03 amended, B-04.
"""

from __future__ import annotations

import logging
import uuid
from copy import deepcopy
from dataclasses import dataclass
from datetime import date, datetime, timedelta
from typing import TYPE_CHECKING, Final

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
from homeassistant.core import HomeAssistant
from homeassistant.helpers.translation import async_get_translations
from homeassistant.util import dt as dt_util

from ...const import DOMAIN, KEY_FIXED_COSTS
from ...core.constants import SERVICES
from ...core.model.entities import Service
from ...core.pricing import (
    DailyCost,
    first_contract_start,
    fixed_cost_series,
    has_fixed_components,
)
from .time import (
    BEFORE_ALL_ROWS,
    async_wait_for_queue,
    first_hour_of,
)

if TYPE_CHECKING:
    from ..runtime.runtime import HouseholdRuntime

from ...core.errors import log_failure

_LOGGER = logging.getLogger(__name__)

# Translation of "fixed costs" in the statistic name (ENE-02).
LABEL_CATEGORY = "entity"
LABEL_KEY = f"component.{DOMAIN}.{LABEL_CATEGORY}.sensor.{KEY_FIXED_COSTS}.name"
LABEL_FALLBACK = "fixed costs"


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


# Counter of "all statistics cleared" in `hass.data`; a writer that saw
# another value forgets what it wrote.
DATA_CLEARED: Final = f"{DOMAIN}_statistics_cleared"


def statistic_id(service_id: str) -> str:
    """The statistic ID of a service; it contains no name. Spec: ENE-02."""
    return f"{DOMAIN}:fixed_costs_{uuid.UUID(service_id).hex}"


def cleared_count(hass: HomeAssistant) -> int:
    """How often all statistics of the integration were cleared."""
    count: int = hass.data.get(DATA_CLEARED, 0)
    return count


async def async_clear_statistic(hass: HomeAssistant, service_id: str) -> None:
    """Clear the statistic of a removed service.

    The runtime's writer forgets the service itself (`FixedCosts.forget`).

    Spec: ENE-06.
    """
    get_instance(hass).async_clear_statistics([statistic_id(service_id)])


async def async_clear_all_statistics(hass: HomeAssistant) -> None:
    """Clear every statistic of the integration (hub removal, time zone).

    Both writers of every runtime then find no rows and write them in full.
    """
    await async_wait_for_queue(hass)
    ids = [
        found["statistic_id"]
        for found in await async_list_statistic_ids(hass)
        if found["source"] == DOMAIN
    ]
    if ids:
        get_instance(hass).async_clear_statistics(ids)
    hass.data[DATA_CLEARED] = cleared_count(hass) + 1


async def async_read_stored(hass: HomeAssistant, stat_id: str) -> Stored:
    """Read the last stored row and the name of a statistic. Spec: ENE-05."""
    await async_wait_for_queue(hass)
    rows = await get_instance(hass).async_add_executor_job(
        get_last_statistics, hass, 1, stat_id, False, {"sum"}
    )
    metadata = await async_list_statistic_ids(hass, {stat_id})
    name = metadata[0]["name"] if metadata else None
    if not (last := rows.get(stat_id)):
        return Stored(None, None, name)
    return Stored(dt_util.utc_from_timestamp(last[0]["start"]), last[0]["sum"], name)


@dataclass(frozen=True, slots=True)
class _Series:
    """The day series of a service today; `first` None means nothing to write."""

    first: date | None
    days: list[DailyCost]
    sums: tuple[float, ...]


def _series(service: Service, today: date) -> _Series:
    """The cumulative fixed costs per day; runs in the executor. Spec: B-04."""
    first = first_contract_start(service)
    if first is None or first > today or not has_fixed_components(service):
        return _Series(None, [], ())
    days = list(fixed_cost_series(service, today))
    return _Series(first, days, tuple(float(entry.cumulative) for entry in days))


class FixedCosts:
    """The fixed-cost statistics of one runtime. Spec: B-20."""

    def __init__(self, runtime: HouseholdRuntime) -> None:
        """Start with nothing written."""
        self._runtime = runtime
        self._written: dict[str, _Written] = {}
        self._clear_count = cleared_count(runtime.hass)

    def forget(self, service_id: str | None = None) -> None:
        """Forget what was written for a service, or for all."""
        if service_id is None:
            self._written.clear()
        else:
            self._written.pop(service_id, None)

    async def async_update(self) -> None:
        """Bring the statistic of every service up to date; an error of one
        service does not stop the others.

        Spec: ENE-02, ENE-04, ENE-05, ARC-02.
        """
        runtime = self._runtime
        hass = runtime.hass
        if (cleared := cleared_count(hass)) != self._clear_count:
            self.forget()
            self._clear_count = cleared
        translations = await async_get_translations(
            hass, hass.config.language, LABEL_CATEGORY, {DOMAIN}
        )
        label = translations.get(LABEL_KEY, LABEL_FALLBACK)
        today = runtime.today()
        for service_id, info in list(runtime.services.items()):
            try:
                await self._async_update_service(
                    service_id, f"{info.name} {label}", today
                )
            except Exception as err:
                # A recorder or computation error of one service must not stop
                # the others.
                log_failure(_LOGGER, "statistic", service_id, err)

    def _service(self, service_id: str) -> Service:
        """The model of the last recomputation, read from the store record if
        the recomputation skipped it, so the statistic follows the stored
        data. Raises `DataError` for a malformed record.

        Spec: ENE-04.
        """
        runtime = self._runtime
        model = runtime.models.get(service_id)
        if model is not None:
            return deepcopy(model)  # the executor reads it (B-22)
        info = runtime.services[service_id]
        return Service.from_parts(info.data, runtime.data[SERVICES].get(service_id))

    async def _async_update_service(
        self, service_id: str, name: str, today: date
    ) -> None:
        """Queue what one service needs: nothing, a clear or rows from a day on."""
        hass = self._runtime.hass
        series = await hass.async_add_executor_job(
            _series, self._service(service_id), today
        )
        stored = None
        if service_id not in self._written:
            stored = await async_read_stored(hass, statistic_id(service_id))
        # No await from here to the queued writes, and nothing for a service
        # removed meanwhile: its rows would follow its clear (ENE-06).
        if service_id not in self._runtime.services:
            return
        self._queue(service_id, name, today, series, stored)

    def _queue(
        self,
        service_id: str,
        name: str,
        today: date,
        series: _Series,
        stored: Stored | None,
    ) -> None:
        """Queue the clear or the rows; `stored` is given when nothing was
        written for the service yet."""
        hass = self._runtime.hass
        stat_id = statistic_id(service_id)
        time_zone = hass.config.time_zone
        previous = self._written.get(service_id)
        first, days, sums = series.first, series.days, series.sums

        if first is None:
            if previous is None or previous.sums:
                get_instance(hass).async_clear_statistics([stat_id])
            self._written[service_id] = _Written(time_zone, name)
            return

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
                    [stat_id],
                    start_time=BEFORE_ALL_ROWS,
                    end_time=first_hour_of(first),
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
                unit_of_measurement=self._runtime.currency,
                unit_class=None,
                mean_type=StatisticMeanType.NONE,
                has_sum=True,
            )
            async_add_external_statistics(
                hass,
                metadata,
                [
                    StatisticData(
                        start=first_hour_of(entry.day), state=total, sum=total
                    )
                    for entry, total in zip(days[since:], sums[since:], strict=True)
                ],
            )
        self._written[service_id] = _Written(time_zone, name, first, sums)


def _resume_index(
    days: list[DailyCost], sums: tuple[float, ...], stored: Stored
) -> int | None:
    """Where to continue after the last stored row.

    The recorder keeps a running sum, so a row is only right if every day
    before it is: the last stored row's sum must equal the sum the data gives
    for that day. Then only the days after it are written; otherwise (also
    without a row) None, and the caller writes the whole series again.
    Searching from the end stops at the first day before the stored row,
    because the days are in order.

    Spec: ENE-05.
    """
    if stored.start is None:
        return None
    for index in range(len(days) - 1, -1, -1):
        start = first_hour_of(days[index].day)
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
    """First day whose row differs from what was written.

    None if the rows cannot be corrected in place: another time zone, or rows
    after today.

    Spec: ENE-04.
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
