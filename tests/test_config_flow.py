"""Hub config flow and options flow (CFG-01, ARC-01, DAT-01; hub part of T-CFG-01)."""

from __future__ import annotations

from typing import Any

import pytest
from homeassistant.config_entries import SOURCE_USER, ConfigEntryState
from homeassistant.core import HomeAssistant
from homeassistant.data_entry_flow import FlowResultType, InvalidData

from custom_components.household_contracts.const import CONF_CURRENCY, DOMAIN, TITLE

from .builders.store import CURRENCY, setup_hub

# PAR-01 to PAR-04, PAR-11, PAR-13, PAR-14, PAR-23, the advance warning and
# PAR-20 and PAR-21 (CFG-23), written out so that a changed default is noticed.
DEFAULTS = {
    "lead_cancel_by": 42,
    "lead_special_cancel_by": 14,
    "lead_price_guarantee_end": 56,
    "lead_term_end": 56,
    "lead_bonus_check": 0,
    "lead_bill_check": 0,
    "lead_advance_check": 31,
    "bill_check_days_other": 42,
    "advance_warning": True,
    "advance_warning_percent": 10,
    "advance_warning_minimum": 50,
}

pytestmark = pytest.mark.usefixtures("recorder_mock")


def sections(values: dict[str, Any]) -> dict[str, dict[str, Any]]:
    """Flat options as the sections of CFG-23 (0.10.0) send them."""
    found: dict[str, dict[str, Any]] = {}
    for key, value in values.items():
        if key.startswith("lead_"):
            name = "reminders"
        elif key.startswith("advance_warning"):
            name = "advance_warning"
        else:
            name = "advanced"
        found.setdefault(name, {})[key] = value
    return found


def suggested(result: dict[str, Any]) -> dict[str, Any]:
    """The suggested values of every section, flat."""
    return {
        key.schema: key.description["suggested_value"]
        for part in result["data_schema"].schema.values()
        for key in part.schema.schema
        if key.description
    }


