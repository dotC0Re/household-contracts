"""Store of the hub (STO-01; removal with the hub from STO-04)."""

from __future__ import annotations

from typing import Any

import pytest
from homeassistant.config_entries import ConfigEntryState
from homeassistant.core import HomeAssistant

from custom_components.household_contracts.const import (
    DOMAIN,
    STORAGE_KEY,
    STORAGE_MINOR_VERSION,
    STORAGE_VERSION,
)

from .conftest import setup_hub

pytestmark = pytest.mark.usefixtures("recorder_mock")

# Synthetic content written by a later release; the skeleton keeps it as is.
SYNTHETIC = {"services": {"00000000-0000-4000-8000-000000000001": {"x": 1}}}


async def test_first_setup_creates_empty_store(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """The first setup saves an empty store with version and minor version."""
    entry = await setup_hub(hass)
    assert entry.state is ConfigEntryState.LOADED
    assert STORAGE_KEY == DOMAIN
    stored = hass_storage[STORAGE_KEY]
    assert stored["version"] == STORAGE_VERSION == 1
    assert stored["minor_version"] == STORAGE_MINOR_VERSION == 1
    assert stored["data"] == {"services": {}}
    assert entry.runtime_data.data == {"services": {}}


async def test_store_survives_reload(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """Existing data is loaded unchanged at setup and after a reload."""
    hass_storage[STORAGE_KEY] = {
        "version": STORAGE_VERSION,
        "minor_version": STORAGE_MINOR_VERSION,
        "key": STORAGE_KEY,
        "data": SYNTHETIC,
    }
    entry = await setup_hub(hass)
    assert entry.runtime_data.data == SYNTHETIC

    assert await hass.config_entries.async_reload(entry.entry_id)
    await hass.async_block_till_done()
    assert entry.state is ConfigEntryState.LOADED
    assert entry.runtime_data.data == SYNTHETIC
    assert hass_storage[STORAGE_KEY]["data"] == SYNTHETIC


async def test_unload_keeps_store(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """Unloading the hub keeps the store."""
    entry = await setup_hub(hass)
    assert await hass.config_entries.async_unload(entry.entry_id)
    assert entry.state is ConfigEntryState.NOT_LOADED
    assert hass_storage[STORAGE_KEY]["data"] == {"services": {}}


async def test_hub_removal_deletes_store(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """Removing the hub deletes the store file."""
    entry = await setup_hub(hass)
    assert STORAGE_KEY in hass_storage
    await hass.config_entries.async_remove(entry.entry_id)
    await hass.async_block_till_done()
    assert STORAGE_KEY not in hass_storage
