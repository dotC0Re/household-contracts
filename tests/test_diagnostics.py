"""Diagnostics and logs without contract data (T-SEC-01, T-SEC-04 part P).

SEC-02, SEC-03, SEC-06, D-13. A populated synthetic household with distinctive
names, labels, references, amounts and dates; none of them may appear in the
diagnostics or the integration's debug log.
"""

from __future__ import annotations

import json
import logging
from typing import Any

import pytest
from homeassistant.core import HomeAssistant
from pytest_homeassistant.components.diagnostics import (
    get_diagnostics_for_config_entry,
)
from pytest_homeassistant.typing import ClientSessionGenerator

from custom_components.household_contracts.const import DOMAIN, STORAGE_KEY

from .builders.household import (
    service_id,
    setup_household,
)
from .builders.privacy import household, leaked
from .builders.store import setup_hub_with, stored_file

pytestmark = pytest.mark.usefixtures("recorder_mock")


@pytest.fixture(autouse=True)
def local_time(berlin: Any) -> None:
    """Europe/Berlin at noon of the synthetic today, before any hub setup."""


async def test_diagnostics_hold_ids_counts_and_states_only(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    hass_client: ClientSessionGenerator,
) -> None:
    """Diagnostics name IDs, counts, categories, kinds and states (SEC-03)."""
    entry = await setup_household(hass, hass_storage, *household())
    await hass.services.async_call(
        DOMAIN,
        "complete_deadline",
        {"key": "electricity_1.price_guarantee_end", "decision": "keep"},
        blocking=True,
    )

    data = await get_diagnostics_for_config_entry(hass, hass_client, entry)
    assert leaked(json.dumps(data)) == []

    power = data["services"][0]
    assert power["service_id"] == service_id(1)
    assert power["category"] == "electricity"
    assert power["tax_periods"] == 1
    contract_data = power["contracts"][0]
    assert contract_data["contract_key"] == "electricity_1"
    assert contract_data["components"] == ["base_fee", "unit_price"]
    assert contract_data["notices"] == ["increase"]
    assert (contract_data["bonuses"], contract_data["bonuses_received"]) == (2, 1)
    assert contract_data["deadline_states"]["electricity_1.price_guarantee_end"] == {
        "state": "completed",
        "decision": "keep",
        "due_fired": False,
        "set_received": False,
        "changed_contract": False,
        "raised": False,
    }
    assert {d["key"] for d in data["open_deadlines"]} == {
        "electricity_1.cancel_by.2",
        "electricity_1.special_cancel_by.00000003",
        "electricity_1.bonus_check.00000004",
    }
    assert data["interface_version"] == 1


async def test_debug_log_holds_no_contract_data(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    caplog: pytest.LogCaptureFixture,
) -> None:
    """Setup, events, actions and a malformed record log IDs only (SEC-03)."""
    caplog.set_level(logging.DEBUG, logger="custom_components.household_contracts")
    services = household()
    broken = {"contracts": [{"supplier": "Quokka Energy", "start": "2027-12-24"}]}
    hass_storage[STORAGE_KEY] = stored_file(
        {
            "services": {
                service_id(1): services[0][1],
                service_id(2): broken,
            }
        },
        1,
        1,
    )
    await setup_hub_with(hass, services[0][0], services[1][0])
    await hass.services.async_call(
        DOMAIN,
        "complete_deadline",
        {"key": "electricity_1.price_guarantee_end", "decision": "keep"},
        blocking=True,
    )
    for action in ("complete_deadline", "reopen_deadline"):
        await hass.services.async_call(
            DOMAIN,
            action,
            {"key": "electricity_1.bonus_check.00000004"}
            | ({"decision": "keep"} if action == "complete_deadline" else {}),
            blocking=True,
        )
    exported = await hass.services.async_call(
        DOMAIN,
        "export_history",
        {"service": service_id(1)},
        blocking=True,
        return_response=True,
    )
    await hass.services.async_call(
        DOMAIN,
        "import_history",
        {"service": service_id(1), "data": exported, "dry_run": True},
        blocking=True,
        return_response=True,
    )

    ours = [
        record
        for record in caplog.records
        if record.name.startswith("custom_components.household_contracts")
    ]
    assert any("malformed" in record.getMessage() for record in ours)
    assert any("Deadline" in record.getMessage() for record in ours)
    assert leaked("\n".join(record.getMessage() for record in ours)) == []
