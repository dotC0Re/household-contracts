"""Offer input and the command contract (T-DAT-05, T-IFC-16, T-SEC-07 place P).

DAT-17, IFC-20, SEC-10. Every name, price and amount is synthetic. Local
time is UTC, today 2027-06-15.
"""

from __future__ import annotations

import logging
import time
from copy import deepcopy
from typing import Any
from unittest.mock import patch

import pytest
from homeassistant import block_async_io
from homeassistant.core import HomeAssistant
from pytest_homeassistant.typing import WebSocketGenerator

from custom_components.household_contracts import websocket
from custom_components.household_contracts.const import DOMAIN
from custom_components.household_contracts.diagnostics import (
    async_get_config_entry_diagnostics,
)

from .household import contract, period, record, setup_household, stored, subentry
from .meters import POWER_METER, add_meter, meter_subentry
from .test_offer import day_rows, gross_entry, power_offer, power_record, untaxed
from .test_store import service_id
from .test_websocket import Client

pytestmark = pytest.mark.usefixtures("recorder_mock")

POWER = service_id(1)
INSURANCE = service_id(2)


@pytest.fixture(autouse=True)
async def utc_zone(recorder_mock: Any, hass: HomeAssistant, freezer: Any) -> None:
    """UTC as time zone, noon of 2027-06-15."""
    await hass.config.async_set_time_zone("UTC")
    freezer.move_to("2027-06-15T12:00:00+00:00")


@pytest.fixture
async def client(hass: HomeAssistant, hass_ws_client: WebSocketGenerator) -> Client:
    """A client of an administrator."""
    return Client(await hass_ws_client(hass))


def insurance() -> dict[str, Any]:
    """An insurance at 10 a month, untaxed."""
    return record(
        contract(
            2,
            "insurance_1",
            "2026-01-01",
            period(2, "2026-01-01", untaxed("base_fee", "10")),
        )
    )


async def household(hass: HomeAssistant, hass_storage: dict[str, Any]) -> Any:
    """Power with a meter, an insurance, water, feed-in and an untaxed
    internet service without tax periods."""
    await add_meter(
        hass, POWER_METER, day_rows("2026-06-01", "2027-06-14", lambda day: 10.0)
    )
    return await setup_household(
        hass,
        hass_storage,
        (meter_subentry(1), power_record()),
        (subentry(2, "Synthetic cover", "insurance"), insurance()),
        (subentry(3, "Synthetic water", "water"), record()),
        (subentry(4, "Synthetic feed-in", "electricity_feed_in"), record()),
        (subentry(5, "Synthetic net", "internet"), record(taxes=())),
    )


async def findings(client: Client, number: int, offer: Any, **fields: Any) -> dict:
    """The findings of an invalid offer by path, as (code, message)."""
    result = await client.result(
        "compare_offer", service_id=service_id(number), offer=offer, **fields
    )
    assert result["valid"] is False, result
    assert result["service_id"] == service_id(number)
    assert set(result) == {"valid", "service_id", "findings"}
    return {f["path"]: (f["code"], f["message"]) for f in result["findings"]}


def codes(found: dict) -> dict[str, str]:
    return {path: code for path, (code, _) in found.items()}


# --- T-DAT-05: field limits and rules -------------------------------------------------


