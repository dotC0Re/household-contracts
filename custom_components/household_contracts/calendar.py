"""Deadline calendar of the hub.

One read-only calendar entity on the hub device, next to the open-deadlines
entity. Its events are computed by the runtime after every recomputation
(`deadline_calendar.py`); the entity offers no feature to create, change or
delete events.

Spec: ARC-10, IFC-21.
"""

from __future__ import annotations

from datetime import datetime, timedelta

from homeassistant.components.calendar import CalendarEntity, CalendarEvent
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.device_registry import DeviceEntryType, DeviceInfo
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback
from homeassistant.util import dt as dt_util

from .const import CALENDAR_ENTITY_ID, DOMAIN, KEY_DEADLINES_CALENDAR
from .core.deadlines.calendar_events import DeadlineEvent, current_event
from .infra.runtime.runtime import HouseholdConfigEntry, HouseholdRuntime

PARALLEL_UPDATES = 0

ONE_DAY = timedelta(days=1)


async def async_setup_entry(
    hass: HomeAssistant,
    entry: HouseholdConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
) -> None:
    """Add the deadline calendar of the hub."""
    async_add_entities([DeadlineCalendar(entry.runtime_data)])


def _event(item: DeadlineEvent) -> CalendarEvent:
    """An all-day event with Home Assistant's exclusive end."""
    return CalendarEvent(
        start=item.start,
        end=item.start + ONE_DAY,
        summary=item.summary,
        description=item.description,
        uid=item.uid,
    )


class DeadlineCalendar(CalendarEntity):
    """The integration's deadlines as all-day events. Spec: IFC-21, IFC-22."""

    _attr_has_entity_name = True
    _attr_should_poll = False
    _attr_translation_key = KEY_DEADLINES_CALENDAR
    # The event texts and times have no history value (as D-12); the base
    # class leaves only `description` out, so every event attribute is
    # named here. The state is recorded.
    _unrecorded_attributes = frozenset(
        {"message", "all_day", "start_time", "end_time", "location", "description"}
    )

    def __init__(self, runtime: HouseholdRuntime) -> None:
        """Hub entity with the fixed entity ID in every language. Spec: D-16."""
        self.runtime = runtime
        entry = runtime.entry
        self.entity_id = CALENDAR_ENTITY_ID
        self._attr_unique_id = f"{entry.entry_id}_{KEY_DEADLINES_CALENDAR}_calendar"
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, entry.entry_id)},
            name=entry.title,
            entry_type=DeviceEntryType.SERVICE,
        )

    async def async_added_to_hass(self) -> None:
        """Follow the recomputations of the runtime. Spec: ARC-02."""
        await super().async_added_to_hass()
        self.async_on_remove(self.runtime.async_add_listener(self._async_updated))

    @callback
    def _async_updated(self) -> None:
        self.async_write_ha_state()

    @property
    def event(self) -> CalendarEvent | None:
        """The event in progress today, else the next one."""
        found = current_event(self.runtime.calendar_events, dt_util.now().date())
        return None if found is None else _event(found)

    async def async_get_events(
        self, hass: HomeAssistant, start_date: datetime, end_date: datetime
    ) -> list[CalendarEvent]:
        """The events overlapping the range, sorted by start, then `uid`."""
        result = []
        for item in self.runtime.calendar_events:
            first = dt_util.start_of_local_day(item.start)
            after = dt_util.start_of_local_day(item.start + ONE_DAY)
            if first < end_date and after > start_date:
                result.append(_event(item))
        return result
