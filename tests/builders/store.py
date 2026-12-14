"""Builders of synthetic store content, subentries and hub setups."""

from __future__ import annotations

from types import MappingProxyType
from typing import Any

from homeassistant.config_entries import ConfigSubentry
from homeassistant.core import HomeAssistant
from pytest_homeassistant.common import MockConfigEntry

from custom_components.household_contracts.const import (
    CONF_CURRENCY,
    CONF_SERVICE_ID,
    DOMAIN,
    STORAGE_KEY,
    SUBENTRY_TYPE_SERVICE,
    TITLE,
)


def service_id(number: int) -> str:
    """A synthetic service ID."""
    return f"00000000-0000-4000-8000-{number:012d}"


def service_subentry(number: int, name: str = "Synthetic service") -> ConfigSubentry:
    """A service subentry with the master data of DAT-02."""
    return ConfigSubentry(
        data=MappingProxyType(
            {
                CONF_SERVICE_ID: service_id(number),
                "name": name,
                "category": "electricity",
            }
        ),
        subentry_type=SUBENTRY_TYPE_SERVICE,
        title=name,
        unique_id=service_id(number),
    )


async def setup_hub_with(
    hass: HomeAssistant, *subentries: ConfigSubentry
) -> MockConfigEntry:
    """Set up a hub that already has these subentries."""
    entry = MockConfigEntry(
        domain=DOMAIN,
        title=TITLE,
        data={CONF_CURRENCY: CURRENCY},
        subentries_data=[subentry.as_dict() for subentry in subentries],
    )
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    return entry


def stored_file(data: dict[str, Any], version: int, minor: int) -> dict[str, Any]:
    """The content of the store file."""
    return {
        "version": version,
        "minor_version": minor,
        "key": STORAGE_KEY,
        "data": data,
    }


# Synthetic currency, distinct from the test instance's default.
CURRENCY = "CHF"


async def setup_hub(hass: HomeAssistant) -> MockConfigEntry:
    """Add and set up a hub entry as the hub flow creates it."""
    entry = MockConfigEntry(
        domain=DOMAIN,
        title=TITLE,
        data={CONF_CURRENCY: CURRENCY},
        version=1,
        minor_version=1,
    )
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    return entry
