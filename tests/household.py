"""Synthetic households for the interface tests (chapter 6, ENE-01, SEC-03).

Store records are written in the store format of chapter 3; every name,
amount, date and reference is made up.
"""

from __future__ import annotations

from types import MappingProxyType
from typing import Any

from homeassistant.config_entries import ConfigSubentry
from homeassistant.core import Event, HomeAssistant
from pytest_homeassistant.common import MockConfigEntry, async_capture_events

from custom_components.household_contracts.const import (
    CONF_SERVICE_ID,
    EVENT_DEADLINE,
    STORAGE_KEY,
    SUBENTRY_TYPE_SERVICE,
)

from .test_store import service_id, setup_hub_with, stored_file

__all__ = ["service_id"]

TODAY = "2027-06-15"
NOON = f"{TODAY} 12:00:00+02:00"


def uid(number: int, kind: int = 1) -> str:
    """A synthetic UUID of an entry of `kind` (1 contract, 2 period, 3 notice,
    4 bonus, 5 advance payment).
    """
    return f"0000000{kind}-0000-4000-8000-{number:012d}"


def subentry(
    number: int,
    name: str = "Synthetic power",
    category: str = "electricity",
    gas_unit: str | None = None,
) -> ConfigSubentry:
    """A service subentry with the master data of DAT-02."""
    data: dict[str, Any] = {
        CONF_SERVICE_ID: service_id(number),
        "name": name,
        "category": category,
    }
    if gas_unit is not None:
        data["gas_unit"] = gas_unit
    return ConfigSubentry(
        data=MappingProxyType(data),
        subentry_type=SUBENTRY_TYPE_SERVICE,
        title=name,
        unique_id=service_id(number),
    )


def unit(net: str) -> dict[str, Any]:
    """A `unit_price` component."""
    return {"kind": "unit_price", "net": net, "basis": "per_unit"}


def fee(net: str, basis: str = "per_month") -> dict[str, Any]:
    """A `base_fee` component."""
    return {"kind": "base_fee", "net": net, "basis": basis}


def period(
    number: int,
    valid_from: str,
    *components: dict[str, Any],
    valid_to: str | None = None,
) -> dict[str, Any]:
    """A price period."""
    return {
        "period_id": uid(number, 2),
        "valid_from": valid_from,
        "valid_to": valid_to,
        "components": list(components) or [unit("0.2500")],
    }


def months(number: int) -> dict[str, Any]:
    """A duration in months."""
    return {"number": number, "unit": "months"}


def contract(
    number: int,
    key: str,
    start: str,
    *periods: dict[str, Any],
    renewal: str = "indefinite",
    **fields: Any,
) -> dict[str, Any]:
    """A contract record; one period from its start unless periods are given."""
    return {
        "contract_id": uid(number),
        "contract_key": key,
        "supplier": "Supplier A",
        "start": start,
        "renewal": renewal,
        "price_periods": list(periods) or [period(number, start)],
        **fields,
    }


def record(
    *contracts: dict[str, Any],
    taxes: tuple[tuple[str, str], ...] = (("2000-01-01", "19"),),
    conversions: tuple[tuple[str, str, str], ...] = (),
) -> dict[str, Any]:
    """A service record with tax periods and contracts."""
    return {
        "tax_periods": [{"valid_from": f, "rate": r} for f, r in taxes],
        "conversion_periods": [
            {"valid_from": f, "calorific_value": cv, "z_number": z}
            for f, cv, z in conversions
        ],
        "contracts": list(contracts),
    }


async def setup_household(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    *services: tuple[ConfigSubentry, dict[str, Any]],
) -> MockConfigEntry:
    """Set up a hub whose store already holds these service records."""
    hass_storage[STORAGE_KEY] = stored_file(
        {"services": {sub.data[CONF_SERVICE_ID]: rec for sub, rec in services}},
        1,
        1,
    )
    return await setup_hub_with(hass, *(sub for sub, _ in services))


def capture(hass: HomeAssistant) -> list[Event]:
    """Capture the deadline events (IFC-02)."""
    return async_capture_events(hass, EVENT_DEADLINE)


def changes(events: list[Event]) -> list[tuple[str, str]]:
    """The events as (change, key)."""
    return [(e.data["change"], e.data["deadline"]["key"]) for e in events]


def stored(hass_storage: dict[str, Any]) -> dict[str, Any]:
    """The saved store content."""
    return hass_storage[STORAGE_KEY]["data"]
