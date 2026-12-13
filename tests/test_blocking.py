"""No blocking call in the event loop (T-ARC-03, ARC-03).

Home Assistant's blocking-call detection (`block_async_io`, enabled by the
bootstrap in a real instance, not by the test harness) is enabled here for
setup, an edit through `async_save_and_recompute`, an action, the daily
tick and the hourly job of the consumption cost statistic with a bound
meter; the expected balance (IFC-12) and `forecast_balance` (IFC-13) read the
meter and compute in the executor (D-45). The calls the detection skips in
tests (`open`, `os.listdir`, `os.scandir`, `importlib.import_module`) are
included as well. All data is synthetic.
"""

from __future__ import annotations

import logging
import time
from typing import Any

import pytest
from freezegun.api import FrozenDateTimeFactory
from homeassistant import block_async_io
from homeassistant.core import HomeAssistant

from custom_components.household_contracts.const import DOMAIN

from .household import (
    NOON,
    contract,
    fee,
    months,
    period,
    record,
    service_id,
    setup_household,
    uid,
    unit,
)
from .meters import POWER_METER, add_meter, hourly, meter_subentry, utc
from .test_runtime import advance_to

pytestmark = pytest.mark.usefixtures("recorder_mock")


@pytest.fixture(autouse=True)
async def berlin(
    recorder_mock: Any, hass: HomeAssistant, freezer: FrozenDateTimeFactory
) -> None:
    """Local time zone Europe/Berlin, noon of the synthetic today."""
    await hass.config.async_set_time_zone("Europe/Berlin")
    freezer.move_to(NOON)


@pytest.fixture
def detection(disable_block_async_io: None, monkeypatch: pytest.MonkeyPatch) -> None:
    """Enable the detection with every blocking call it knows."""
    monkeypatch.setattr(block_async_io, "_IN_TESTS", False)
    block_async_io.enable()


@pytest.mark.usefixtures("detection")
async def test_no_blocking_call_in_the_event_loop(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    freezer: FrozenDateTimeFactory,
    caplog: pytest.LogCaptureFixture,
) -> None:
    """Setup, edit, action, daily tick and hourly job make no blocking call.

    T-ARC-03; the service has a meter, so setup and the hourly job read it.
    """
    caplog.set_level(logging.DEBUG)
    # The detection is active: a blocking call in the loop is caught.
    with pytest.raises(RuntimeError, match="blocking call"):
        time.sleep(0)  # noqa: ASYNC251 - the blocking call under test

    rec = record(
        contract(
            1,
            "electricity_1",
            "2027-01-01",
            period(1, "2027-01-01", unit("0.2500"), fee("10.00")),
            renewal="fixed",
            minimum_term=12,
            renewal_months=12,
            notice_period=months(1),
            guarantee_type="full",
            guarantee_until="2027-09-30",
            advances=[
                {
                    "advance_id": uid(1, 5),
                    "valid_from": "2027-01-01",
                    "amount": "30.00",
                    "interval_months": 1,
                    "source_ref": None,
                }
            ],
        )
    )
    await add_meter(hass, POWER_METER, hourly(utc("2027-06-14T00:00"), [1.0] * 48))
    entry = await setup_household(hass, hass_storage, (meter_subentry(1), rec))
    runtime = entry.runtime_data

    contract_data = runtime.data["services"][service_id(1)]["contracts"][0]
    contract_data["guarantee_until"] = "2027-10-31"
    await runtime.async_save_and_recompute()
    await hass.services.async_call(
        DOMAIN,
        "complete_deadline",
        {"key": "electricity_1.price_guarantee_end", "decision": "keep"},
        blocking=True,
    )
    response = await hass.services.async_call(
        DOMAIN,
        "forecast_balance",
        {"service": service_id(1)},
        blocking=True,
        return_response=True,
    )
    assert response["projection"] == "unavailable"
    await advance_to(hass, freezer, "2027-06-16 00:00:01+02:00")
    await hass.async_block_till_done()
    await advance_to(hass, freezer, "2027-06-16 00:15:00+02:00")
    await hass.async_block_till_done()
    assert entry.runtime_data.consumption_costs.status(service_id(1))["rows"] > 0
    assert entry.runtime_data.balances[service_id(1)] is not None

    assert "Detected blocking call" not in caplog.text
    assert "Caught blocking call" not in caplog.text