async def test_field_limits_and_rules(
    hass: HomeAssistant, hass_storage: dict[str, Any], client: Client
) -> None:
    """Every limit of DAT-17 is reported at its path."""
    await household(hass, hass_storage)
    offer = {
        "tariff": "x" * 101,
        "start": "2027-06-15",
        "components": [
            gross_entry("unit_price", "0.1234567", "per_unit"),
            {"kind": "base_fee", "basis": "per_unit", "net": "5"},
            {"kind": "grid_reduction", "basis": "per_year", "net": "10"},
            {"kind": "surcharge", "basis": "per_day", "net": "1"},
            {"kind": "other_fixed", "basis": "per_month", "label": "y" * 101},
        ],
        "minimum_term": 61,
        "renewal": "fixed",
        "guarantee_type": "forever",
        "guarantee_months": 61,
        "bonuses": [
            {"label": "", "amount": 0, "after_months": 61},
            {"label": "Synthetic bonus", "amount": "1.1234567", "after_months": 1},
        ],
    }
    found = codes(await findings(client, 1, offer, consumption=0))
    assert found == {
        "offer.supplier": "required",
        "offer.tariff": "text_too_long",
        "offer.start": "offer_start_out_of_range",
        "offer.components[0].gross": "too_many_decimals",
        "offer.components[1].basis": "basis_invalid",
        "offer.components[2].net": "grid_reduction_not_negative",
        "offer.components[3].kind": "invalid_value",
        "offer.components[4].net": "required",
        "offer.components[4].label": "text_too_long",
        "offer.minimum_term": "offer_months_out_of_range",
        "offer.renewal_months": "renewal_months_required",
        "offer.guarantee_type": "invalid_value",
        "offer.guarantee_months": "offer_months_out_of_range",
        "offer.bonuses[0].label": "required",
        "offer.bonuses[0].amount": "not_positive",
        "offer.bonuses[0].after_months": "offer_months_out_of_range",
        "offer.bonuses[1].amount": "too_many_decimals",
        "consumption": "not_positive",
    }


async def test_start_term_renewal_and_bonus_count(
    hass: HomeAssistant, hass_storage: dict[str, Any], client: Client
) -> None:
    """The start lies from tomorrow to today + 60 months; renewal `none`
    needs a term; at most 10 bonuses; no unit price for an insurance."""
    await household(hass, hass_storage)
    base = {
        "supplier": "Synthetic Offer",
        "components": [untaxed("base_fee", "9")],
    }
    late = {**base, "start": "2032-06-16", "renewal": "none"}
    assert codes(await findings(client, 2, late)) == {
        "offer.start": "offer_start_out_of_range",
        "offer.minimum_term": "term_required",
    }
    many = {
        **base,
        "start": "2032-06-15",
        "components": [{"kind": "unit_price", "basis": "per_unit", "net": "1"}],
        "bonuses": [
            {"label": f"Synthetic bonus {n}", "amount": 1, "after_months": 0}
            for n in range(11)
        ],
    }
    assert codes(await findings(client, 2, many)) == {
        "offer.bonuses": "offer_too_many_bonuses",
        "offer.components[0].kind": "unit_price_not_allowed",
    }
    empty = {**base, "start": "2027-06-16", "components": []}
    assert codes(await findings(client, 2, empty)) == {
        "offer.components": "components_required"
    }
    # The limits themselves are accepted.
    edge = {
        **base,
        "start": "2032-06-15",
        "minimum_term": 60,
        "guarantee_months": 60,
        "bonuses": [
            {"label": f"Synthetic bonus {n}", "amount": 1, "after_months": 60}
            for n in range(10)
        ],
    }
    result = await client.result("compare_offer", service_id=INSURANCE, offer=edge)
    assert result["valid"] is True
    assert result["horizon_months"] == 60


async def test_taxed_component_needs_a_tax_period_on_the_start(
    hass: HomeAssistant, hass_storage: dict[str, Any], client: Client
) -> None:
    """A taxed component of a service without a tax period on the start is
    refused at its amount; an untaxed one is accepted."""
    await household(hass, hass_storage)
    offer = {
        "supplier": "Synthetic Offer",
        "start": "2027-07-01",
        "components": [
            gross_entry("base_fee", 30, "per_month"),
            {"kind": "other_fixed", "basis": "per_month", "net": "2", "label": "x"},
        ],
    }
    assert codes(await findings(client, 5, offer)) == {
        "offer.components[0].gross": "no_tax_period",
        "offer.components[1].net": "no_tax_period",
    }
    offer["components"] = [{**gross_entry("base_fee", 30, "per_month"), "taxed": False}]
    result = await client.result("compare_offer", service_id=service_id(5), offer=offer)
    assert result["valid"] is True
    assert result["offer"]["fixed"] == pytest.approx(360)


