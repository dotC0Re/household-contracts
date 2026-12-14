"""Consumption cost statistic per service with a meter (ENE-07, ENE-08, ENE-10).

One external statistic per service with a bound meter: a row for each hour in
which the meter has a row (D-34), from local midnight of the first contract
start to the last complete hour, holding the cumulative gross consumption
costs (feed-in: the revenue). The recorder's write functions only queue a job
and the queue is worked off in order, so a clear queued before an import is
done first.

Each runtime keeps per service what it wrote: the price segments, the exact
cumulative cost before each local day and the number of rows per day. A later
update rewrites from the first day whose price changed, the hourly job from
the previous local midnight. The first update of a runtime reads the meter's
whole history and compares the last stored row with it (ENE-05 applied to
ENE-08). A meter that is gone or no longer fits leaves the statistic as it is
and raises a repair issue (IFC-11).

Rewritten days are reported through the runtime's `costs_invalidated`, which
owns the cost overview's cache (B-21); clearing all statistics makes the
writer forget, as for the fixed costs.
"""

from __future__ import annotations

import asyncio
import logging
import uuid
from collections.abc import Iterable, Mapping
from dataclasses import dataclass, field
from datetime import date, datetime
from fractions import Fraction
from typing import TYPE_CHECKING, Any, Final

from homeassistant.components.recorder import get_instance
from homeassistant.components.recorder.models import (
    StatisticData,
    StatisticMeanType,
    StatisticMetaData,
)
from homeassistant.components.recorder.statistics import async_add_external_statistics
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import issue_registry as ir
from homeassistant.helpers.translation import async_get_translations
from homeassistant.util import dt as dt_util

from ...const import DOMAIN, ISSUE_METER_MISSING
from ...core.categories import METER_CATEGORIES, is_income
from ...core.consumption import (
    PriceSegments,
    first_price_change,
    price_hours,
    price_segments,
)
from ...core.dates import ONE_DAY
from ...core.model.entities import Service
from ...core.pricing import UnitPrice, first_contract_start
from .fixed_costs import async_read_stored, cleared_count
from .meter import (
    Meter,
    async_meter_problem,
    async_read_hours,
    service_meter,
)
from .time import (
    AFTER_ALL_ROWS,
    current_hour,
    first_hour_of,
    local_date,
)

if TYPE_CHECKING:
    from ..runtime.runtime import HouseholdRuntime, ServiceInfo

_LOGGER = logging.getLogger(__name__)

# Translations of the statistic name (ENE-07), category "entity".
LABEL_CATEGORY: Final = "entity"
KEY_CONSUMPTION_COSTS: Final = "consumption_costs"
KEY_FEED_IN_REVENUE: Final = "feed_in_revenue"
LABEL_FALLBACK: Final = {
    KEY_CONSUMPTION_COSTS: "consumption costs",
    KEY_FEED_IN_REVENUE: "feed-in revenue",
}

# Rows per import (ENE-08).
CHUNK_ROWS: Final = 10_000


def _kind(category: str) -> str:
    """The statistic's kind: revenue for feed-in, costs otherwise."""
    if is_income(category):
        return KEY_FEED_IN_REVENUE
    return KEY_CONSUMPTION_COSTS


def statistic_id(service_id: str, category: str) -> str:
    """The statistic ID of a service; it contains no name (ENE-07)."""
    return f"{DOMAIN}:{_kind(category)}_{uuid.UUID(service_id).hex}"


def statistic_ids(service_id: str) -> list[str]:
    """Both possible statistic IDs of a service, for a clear."""
    hex_id = uuid.UUID(service_id).hex
    return [f"{DOMAIN}:{kind}_{hex_id}" for kind in LABEL_FALLBACK]


async def async_clear_statistic(hass: HomeAssistant, service_id: str) -> None:
    """Clear the statistic of a removed service (ENE-10)."""
    get_instance(hass).async_clear_statistics(statistic_ids(service_id))


@dataclass(slots=True)
class _Series:
    """What a runtime wrote for a service.

    `bases` holds the exact cumulative cost before local midnight of each
    day from the first contract start through the day after `through`.
    """

    meter: str
    time_zone: str
    name: str
    first: date
    through: date
    segments: PriceSegments
    bases: dict[date, Fraction] = field(default_factory=dict)
    rows: dict[date, int] = field(default_factory=dict)
    last: tuple[datetime, float] | None = None


@dataclass(frozen=True, slots=True)
class _Rows:
    """Rows computed from a day on."""

    data: list[StatisticData]
    bases: dict[date, Fraction]
    rows: dict[date, int]


