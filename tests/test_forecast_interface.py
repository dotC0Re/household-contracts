"""Entity "Expected balance" and `forecast_balance` (T-IFC-11, T-SEC-05).

IFC-12, IFC-13 and SEC-07 with a synthetic meter: 2 kWh a day at noon. With
0.25 net per kWh, 36.50 net per year and 19 % tax a day costs 0.714 gross,
the year 2027 260.61 against twelve advance payments of 22.00. Local time is
UTC; today is 2027-06-15.
"""

from __future__ import annotations

import json
import logging
from datetime import timedelta
from fractions import Fraction
from typing import Any

import pytest
from freezegun.api import FrozenDateTimeFactory
from homeassistant.auth.models import User
from homeassistant.components.recorder import get_instance, history
from homeassistant.core import Context, HomeAssistant
from homeassistant.exceptions import ServiceValidationError
from homeassistant.util import dt as dt_util
from pytest_homeassistant.components.diagnostics import (
    get_diagnostics_for_config_entry,
)
from pytest_homeassistant.components.recorder.common import async_wait_recording_done
from pytest_homeassistant.typing import ClientSessionGenerator

from custom_components.household_contracts.const import DOMAIN

from .household import capture, contract, fee, period, record, setup_household, uid
from .meters import POWER_METER, add_meter, meter_subentry, utc
from .test_runtime import advance_to
from .test_store import service_id

pytestmark = pytest.mark.usefixtures("recorder_mock")

BALANCE = "sensor.synthetic_power_expected_balance"
OTHER_BALANCE = "sensor.synthetic_insurance_expected_balance"
PRICE = Fraction("0.2975")
FEE = Fraction("0.119")
DAY = FEE + 2 * PRICE


@pytest.fixture(autouse=True)
async def utc_zone(
    recorder_mock: Any, hass: HomeAssistant, freezer: FrozenDateTimeFactory
) -> None:
    """UTC as time zone, noon of 2027-06-15."""
    await hass.config.async_set_time_zone("UTC")
    freezer.move_to("2027-06-15T12:00:00+00:00")


def advance(number: int, valid_from: str, amount: str, interval: int = 1):
    """An advance payment entry (DAT-15)."""
    return {
        "advance_id": uid(number, 5),
        "valid_from": valid_from,
        "amount": amount,
        "interval_months": interval,
        "source_ref": None,
    }


def power_record(amount: str = "22.00") -> dict[str, Any]:
    """Electricity from 2026-01-01, calendar-year billing, monthly advances."""
    return record(
        contract(
            1,
            "electricity_1",
            "2026-01-01",
            period(
                1,
                "2026-01-01",
                {"kind": "unit_price", "net": "0.2500", "basis": "per_unit"},
                fee("36.50", "per_year"),
            ),
            billing_first_end="2026-12-31",
            advances=[advance(1, "2026-01-01", amount)],
        )
    )


def insurance() -> tuple[Any, dict[str, Any]]:
    """An insurance without billing data."""
    rec = record(
        contract(
            2,
            "insurance_1",
            "2026-01-01",
            period(2, "2026-01-01", fee("120.00", "per_year")),
        ),
        taxes=(("2000-01-01", "0"),),
    )
    return meter_subentry(2, "Synthetic insurance", "insurance", None), rec


async def add_daily_meter(hass: HomeAssistant) -> None:
    """2 kWh at noon of every day from 2026-01-01 to 2027-06-14."""
    rows = [(utc("2025-12-31T12:00"), 0.0)]
    moment, total = utc("2026-01-01T12:00"), 0.0
    while moment < utc("2027-06-15T00:00"):
        total += 2.0
        rows.append((moment, total))
        moment += timedelta(days=1)
    await add_meter(hass, POWER_METER, rows)


async def setup(hass: HomeAssistant, hass_storage: dict[str, Any], **kwargs: Any):
    """The household with the meter and the insurance."""
    await add_daily_meter(hass)
    return await setup_household(
        hass, hass_storage, (meter_subentry(1), power_record(**kwargs)), insurance()
    )