async def test_messages_in_english_and_german(
    hass: HomeAssistant, hass_storage: dict[str, Any], client: Client
) -> None:
    """Finding messages follow `language`, default the system language."""
    await household(hass, hass_storage)
    offer = {"supplier": "Synthetic Offer", "components": [], "minimum_term": 61}
    english = await findings(client, 2, offer)
    assert english["offer.minimum_term"][1] == (
        "The number of months must lie between 0 and 60: offer.minimum_term."
    )
    german = await findings(client, 2, offer, language="de")
    assert german["offer.minimum_term"][1] == (
        "Die Anzahl der Monate muss zwischen 0 und 60 liegen: offer.minimum_term."
    )
    assert german["offer.components"][0] == "components_required"


async def test_malformed_field_stops_reading(
    hass: HomeAssistant, hass_storage: dict[str, Any], client: Client
) -> None:
    """A wrong type or an unparsable date is the only finding (IFC-16)."""
    await household(hass, hass_storage)
    for offer, path in (
        ({"supplier": "S", "start": "not a date", "components": []}, "offer.start"),
        ({"supplier": 7, "components": []}, "offer.supplier"),
        ({"supplier": "S", "components": "none"}, "offer.components"),
        ({"supplier": "S", "components": ["x"]}, "offer.components[0]"),
        ({"supplier": "S", "components": [], "bonuses": [3]}, "offer.bonuses[0]"),
    ):
        assert codes(await findings(client, 2, offer)) == {path: "invalid_value"}


async def test_water_and_feed_in_cannot_be_compared(
    hass: HomeAssistant, hass_storage: dict[str, Any], client: Client
) -> None:
    """`offer_not_possible` for the categories DAT-17 refuses."""
    await household(hass, hass_storage)
    for number, category in ((3, "water"), (4, "electricity_feed_in")):
        message = await client.call(
            "compare_offer", service_id=service_id(number), offer=power_offer()
        )
        assert message["success"] is False
        error = message["error"]
        assert error["code"] == "offer_not_possible"
        assert error["translation_key"] == "offer_not_possible"
        assert error["translation_domain"] == DOMAIN
        assert error["translation_placeholders"]["key"] == category


# --- T-IFC-16: the command ------------------------------------------------------------


async def test_errors_of_the_command(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    client: Client,
    hass_ws_client: WebSocketGenerator,
    hass_read_only_access_token: str,
) -> None:
    """Unknown service, wrong format, non-admin and an unloaded hub."""
    entry = await household(hass, hass_storage)
    message = await client.call(
        "compare_offer", service_id="no-such-service", offer=power_offer()
    )
    assert message["error"]["code"] == "unknown_service"
    message = await client.call("compare_offer", service_id=POWER, offer=[])
    assert message["error"]["code"] == "invalid_format"
    message = await client.call(
        "compare_offer", service_id=POWER, offer=power_offer(), consumption=[1]
    )
    assert message["error"]["code"] == "invalid_format"
    user = Client(await hass_ws_client(hass, hass_read_only_access_token))
    message = await user.call("compare_offer", service_id=POWER, offer=power_offer())
    assert message["error"]["code"] == "unauthorized"
    assert await hass.config_entries.async_unload(entry.entry_id)
    message = await client.call("compare_offer", service_id=POWER, offer=power_offer())
    assert message["error"]["code"] == "not_loaded"
    assert message["error"]["translation_key"] == "hub_not_loaded"


async def test_meter_read_failure(
    hass: HomeAssistant, hass_storage: dict[str, Any], client: Client
) -> None:
    """A failing meter read gives `meter_unreadable` with the error class
    logged only."""
    await household(hass, hass_storage)
    with patch.object(
        websocket,
        "async_daily_consumption",
        side_effect=OSError("synthetic failure"),
    ):
        message = await client.call(
            "compare_offer", service_id=POWER, offer=power_offer()
        )
    assert message["success"] is False
    assert message["error"]["code"] == "meter_unreadable"
    assert message["error"]["translation_key"] == "meter_unreadable"


