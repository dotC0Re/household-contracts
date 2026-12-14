"""Service subentry flows (T-CFG-01 for CFG-02 to CFG-05; parts of T-DAT-01,
T-ARC-02 and T-ARC-04). All data is synthetic.
"""

from __future__ import annotations

import json
import re
from pathlib import Path
from typing import Any

import pytest
from homeassistant.config_entries import SOURCE_RECONFIGURE, SOURCE_USER
from homeassistant.core import HomeAssistant
from homeassistant.data_entry_flow import FlowResultType
from pytest_homeassistant.common import MockConfigEntry

from custom_components.household_contracts import domain_const, flow_service
from custom_components.household_contracts.const import (
    CONF_SERVICE_ID,
    DOMAIN,
    SUBENTRY_TYPE_SERVICE,
)

from .conftest import setup_hub

pytestmark = [
    pytest.mark.usefixtures("recorder_mock"),
    pytest.mark.freeze_time("2027-01-15 12:00:00+01:00"),
]

TODAY = "2027-01-15"


# --- Helpers --------------------------------------------------------------------------


async def create_service(
    hass: HomeAssistant,
    entry: MockConfigEntry,
    name: str = "Synthetic power",
    category: str = "electricity",
    gas_unit: str | None = None,
) -> str:
    """Run the create flow; return the subentry ID."""
    result = await hass.config_entries.subentries.async_init(
        (entry.entry_id, SUBENTRY_TYPE_SERVICE), context={"source": SOURCE_USER}
    )
    result = await hass.config_entries.subentries.async_configure(
        result["flow_id"], {"name": name, "category": category}
    )
    if gas_unit is not None:
        assert result["step_id"] == "gas_unit"
        result = await hass.config_entries.subentries.async_configure(
            result["flow_id"], {"gas_unit": gas_unit}
        )
    assert result["type"] is FlowResultType.CREATE_ENTRY
    await hass.async_block_till_done()
    return next(sid for sid, sub in entry.subentries.items() if sub.title == name)


class Flow:
    """Drives one reconfigure flow."""

    def __init__(self, hass: HomeAssistant, result: dict[str, Any]) -> None:
        """Keep the flow and its last result."""
        self.hass = hass
        self.result = result

    @classmethod
    async def start(
        cls, hass: HomeAssistant, entry: MockConfigEntry, subentry_id: str
    ) -> Flow:
        """Open the reconfigure flow of a service."""
        result = await hass.config_entries.subentries.async_init(
            (entry.entry_id, SUBENTRY_TYPE_SERVICE),
            context={"source": SOURCE_RECONFIGURE, "subentry_id": subentry_id},
        )
        return cls(hass, result)

    async def send(self, user_input: dict[str, Any] | None = None) -> dict[str, Any]:
        """Submit the current step."""
        self.result = await self.hass.config_entries.subentries.async_configure(
            self.result["flow_id"], user_input or {}
        )
        return self.result

    async def menu(self, option: str) -> dict[str, Any]:
        """Choose a menu option."""
        assert self.result["type"] is FlowResultType.MENU, self.result
        assert option in self.result["menu_options"], self.result["menu_options"]
        return await self.send({"next_step_id": option})

    async def pick(self, label_part: str, field: str = "item") -> dict[str, Any]:
        """Choose the item whose label contains `label_part`."""
        options = select_options(self.result, field)
        value = next(v for v, label in options.items() if label_part in label)
        return await self.send({field: value})

    @property
    def step(self) -> str:
        """Current step ID."""
        return self.result["step_id"]

    @property
    def errors(self) -> dict[str, str]:
        """Errors of the current form."""
        return self.result.get("errors") or {}


def select_options(result: dict[str, Any], field: str) -> dict[str, str]:
    """Value → label of a select field of a form."""
    for key, validator in result["data_schema"].schema.items():
        if key.schema == field:
            return {o["value"]: o["label"] for o in validator.config["options"]}
    raise AssertionError(field)


def form_fields(result: dict[str, Any]) -> set[str]:
    """Field names of a form."""
    return {key.schema for key in result["data_schema"].schema}


def record_of(entry: MockConfigEntry, subentry_id: str) -> dict[str, Any]:
    """The store record of a service."""
    service_id = entry.subentries[subentry_id].data[CONF_SERVICE_ID]
    return entry.runtime_data.data["services"][service_id]


async def add_tax(flow: Flow, valid_from: str, rate: float) -> None:
    """Add a tax rate and confirm it."""
    await flow.menu("tax_periods")
    await flow.menu("tax_period_add")
    await flow.send({"valid_from": valid_from, "rate": rate})
    assert flow.step == "confirm", flow.errors
    await flow.send()
    assert flow.step == "reconfigure"


CONTRACT = {
    "supplier": "Example Energy",
    "tariff": "Basic",
    "start": "2027-03-01",
    "renewal": "indefinite",
    "minimum_term": 12,
    "notice_period": 1,
    "notice_period_unit": "months",
}


async def add_contract(
    flow: Flow, values: dict[str, Any] | None = None, more: dict[str, Any] | None = None
) -> dict[str, Any]:
    """Fill both contract steps; returns the confirmation step."""
    await flow.menu("contracts")
    await flow.menu("contract_add")
    await flow.send(values or CONTRACT)
    assert flow.step == "contract_more", flow.errors
    return await flow.send(more or {})


