"""Service subentry flows (T-CFG-01 for CFG-02 and CFG-03; T-CFG-23 for the
tax step of 0.10.0, F-102). All data is synthetic.
"""

from __future__ import annotations

import json
import re
from pathlib import Path
from typing import Any

import pytest
from homeassistant.config_entries import SOURCE_USER
from homeassistant.core import HomeAssistant
from homeassistant.data_entry_flow import FlowResultType
from pytest_homeassistant.common import MockConfigEntry

from custom_components.household_contracts.const import (
    CONF_SERVICE_ID,
    DOMAIN,
    SUBENTRY_TYPE_SERVICE,
)
from custom_components.household_contracts.flows import service_flow as flow_service

from .builders.flow import Flow, create_service, form_fields
from .builders.household import record, setup_household, subentry
from .builders.store import setup_hub

pytestmark = [
    pytest.mark.usefixtures("recorder_mock"),
    pytest.mark.freeze_time("2027-01-15 12:00:00+01:00"),
]

PANEL = "/household-contracts"


# --- Helpers --------------------------------------------------------------------------


def record_of(entry: MockConfigEntry, subentry_id: str) -> dict[str, Any]:
    """The store record of a service."""
    service_id = entry.subentries[subentry_id].data[CONF_SERVICE_ID]
    return entry.runtime_data.data["services"][service_id]


def taxes(entry: MockConfigEntry, subentry_id: str) -> list[tuple[str, str]]:
    """The stored tax periods of a service as (valid_from, rate)."""
    return [
        (p["valid_from"], p["rate"])
        for p in record_of(entry, subentry_id)["tax_periods"]
    ]


async def start(
    hass: HomeAssistant, entry: MockConfigEntry, name: str, category: str
) -> dict[str, Any]:
    """Open the create flow and submit name and category."""
    result = await hass.config_entries.subentries.async_init(
        (entry.entry_id, SUBENTRY_TYPE_SERVICE), context={"source": SOURCE_USER}
    )
    return await hass.config_entries.subentries.async_configure(
        result["flow_id"], {"name": name, "category": category}
    )


# --- Create (CFG-02) ------------------------------------------------------------------