class ConsumptionCosts:
    """The consumption cost statistics of one runtime."""

    def __init__(self, runtime: HouseholdRuntime) -> None:
        """Start with nothing written."""
        self._runtime = runtime
        self._lock = asyncio.Lock()
        self._series: dict[str, _Series] = {}
        # Services whose statistic this runtime cleared (or found nothing to write).
        self._cleared: set[str] = set()
        self._active = True
        self._clear_count = cleared_count(runtime.hass)
        # Meter problems of the last update, by service ID (IFC-11).
        self.problems: dict[str, str] = {}
        # When the statistic of a service was last written (SEC-06).
        self.last_write: dict[str, datetime] = {}

    @property
    def hass(self) -> HomeAssistant:
        """The Home Assistant instance."""
        return self._runtime.hass

    def stop(self) -> None:
        """Write nothing more: the runtime is unloaded."""
        self._active = False

    def forget(self, service_id: str | None = None) -> None:
        """Forget what was written (cleared statistics, time zone change)."""
        if service_id is None:
            self._series.clear()
            self._cleared.clear()
        else:
            self._series.pop(service_id, None)
            self._cleared.discard(service_id)

    def status(self, service_id: str) -> dict[str, Any] | None:
        """Diagnostics of a meter service: no statistic ID, no amounts (SEC-06)."""
        info = self._runtime.services.get(service_id)
        if info is None or info.data.get("category") not in METER_CATEGORIES:
            return None
        meter = service_meter(info.data)
        series = self._series.get(service_id)
        last_write = self.last_write.get(service_id)
        return {
            "meter_bound": meter is not None,
            "unit_class": None if meter is None else meter.unit_class,
            "meter_problem": self.problems.get(service_id),
            "rows": sum(series.rows.values()) if series else 0,
            "last_write": None if last_write is None else last_write.isoformat(),
        }

    # --- Entry points -----------------------------------------------------------------

    async def async_update(self) -> None:
        """Bring every statistic up to date after a recomputation (ENE-08)."""
        async with self._lock:
            await self._async_run(hourly=False)

    async def async_hourly(self) -> None:
        """Rewrite from the previous local midnight (ENE-08); update the issues."""
        async with self._lock:
            await self._async_run(hourly=True)
            if self._active:
                self._update_issues()

    @callback
    def async_raise_issues(self) -> None:
        """Raise the issues of the current meter problems (IFC-11).

        Called inside the runtime's issue refresh, which deletes the rest.
        """
        for service_id in self.problems:
            info = self._runtime.services.get(service_id)
            if info is not None:
                self._create_issue(info)

    # --- Issues (IFC-11) --------------------------------------------------------------

    @callback
    def _update_issues(self) -> None:
        for service_id, info in self._runtime.services.items():
            problem = self.problems.get(service_id)
            if problem is not None:
                self._create_issue(info)
            else:
                ir.async_delete_issue(
                    self.hass, DOMAIN, f"{ISSUE_METER_MISSING}_{service_id}"
                )

    @callback
    def _create_issue(self, info: ServiceInfo) -> None:
        """One text covers both causes; diagnostics name the cause."""
        ir.async_create_issue(
            self.hass,
            DOMAIN,
            f"{ISSUE_METER_MISSING}_{info.service_id}",
            config_entry_id=self._runtime.entry.entry_id,
            config_subentry_id=info.subentry_id,
            is_fixable=False,
            severity=ir.IssueSeverity.WARNING,
            translation_key=ISSUE_METER_MISSING,
            translation_placeholders={"service": info.name},
        )

    # --- Update -----------------------------------------------------------------------

    async def _async_run(self, *, hourly: bool) -> None:
        hass = self.hass
        if (cleared := cleared_count(hass)) != self._clear_count:
            self.forget()
            self._clear_count = cleared
        translations = await async_get_translations(
            hass, hass.config.language, LABEL_CATEGORY, {DOMAIN}
        )
        for service_id, info in list(self._runtime.services.items()):
            if not self._active:
                return
            try:
                await self._async_run_service(service_id, info, translations, hourly)
            except Exception as err:
                # A recorder or computation error of one service must not stop
                # the others (ARC-02, B-06). IDs and classes only (SEC-06).
                _LOGGER.warning(
                    "No consumption cost statistic for service %s: %s",
                    service_id,
                    type(err).__name__,
                )

    async def _async_run_service(
        self,
        service_id: str,
        info: ServiceInfo,
        translations: Mapping[str, str],
        hourly: bool,
    ) -> None:
        """Clear, keep or update the statistic of one service."""
        category = info.data.get("category")
        if category not in METER_CATEGORIES:
            return
        stat_id = statistic_id(service_id, category)
        meter = service_meter(info.data)
        if meter is None:
            # No meter, or it was cleared (ENE-10).
            self.problems.pop(service_id, None)
            self._clear(service_id, stat_id)
            return
        problem = await async_meter_problem(
            self.hass, meter.statistic_id, meter.unit_class
        )
        if problem is not None:
            # The statistic stays as it is (IFC-11).
            self.problems[service_id] = problem
            return
        self.problems.pop(service_id, None)
        kind = _kind(category)
        label = translations.get(
            f"component.{DOMAIN}.{LABEL_CATEGORY}.sensor.{kind}.name",
            LABEL_FALLBACK[kind],
        )
        await self._async_update_service(
            info, meter, stat_id, f"{info.name} {label}", hourly=hourly
        )

    def _service(self, service_id: str) -> Service | None:
        """The service model of the last recomputation, if it could be read."""
        return self._runtime.models.get(service_id)

    @callback
    def _clear(self, service_id: str, stat_id: str) -> None:
        """Clear a statistic once per runtime, or again after it was written."""
        if service_id in self._series or service_id not in self._cleared:
            get_instance(self.hass).async_clear_statistics([stat_id])
        self._series.pop(service_id, None)
        self._cleared.add(service_id)

    async def _async_update_service(
        self,
        info: ServiceInfo,
        meter: Meter,
        stat_id: str,
        name: str,
        *,
        hourly: bool,
    ) -> None:
        """Queue what one service needs: nothing, a clear or rows from a day on."""
        service = self._service(info.service_id)
        if service is None:
            return
        today = self._runtime.today()
        first = first_contract_start(service)
        if first is None or first > today:
            self._clear(info.service_id, stat_id)
            return
        time_zone = self.hass.config.time_zone
        segments = price_segments(service, first, today)
        series = self._series.get(info.service_id)
        if series is None:
            await self._async_resume(info, meter, stat_id, name, first, segments)
            return

        since: date | None
        if (
            series.meter != meter.statistic_id
            or series.time_zone != time_zone
            or series.first != first
            or series.through > today
        ):
            since = None
        else:
            since = first_price_change(
                series.segments, segments, min(series.through, today)
            )
            if hourly:
                yesterday = max(first, today - ONE_DAY)
                since = yesterday if since is None else min(since, yesterday)
        if since is None and not hourly and series.through == today:
            if series.name != name and series.last is not None:
                self._import(info.service_id, stat_id, name, [_row(*series.last)])
                series.name = name
            series.segments = segments
            return
        if since is None and not hourly:
            # A new day: continue from the last day written.
            since = max(first, series.through)
        await self._async_rewrite(info, meter, stat_id, name, first, segments, since)

    async def _async_resume(
        self,
        info: ServiceInfo,
        meter: Meter,
        stat_id: str,
        name: str,
        first: date,
        segments: PriceSegments,
    ) -> None:
        """The first update of a runtime: compare, then continue or rewrite."""
        stored = await async_read_stored(self.hass, stat_id)
        end = current_hour()
        hours = await async_read_hours(self.hass, meter, first_hour_of(first), end)
        service = self._service(info.service_id)
        if not self._active or service is None:
            return
        today = self._runtime.today()
        rows = await self.hass.async_add_executor_job(
            _compute, service, hours, first, Fraction(0), today
        )
        if not self._active or self._series.get(info.service_id) is not None:
            return
        start_index = None
        if stored.start is not None:
            for index in range(len(rows.data) - 1, -1, -1):
                row_start = rows.data[index]["start"]
                if row_start == stored.start:
                    if rows.data[index]["sum"] == stored.total:
                        start_index = index + 1
                    break
                if row_start < stored.start:
                    break
        if start_index is None:
            # Missing or different: rewrite in full (ENE-08).
            if stored.start is not None or stored.name is not None:
                get_instance(self.hass).async_clear_statistics([stat_id])
            start_index = 0
            # The meter may have changed anywhere (IFC-19).
            self._runtime.costs_invalidated(info.service_id)
        elif start_index == len(rows.data) and stored.name != name:
            # The name is updated by an import, so the last row is written again.
            start_index -= 1
        self._import(info.service_id, stat_id, name, rows.data[start_index:])
        self._remember(info, meter, name, first, today, segments, rows, None)

    async def _async_rewrite(
        self,
        info: ServiceInfo,
        meter: Meter,
        stat_id: str,
        name: str,
        first: date,
        segments: PriceSegments,
        since: date | None,
    ) -> None:
        """Rewrite the rows from local midnight of `since` (None: in full)."""
        series = self._series[info.service_id]
        base = None if since is None else series.bases.get(since)
        if since is None or since <= first or base is None:
            since, base = first, Fraction(0)
        start = first_hour_of(since)
        hours = await async_read_hours(self.hass, meter, start, current_hour())
        service = self._service(info.service_id)
        if (
            not self._active
            or service is None
            or self._series.get(info.service_id) is not series
        ):
            return
        today = self._runtime.today()
        rows = await self.hass.async_add_executor_job(
            _compute, service, hours, since, base, today
        )
        if not self._active or self._series.get(info.service_id) is not series:
            return
        kept_last = None
        if since == first:
            get_instance(self.hass).async_clear_statistics([stat_id])
            kept_bases: dict[date, Fraction] = {}
            kept_rows: dict[date, int] = {}
        else:
            get_instance(self.hass).async_clear_statistics(
                [stat_id], start_time=start, end_time=AFTER_ALL_ROWS
            )
            kept_bases = {d: v for d, v in series.bases.items() if d < since}
            kept_rows = {d: v for d, v in series.rows.items() if d < since}
            if series.last is not None and series.last[0] < start:
                kept_last = series.last
        self._import(info.service_id, stat_id, name, rows.data)
        # The meter's days from `since` on were read again (IFC-19).
        self._runtime.costs_invalidated(info.service_id, since)
        merged = _Rows(rows.data, kept_bases | rows.bases, kept_rows | rows.rows)
        self._remember(info, meter, name, first, today, segments, merged, kept_last)

    def _remember(
        self,
        info: ServiceInfo,
        meter: Meter,
        name: str,
        first: date,
        today: date,
        segments: PriceSegments,
        rows: _Rows,
        kept_last: tuple[datetime, float] | None,
    ) -> None:
        """Keep what was written; `kept_last` is the last row before the new ones."""
        last = kept_last
        if rows.data:
            final = rows.data[-1]
            last = (final["start"], final["sum"])
        self._series[info.service_id] = _Series(
            meter=meter.statistic_id,
            time_zone=self.hass.config.time_zone,
            name=name,
            first=first,
            through=today,
            segments=segments,
            bases=rows.bases,
            rows=rows.rows,
            last=last,
        )
        self._cleared.discard(info.service_id)

    @callback
    def _import(
        self, service_id: str, stat_id: str, name: str, rows: list[StatisticData]
    ) -> None:
        """Queue the rows in imports of at most CHUNK_ROWS rows (ENE-08)."""
        if not rows:
            return
        metadata = StatisticMetaData(
            statistic_id=stat_id,
            source=DOMAIN,
            name=name,
            unit_of_measurement=self._runtime.currency,
            unit_class=None,
            mean_type=StatisticMeanType.NONE,
            has_sum=True,
        )
        for index in range(0, len(rows), CHUNK_ROWS):
            async_add_external_statistics(
                self.hass, metadata, rows[index : index + CHUNK_ROWS]
            )
        self.last_write[service_id] = dt_util.utcnow()


def _row(start: datetime, total: float) -> StatisticData:
    return StatisticData(start=start, state=total, sum=total)


def _compute(
    service: Service,
    hours: Iterable[Any],
    since: date,
    base: Fraction,
    today: date,
) -> _Rows:
    """Rows, day bases and row counts from local midnight of `since` on.

    `base` is the exact cumulative cost before `since`. The bases run
    through the day after `today`.
    """
    prices: dict[date, UnitPrice | None] = {}
    data: list[StatisticData] = []
    day_costs: dict[date, Fraction] = {}
    counts: dict[date, int] = {}
    total = base
    for hour in price_hours(service, hours, local_date, prices):
        if hour.day < since:
            continue
        total += hour.cost
        day_costs[hour.day] = day_costs.get(hour.day, Fraction(0)) + hour.cost
        counts[hour.day] = counts.get(hour.day, 0) + 1
        value = float(total)
        data.append(_row(hour.start, value))
    bases: dict[date, Fraction] = {}
    running = base
    day = since
    last = max([today, *day_costs])
    while day <= last + ONE_DAY:
        bases[day] = running
        running += day_costs.get(day, Fraction(0))
        day += ONE_DAY
    return _Rows(data, bases, counts)
