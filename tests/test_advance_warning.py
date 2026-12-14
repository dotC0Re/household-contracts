"""Advance warning through the integration (T-DLN-09, T-IFC-19).

DLN-11 with the runtime: raised from the balance of today, events and the
open-deadlines record, the hub option, a restart; IFC-12, IFC-13 and IFC-26
for the range attributes. The household of `test_forecast_interface`: 2 kWh
a day, the year 2027 costs 260.61 gross. Local time is UTC, today 2027-06-15.
"""

from __future__ import annotations

import json
import logging
from datetime import timedelta
from typing import Any

import pytest
from homeassistant.components.recorder import get_instance, history
from homeassistant.core import HomeAssistant
from homeassistant.util import dt as dt_util
from pytest_homeassistant.components.diagnostics import (
    get_diagnostics_for_config_entry,
)
from pytest_homeassistant.components.recorder.common import async_wait_recording_done
from pytest_homeassistant.typing import ClientSessionGenerator

from custom_components.household_contracts.core.deadlines.keys import masked_keys

from .builders.actions import call, open_keys
from .builders.forecast import BALANCE, forecast, setup
from .builders.household import capture, changes, stored
from .builders.store import service_id

pytestmark = pytest.mark.usefixtures("recorder_mock")


@pytest.fixture(autouse=True)
def local_time(utc_zone: Any) -> None:
    """UTC at noon of 2027-06-15, before any hub setup."""


KEY = "electricity_1.advance_check.20271231"


def ours(events: list[Any]) -> list[tuple[str, str]]:
    """The events of the advance check."""
    return [item for item in changes(events) if item[1] == KEY]


async def set_amount(entry: Any, amount: str) -> None:
    """Change the advance amount and recompute."""
    runtime = entry.runtime_data
    runtime.data["services"][service_id(1)]["contracts"][0]["advances"][0]["amount"] = (
        amount
    )
    await runtime.async_save_and_recompute()


