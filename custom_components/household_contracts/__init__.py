"""Household Contracts: supply and service contracts with prices and deadlines.

The hub entry (ARC-01) owns the store (STO-01) and a runtime object (ARC-02).
Entities, actions and the service flows are not part of this package yet.
"""

from __future__ import annotations

from homeassistant.core import HomeAssistant
from homeassistant.exceptions import ConfigEntryError, UnsupportedStorageVersionError

from .const import DOMAIN
from .runtime import HouseholdConfigEntry, HouseholdRuntime, async_clear_all_statistics
from .store import HouseholdStore, empty_data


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
    runtime.async_start()
    entry.async_on_unload(runtime.async_stop)
    entry.async_on_unload(entry.add_update_listener(_async_entry_updated))
    return True


async def _async_entry_updated(
    hass: HomeAssistant, entry: HouseholdConfigEntry
) -> None:
    """Reload after a change of the services, else recompute (ARC-02).

    Because of this listener, flows must not reload the entry themselves
    (`async_update_and_abort`, not `async_update_reload_and_abort`).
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
    """The hub has no platforms; the callbacks of setup end the runtime."""
    return True


async def async_remove_entry(hass: HomeAssistant, entry: HouseholdConfigEntry) -> None:
    """Removing the hub deletes the store file and all statistics (STO-04)."""
    await HouseholdStore(hass).async_remove()
    await async_clear_all_statistics(hass)
