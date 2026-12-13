"""Meter step of the reconfigure flow (T-DAT-03 meter part: DAT-13, CFG-06).

Meters are synthetic external statistics. All data is synthetic.
"""

from __future__ import annotations

from typing import Any

import pytest
from homeassistant.core import HomeAssistant
from homeassistant.data_entry_flow import FlowResultType
from pytest_homeassistant.components.recorder.common import async_wait_recording_done

from custom_components.household_contracts.const import DOMAIN

from .conftest import setup_hub
from .meters import (
    GAS_METER,
    NO_SUM_METER,
    POWER_METER,
    add_meter,
    hourly,
    meter_subentry,
    read_rows,
    utc,
)
from .test_service_flow import Flow, create_service, form_fields
from .test_store import setup_hub_with

pytestmark = [
    pytest.mark.usefixtures("recorder_mock"),
    pytest.mark.freeze_time("2027-01-15 12:00:00+00:00"),
]

COSTS = f"{DOMAIN}:consumption_costs_00000000000040008000000000000001"


@pytest.fixture(autouse=True)
async def meters(recorder_mock: Any, hass: HomeAssistant) -> None:
    """A power meter, a gas meter in m³ and a statistic without sum."""
    await hass.config.async_set_time_zone("UTC")
    await add_meter(hass, POWER_METER, hourly(utc("2027-01-10T00:00"), [1.0] * 24))
    await add_meter(
        hass, GAS_METER, hourly(utc("2027-01-10T00:00"), [0.5]), "m³", "volume"
    )
    await add_meter(
        hass, NO_SUM_METER, [(utc("2027-01-10T00:00"), 20.0)], "°C", None, has_sum=False
    )


async def test_meter_menu_only_for_meter_categories(hass: HomeAssistant) -> None:
    """Electricity, feed-in, gas and water offer the meter step (DAT-13)."""
    entry = await setup_hub(hass)
    for name, category, gas_unit, offered in (
        ("Power", "electricity", None, True),
        ("Feed-in", "electricity_feed_in", None, True),
        ("Gas", "gas", "kWh", True),
        ("Water", "water", None, True),
        ("Heat", "heat", None, False),
        ("Internet", "internet", None, False),
    ):
        subentry_id = await create_service(hass, entry, name, category, gas_unit)
        flow = await Flow.start(hass, entry, subentry_id)
        assert ("meter" in flow.result["menu_options"]) is offered, name


@pytest.mark.parametrize(
    ("statistic", "error"),
    [
        ("test:unknown_meter", "meter_unknown"),
        (NO_SUM_METER, "meter_no_sum"),
        (GAS_METER, "meter_unit_class"),
        ("", "required"),
    ],
)
async def test_meter_rejected(hass: HomeAssistant, statistic: str, error: str) -> None:
    """Unknown, without sum, wrong unit class or empty: an error, nothing stored."""
    entry = await setup_hub(hass)
    subentry_id = await create_service(hass, entry)
    before = dict(entry.subentries[subentry_id].data)

    flow = await Flow.start(hass, entry, subentry_id)
    await flow.menu("meter")
    assert form_fields(flow.result) == {"meter", "no_meter"}
    await flow.send({"meter": statistic} if statistic else {})
    assert flow.step == "meter"
    assert flow.errors == {"meter": error}
    assert dict(entry.subentries[subentry_id].data) == before


async def test_gas_in_m3_takes_a_volume_meter(hass: HomeAssistant) -> None:
    """Gas in m³ needs a volume meter; an energy meter does not fit."""
    entry = await setup_hub(hass)
    subentry_id = await create_service(hass, entry, "Synthetic gas", "gas", "m³")
    flow = await Flow.start(hass, entry, subentry_id)
    await flow.menu("meter")
    assert flow.result["description_placeholders"]["unit"] == "m³"
    await flow.send({"meter": POWER_METER})
    assert flow.errors == {"meter": "meter_unit_class"}
    await flow.send({"meter": GAS_METER})
    assert flow.step == "meter_confirm"


async def test_bind_change_and_clear_the_meter(hass: HomeAssistant) -> None:
    """Bind shows the first date and reloads; no meter clears (CFG-06, ENE-10)."""
    entry = await setup_hub_with(hass, meter_subentry(1, meter=None))
    subentry_id = next(iter(entry.subentries))

    flow = await Flow.start(hass, entry, subentry_id)
    await flow.menu("meter")
    await flow.send({"meter": POWER_METER})
    assert flow.step == "meter_confirm"
    assert flow.result["description_placeholders"] == {"first": "2027-01-10"}
    result = await flow.send({})
    assert result["type"] is FlowResultType.ABORT
    assert result["reason"] == "reconfigure_successful"
    await hass.async_block_till_done()
    await async_wait_recording_done(hass)
    assert entry.subentries[subentry_id].data["meter"] == POWER_METER
    # The hub was reloaded with the meter; no contract yet, so no rows.
    (info,) = entry.runtime_data.services.values()
    assert info.data["meter"] == POWER_METER
    assert await read_rows(hass, COSTS) == []

    # The same meter again changes nothing.
    flow = await Flow.start(hass, entry, subentry_id)
    await flow.menu("meter")
    suggested = {
        key.schema: (key.description or {}).get("suggested_value")
        for key in flow.result["data_schema"].schema
    }
    assert suggested["meter"] == POWER_METER
    await flow.send({"meter": POWER_METER})
    result = await flow.send({})
    assert result["reason"] == "finished"

    flow = await Flow.start(hass, entry, subentry_id)
    await flow.menu("meter")
    result = await flow.send({"meter": POWER_METER, "no_meter": True})
    assert result["reason"] == "reconfigure_successful"
    await hass.async_block_till_done()
    assert "meter" not in entry.subentries[subentry_id].data
