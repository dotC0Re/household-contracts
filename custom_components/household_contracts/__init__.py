"""Household Contracts: supply and service contracts with prices and deadlines.

The hub entry (ARC-01) owns the store (STO-01) and a runtime object (ARC-02)
with the sensor platform (IFC-01) and the deadline calendar (ARC-10,
IFC-21); the actions (IFC-03) and the panel's
websocket commands (IFC-14 to IFC-18) are registered once in `async_setup`; the
sidebar panel (ARC-07) lives from the hub's setup to its unload.
"""

from __future__ import annotations

from homeassistant.const import Platform
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import ConfigEntryError, UnsupportedStorageVersionError
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.typing import ConfigType

from .api.services import async_setup_services
from .api.websocket import async_setup_websocket, async_store_changed
from .const import DOMAIN
from .infra.runtime.events import DATA_FIRED_RECORDS
from .infra.runtime.runtime import (
    HouseholdConfigEntry,
    HouseholdRuntime,
    async_clear_all_statistics,
)
from .infra.store import HouseholdStore, empty_data
from .panel import async_register_panel, async_remove_panel

CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)

PLATFORMS: list[Platform] = [Platform.SENSOR, Platform.CALENDAR]


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    """Register the actions and the panel's commands, also while the hub is
    not loaded (IFC-03, IFC-14 to IFC-18)."""
    async_setup_services(hass)
    async_setup_websocket(hass)
    return True


async def async_setup_entry(hass: HomeAssistant, entry: HouseholdConfigEntry) -> bool:
    """Load the store, reconcile it with the services and start the runtime."""
    store = HouseholdStore(hass)
    try:
        data = await store.async_load()
    except UnsupportedStorageVersionError as err:
        # A newer major version: setup fails and the file stays as it is.
        raise ConfigEntryError(
            translation_domain=DOMAIN, translation_key="unsupported_store_version"
        ) from err
    if data is None:
        data = empty_data()
        await store.async_save(data)

    runtime = HouseholdRuntime(hass, entry, store, data)
    await runtime.async_reconcile()
    entry.runtime_data = runtime
    await runtime.async_recompute()
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    runtime.async_start()
    entry.async_on_unload(runtime.async_stop)
    # The panel's subscriptions compare revisions after every recomputation.
    entry.async_on_unload(runtime.async_add_listener(lambda: async_store_changed(hass)))
    entry.async_on_unload(entry.add_update_listener(_async_entry_updated))
    # Last, so a failed setup leaves no panel behind (ARC-07).
    await async_register_panel(hass)
    entry.async_on_unload(lambda: async_remove_panel(hass))
    return True


async def _async_entry_updated(
    hass: HomeAssistant, entry: HouseholdConfigEntry
) -> None:
    """Reload after a change of the services, else recompute.

    Because of this listener, flows must not reload the entry themselves
    (`async_update_and_abort`, not `async_update_reload_and_abort`).

    Spec: ARC-02.
    """
    runtime = entry.runtime_data
    if not runtime.subentries_changed():
        # The hub options may have changed.
        await runtime.async_recompute()
        return
    # Reconcile first: this runtime still knows the removed services.
    await runtime.async_reconcile()
    hass.config_entries.async_schedule_reload(entry.entry_id)


async def async_unload_entry(hass: HomeAssistant, entry: HouseholdConfigEntry) -> bool:
    """Unload the platforms; the callbacks of setup end the runtime."""
    return await hass.config_entries.async_unload_platforms(entry, PLATFORMS)


async def async_remove_entry(hass: HomeAssistant, entry: HouseholdConfigEntry) -> None:
    """Removing the hub deletes the store file and all statistics. Spec: STO-04."""
    hass.data.get(DATA_FIRED_RECORDS, {}).pop(entry.entry_id, None)
    await HouseholdStore(hass).async_remove()
    await async_clear_all_statistics(hass)
