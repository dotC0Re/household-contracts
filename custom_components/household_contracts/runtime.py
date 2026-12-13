"""Runtime object of the hub, in `entry.runtime_data` from setup to unload.

It holds the store and its content, knows the service subentries it was set up
with, runs the daily tick (ARC-06) and offers one recomputation entry point
(ARC-02). A change of the store recomputes directly; a change of the
subentries reloads the hub entry.
"""

from __future__ import annotations

import asyncio
from collections.abc import Mapping
from dataclasses import dataclass
from datetime import date, datetime
from typing import Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.const import EVENT_CORE_CONFIG_UPDATE
from homeassistant.core import CALLBACK_TYPE, Event, HomeAssistant, callback
from homeassistant.helpers.event import async_track_time_change
from homeassistant.util import dt as dt_util

from .const import (
    CONF_SERVICE_ID,
    DEFAULT_LEAD_DAYS,
    LEAD_PREFIX,
    SUBENTRY_TYPE_SERVICE,
)
from .store import HouseholdStore, ServiceRecord, StoreData, reconcile_services

type HouseholdConfigEntry = ConfigEntry[HouseholdRuntime]


@dataclass(frozen=True, slots=True)
class ServiceInfo:
    """Master data of a service as its subentry holds it (DAT-02)."""

    service_id: str
    subentry_id: str
    name: str
    data: Mapping[str, Any]


def service_subentries(entry: ConfigEntry) -> dict[str, ServiceInfo]:
    """The service subentries of the hub, by `service_id`, as a snapshot."""
    return {
        subentry.data[CONF_SERVICE_ID]: ServiceInfo(
            service_id=subentry.data[CONF_SERVICE_ID],
            subentry_id=subentry.subentry_id,
            name=subentry.title,
            data=dict(subentry.data),
        )
        for subentry in entry.subentries.values()
        if subentry.subentry_type == SUBENTRY_TYPE_SERVICE
    }


class HouseholdRuntime:
    """State and behaviour of a loaded hub.

    `data` is the content of the store. Writers change it in place, after
    validating, and then await `async_save_and_recompute`.
    """

    def __init__(
        self,
        hass: HomeAssistant,
        entry: ConfigEntry,
        store: HouseholdStore,
        data: StoreData,
    ) -> None:
        """Take the loaded store and a snapshot of the service subentries."""
        self.hass = hass
        self.entry = entry
        self.store = store
        self.data = data
        self.services = service_subentries(entry)
        self._listeners: list[CALLBACK_TYPE] = []
        self._lock = asyncio.Lock()
        self._unsub_tick: CALLBACK_TYPE | None = None
        self._unsub_config: CALLBACK_TYPE | None = None

    @property
    def lead_days(self) -> dict[str, int]:
        """Default lead days by deadline kind, from the hub options (DAT-01)."""
        return {
            option.removeprefix(LEAD_PREFIX): self.entry.options.get(option, default)
            for option, default in DEFAULT_LEAD_DAYS.items()
        }

    def today(self) -> date:
        """The local date in the Home Assistant time zone (ARC-06)."""
        return dt_util.now().date()

    def subentries_changed(self) -> bool:
        """Whether the services differ from those of this setup."""
        return service_subentries(self.entry) != self.services

    @callback
    def async_add_listener(self, update: CALLBACK_TYPE) -> CALLBACK_TYPE:
        """Call `update` after every recomputation; returns the unsubscribe."""
        self._listeners.append(update)

        @callback
        def remove() -> None:
            self._listeners.remove(update)

        return remove

    async def async_recompute(self) -> None:
        """The single recomputation entry point (ARC-02, DLN-06).

        Runs at setup, after every store change, after a change of the hub
        options or the time zone, and at the daily tick. Runs one at a time, so
        nothing called from here may await this method again.
        """
        async with self._lock:
            # WAVE 2 HOOK: deadlines and their events (DLN-06, IFC-02; events
            # through `async_at_started`), statistics (ENE-04, ENE-05) and
            # repair issues (IFC-07) are computed here, before the listeners.
            for update in list(self._listeners):
                update()

    async def async_save_and_recompute(self) -> None:
        """Save the store immediately (STO-01) and recompute (ARC-02)."""
        await self.store.async_save(self.data)
        await self.async_recompute()

    async def async_reconcile(self) -> None:
        """Match the store with the current service subentries (STO-04)."""
        added, removed = reconcile_services(self.data, service_subentries(self.entry))
        if not added and not removed:
            return
        await self.store.async_save(self.data)
        for service_id, record in removed.items():
            # Unknown if the subentry was removed while the hub was not loaded.
            service = self.services.get(service_id)
            await self._async_remove_deadlines(record, service)
            await self._async_clear_statistic(service_id)

    async def _async_remove_deadlines(
        self, record: ServiceRecord, service: ServiceInfo | None
    ) -> None:
        """WAVE 2 HOOK: `removed` events of a deleted service (STO-04, DLN-04).

        `record` is the deleted store record with the deadline states of its
        contracts; `service` is the subentry snapshot, if this runtime had it.
        """

    async def _async_clear_statistic(self, service_id: str) -> None:
        """WAVE 2 HOOK: clear the fixed-cost statistic of a service (ENE-06)."""

    @callback
    def async_start(self) -> None:
        """Start the daily tick; `async_stop` ends it."""
        self._async_track_tick()
        self._unsub_config = self.hass.bus.async_listen(
            EVENT_CORE_CONFIG_UPDATE, self._async_core_config_updated
        )

    @callback
    def async_stop(self) -> None:
        """Stop the daily tick."""
        if self._unsub_tick:
            self._unsub_tick()
            self._unsub_tick = None
        if self._unsub_config:
            self._unsub_config()
            self._unsub_config = None

    @callback
    def _async_track_tick(self) -> None:
        """Track 00:00:00 local time (ARC-06)."""
        self._unsub_tick = async_track_time_change(
            self.hass, self._async_daily_tick, hour=0, minute=0, second=0
        )

    async def _async_daily_tick(self, now: datetime) -> None:
        """A new day has begun."""
        await self.async_recompute()

    async def _async_core_config_updated(self, event: Event) -> None:
        """A new time zone moves midnight and may change today's date."""
        if "time_zone" not in event.data or self._unsub_tick is None:
            return
        # The pending tick was scheduled for midnight of the old time zone.
        self._unsub_tick()
        self._async_track_tick()
        await self.async_recompute()


async def async_clear_all_statistics(hass: HomeAssistant) -> None:
    """WAVE 2 HOOK: clear all statistics when the hub is removed (STO-04).

    Runs after the unload, so there is no runtime object; the statistic IDs
    come from the recorder (source `household_contracts`).
    """