async def forecast(hass: HomeAssistant, **data: Any) -> dict[str, Any]:
    """Call `forecast_balance` for the power service."""
    context = data.pop("context", None)
    return await hass.services.async_call(
        DOMAIN,
        "forecast_balance",
        {"service": service_id(1), **data},
        blocking=True,
        return_response=True,
        context=context,
    )


# --- T-IFC-11: entity -----------------------------------------------------------------


async def test_entity_state_and_attributes(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """Balance 264 − 260.61; monetary, total, in the household currency."""
    entry = await setup(hass, hass_storage)
    state = hass.states.get(BALANCE)
    assert state is not None
    assert float(state.state) == 3.39
    assert state.attributes["device_class"] == "monetary"
    assert state.attributes["state_class"] == "total"
    assert state.attributes["unit_of_measurement"] == entry.runtime_data.currency
    attributes = {
        k: v
        for k, v in state.attributes.items()
        if k
        not in (
            "device_class",
            "state_class",
            "unit_of_measurement",
            "friendly_name",
            "icon",
        )
    }
    assert attributes == {
        "period_start": "2027-01-01",
        "period_end": "2027-12-31",
        "advances": 264.0,
        "advances_due_so_far": 132.0,
        "costs_so_far": float(165 * DAY),
        "costs_projected": float(200 * DAY),
        "projection": "previous_year",
        "basis_days": {"previous_year": 200, "average": 0},
        "assumed_prices": False,
        "recommended_advance": 22,
        "balance_neutral_advance": 22,
        "interval_months": 1,
        # T-IFC-19: U = 200 days × 0.595 × 20 % = 23.80 around 3.39; the
        # same 2 kWh every day: no drift; T = max(10 % of 264, 50).
        "balance_low": pytest.approx(3.39 - 23.8),
        "balance_high": pytest.approx(3.39 + 23.8),
        "consumption_drift": 0.0,
        "warning": None,
        "warning_threshold": 50.0,
    }
    # No billing data: unknown.
    assert hass.states.get(OTHER_BALANCE).state == "unknown"


async def test_recomputed_at_midnight_and_after_a_store_change(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    freezer: FrozenDateTimeFactory,
) -> None:
    """The new day is actual without meter data; a new amount counts at once."""
    entry = await setup(hass, hass_storage)
    await advance_to(hass, freezer, "2027-06-16T00:00:01+00:00")
    # 2027-06-15 now counts with its fixed costs only: 0.595 less in costs.
    assert float(hass.states.get(BALANCE).state) == float(Fraction("3.39") + 2 * PRICE)
    runtime = entry.runtime_data
    contract_data = runtime.data["services"][service_id(1)]["contracts"][0]
    contract_data["advances"][0]["amount"] = "20.00"
    await runtime.async_save_and_recompute()
    assert float(hass.states.get(BALANCE).state) == float(
        Fraction("-20.61") + 2 * PRICE
    )


async def test_attributes_not_recorded(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """The recorder keeps the state only (IFC-12, D-12)."""
    start = dt_util.utcnow() - timedelta(minutes=1)
    await setup(hass, hass_storage)
    await async_wait_recording_done(hass)
    states = await get_instance(hass).async_add_executor_job(
        history.get_significant_states, hass, start, None, [BALANCE]
    )
    recorded = states[BALANCE][-1]
    assert float(recorded.state) == 3.39
    for name in ("period_start", "advances", "costs_so_far", "recommended_advance"):
        assert name not in recorded.attributes


# --- T-IFC-11: action -----------------------------------------------------------------


async def test_forecast_with_a_past_date(
    hass: HomeAssistant, hass_storage: dict[str, Any], hass_read_only_user: User
) -> None:
    """A non-admin backtest on 2027-03-01 uses only data from before it."""
    entry = await setup(hass, hass_storage)
    result = await forecast(
        hass, date="2027-03-01", context=Context(user_id=hass_read_only_user.id)
    )
    assert result["interface_version"] == 1
    assert result["service_id"] == service_id(1)
    assert result["currency"] == entry.runtime_data.currency
    assert result["date"] == "2027-03-01"
    assert result["balance"] == 3.39
    assert result["advances_due_so_far"] == 66.0
    assert result["costs_so_far"] == float(59 * DAY)
    assert result["costs_projected"] == float(306 * DAY)
    assert result["basis_days"] == {"previous_year": 306, "average": 0}
    assert len(result["instalments"]) == 12
    assert result["instalments"][2] == {
        "due": "2027-03-01",
        "covers": "2027-03-01",
        "amount": 22.0,
    }
    assert [m["month"] for m in result["months"]][:3] == [
        "2027-01",
        "2027-02",
        "2027-03",
    ]
    assert result["months"][2] == {
        "month": "2027-03",
        "actual": 0.0,
        "projected": float(31 * DAY),
        "total": float(31 * DAY),
    }


async def test_forecast_defaults_to_today(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """Without `date` the figures of the entity."""
    await setup(hass, hass_storage)
    result = await forecast(hass)
    assert result["date"] == "2027-06-15"
    assert result["balance"] == float(hass.states.get(BALANCE).state)


async def test_forecast_rejections(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """A future date, a service without billing data, an unknown service."""
    await setup(hass, hass_storage)
    for data, code in (
        ({"date": "2027-06-16"}, "date_in_future"),
        ({"service": service_id(2)}, "no_billing_period"),
        ({"date": "2025-06-01"}, "no_billing_period"),
        ({"service": "no-such-service"}, "unknown_service"),
    ):
        with pytest.raises(ServiceValidationError) as err:
            await forecast(hass, **data)
        assert err.value.translation_key == code


# --- T-SEC-05: no amounts in events, diagnostics and logs -----------------------------


async def test_no_amounts_in_events_diagnostics_or_logs(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    hass_client: ClientSessionGenerator,
    caplog: pytest.LogCaptureFixture,
    freezer: FrozenDateTimeFactory,
) -> None:
    """Balances, advances and recommendations stay out of them (SEC-07)."""
    caplog.set_level(logging.DEBUG, logger="custom_components.household_contracts")
    events = capture(hass)
    entry = await setup(hass, hass_storage)
    result = await forecast(hass, date="2027-03-01")
    today = hass.states.get(BALANCE).state
    # Before the clock moves on: the access token is valid for 30 minutes.
    diagnostics = await get_diagnostics_for_config_entry(hass, hass_client, entry)
    await advance_to(hass, freezer, "2027-06-16T00:00:01+00:00")
    attributes = hass.states.get(BALANCE).attributes

    power = next(s for s in diagnostics["services"] if s["service_id"] == service_id(1))
    assert power["balance"] == {
        "available": True,
        "projection": "previous_year",
        "range": True,
        "warning": False,
    }
    other = next(s for s in diagnostics["services"] if s["service_id"] == service_id(2))
    assert other["balance"] == {
        "available": False,
        "projection": None,
        "range": False,
        "warning": False,
    }

    secrets = [
        today,
        hass.states.get(BALANCE).state,
        str(result["balance"]),
        str(result["costs_so_far"]),
        str(attributes["costs_projected"]),
        "264.0",
        "22.0",
        "22.00",
    ]
    data = json.dumps(diagnostics)
    fired = json.dumps([e.data for e in events])
    ours = "\n".join(
        r.getMessage()
        for r in caplog.records
        if r.name.startswith("custom_components.household_contracts")
    )
    for secret in secrets:
        assert secret not in data
        assert secret not in fired
        assert secret not in ours
    # The period end is a date of the user's contract: not in diagnostics or
    # logs. Events may hold it: a bill check's `effective` is the period end
    # (DLN-09), and deadline records carry their dates (DLN-02).
    assert attributes["period_end"] not in data
    assert attributes["period_end"] not in ours