# --- Create (CFG-02) ------------------------------------------------------------------


async def test_create_service_with_master_data_only(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """Name and category create the subentry; the store gets an empty record."""
    entry = await setup_hub(hass)
    result = await hass.config_entries.subentries.async_init(
        (entry.entry_id, SUBENTRY_TYPE_SERVICE), context={"source": SOURCE_USER}
    )
    assert result["type"] is FlowResultType.FORM
    assert result["step_id"] == "user"
    assert form_fields(result) == {"name", "category"}
    result = await hass.config_entries.subentries.async_configure(
        result["flow_id"], {"name": " Synthetic power ", "category": "electricity"}
    )
    assert result["type"] is FlowResultType.CREATE_ENTRY
    await hass.async_block_till_done()

    (subentry,) = entry.subentries.values()
    service_id = subentry.data[CONF_SERVICE_ID]
    assert subentry.title == "Synthetic power"
    assert subentry.unique_id == service_id
    assert subentry.subentry_type == SUBENTRY_TYPE_SERVICE
    assert dict(subentry.data) == {
        CONF_SERVICE_ID: service_id,
        "name": "Synthetic power",
        "category": "electricity",
    }
    # The hub was reloaded and reconciled the store (STO-04).
    assert hass_storage[DOMAIN]["data"]["services"] == {service_id: {}}


@pytest.mark.parametrize("unit", ["kWh", "m³"])
async def test_create_gas_asks_for_the_unit(hass: HomeAssistant, unit: str) -> None:
    """Gas has a second step for `gas_unit`."""
    entry = await setup_hub(hass)
    subentry_id = await create_service(hass, entry, "Synthetic gas", "gas", unit)
    assert entry.subentries[subentry_id].data["gas_unit"] == unit


@pytest.mark.parametrize(
    ("name", "error"), [("   ", "required"), ("x" * 101, "text_too_long")]
)
async def test_create_rejects_invalid_names(
    hass: HomeAssistant, name: str, error: str
) -> None:
    """Empty and overlong names are field errors; nothing is created."""
    entry = await setup_hub(hass)
    result = await hass.config_entries.subentries.async_init(
        (entry.entry_id, SUBENTRY_TYPE_SERVICE), context={"source": SOURCE_USER}
    )
    result = await hass.config_entries.subentries.async_configure(
        result["flow_id"], {"name": name, "category": "water"}
    )
    assert result["type"] is FlowResultType.FORM
    assert result["errors"] == {"name": error}
    assert not entry.subentries


# --- Reconfigure menu, rename (CFG-03, ARC-02) ----------------------------------------


async def test_menu_depends_on_the_service(hass: HomeAssistant) -> None:
    """Conversion values only for gas in m³; periods and notices with a contract."""
    entry = await setup_hub(hass)
    power = await create_service(hass, entry)
    gas = await create_service(hass, entry, "Synthetic gas", "gas", "m³")
    gas_kwh = await create_service(hass, entry, "Synthetic gas 2", "gas", "kWh")

    flow = await Flow.start(hass, entry, power)
    assert flow.result["type"] is FlowResultType.MENU
    assert flow.result["menu_options"] == [
        "rename",
        "tax_periods",
        "contracts",
        "meter",
        "finish",
    ]
    assert (
        "conversion_periods"
        in (await Flow.start(hass, entry, gas)).result["menu_options"]
    )
    assert (
        "conversion_periods"
        not in (await Flow.start(hass, entry, gas_kwh)).result["menu_options"]
    )

    result = await flow.menu("finish")
    assert result["type"] is FlowResultType.ABORT
    assert result["reason"] == "finished"


async def test_rename_keeps_category_and_ids(hass: HomeAssistant) -> None:
    """Rename changes title and name only; the category is never offered."""
    entry = await setup_hub(hass)
    subentry_id = await create_service(hass, entry)
    before = dict(entry.subentries[subentry_id].data)

    flow = await Flow.start(hass, entry, subentry_id)
    await flow.menu("rename")
    assert form_fields(flow.result) == {"name"}
    await flow.send({"name": "x" * 101})
    assert flow.errors == {"name": "text_too_long"}
    result = await flow.send({"name": "Renamed power"})
    assert result["type"] is FlowResultType.ABORT
    assert result["reason"] == "reconfigure_successful"
    await hass.async_block_till_done()

    subentry = entry.subentries[subentry_id]
    assert subentry.title == "Renamed power"
    assert dict(subentry.data) == before | {"name": "Renamed power"}
    assert subentry.unique_id == before[CONF_SERVICE_ID]


async def test_reconfigure_needs_a_loaded_hub(hass: HomeAssistant) -> None:
    """Without a loaded hub the flow aborts."""
    entry = await setup_hub(hass)
    subentry_id = await create_service(hass, entry)
    await hass.config_entries.async_unload(entry.entry_id)
    flow = await Flow.start(hass, entry, subentry_id)
    assert flow.result["type"] is FlowResultType.ABORT
    assert flow.result["reason"] == "hub_not_loaded"


# --- Tax and conversion periods -------------------------------------------------------


async def test_tax_periods_add_edit_delete(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """The first rate is pre-filled for DE; duplicates and bounds are refused."""
    hass.config.country = "DE"
    entry = await setup_hub(hass)
    subentry_id = await create_service(hass, entry, "Synthetic water", "water")
    flow = await Flow.start(hass, entry, subentry_id)
    await flow.menu("tax_periods")
    assert flow.result["menu_options"] == ["tax_period_add", "reconfigure"]
    await flow.menu("tax_period_add")
    suggested = {
        key.schema: key.description["suggested_value"]
        for key in flow.result["data_schema"].schema
        if key.description
    }
    assert suggested == {"rate": 7.0}
    await flow.send({"valid_from": "2027-01-01", "rate": 101})
    assert flow.errors == {"rate": "rate_out_of_range"}
    await flow.send({"valid_from": "2027-01-01", "rate": 7.0, "source_ref": "A-1"})
    assert flow.step == "confirm"
    assert hass_storage[DOMAIN]["data"]["services"] != {}
    assert record_of(entry, subentry_id) == {}
    await flow.send()
    assert flow.step == "reconfigure"
    assert record_of(entry, subentry_id)["tax_periods"] == [
        {"valid_from": "2027-01-01", "rate": "7", "source_ref": "A-1"}
    ]
    saved = hass_storage[DOMAIN]["data"]["services"]
    assert next(iter(saved.values()))["tax_periods"][0]["rate"] == "7"

    # A second rate with the same date is refused.
    await flow.menu("tax_periods")
    await flow.menu("tax_period_add")
    await flow.send({"valid_from": "2027-01-01", "rate": 19})
    assert flow.errors == {"valid_from": "duplicate_date"}

    # Edit.
    flow = await Flow.start(hass, entry, subentry_id)
    await flow.menu("tax_periods")
    await flow.menu("tax_period_edit")
    await flow.pick("2027-01-01")
    assert flow.step == "tax_period"
    await flow.send({"valid_from": "2027-01-01", "rate": 7.5})
    await flow.send()
    assert record_of(entry, subentry_id)["tax_periods"] == [
        {"valid_from": "2027-01-01", "rate": "7.5", "source_ref": None}
    ]

    # Delete.
    await flow.menu("tax_periods")
    await flow.menu("tax_period_delete")
    await flow.pick("2027-01-01")
    assert flow.step == "confirm"
    await flow.send()
    assert record_of(entry, subentry_id)["tax_periods"] == []


async def test_conversion_periods(hass: HomeAssistant) -> None:
    """Gas in m³: conversion values with decimal limits (DAT-05, PAR-10)."""
    entry = await setup_hub(hass)
    subentry_id = await create_service(hass, entry, "Synthetic gas", "gas", "m³")
    flow = await Flow.start(hass, entry, subentry_id)
    await flow.menu("conversion_periods")
    await flow.menu("conversion_period_add")
    await flow.send(
        {"valid_from": "2027-01-01", "calorific_value": 11.1234567, "z_number": 0.95}
    )
    assert flow.errors == {"calorific_value": "too_many_decimals"}
    await flow.send(
        {"valid_from": "2027-01-01", "calorific_value": 11.2, "z_number": 0}
    )
    assert flow.errors == {"z_number": "not_positive"}
    await flow.send(
        {"valid_from": "2027-01-01", "calorific_value": 11.2, "z_number": 0.9512}
    )
    await flow.send()
    assert record_of(entry, subentry_id)["conversion_periods"] == [
        {
            "valid_from": "2027-01-01",
            "calorific_value": "11.2",
            "z_number": "0.9512",
            "source_ref": None,
        }
    ]


# --- Contracts ------------------------------------------------------------------------


async def test_contract_add_shows_deadlines_and_allocates_key(
    hass: HomeAssistant,
) -> None:
    """A contract gets the next key; the confirmation lists its deadlines."""
    entry = await setup_hub(hass)
    subentry_id = await create_service(hass, entry)
    flow = await Flow.start(hass, entry, subentry_id)
    result = await add_contract(flow, more={"guarantee_until": "2027-12-31"})
    assert flow.step == "confirm"
    placeholders = result["description_placeholders"]
    # E₁ = 2028-02-29; cancel by 2028-01-31 (CAL-06), 42 lead days.
    assert "2028-01-31 Last day to cancel (electricity_1)" in placeholders["added"]
    assert "reminder 2027-12-20" in placeholders["added"]
    assert "2027-12-31 End of the price guarantee" in placeholders["added"]
    assert placeholders["removed"] == "–"
    await flow.send()
    assert flow.step == "reconfigure"
    (contract,) = record_of(entry, subentry_id)["contracts"]
    assert contract["contract_key"] == "electricity_1"
    assert contract["supplier"] == "Example Energy"
    assert contract["minimum_term"] == 12
    assert contract["notice_period"] == {"number": 1, "unit": "months"}
    assert contract["guarantee_until"] == "2027-12-31"
    assert contract["lead_days"] == {}
    assert entry.runtime_data.data["contract_numbers"] == {"electricity": 1}
    assert {"price_periods", "notices"} <= set(flow.result["menu_options"])


@pytest.mark.parametrize(
    ("values", "errors"),
    [
        (
            CONTRACT | {"renewal": "none", "minimum_term": None},
            {"minimum_term": "term_required"},
        ),
        (
            CONTRACT | {"notice_period": None},
            {"notice_period": "notice_period_required"},
        ),
        (
            CONTRACT | {"first_term_end": "2028-02-29"},
            {"first_term_end": "term_conflict"},
        ),
        (CONTRACT | {"end": "2027-02-01"}, {"end": "end_before_start"}),
        (CONTRACT | {"supplier": "x" * 101}, {"supplier": "text_too_long"}),
        (CONTRACT | {"start": "1999-12-31"}, {"start": "date_out_of_range"}),
        (
            CONTRACT | {"renewal": "fixed"},
            {"renewal_months": "renewal_months_required"},
        ),
    ],
)
async def test_contract_errors(
    hass: HomeAssistant, values: dict[str, Any], errors: dict[str, str]
) -> None:
    """Each DAT-06 rejection is a translated error at its field (T-DAT-01)."""
    entry = await setup_hub(hass)
    subentry_id = await create_service(hass, entry)
    flow = await Flow.start(hass, entry, subentry_id)
    await flow.menu("contracts")
    await flow.menu("contract_add")
    await flow.send({k: v for k, v in values.items() if v is not None})
    assert flow.step == "contract"
    assert flow.errors == errors
    assert record_of(entry, subentry_id) == {}


async def test_overlap_and_special_window(hass: HomeAssistant) -> None:
    """Overlapping contracts and a missing window are refused at their field."""
    entry = await setup_hub(hass)
    subentry_id = await create_service(hass, entry)
    flow = await Flow.start(hass, entry, subentry_id)
    await add_contract(flow, CONTRACT | {"end": "2027-12-31"})
    await flow.send()
    await flow.menu("contracts")
    await flow.menu("contract_add")
    await flow.send(CONTRACT | {"supplier": "Other Energy", "start": "2027-12-01"})
    assert flow.errors == {"start": "contract_overlap"}
    await flow.send(CONTRACT | {"supplier": "Other Energy", "start": "2028-01-01"})
    assert flow.step == "contract_more"
    await flow.send({"special_preset": "window"})
    assert flow.errors == {"special_window": "special_window_required"}
    result = await flow.send({"special_preset": "window", "special_window": 2})
    assert result["step_id"] == "confirm"
    # The first contract's term_end disappears with a following contract (F-20).
    assert (
        "End of the contract (electricity_1)"
        in result["description_placeholders"]["removed"]
    )
    await flow.send()
    keys = [c["contract_key"] for c in record_of(entry, subentry_id)["contracts"]]
    assert keys == ["electricity_1", "electricity_2"]


async def test_contract_edit_end_marks_periods_inactive(hass: HomeAssistant) -> None:
    """Setting `end` lists the later periods as inactive and changes deadlines."""
    entry = await setup_hub(hass)
    subentry_id = await create_service(hass, entry)
    flow = await Flow.start(hass, entry, subentry_id)
    await add_tax(flow, "2027-01-01", 19)
    await add_contract(flow)
    await flow.send()
    for valid_from in ("2027-03-01", "2028-06-01"):
        await flow.menu("price_periods")
        assert flow.step == "price_period_menu"  # one contract: chosen at once
        await flow.menu("price_period_add")
        await flow.send({"valid_from": valid_from})
        await flow.menu("component_add")
        await flow.send({"kind": "base_fee", "amount": 11.9, "basis": "per_month"})
        await flow.menu("price_period_save")
        await flow.send()

    await flow.menu("contracts")
    await flow.menu("contract_edit")
    await flow.pick("electricity_1")
    assert flow.step == "contract"
    await flow.send(CONTRACT | {"end": "2028-02-29"})
    result = await flow.send({})
    assert result["step_id"] == "confirm"
    placeholders = result["description_placeholders"]
    assert placeholders["details"] == "- 2028-06-01 – …: inactive"
    assert "Last day to cancel (electricity_1)" in placeholders["removed"]
    assert "2028-02-29 End of the contract (electricity_1)" in placeholders["added"]
    await flow.send()
    contract = record_of(entry, subentry_id)["contracts"][0]
    assert contract["end"] == "2028-02-29"
    assert len(contract["price_periods"]) == 2  # kept, inactive (D-19)

    await flow.menu("price_periods")
    await flow.menu("price_period_edit")
    labels = list(select_options(flow.result, "item").values())
    assert labels == ["2027-03-01 – …", "2028-06-01 – … (inactive)"]


async def test_contract_delete(hass: HomeAssistant) -> None:
    """Deleting a contract lists its deadlines as removed; its key stays used."""
    entry = await setup_hub(hass)
    subentry_id = await create_service(hass, entry)
    flow = await Flow.start(hass, entry, subentry_id)
    await add_contract(flow)
    await flow.send()
    await flow.menu("contracts")
    await flow.menu("contract_delete")
    result = await flow.pick("electricity_1")
    assert (
        "Last day to cancel (electricity_1)"
        in result["description_placeholders"]["removed"]
    )
    await flow.send()
    assert record_of(entry, subentry_id)["contracts"] == []
    await add_contract(flow)
    await flow.send()
    assert record_of(entry, subentry_id)["contracts"][0]["contract_key"] == (
        "electricity_2"
    )


# --- Price periods and amounts (CFG-04) -----------------------------------------------


async def test_gross_entry_is_stored_net_and_shown_again(hass: HomeAssistant) -> None:
    """A gross entry is stored as net and reproduced at display precision."""
    entry = await setup_hub(hass)
    subentry_id = await create_service(hass, entry)
    flow = await Flow.start(hass, entry, subentry_id)
    await add_tax(flow, "2027-01-01", 19)
    await add_contract(flow)
    await flow.send()

    await flow.menu("price_periods")
    await flow.menu("price_period_add")
    await flow.send({"valid_from": "2027-03-01", "source_ref": "Letter 7"})
    assert flow.step == "components"
    assert flow.result["menu_options"] == ["component_add", "price_period_save"]
    await flow.menu("component_add")
    assert flow.result["description_placeholders"]["rate"] == "19 %"
    await flow.send({"kind": "unit_price", "amount": 0.3199})
    await flow.menu("component_add")
    await flow.send(
        {
            "kind": "base_fee",
            "amount": 10,
            "basis": "per_month",
            "amounts_include_tax": False,
        }
    )
    await flow.menu("component_add")
    await flow.send({"kind": "grid_reduction", "amount": 5, "basis": "per_year"})
    assert flow.errors == {"amount": "grid_reduction_not_negative"}
    await flow.send(
        {
            "kind": "other_fixed",
            "amount": 1.234,
            "basis": "per_year",
            "taxed": False,
            "label": "Service fee",
        }
    )
    components = flow.result["description_placeholders"]["components"]
    assert "- Unit price: net 0.2688235294, gross 0.3199 /kWh" in components
    assert "- Base fee: net 10, gross 11.9 per month" in components
    assert "- Other fixed charge (Service fee): net 1.234, gross 1.234 per year" in (
        components
    )
    result = await flow.menu("price_period_save")
    assert result["step_id"] == "confirm"
    assert "gross 0.3199 /kWh" in result["description_placeholders"]["details"]
    await flow.send()

    (period,) = record_of(entry, subentry_id)["contracts"][0]["price_periods"]
    assert period["valid_from"] == "2027-03-01"
    assert period["source_ref"] == "Letter 7"
    assert period["components"] == [
        {
            "kind": "unit_price",
            "net": "0.2688235294",
            "basis": "per_unit",
            "taxed": True,
            "label": None,
        },
        {
            "kind": "base_fee",
            "net": "10",
            "basis": "per_month",
            "taxed": True,
            "label": None,
        },
        {
            "kind": "other_fixed",
            "net": "1.234",
            "basis": "per_year",
            "taxed": False,
            "label": "Service fee",
        },
    ]

    # Editing shows the gross amount; leaving it unchanged keeps the net.
    await flow.menu("price_periods")
    await flow.menu("price_period_edit")
    await flow.pick("2027-03-01")
    await flow.send({"valid_from": "2027-03-01", "source_ref": "Letter 7"})
    await flow.menu("component_edit")
    await flow.pick("Unit price")
    suggested = {
        key.schema: key.description["suggested_value"]
        for key in flow.result["data_schema"].schema
        if key.description
    }
    assert suggested["amount"] == 0.3199
    assert suggested["amounts_include_tax"] is True
    await flow.send(suggested)
    await flow.menu("component_delete")
    await flow.pick("Other fixed charge")
    await flow.menu("price_period_save")
    await flow.send()
    components = record_of(entry, subentry_id)["contracts"][0]["price_periods"][0][
        "components"
    ]
    assert [c["net"] for c in components] == ["0.2688235294", "10"]


async def test_amount_errors(hass: HomeAssistant) -> None:
    """Too many decimals, missing tax rate and no unit price for internet."""
    entry = await setup_hub(hass)
    subentry_id = await create_service(hass, entry, "Synthetic internet", "internet")
    flow = await Flow.start(hass, entry, subentry_id)
    await add_contract(flow)
    await flow.send()
    await flow.menu("price_periods")
    await flow.menu("price_period_add")
    await flow.send({"valid_from": "2027-02-01"})
    assert flow.errors == {"valid_from": "period_before_contract"}
    await flow.send({"valid_from": "2027-03-01"})
    await flow.menu("component_add")
    kinds = flow.result["data_schema"].schema
    kind_selector = next(v for k, v in kinds.items() if k.schema == "kind")
    assert "unit_price" not in kind_selector.config["options"]
    await flow.send({"kind": "base_fee", "amount": 9.1234567, "basis": "per_month"})
    assert flow.errors == {"amount": "too_many_decimals"}
    await flow.send({"kind": "base_fee", "amount": 30, "basis": "per_month"})
    assert flow.errors == {"amount": "no_tax_period"}
    await flow.send(
        {
            "kind": "base_fee",
            "amount": 30,
            "basis": "per_month",
            "amounts_include_tax": False,
        }
    )
    assert flow.step == "components"
    # Saving checks the whole service: a taxed price without a tax rate.
    await flow.menu("price_period_save")
    assert flow.step == "price_period"
    assert flow.errors == {"valid_from": "no_tax_period"}
    assert record_of(entry, subentry_id)["contracts"][0]["price_periods"] == []


async def test_period_overlap_and_empty_period(hass: HomeAssistant) -> None:
    """An empty period and an overlapping period are refused when saved."""
    entry = await setup_hub(hass)
    subentry_id = await create_service(hass, entry, "Synthetic internet", "internet")
    flow = await Flow.start(hass, entry, subentry_id)
    await add_tax(flow, "2027-01-01", 19)
    await add_contract(flow)
    await flow.send()
    await flow.menu("price_periods")
    await flow.menu("price_period_add")
    await flow.send({"valid_from": "2027-03-01", "valid_to": "2027-12-31"})
    await flow.menu("price_period_save")
    assert flow.errors == {"base": "components_required"}
    await flow.send({"valid_from": "2027-03-01", "valid_to": "2027-12-31"})
    await flow.menu("component_add")
    await flow.send({"kind": "base_fee", "amount": 30, "basis": "per_month"})
    await flow.menu("price_period_save")
    await flow.send()

    await flow.menu("price_periods")
    await flow.menu("price_period_add")
    await flow.send({"valid_from": "2027-06-01"})
    await flow.menu("component_add")
    await flow.send({"kind": "base_fee", "amount": 35, "basis": "per_month"})
    await flow.menu("price_period_save")
    assert flow.errors == {"valid_from": "period_overlap"}

    # Delete the first period.
    flow = await Flow.start(hass, entry, subentry_id)
    await flow.menu("price_periods")
    await flow.menu("price_period_delete")
    await flow.pick("2027-03-01")
    await flow.send()
    assert record_of(entry, subentry_id)["contracts"][0]["price_periods"] == []


# --- Price notices --------------------------------------------------------------------


async def test_notice_opens_special_cancellation(hass: HomeAssistant) -> None:
    """An increase gets a special cancellation by default; it can be switched off."""
    entry = await setup_hub(hass)
    subentry_id = await create_service(hass, entry)
    flow = await Flow.start(hass, entry, subentry_id)
    await add_contract(flow)
    await flow.send()
    await flow.menu("notices")
    await flow.menu("notice_add")
    assert "period_id" not in form_fields(flow.result)
    result = await flow.send(
        {"received": "2027-04-10", "effective": "2027-06-01", "kind": "increase"}
    )
    assert result["step_id"] == "confirm"
    # energy_de: last day the day before the change.
    added = result["description_placeholders"]["added"]
    assert "2027-05-31 Last day for a special cancellation (electricity_1)" in added
    await flow.send()
    (notice,) = record_of(entry, subentry_id)["contracts"][0]["notices"]
    assert notice["kind"] == "increase"
    assert notice["special_cancellation"] is None
    assert len(notice["notice_id"]) == 36

    await flow.menu("notices")
    await flow.menu("notice_edit")
    await flow.pick("2027-06-01")
    result = await flow.send(
        {
            "received": "2027-04-10",
            "effective": "2027-06-01",
            "kind": "increase",
            "special_cancellation": "no",
        }
    )
    assert (
        "Last day for a special cancellation"
        in result["description_placeholders"]["removed"]
    )
    await flow.send()
    notice = record_of(entry, subentry_id)["contracts"][0]["notices"][0]
    assert notice["special_cancellation"] is False

    await flow.menu("notices")
    await flow.menu("notice_delete")
    await flow.pick("2027-06-01")
    await flow.send()
    assert record_of(entry, subentry_id)["contracts"][0]["notices"] == []


async def test_bonuses_add_edit_delete(hass: HomeAssistant) -> None:
    """Bonuses as paid, with field errors and the bonus check preview (CFG-06)."""
    entry = await setup_hub(hass)
    subentry_id = await create_service(hass, entry)
    flow = await Flow.start(hass, entry, subentry_id)
    await add_contract(flow, more={"lead_bonus_check": 7})
    await flow.send()
    assert "bonuses" in flow.result["menu_options"]
    await flow.menu("bonuses")
    # The only contract is chosen automatically.
    assert flow.result["menu_options"] == ["bonus_add", "reconfigure"]
    await flow.menu("bonus_add")
    assert form_fields(flow.result) == set(flow_service.BONUS_FIELDS)

    valid = {"label": "Welcome bonus", "amount": 100.5, "expected": "2027-09-01"}
    for change, errors in (
        ({"amount": 1.0000001}, {"amount": "too_many_decimals"}),
        (
            {"amount": 0, "expected": "2027-02-28"},
            {"amount": "not_positive", "expected": "bonus_before_contract"},
        ),
        ({"received": "2026-08-30"}, {"received": "received_too_early"}),
        ({"label": "L" * 101}, {"label": "text_too_long"}),
        ({"label": " "}, {"label": "required"}),
    ):
        await flow.send(valid | change)
        assert (flow.step, flow.errors) == ("bonus", errors)
    assert record_of(entry, subentry_id)["contracts"][0]["bonuses"] == []

    result = await flow.send(valid)
    assert result["step_id"] == "confirm"
    added = result["description_placeholders"]["added"]
    assert (
        "2027-09-01 Check that a bonus was received (electricity_1), "
        "reminder 2027-08-25" in added
    )
    await flow.send()
    (bonus,) = record_of(entry, subentry_id)["contracts"][0]["bonuses"]
    # As paid: no tax conversion.
    assert (bonus["label"], bonus["amount"], bonus["received"]) == (
        "Welcome bonus",
        "100.5",
        None,
    )
    assert len(bonus["bonus_id"]) == 36

    await flow.menu("bonuses")
    await flow.menu("bonus_edit")
    await flow.pick("Welcome bonus: 100.5")
    suggested = {
        key.schema: key.description["suggested_value"]
        for key in flow.result["data_schema"].schema
        if key.description
    }
    assert suggested == valid
    result = await flow.send(suggested | {"received": "2027-08-28"})
    removed = result["description_placeholders"]["removed"]
    assert "Check that a bonus was received" in removed
    await flow.send()
    (edited,) = record_of(entry, subentry_id)["contracts"][0]["bonuses"]
    assert edited == bonus | {"received": "2027-08-28"}

    await flow.menu("bonuses")
    await flow.menu("bonus_delete")
    await flow.pick("received 2027-08-28")
    await flow.send()
    assert record_of(entry, subentry_id)["contracts"][0]["bonuses"] == []


async def test_advances_and_billing_fields(hass: HomeAssistant) -> None:
    """Billing fields in the contract step; advance payments gross as paid,
    with field errors (CFG-07) and the bill check preview (DLN-09)."""
    entry = await setup_hub(hass)
    subentry_id = await create_service(hass, entry)
    flow = await Flow.start(hass, entry, subentry_id)
    await flow.menu("contracts")
    await flow.menu("contract_add")
    assert {"billing_first_end", "billing_months"} <= form_fields(flow.result)
    values = CONTRACT | {"start": "2027-01-01", "billing_first_end": "2027-01-31"}
    await flow.send(values | {"billing_first_end": "2026-12-31"})
    assert (flow.step, flow.errors) == (
        "contract",
        {"billing_first_end": "end_before_start"},
    )
    await flow.send(values | {"billing_months": 1})
    assert flow.step == "contract_more", flow.errors
    # T-CFG-11: the advance check's lead days can be overridden here too.
    assert "lead_advance_check" in form_fields(flow.result)
    result = await flow.send({"lead_bill_check": 7, "lead_advance_check": 10})
    assert result["step_id"] == "confirm"
    # Monthly billing: the bill is due 3 weeks after the period end.
    added = result["description_placeholders"]["added"]
    assert "2027-02-21 Check the bill (electricity_1), reminder 2027-02-14" in added
    await flow.send()
    stored = record_of(entry, subentry_id)["contracts"][0]
    assert (stored["billing_first_end"], stored["billing_months"]) == (
        "2027-01-31",
        1,
    )
    assert stored["lead_days"] == {"bill_check": 7, "advance_check": 10}

    await flow.menu("advances")
    # The only contract is chosen automatically.
    assert flow.result["menu_options"] == ["advance_add", "reconfigure"]
    await flow.menu("advance_add")
    assert form_fields(flow.result) == set(flow_service.ADVANCE_FIELDS)
    valid = {"valid_from": "2027-01-15", "amount": 85.5, "interval_months": "1"}
    for change, errors in (
        ({"amount": 1.0000001}, {"amount": "too_many_decimals"}),
        (
            {"amount": 0, "valid_from": "2026-12-31"},
            {"amount": "not_positive", "valid_from": "advance_outside_contract"},
        ),
        ({"source_ref": "R" * 201}, {"source_ref": "text_too_long"}),
    ):
        await flow.send(valid | change)
        assert (flow.step, flow.errors) == ("advance", errors)
    assert record_of(entry, subentry_id)["contracts"][0]["advances"] == []
    result = await flow.send(valid)
    assert result["step_id"] == "confirm"
    await flow.send()
    (advance,) = record_of(entry, subentry_id)["contracts"][0]["advances"]
    # Gross as paid: no tax conversion.
    assert (advance["valid_from"], advance["amount"], advance["interval_months"]) == (
        "2027-01-15",
        "85.5",
        1,
    )
    assert len(advance["advance_id"]) == 36

    await flow.menu("advances")
    await flow.menu("advance_edit")
    await flow.pick("2027-01-15: 85.5 (Monthly)")
    suggested = {
        key.schema: key.description["suggested_value"]
        for key in flow.result["data_schema"].schema
        if key.description
    }
    assert suggested == valid | {"in_arrears": False}
    await flow.send(suggested | {"interval_months": "3"})
    await flow.send()
    (edited,) = record_of(entry, subentry_id)["contracts"][0]["advances"]
    assert edited == advance | {"interval_months": 3}

    await flow.menu("advances")
    await flow.menu("advance_add")
    await flow.send(valid)
    assert flow.errors == {"valid_from": "duplicate_date"}
    await flow.send(valid | {"valid_from": "2027-07-15", "amount": 90})
    await flow.send()
    assert len(record_of(entry, subentry_id)["contracts"][0]["advances"]) == 2

    # An end before the later entry: accepted, the entry shown as inactive.
    await flow.menu("contracts")
    await flow.menu("contract_edit")
    await flow.pick("electricity_1")
    await flow.send(values | {"billing_months": 1, "end": "2027-06-30"})
    result = await flow.send({})
    assert result["step_id"] == "confirm", flow.errors
    details = result["description_placeholders"]["details"]
    assert details == "- 2027-07-15: 90 (Monthly): inactive"
    await flow.send()
    await flow.menu("advances")
    await flow.menu("advance_delete")
    labels = list(select_options(flow.result, "item").values())
    assert labels == [
        "2027-01-15: 85.5 (Quarterly)",
        "2027-07-15: 90 (Monthly) (inactive)",
    ]
    await flow.pick("2027-07-15: 90 (Monthly)")
    await flow.send()
    (left,) = record_of(entry, subentry_id)["contracts"][0]["advances"]
    assert left["advance_id"] == advance["advance_id"]


async def test_advance_in_arrears_round_trip(hass: HomeAssistant) -> None:
    """The flag "Paid in arrears" is stored, suggested when editing, shown in
    the item list and cleared again (CFG-07, DAT-15) [F-36]."""
    entry = await setup_hub(hass)
    subentry_id = await create_service(hass, entry)
    flow = await Flow.start(hass, entry, subentry_id)
    await flow.menu("contracts")
    await flow.menu("contract_add")
    await flow.send(CONTRACT | {"start": "2027-01-01"})
    await flow.send({})
    await flow.send()
    assert flow.step == "reconfigure"

    await flow.menu("advances")
    await flow.menu("advance_add")
    assert "in_arrears" in form_fields(flow.result)
    valid = {
        "valid_from": "2027-02-01",
        "amount": 80,
        "interval_months": "1",
        "in_arrears": True,
    }
    result = await flow.send(valid)
    assert result["step_id"] == "confirm", flow.errors
    await flow.send()
    (advance,) = record_of(entry, subentry_id)["contracts"][0]["advances"]
    assert advance["in_arrears"] is True

    await flow.menu("advances")
    await flow.menu("advance_edit")
    assert list(select_options(flow.result, "item").values()) == [
        "2027-02-01: 80 (Monthly, in arrears)"
    ]
    await flow.pick("in arrears")
    suggested = {
        key.schema: key.description["suggested_value"]
        for key in flow.result["data_schema"].schema
        if key.description
    }
    assert suggested == valid
    await flow.send(suggested | {"in_arrears": False})
    await flow.send()
    (edited,) = record_of(entry, subentry_id)["contracts"][0]["advances"]
    assert edited == advance | {"in_arrears": False}

    # Left out, the flag is false.
    await flow.menu("advances")
    await flow.menu("advance_add")
    await flow.send({"valid_from": "2027-07-01", "amount": 90, "interval_months": "1"})
    await flow.send()
    later = record_of(entry, subentry_id)["contracts"][0]["advances"][1]
    assert later["in_arrears"] is False


async def test_store_change_does_not_reload(hass: HomeAssistant) -> None:
    """A confirmed change recomputes without reloading the hub (ARC-02)."""
    entry = await setup_hub(hass)
    subentry_id = await create_service(hass, entry)
    runtime = entry.runtime_data
    flow = await Flow.start(hass, entry, subentry_id)
    await add_tax(flow, "2027-01-01", 19)
    await hass.async_block_till_done()
    assert entry.runtime_data is runtime


# --- Texts (CFG-05) -------------------------------------------------------------------


def test_every_step_error_and_menu_option_has_texts() -> None:
    """Each shown step, menu option and validation code has an English text."""
    package = Path(flow_service.__file__).parent
    strings = json.loads((package / "translations/en.json").read_text("utf-8"))
    service = strings["config_subentries"]["service"]
    source = Path(flow_service.__file__).read_text("utf-8")
    shown = set(re.findall(r'step_id="(\w+)"', source))
    assert shown - set(service["step"]) == set()
    menus = {
        option
        for step in service["step"].values()
        for option in step.get("menu_options", {})
    }
    steps = set(re.findall(r"async def async_step_(\w+)", source))
    menu_targets = {
        f"{item}_{action}"
        for item in (
            "tax_period",
            "conversion_period",
            "contract",
            "price_period",
            "notice",
            "bonus",
            "advance",
            "component",
        )
        for action in ("add", "edit", "delete")
    }
    assert menu_targets <= menus <= steps
    codes = {
        value for name, value in vars(domain_const).items() if name.startswith("ERR_")
    } - {
        domain_const.ERR_UNKNOWN_KEY,
        domain_const.ERR_NOT_LISTED,
        domain_const.ERR_DECISION_CONFLICT,
        domain_const.ERR_KEEP_NOT_ALLOWED,
        domain_const.ERR_END_NOT_ALLOWED,
        domain_const.ERR_END_REQUIRED,
        domain_const.ERR_NOT_COMPLETED,
        domain_const.ERR_DECISION_NOT_ALLOWED,
    }
    assert codes <= set(service["error"])
    assert "not a customer" in service["step"]["contract"]["data_description"][
        "source_ref"
    ].lower().replace(",", "")
