"""Household Contracts: supply and service contracts with prices and deadlines.

Phase 0 skeleton: the hub entry (ARC-01) owns an empty store (STO-01) held in
the runtime object (ARC-02). Services, contracts, entities and actions follow
in release 0.1.
"""

from __future__ import annotations

from dataclasses import dataclass
from typing import Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers.storage import Store

from .const import STORAGE_KEY, STORAGE_MINOR_VERSION, STORAGE_VERSION

type StoreData = dict[str, Any]


@dataclass
class HouseholdRuntime:
    """Runtime object of the hub, alive from setup to unload (ARC-02)."""

    store: Store[StoreData]
    data: StoreData


type HouseholdConfigEntry = ConfigEntry[HouseholdRuntime]


def empty_data() -> StoreData:
    """Content of a new store: no services yet."""
    return {"services": {}}


def household_store(hass: HomeAssistant) -> Store[StoreData]:
    """The store `.storage/household_contracts` (STO-01)."""
    return Store(
        hass, STORAGE_VERSION, STORAGE_KEY, minor_version=STORAGE_MINOR_VERSION
    )


async def async_setup_entry(hass: HomeAssistant, entry: HouseholdConfigEntry) -> bool:
    """Load the store, creating it empty on the first setup."""
    store = household_store(hass)
    data = await store.async_load()
    if data is None:
        data = empty_data()
        await store.async_save(data)
    entry.runtime_data = HouseholdRuntime(store=store, data=data)
    return True


async def async_unload_entry(hass: HomeAssistant, entry: HouseholdConfigEntry) -> bool:
    """Nothing to unload yet: the hub has no platforms."""
    return True


async def async_remove_entry(hass: HomeAssistant, entry: HouseholdConfigEntry) -> None:
    """Removing the hub deletes the store file (STO-04)."""
    await household_store(hass).async_remove()