async def test_raised_updated_and_withdrawn_with_events(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """10 a month: shortfall; 40: surplus (direction change); 22: resolved.

    At 10: balance 120 − 260.61 = −140.61, high −140.61 + 23.80 ≤ −50.
    At 40: balance 219.39, T = 48 → 50, low 195.59 ≥ 50.
    At 22: balance 3.39, back within 25 of zero.
    """
    events = capture(hass)
    entry = await setup(hass, hass_storage, amount="10.00")
    await hass.async_block_till_done()
    attributes = hass.states.get(BALANCE).attributes
    assert attributes["warning"] == "shortfall"
    assert attributes["warning_threshold"] == 50.0
    assert KEY in open_keys(hass)
    assert ours(events)[0] == ("added", KEY)
    record = next(
        e.data["deadline"] for e in events if e.data["deadline"]["key"] == KEY
    )
    assert record["kind"] == "advance_check"
    assert record["balance_direction"] == "shortfall"
    # The first instalment after today; reminded from the day raised.
    assert (record["date"], record["remind_on"], record["effective"]) == (
        "2027-07-01",
        "2027-06-15",
        "2027-12-31",
    )
    state = stored(hass_storage)["services"][service_id(1)]["contracts"][0][
        "deadline_states"
    ][KEY]
    assert (state["raised"], state["balance_direction"]) == ("2027-06-15", "shortfall")

    await set_amount(entry, "40.00")
    assert hass.states.get(BALANCE).attributes["warning"] == "surplus"
    assert ours(events)[-1] == ("updated", KEY)
    assert events[-1].data["deadline"]["balance_direction"] == "surplus"

    await set_amount(entry, "22.00")
    assert hass.states.get(BALANCE).attributes["warning"] is None
    assert ours(events)[-1] == ("removed", KEY)
    assert KEY not in open_keys(hass)

    # Events carry the direction but no amount, threshold or range.
    fired = json.dumps([e.data for e in events])
    for secret in ("140.61", "219.39", "3.39", "50.0", "23.8", "10.00", "40.0"):
        assert secret not in fired
    for name in ("warning_threshold", "balance_low", "balance_high"):
        assert name not in fired


async def test_option_off_restart_and_completion(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """Kept over a restart without a new event; withdrawn by the option;
    completed with `keep` it is not raised again."""
    events = capture(hass)
    entry = await setup(hass, hass_storage, amount="10.00")
    await hass.async_block_till_done()
    assert KEY in open_keys(hass)

    await hass.config_entries.async_reload(entry.entry_id)
    await hass.async_block_till_done()
    assert KEY in open_keys(hass)
    assert [c for c in ours(events) if c[0] == "added"] == [("added", KEY)]

    hass.config_entries.async_update_entry(
        entry, options={**entry.options, "advance_warning": False}
    )
    await hass.async_block_till_done()
    assert KEY not in open_keys(hass)
    assert ours(events)[-1] == ("removed", KEY)
    attributes = hass.states.get(BALANCE).attributes
    assert (attributes["warning"], attributes["warning_threshold"]) == (None, None)
    assert attributes["balance_low"] is not None

    hass.config_entries.async_update_entry(
        entry, options={**entry.options, "advance_warning": True}
    )
    await hass.async_block_till_done()
    assert KEY in open_keys(hass)
    response = await call(hass, "complete_deadline", key=KEY, decision="keep")
    assert response["deadline"]["balance_direction"] == "shortfall"
    assert KEY not in open_keys(hass)
    assert ours(events)[-1] == ("completed", KEY)
    await set_amount(entry, "10.50")
    assert KEY not in open_keys(hass)


async def test_range_attributes_not_recorded_and_in_the_forecast(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """The new attributes are not recorded (D-12); `forecast_balance` gives
    them as of a past date; interface version 1 (IFC-26)."""
    start = dt_util.utcnow() - timedelta(minutes=1)
    await setup(hass, hass_storage)
    await async_wait_recording_done(hass)
    states = await get_instance(hass).async_add_executor_job(
        history.get_significant_states, hass, start, None, [BALANCE]
    )
    recorded = states[BALANCE][-1]
    for name in (
        "balance_low",
        "balance_high",
        "consumption_drift",
        "warning",
        "warning_threshold",
    ):
        assert name not in recorded.attributes

    today = await forecast(hass)
    assert today["interface_version"] == 1
    assert today["balance_low"] == pytest.approx(3.39 - 23.8)
    past = await forecast(hass, date="2027-03-01")
    # 306 projected days × 0.595 × 20 % = 36.414 around the same 3.39.
    assert past["balance_low"] == pytest.approx(3.39 - 36.414)
    assert past["balance_high"] == pytest.approx(3.39 + 36.414)
    assert past["consumption_drift"] == 0.0
    assert past["warning"] is None
    assert past["warning_threshold"] == 50.0


BILL_KEY = "electricity_1.bill_check.20271231"


async def test_diagnostics_and_log_without_period_ends(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    hass_client: ClientSessionGenerator,
    caplog: pytest.LogCaptureFixture,
) -> None:
    """T-SEC-09: with an open bill check and advance check of the period
    2027 (the second period, after 2026), diagnostics and the debug log
    show `_p2` instead of the period end; events and the open-deadlines
    record keep the keys."""
    caplog.set_level(logging.DEBUG, logger="custom_components.household_contracts")
    events = capture(hass)
    entry = await setup(hass, hass_storage, amount="10.00")
    await hass.async_block_till_done()
    assert {BILL_KEY, KEY} <= set(open_keys(hass))
    assert {BILL_KEY, KEY} <= {key for _, key in changes(events)}

    data = await get_diagnostics_for_config_entry(hass, hass_client, entry)
    log = "\n".join(
        record.getMessage()
        for record in caplog.records
        if record.name.startswith("custom_components.household_contracts")
    )
    assert "Deadline electricity_1.advance_check_p2" in log
    assert "Deadline electricity_1.bill_check_p2" in log
    for text in (json.dumps(data), log):
        for end in ("20261231", "20271231", "2026-12-31", "2027-12-31"):
            assert end not in text
    open_deadlines = {d["key"] for d in data["open_deadlines"]}
    assert {
        "electricity_1.bill_check_p2",
        "electricity_1.advance_check_p2",
    } <= open_deadlines
    states = data["services"][0]["contracts"][0]["deadline_states"]
    assert "electricity_1.advance_check_p2" in states


def test_masked_keys_number_period_ends_per_contract() -> None:
    """Running numbers by period end, per contract; other keys unchanged."""
    keys = [
        "power_1.advance_check.20271231",
        "power_1.bill_check.20261231",
        "power_1.bill_check.20271231",
        "gas_1.bill_check.20250630",
        "power_1.cancel_by.2",
        "power_1.bill_check.2026",
    ]
    assert masked_keys(keys) == {
        "power_1.advance_check.20271231": "power_1.advance_check_p2",
        "power_1.bill_check.20261231": "power_1.bill_check_p1",
        "power_1.bill_check.20271231": "power_1.bill_check_p2",
        "gas_1.bill_check.20250630": "gas_1.bill_check_p1",
        "power_1.cancel_by.2": "power_1.cancel_by.2",
        "power_1.bill_check.2026": "power_1.bill_check.2026",
    }
