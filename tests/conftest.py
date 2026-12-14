"""Shared fixtures: configuration directory, frontend stand-in, time zones,
the household currency, a websocket client and the blocking-call detection.

Builders of test data live in `tests/builders/` (B-26).
"""

from __future__ import annotations

import sys
from pathlib import Path
from types import ModuleType
from typing import Any

import pytest
from freezegun.api import FrozenDateTimeFactory
from homeassistant import block_async_io
from homeassistant.core import HomeAssistant
from pytest_homeassistant.typing import WebSocketGenerator

from .builders.household import NOON
from .builders.store import CURRENCY
from .builders.websocket import Client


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


@pytest.fixture
async def berlin(
    recorder_mock: Any, hass: HomeAssistant, freezer: FrozenDateTimeFactory
) -> FrozenDateTimeFactory:
    """Local time zone Europe/Berlin, noon of the synthetic today (2027-06-15)."""
    await hass.config.async_set_time_zone("Europe/Berlin")
    freezer.move_to(NOON)
    return freezer


@pytest.fixture
async def utc_zone(
    recorder_mock: Any, hass: HomeAssistant, freezer: FrozenDateTimeFactory
) -> None:
    """UTC as time zone, noon of 2027-06-15."""
    await hass.config.async_set_time_zone("UTC")
    freezer.move_to("2027-06-15T12:00:00+00:00")


@pytest.fixture
async def household_currency(hass: HomeAssistant) -> None:
    """The system currency equal to the household currency."""
    await hass.config.async_update(currency=CURRENCY)


@pytest.fixture
async def client(hass: HomeAssistant, hass_ws_client: WebSocketGenerator) -> Client:
    """A websocket client of an administrator."""
    return Client(await hass_ws_client(hass))


@pytest.fixture
def detection(disable_block_async_io: None, monkeypatch: pytest.MonkeyPatch) -> None:
    """Enable the blocking-call detection with every call it knows."""
    monkeypatch.setattr(block_async_io, "_IN_TESTS", False)
    block_async_io.enable()
