"""Shared fixtures and helpers: configuration directory and hub setup."""

from __future__ import annotations

import sys
from pathlib import Path
from types import ModuleType

import pytest
from homeassistant.core import HomeAssistant
from pytest_homeassistant.common import MockConfigEntry

from custom_components.household_contracts.const import CONF_CURRENCY, DOMAIN, TITLE

# Synthetic currency, distinct from the test instance's default.
CURRENCY = "CHF"


@pytest.fixture(autouse=True)
def hass_frontend(tmp_path: Path, monkeypatch: pytest.MonkeyPatch) -> Path:
    """A stand-in for the frontend package, so the `frontend` dependency
    (ARC-07) sets up without the large wheel of the built frontend."""
    root = tmp_path / "hass_frontend"
    for name in ("static", "frontend_latest", "frontend_es5"):
        (root / name).mkdir(parents=True)
    module = ModuleType("hass_frontend")
    module.where = lambda: root  # type: ignore[attr-defined]
    monkeypatch.setitem(sys.modules, "hass_frontend", module)
    return root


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