async def test_hub_flow_creates_household(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """One step shows the currency; submitting creates "Household" with it."""
    hass.config.currency = CURRENCY
    result = await hass.config_entries.flow.async_init(
        DOMAIN, context={"source": SOURCE_USER}
    )
    assert result["type"] is FlowResultType.FORM
    assert result["step_id"] == "user"
    assert result["description_placeholders"] == {CONF_CURRENCY: CURRENCY}
    assert result["data_schema"] is None
    assert DOMAIN not in hass_storage

    result = await hass.config_entries.flow.async_configure(result["flow_id"], {})
    assert result["type"] is FlowResultType.CREATE_ENTRY
    assert result["title"] == TITLE
    assert result["data"] == {CONF_CURRENCY: CURRENCY}
    assert result["options"] == {}
    entry = result["result"]
    await hass.async_block_till_done()
    assert entry.state is ConfigEntryState.LOADED
    assert hass_storage[DOMAIN]["data"] == {"services": {}}


async def test_second_hub_refused(hass: HomeAssistant) -> None:
    """With a hub in place a second hub flow aborts at once."""
    await setup_hub(hass)
    result = await hass.config_entries.flow.async_init(
        DOMAIN, context={"source": SOURCE_USER}
    )
    assert result["type"] is FlowResultType.ABORT
    assert result["reason"] == "single_instance_allowed"
    assert len(hass.config_entries.async_entries(DOMAIN)) == 1


async def test_parallel_hub_flows_create_one_hub(hass: HomeAssistant) -> None:
    """Two flows started together end with exactly one hub."""
    first = await hass.config_entries.flow.async_init(
        DOMAIN, context={"source": SOURCE_USER}
    )
    second = await hass.config_entries.flow.async_init(
        DOMAIN, context={"source": SOURCE_USER}
    )
    result = await hass.config_entries.flow.async_configure(first["flow_id"], {})
    assert result["type"] is FlowResultType.CREATE_ENTRY
    await hass.async_block_till_done()
    assert not hass.config_entries.flow.async_progress_by_handler(DOMAIN)
    assert second["flow_id"] != first["flow_id"]
    assert len(hass.config_entries.async_entries(DOMAIN)) == 1


async def test_hub_options(hass: HomeAssistant) -> None:
    """The options show the defaults and store whole numbers without a reload."""
    entry = await setup_hub(hass)
    runtime = entry.runtime_data

    result = await hass.config_entries.options.async_init(entry.entry_id)
    assert result["type"] is FlowResultType.FORM
    assert result["step_id"] == "init"
    assert result["data_schema"]({}) == sections(DEFAULTS)
    shown = result["data_schema"].schema
    assert [key.schema for key in shown] == [
        "reminders",
        "advance_warning",
        "advanced",
    ]
    assert [part.options["collapsed"] for part in shown.values()] == [
        False,
        False,
        True,
    ]

    # The number selector sends floats; the values are stored flat.
    result = await hass.config_entries.options.async_configure(
        result["flow_id"],
        sections({"lead_cancel_by": 30.0, "lead_term_end": 0.0}),
    )
    await hass.async_block_till_done()
    assert result["type"] is FlowResultType.CREATE_ENTRY
    expected = DEFAULTS | {"lead_cancel_by": 30, "lead_term_end": 0}
    assert dict(entry.options) == expected
    assert all(
        type(value) is int
        for key, value in entry.options.items()
        if key != "advance_warning"
    )
    assert entry.runtime_data is runtime
    assert runtime.lead_days["cancel_by"] == 30
    assert runtime.deadline_defaults["bill_check_days_other"] == 42

    # The stored values are suggested the next time.
    result = await hass.config_entries.options.async_init(entry.entry_id)
    assert suggested(result) == expected


@pytest.mark.parametrize("value", [-1, 3651, "soon"])
async def test_hub_options_refuse_invalid_lead_days(
    hass: HomeAssistant, value: object
) -> None:
    """Negative, oversized and non-numeric lead days are refused."""
    entry = await setup_hub(hass)
    result = await hass.config_entries.options.async_init(entry.entry_id)
    with pytest.raises(InvalidData):
        await hass.config_entries.options.async_configure(
            result["flow_id"], sections({"lead_cancel_by": value})
        )
    assert dict(entry.options) == {}


async def test_advance_warning_options(hass: HomeAssistant) -> None:
    """T-CFG-11: the switch, PAR-20, PAR-21 and PAR-23 are stored and used."""
    entry = await setup_hub(hass)
    runtime = entry.runtime_data
    settings = runtime.warning_settings
    assert settings is not None
    assert (settings.percent, settings.minimum) == (10, 50)
    assert runtime.lead_days["advance_check"] == 31

    result = await hass.config_entries.options.async_init(entry.entry_id)
    result = await hass.config_entries.options.async_configure(
        result["flow_id"],
        sections(
            {
                "advance_warning": False,
                "advance_warning_percent": 100.0,
                "advance_warning_minimum": 100000.0,
                "lead_advance_check": 3650.0,
            }
        ),
    )
    await hass.async_block_till_done()
    assert result["type"] is FlowResultType.CREATE_ENTRY
    assert entry.options["advance_warning"] is False
    assert entry.options["advance_warning_percent"] == 100
    assert entry.options["advance_warning_minimum"] == 100000
    assert runtime.warning_settings is None
    assert runtime.lead_days["advance_check"] == 3650


@pytest.mark.parametrize(
    ("field", "value"),
    [
        ("advance_warning_percent", -1),
        ("advance_warning_percent", 101),
        ("advance_warning_minimum", -1),
        ("advance_warning_minimum", 100001),
        ("lead_advance_check", 3651),
    ],
)
async def test_advance_warning_option_limits(
    hass: HomeAssistant, field: str, value: int
) -> None:
    """T-CFG-11: values outside 0 to 100, 0 to 100,000 and 0 to 3650 are refused."""
    entry = await setup_hub(hass)
    result = await hass.config_entries.options.async_init(entry.entry_id)
    with pytest.raises(InvalidData):
        await hass.config_entries.options.async_configure(
            result["flow_id"], sections({field: value})
        )
    assert dict(entry.options) == {}