async def test_create_service_with_master_data_and_tax_rate(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """Name and category, then the tax step: the subentry holds the master
    data, the store the pre-filled tax period of DAT-03 (DE)."""
    hass.config.country = "DE"
    entry = await setup_hub(hass)
    result = await hass.config_entries.subentries.async_init(
        (entry.entry_id, SUBENTRY_TYPE_SERVICE), context={"source": SOURCE_USER}
    )
    assert result["type"] is FlowResultType.FORM
    assert result["step_id"] == "user"
    assert form_fields(result) == {"name", "category"}
    assert result["description_placeholders"] == {"panel": PANEL}
    result = await hass.config_entries.subentries.async_configure(
        result["flow_id"], {"name": " Synthetic power ", "category": "electricity"}
    )
    assert result["step_id"] == "tax"
    assert form_fields(result) == {"rate"}
    assert result["description_placeholders"] == {
        "rate": "19",
        "source": "the default of the category",
        "panel": PANEL,
    }
    result = await hass.config_entries.subentries.async_configure(
        result["flow_id"], {"rate": 19}
    )
    assert result["type"] is FlowResultType.CREATE_ENTRY
    await hass.async_block_till_done()

    (sub,) = entry.subentries.values()
    service_id = sub.data[CONF_SERVICE_ID]
    assert sub.title == "Synthetic power"
    assert sub.unique_id == service_id
    assert sub.subentry_type == SUBENTRY_TYPE_SERVICE
    assert dict(sub.data) == {
        CONF_SERVICE_ID: service_id,
        "name": "Synthetic power",
        "category": "electricity",
    }
    # The hub was reloaded and kept the record (STO-04).
    assert hass_storage[DOMAIN]["data"]["services"] == {
        service_id: {"tax_periods": [{"valid_from": "2000-01-01", "rate": "19"}]}
    }


@pytest.mark.parametrize("unit", ["kWh", "m³"])
async def test_create_gas_asks_for_the_unit(hass: HomeAssistant, unit: str) -> None:
    """Gas has a step for `gas_unit` before the tax step."""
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
    result = await start(hass, entry, name, "water")
    assert result["type"] is FlowResultType.FORM
    assert result["errors"] == {"name": error}
    assert not entry.subentries


async def test_create_needs_a_loaded_hub(hass: HomeAssistant) -> None:
    """Without a loaded hub the tax periods cannot be stored: abort."""
    entry = await setup_hub(hass)
    await hass.config_entries.async_unload(entry.entry_id)
    result = await hass.config_entries.subentries.async_init(
        (entry.entry_id, SUBENTRY_TYPE_SERVICE), context={"source": SOURCE_USER}
    )
    assert result["type"] is FlowResultType.ABORT
    assert result["reason"] == "hub_not_loaded"


# --- Tax periods at creation (T-CFG-23, F-102) ----------------------------------------

# Synthetic histories: electricity with a temporary cut, gas with another.
POWER_TAXES = (("2000-01-01", "19"), ("2020-07-01", "16"), ("2021-01-01", "19"))
GAS_TAXES = (("2000-01-01", "19"), ("2022-10-01", "7"), ("2024-04-01", "19"))
INTERNET_TAXES = (("2000-01-01", "19"),)


@pytest.fixture
async def sources(hass: HomeAssistant, hass_storage: dict[str, Any]) -> MockConfigEntry:
    """A household with power, gas and internet and their tax histories."""
    hass.config.country = "DE"
    return await setup_household(
        hass,
        hass_storage,
        (subentry(1, "Synthetic power"), record(taxes=POWER_TAXES)),
        (subentry(2, "Synthetic gas", "gas", "kWh"), record(taxes=GAS_TAXES)),
        (
            subentry(3, "Synthetic internet", "internet"),
            record(taxes=INTERNET_TAXES),
        ),
    )


@pytest.mark.parametrize(
    ("category", "rate", "source", "expected"),
    [
        # The same category first, then the group, by category order.
        ("internet", "19", "copied from “Synthetic internet”", INTERNET_TAXES),
        ("mobile", "19", "copied from “Synthetic power”", POWER_TAXES),
        ("electricity", "19", "copied from “Synthetic power”", POWER_TAXES),
        ("heat", "19", "copied from “Synthetic gas”", GAS_TAXES),
        # Categories outside the groups copy only from their own category.
        ("water", "7", "the default of the category", (("2000-01-01", "7"),)),
        ("insurance", "0", "the default of the category", (("2000-01-01", "0"),)),
        (
            "electricity_feed_in",
            "0",
            "the default of the category",
            (("2000-01-01", "0"),),
        ),
    ],
)
async def test_tax_periods_copied_by_category_then_group(
    hass: HomeAssistant,
    sources: MockConfigEntry,
    category: str,
    rate: str,
    source: str,
    expected: tuple[tuple[str, str], ...],
) -> None:
    """The step shows today's rate and its source; the periods are copied
    whole or pre-filled (CFG-02)."""
    result = await start(hass, sources, f"New {category}", category)
    assert result["step_id"] == "tax"
    placeholders = result["description_placeholders"]
    assert (placeholders["rate"], placeholders["source"]) == (rate, source)
    result = await hass.config_entries.subentries.async_configure(
        result["flow_id"], {"rate": float(rate)}
    )
    assert result["type"] is FlowResultType.CREATE_ENTRY
    await hass.async_block_till_done()
    created = next(
        sid for sid, sub in sources.subentries.items() if sub.title == f"New {category}"
    )
    assert taxes(sources, created) == list(expected)


async def test_tax_pre_fill_outside_germany_is_zero(hass: HomeAssistant) -> None:
    """Without a source and outside DE the pre-fill is 0 %, editable."""
    hass.config.country = "CH"
    entry = await setup_hub(hass)
    result = await start(hass, entry, "Synthetic power", "electricity")
    assert result["description_placeholders"]["rate"] == "0"
    subentry_id = await create_service(hass, entry, "Other power", rate=8.1)
    assert taxes(entry, subentry_id) == [("2000-01-01", "8.1")]


async def test_changed_rate_replaces_today_s_period_only(
    hass: HomeAssistant, sources: MockConfigEntry
) -> None:
    """A changed rate sets the period in force today; the earlier periods
    are copied unchanged (D-174)."""
    subentry_id = await create_service(hass, sources, "New mobile", "mobile", rate=20)
    assert taxes(sources, subentry_id) == [
        ("2000-01-01", "19"),
        ("2020-07-01", "16"),
        ("2021-01-01", "20"),
    ]


async def test_invalid_rates_are_field_errors(
    hass: HomeAssistant, sources: MockConfigEntry
) -> None:
    """A rate beyond 100 % or with too many decimals stays on the step."""
    result = await start(hass, sources, "New mobile", "mobile")
    flow_id = result["flow_id"]
    for rate, error in ((101, "rate_out_of_range"), (19.1234567, "too_many_decimals")):
        result = await hass.config_entries.subentries.async_configure(
            flow_id, {"rate": rate}
        )
        assert result["step_id"] == "tax"
        assert result["errors"] == {"rate": error}
    assert len(sources.subentries) == 3


# --- Reconfigure menu, rename (CFG-03, REM-03) ----------------------------------------


async def test_menu_offers_rename_and_meter_only(hass: HomeAssistant) -> None:
    """Rename for every service, the meter for meter categories (CFG-06)."""
    entry = await setup_hub(hass)
    power = await create_service(hass, entry)
    internet = await create_service(hass, entry, "Synthetic internet", "internet")
    flow = await Flow.start(hass, entry, power)
    assert flow.result["type"] is FlowResultType.MENU
    assert flow.result["menu_options"] == ["rename", "meter"]
    assert flow.result["description_placeholders"] == {
        "service": "Synthetic power",
        "panel": PANEL,
    }
    flow = await Flow.start(hass, entry, internet)
    assert flow.result["menu_options"] == ["rename"]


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

    sub = entry.subentries[subentry_id]
    assert sub.title == "Renamed power"
    assert dict(sub.data) == before | {"name": "Renamed power"}
    assert sub.unique_id == before[CONF_SERVICE_ID]


async def test_reconfigure_needs_a_loaded_hub(hass: HomeAssistant) -> None:
    """Without a loaded hub the flow aborts."""
    entry = await setup_hub(hass)
    subentry_id = await create_service(hass, entry)
    await hass.config_entries.async_unload(entry.entry_id)
    flow = await Flow.start(hass, entry, subentry_id)
    assert flow.result["type"] is FlowResultType.ABORT
    assert flow.result["reason"] == "hub_not_loaded"


# --- Texts (CFG-05, CFG-40) -----------------------------------------------------------


def test_every_step_error_and_menu_option_has_texts() -> None:
    """Each shown step and menu option has an English text, and the removed
    steps took their texts with them (REM-03)."""
    package = Path(flow_service.__file__).parents[1]
    strings = json.loads((package / "translations/en.json").read_text("utf-8"))
    service = strings["config_subentries"]["service"]
    source = Path(flow_service.__file__).read_text("utf-8")
    shown = set(re.findall(r'step_id="(\w+)"', source))
    steps = set(re.findall(r"async def async_step_(\w+)", source))
    assert shown <= set(service["step"])
    assert set(service["step"]) <= steps
    assert set(service["step"]["reconfigure"]["menu_options"]) == {"rename", "meter"}
    aborts = set(re.findall(r'reason="(\w+)"', source))
    assert aborts == set(service["abort"])
    assert "source_ref" not in json.dumps(strings)
