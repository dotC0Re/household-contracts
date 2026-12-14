"""Runtime object of the hub (ARC-02, ARC-06)."""

from __future__ import annotations

from datetime import date
from unittest.mock import Mock

import pytest
from freezegun.api import FrozenDateTimeFactory
from homeassistant.core import HomeAssistant
from pytest_homeassistant.common import async_fire_time_changed

from custom_components.household_contracts.runtime import HouseholdRuntime

from .conftest import setup_hub
from .test_store import service_id, service_subentry, setup_hub_with

pytestmark = pytest.mark.usefixtures("recorder_mock")


async def advance_to(
    hass: HomeAssistant, freezer: FrozenDateTimeFactory, moment: str
) -> None:
    """Move the clock, run the timers that are due and wait for their jobs.

    Time-triggered jobs run as background tasks, which `async_block_till_done`
    waits for only when asked to.
    """
    freezer.move_to(moment)
    async_fire_time_changed(hass)
    await hass.async_block_till_done(wait_background_tasks=True)


async def test_runtime_object(hass: HomeAssistant) -> None:
    """The runtime holds the data, the services and the default lead days."""
    entry = await setup_hub_with(hass, service_subentry(1, "First"))
    runtime = entry.runtime_data

    assert isinstance(runtime, HouseholdRuntime)
    assert runtime.data == {"services": {service_id(1): {}}}
    service = runtime.services[service_id(1)]
    assert (service.name, service.data["category"]) == ("First", "electricity")
    assert runtime.lead_days == {
        "cancel_by": 42,
        "special_cancel_by": 14,
        "price_guarantee_end": 56,
        "term_end": 56,
        "bonus_check": 0,
        "bill_check": 0,
        "advance_check": 31,
    }
    assert runtime.deadline_defaults == {
        **runtime.lead_days,
        "bill_check_days_other": 42,
    }


async def test_listeners_follow_recomputation(hass: HomeAssistant) -> None:
    """A listener is called after every recomputation until it unsubscribes."""
    entry = await setup_hub(hass)
    runtime = entry.runtime_data
    update = Mock()
    unsubscribe = runtime.async_add_listener(update)

    await runtime.async_save_and_recompute()
    await runtime.async_recompute()
    assert update.call_count == 2

    unsubscribe()
    await runtime.async_recompute()
    assert update.call_count == 2


async def test_options_change_recomputes_without_reload(hass: HomeAssistant) -> None:
    """New lead days count at once, with the same runtime object."""
    entry = await setup_hub(hass)
    runtime = entry.runtime_data
    update = Mock()
    runtime.async_add_listener(update)

    hass.config_entries.async_update_entry(entry, options={"lead_term_end": 7})
    await hass.async_block_till_done()

    assert entry.runtime_data is runtime
    assert runtime.lead_days["term_end"] == 7
    assert runtime.lead_days["cancel_by"] == 42
    update.assert_called_once_with()


async def test_subentry_changes_reload_the_hub(hass: HomeAssistant) -> None:
    """Adding, renaming and removing a service reload the hub."""
    entry = await setup_hub(hass)
    first = entry.runtime_data

    hass.config_entries.async_add_subentry(entry, service_subentry(1, "First"))
    await hass.async_block_till_done()
    added = entry.runtime_data
    assert added is not first
    assert list(added.services) == [service_id(1)]

    subentry = next(iter(entry.subentries.values()))
    hass.config_entries.async_update_subentry(entry, subentry, title="Renamed")
    await hass.async_block_till_done()
    renamed = entry.runtime_data
    assert renamed is not added
    assert renamed.services[service_id(1)].name == "Renamed"

    hass.config_entries.async_remove_subentry(entry, subentry.subentry_id)
    await hass.async_block_till_done()
    removed = entry.runtime_data
    assert removed is not renamed
    assert removed.services == {}


async def test_daily_tick_at_local_midnight(
    hass: HomeAssistant, freezer: FrozenDateTimeFactory
) -> None:
    """The hub recomputes at 00:00 local time, also over a change of summer time."""
    await hass.config.async_set_time_zone("Europe/Berlin")
    freezer.move_to("2027-03-27 12:00:00+01:00")
    entry = await setup_hub(hass)
    runtime = entry.runtime_data
    update = Mock()
    runtime.async_add_listener(update)

    await advance_to(hass, freezer, "2027-03-27 23:59:59+01:00")
    update.assert_not_called()
    assert runtime.today() == date(2027, 3, 27)

    await advance_to(hass, freezer, "2027-03-28 00:00:01+01:00")
    update.assert_called_once_with()
    assert runtime.today() == date(2027, 3, 28)

    # Summer time starts on 2027-03-28: the next midnight is at UTC+2.
    await advance_to(hass, freezer, "2027-03-28 23:59:59+02:00")
    assert update.call_count == 1
    await advance_to(hass, freezer, "2027-03-29 00:00:01+02:00")
    assert update.call_count == 2


async def test_time_zone_change_moves_the_tick(
    hass: HomeAssistant, freezer: FrozenDateTimeFactory
) -> None:
    """After a new time zone the tick follows the new midnight."""
    await hass.config.async_set_time_zone("UTC")
    freezer.move_to("2027-06-01 12:00:00+00:00")
    entry = await setup_hub(hass)
    update = Mock()
    entry.runtime_data.async_add_listener(update)

    await hass.config.async_update(time_zone="Asia/Kolkata")
    await hass.async_block_till_done()
    update.assert_called_once_with()

    # Midnight in Kolkata is 18:30 UTC.
    await advance_to(hass, freezer, "2027-06-01 18:30:01+00:00")
    assert update.call_count == 2
    await advance_to(hass, freezer, "2027-06-02 00:00:01+00:00")
    assert update.call_count == 2


async def test_unload_stops_the_tick(
    hass: HomeAssistant, freezer: FrozenDateTimeFactory
) -> None:
    """Nothing runs after the unload."""
    await hass.config.async_set_time_zone("UTC")
    freezer.move_to("2027-06-01 12:00:00+00:00")
    entry = await setup_hub(hass)
    update = Mock()
    entry.runtime_data.async_add_listener(update)

    assert await hass.config_entries.async_unload(entry.entry_id)
    await hass.config.async_update(time_zone="Europe/Berlin")
    await advance_to(hass, freezer, "2027-06-02 00:00:01+00:00")

    update.assert_not_called()
