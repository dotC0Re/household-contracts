"""Shared fixtures and helpers: configuration directory and hub setup."""

from __future__ import annotations

import pytest
from homeassistant.core import HomeAssistant
from pytest_homeassistant.common import MockConfigEntry

from custom_components.household_contracts.const import CONF_CURRENCY, DOMAIN, TITLE

# Synthetic currency, distinct from the test instance's default.
CURRENCY = "CHF"


@pytest.fixture
def hass_config_dir(hass_tmp_config_dir: str) -> str:
    """Each test gets its own configuration directory."""
    return hass_tmp_config_dir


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