async def test_calculation_failure(
    hass: HomeAssistant, hass_storage: dict[str, Any], client: Client
) -> None:
    """An error of the calculation gives `calculation_failed`."""
    await household(hass, hass_storage)
    with patch.object(websocket, "compare", side_effect=ArithmeticError):
        message = await client.call(
            "compare_offer", service_id=INSURANCE, offer=power_offer(components=[])
        )
    # The offer is invalid: findings, no calculation.
    assert message["result"]["valid"] is False
    offer = {"supplier": "Synthetic Offer", "components": [untaxed("base_fee", "9")]}
    with patch.object(websocket, "compare", side_effect=ArithmeticError):
        message = await client.call("compare_offer", service_id=INSURANCE, offer=offer)
    assert message["error"]["code"] == "calculation_failed"


async def test_nothing_is_stored_and_no_value_is_logged(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    client: Client,
    caplog: pytest.LogCaptureFixture,
) -> None:
    """The store and the revision stay unchanged; with debug on, the logs
    and the diagnostics hold no amount, label or date (SEC-10, T-SEC-07)."""
    entry = await household(hass, hass_storage)
    caplog.set_level(logging.DEBUG, logger=f"custom_components.{DOMAIN}")
    before = deepcopy(stored(hass_storage))
    revision = (await client.result("service", service_id=POWER))["revision"]
    caplog.clear()
    secret = "Synthetic Secret Supplier"
    offer = power_offer(supplier=secret, tariff="Synthetic Secret Tariff")
    offer["components"][0]["gross"] = 0.4711
    offer["bonuses"][0]["label"] = "Synthetic Secret Bonus"
    await client.result("compare_offer", service_id=POWER, offer=offer)
    await client.result(
        "compare_offer", service_id=POWER, offer=offer, consumption=2345.5
    )
    await client.result(
        "compare_offer",
        service_id=POWER,
        offer={**offer, "minimum_term": 99, "start": "2027-08-02"},
    )
    await client.call("compare_offer", service_id=service_id(3), offer=offer)
    text = "\n".join(
        record.getMessage()
        for record in caplog.records
        if record.name.startswith(f"custom_components.{DOMAIN}")
    )
    assert "Compared an offer" in text
    assert "findings" in text
    diagnostics = str(await async_get_config_entry_diagnostics(hass, entry))
    for value in (
        secret,
        "Synthetic Secret Tariff",
        "Synthetic Secret Bonus",
        "0.4711",
        "2345",
        "2027-08-01",
        "2027-08-02",
        "2028-07-31",
        "Supplier A",
        "Synthetic power",
    ):
        assert value not in text, value
        assert value not in diagnostics, value
    assert stored(hass_storage) == before
    assert (await client.result("service", service_id=POWER))["revision"] == revision


@pytest.fixture
def detection(disable_block_async_io: None, monkeypatch: pytest.MonkeyPatch) -> None:
    """Enable the detection with every blocking call it knows."""
    monkeypatch.setattr(block_async_io, "_IN_TESTS", False)
    block_async_io.enable()


@pytest.mark.usefixtures("detection")
async def test_no_blocking_call(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    client: Client,
    caplog: pytest.LogCaptureFixture,
) -> None:
    """The meter is read and the comparison computed outside the loop."""
    caplog.set_level(logging.DEBUG)
    with pytest.raises(RuntimeError, match="blocking call"):
        time.sleep(0)  # noqa: ASYNC251 - the blocking call under test
    await household(hass, hass_storage)
    result = await client.result(
        "compare_offer", service_id=POWER, offer=power_offer(), language="de"
    )
    assert result["valid"] is True
    assert "Detected blocking call" not in caplog.text
    assert "Caught blocking call" not in caplog.text
