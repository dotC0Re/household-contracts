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
from freezegun.api import FrozenDateTimeFactory
from homeassistant.core import HomeAssistant
from pytest_homeassistant.components.diagnostics import (
    get_diagnostics_for_config_entry,
)
from pytest_homeassistant.typing import ClientSessionGenerator

from custom_components.household_contracts.const import DOMAIN, STORAGE_KEY

from .household import (
    NOON,
    contract,
    fee,
    months,
    period,
    record,
    service_id,
    setup_household,
    subentry,
    uid,
    unit,
)
from .test_store import setup_hub_with, stored_file

pytestmark = pytest.mark.usefixtures("recorder_mock")

# Values that must never leave the household (SEC-03).
SECRETS = (
    "Zebra power",
    "Okapi water",
    "Quokka Energy",
    "Narwhal Tariff",
    "SECRET-REF-77",
    "NOTICE-REF-88",
    "0.4321",
    "17.89",
    "2026-03-17",
    "2027-03-16",
    "2027-05-11",
    "2027-07-01",
    "2027-12-24",
    # Bonuses (SEC-06): label, amounts, dates and reference.
    "Platypus bonus",
    "Axolotl bonus",
    "73.21",
    "41.07",
    "2027-08-19",
    "2027-02-03",
    "BONUS-REF-99",
)


@pytest.fixture(autouse=True)
async def berlin(
    recorder_mock: Any, hass: HomeAssistant, freezer: FrozenDateTimeFactory
) -> None:
    """Local time zone Europe/Berlin, noon of the synthetic today."""
    await hass.config.async_set_time_zone("Europe/Berlin")
    freezer.move_to(NOON)


def household() -> list[tuple[Any, dict[str, Any]]]:
    """Two services with every kind of contract data."""
    power = record(
        contract(
            1,
            "electricity_1",
            "2026-03-17",
            period(1, "2026-03-17", unit("0.4321"), fee("17.89")),
            renewal="fixed",
            minimum_term=12,
            renewal_months=12,
            notice_period=months(1),
            supplier="Quokka Energy",
            tariff="Narwhal Tariff",
            source_ref="SECRET-REF-77",
            guarantee_type="full",
            guarantee_until="2027-12-24",
            notices=[
                {
                    "notice_id": uid(1, 3),
                    "received": "2027-05-11",
                    "effective": "2027-07-01",
                    "kind": "increase",
                    "source_ref": "NOTICE-REF-88",
                }
            ],
            bonuses=[
                {
                    "bonus_id": uid(1, 4),
                    "label": "Platypus bonus",
                    "amount": "73.21",
                    "expected": "2027-08-19",
                    "source_ref": "BONUS-REF-99",
                },
                {
                    "bonus_id": uid(2, 4),
                    "label": "Axolotl bonus",
                    "amount": "41.07",
                    "expected": "2027-03-16",
                    "received": "2027-02-03",
                },
            ],
        ),
        taxes=(("2026-03-17", "19"),),
    )
    water = record(
        contract(2, "water_1", "2026-03-17", period(2, "2026-03-17", unit("0.4321"))),
        taxes=(("2026-03-17", "7"),),
    )
    return [
        (subentry(1, "Zebra power"), power),
        (subentry(2, "Okapi water", "water"), water),
    ]


def leaked(text: str) -> list[str]:
    """The secrets found in a text."""
    return [secret for secret in SECRETS if secret in text]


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
