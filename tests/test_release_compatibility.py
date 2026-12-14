"""Stores written by release 0.7.0 (T-QAS-04).

0.8.0 restructures the code without changing the store, the export or the
import. A store as 0.7.0 writes it (format 1.5) with every kind of data and
unknown keys is loaded, each service exported, the export imported, and the
service exported again: the exports and the store stay equal. All data is
synthetic.
"""

from __future__ import annotations

from copy import deepcopy
from typing import Any

import pytest
from homeassistant.core import HomeAssistant

from custom_components.household_contracts.const import STORAGE_KEY

from .builders import household as h
from .builders.actions import call
from .builders.privacy import household
from .builders.store import setup_hub_with, stored_file


@pytest.fixture(autouse=True)
def local_time(berlin: Any) -> None:
    """Europe/Berlin at noon of the synthetic today, before any hub setup."""


def release_07_store() -> tuple[list[Any], dict[str, Any]]:
    """The subentries and the 1.5 store content of three services."""
    (power_sub, power), (water_sub, water) = household()
    item = power["contracts"][0]
    item["future_contract_key"] = {"kept": [1, 2]}
    item["billing_first_end"] = "2026-12-31"
    item["advances"] = [
        {
            "advance_id": h.uid(1, 5),
            "valid_from": "2026-03-17",
            "amount": "80",
            "interval_months": 1,
            "in_arrears": False,
            "source_ref": None,
        },
        {
            "advance_id": h.uid(2, 5),
            "valid_from": "2027-01-15",
            "amount": "95.50",
            "interval_months": 3,
            "in_arrears": True,
            "source_ref": "Synthetic plan",
        },
    ]
    item["bills"] = [
        {
            "bill_id": "00000006-0000-4000-8000-000000000001",
            "period_end": "2026-12-31",
            "billed_from": None,
            "billed_to": None,
            "issued": "2027-01-20",
            "consumption": "3650",
            "consumption_unit": None,
            "total": "1086.00",
            "credits": None,
            "advances": "960",
            "balance": "-126",
            "new_advance": "95",
            "new_advance_from": "2027-02-15",
            "source_ref": "Synthetic folder",
            "future_bill_key": "kept",
        }
    ]
    item["deadline_states"] = {
        "electricity_1.price_guarantee_end": {
            "first_listed": "2027-06-01",
            "completed": "2027-06-02",
            "decision": "keep",
        },
        "electricity_1.advance_check.20271231": {
            "first_listed": "2027-06-01",
            "raised": "2027-06-01",
            "balance_direction": "shortfall",
        },
    }
    item["price_periods"][0]["future_period_key"] = "kept"
    power["future_service_key"] = "kept"
    gas_sub = h.subentry(3, "Synthetic gas", "gas", "m³")
    gas = h.record(
        h.contract(
            3,
            "gas_1",
            "2026-01-01",
            h.period(3, "2026-01-01", h.unit("0.0950"), h.fee("12.40")),
            renewal="indefinite",
            notice_period=h.months(1),
        ),
        conversions=(("2026-01-01", "10.123", "0.9650"),),
    )
    services = [(power_sub, power), (water_sub, water), (gas_sub, gas)]
    return [sub for sub, _ in services], {
        "services": {sub.unique_id: rec for sub, rec in services}
    }


async def test_export_import_export_of_a_0_7_store(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """T-QAS-04: each service's export, imported again, changes nothing."""
    subentries, content = release_07_store()
    hass_storage[STORAGE_KEY] = stored_file(deepcopy(content), 1, 5)
    await setup_hub_with(hass, *subentries)
    before = deepcopy(h.stored(hass_storage))

    for sub in subentries:
        service = sub.unique_id
        exported = await call(hass, "export_history", service=service)
        response = await call(
            hass, "import_history", service=service, data=deepcopy(exported)
        )
        assert response == {"dry_run": False, "changes": []}
        assert await call(hass, "export_history", service=service) == exported

    assert h.stored(hass_storage) == before
    power = before["services"][h.service_id(1)]
    assert power["future_service_key"] == "kept"
    assert power["contracts"][0]["future_contract_key"] == {"kept": [1, 2]}
    assert power["contracts"][0]["bills"][0]["future_bill_key"] == "kept"
