"""Recorded bills: comparison and service read (T-CAL-20, T-IFC-20, IFC-15).

CAL-25 and CAL-26 through `household_contracts/compare_bill` (IFC-25), and
the billing periods of the service read. Every name, price, meter and amount
is synthetic; expected amounts are computed by hand in the comments. Local
time is UTC, today 2027-06-15.
"""

from __future__ import annotations

import json
import logging
from datetime import date
from typing import Any
from unittest.mock import patch

import pytest
from homeassistant.core import HomeAssistant

from .builders.household import (
    contract,
    fee,
    period,
    record,
    setup_household,
    subentry,
    uid,
)
from .builders.household import unit as unit_price
from .builders.meters import GAS_METER, POWER_METER, add_meter, meter_subentry
from .builders.offer import approx, day_rows
from .builders.store import service_id
from .builders.websocket import Client

pytestmark = pytest.mark.usefixtures("recorder_mock")


@pytest.fixture(autouse=True)
def local_time(utc_zone: Any) -> None:
    """UTC at noon of 2027-06-15, before any hub setup."""


POWER = service_id(1)
POWER_CONTRACT = uid(1)
BILL_ID = "00000006-0000-4000-8000-000000000001"


def ten(day: date) -> float:
    """10 kWh a day."""
    return 10.0


def advances_in_arrears(amount: str = "100.00") -> list[dict[str, Any]]:
    """Monthly instalments paid in arrears from 2026-02-01: the one due on
    2027-01-01 pays for December 2026."""
    return [
        {
            "advance_id": uid(1, 5),
            "valid_from": "2026-02-01",
            "amount": amount,
            "in_arrears": True,
        }
    ]


def power_contract(**fields: Any) -> dict[str, Any]:
    """Electricity from 2026-01-01: 0.25 net per kWh and 10 net a month (19 %),
    calendar-year billing, 100 a month in arrears, a bonus of 50 received on
    2026-06-01."""
    return {
        **contract(
            1,
            "electricity_1",
            "2026-01-01",
            period(1, "2026-01-01", unit_price("0.2500"), fee("10.00")),
            billing_first_end="2026-12-31",
            advances=advances_in_arrears(),
            bonuses=[
                {
                    "bonus_id": uid(1, 4),
                    "label": "Synthetic bonus",
                    "amount": "50",
                    "expected": "2026-06-01",
                    "received": "2026-06-01",
                }
            ],
        ),
        **fields,
    }


async def power_household(
    hass: HomeAssistant, hass_storage: dict[str, Any], **fields: Any
) -> None:
    """The power service with 10 kWh a day from 2025-12-01 to yesterday."""
    await add_meter(hass, POWER_METER, day_rows("2025-12-01", "2027-06-14", ten))
    await setup_household(
        hass, hass_storage, (meter_subentry(1), record(power_contract(**fields)))
    )


def power_bill(**fields: Any) -> dict[str, Any]:
    """A bill of the period 2026: 3800 kWh billed, 1300 total, credit 50,
    advances 1200, balance −50 (a back-payment)."""
    return {
        "period_end": "2026-12-31",
        "consumption": 3800,
        "total": "1300.00",
        "credits": 50,
        "advances": 1200,
        "balance": -50,
        "new_advance": "110",
        "new_advance_from": "2027-02-01",
        **fields,
    }


async def compare(
    client: Client, bill: dict[str, Any], number: int = 1, contract_number: int = 1
) -> dict[str, Any]:
    """A successful comparison."""
    result = await client.result(
        "compare_bill",
        service_id=service_id(number),
        contract_id=uid(contract_number),
        bill=bill,
    )
    assert result["valid"] is True, result
    return result


# --- T-CAL-20: own figures, deviation and effects -------------------------------------


async def test_power_bill_with_meter_and_arrears(
    hass: HomeAssistant, hass_storage: dict[str, Any], client: Client
) -> None:
    """Meter 3650 kWh against 3800 billed; 12 instalments in arrears.

    Costs: 3650 × 0.2975 + 12 × 11.90 = 1085.875 + 142.80 = 1228.675.
    At 3800 kWh: 1130.50 + 142.80 = 1273.30 (scale 3800/3650).
    Balance: 1200 − 1228.675 + 50 = 21.325; at billed 1200 − 1273.30 + 50
    = −23.30.
    """
    await power_household(hass, hass_storage)
    result = await compare(client, power_bill())
    assert result["service_id"] == POWER
    assert result["contract_id"] == POWER_CONTRACT
    assert (result["today"], result["currency"], result["unit"]) == (
        "2027-06-15",
        "CHF",
        "kWh",
    )
    assert result["period"] == {
        "start": "2026-01-01",
        "end": "2026-12-31",
        "matched": True,
    }
    assert result["range"] == {
        "first": "2026-01-01",
        "last": "2026-12-31",
        "billed_dates": False,
    }
    own = result["own"]
    assert own == {
        "consumption": approx(3650),
        "consumption_kwh": None,
        "costs": approx(1228.675),
        "costs_at_billed_consumption": approx(1273.30),
        "scale": approx(3800 / 3650),
        "scale_refused": False,
        "advances": approx(1200),
        "instalments": 12,
        "credits": approx(50),
        "balance": approx(21.325),
        "balance_at_billed_consumption": approx(-23.30),
        "days": 365,
        "days_without_price": 0,
        "days_without_meter": 0,
        "complete": True,
    }
    assert result["bill"] == {
        "bill_id": None,
        "period_end": "2026-12-31",
        "billed_from": None,
        "billed_to": None,
        "issued": None,
        "consumption": 3800.0,
        "consumption_unit": None,
        "consumption_in_unit": 3800.0,
        "total": 1300.0,
        "credits": 50.0,
        "advances": 1200.0,
        "balance": -50.0,
        "balance_derived": False,
        "new_advance": 110.0,
        "new_advance_from": "2027-02-01",
    }
    deviation = result["deviation"]
    assert deviation["consumption"] == {
        "amount": approx(150),
        "percent": approx(150 / 3650 * 100),
    }
    assert deviation["total"] == {
        "amount": approx(71.325),
        "percent": approx(71.325 / 1228.675 * 100),
    }
    assert deviation["advances"] == {"amount": 0.0, "percent": 0.0}
    # Against the balance at the billed consumption: −50 − (−23.30).
    assert deviation["balance"] == {
        "amount": approx(-26.70),
        "percent": approx(-26.70 / 23.30 * 100),
    }
    assert deviation["consumption_effect"] == approx(44.625)
    assert deviation["price_effect"] == approx(26.70)
    assert deviation["consumption_effect"] + deviation["price_effect"] == approx(
        deviation["total"]["amount"]
    )


async def test_derived_balance_and_billed_dates(
    hass: HomeAssistant, hass_storage: dict[str, Any], client: Client
) -> None:
    """Without a stated balance it is derived; billed dates set the range,
    the advances stay those of the billing period.

    Range 2026-01-03 to 2026-12-30: 362 days, 3620 kWh, fee 120 − 10 × (2/31
    + 1/31) net = 120 − 30/31 net.
    """
    await power_household(hass, hass_storage)
    bill = power_bill(
        balance=None,
        billed_from="2026-01-03",
        billed_to="2026-12-30",
        consumption=None,
    )
    result = await compare(client, bill)
    assert result["range"] == {
        "first": "2026-01-03",
        "last": "2026-12-30",
        "billed_dates": True,
    }
    # 1200 − 1300 + 50.
    assert result["bill"]["balance"] == approx(-50)
    assert result["bill"]["balance_derived"] is True
    own = result["own"]
    fixed = (120 - 30 / 31) * 1.19
    assert own["consumption"] == approx(3620)
    assert own["costs"] == approx(3620 * 0.2975 + fixed)
    assert own["advances"] == approx(1200)
    assert own["instalments"] == 12
    assert own["costs_at_billed_consumption"] is None
    assert own["scale"] is None
    assert own["balance_at_billed_consumption"] is None
    balance = 1200 - (3620 * 0.2975 + fixed) + 50
    assert own["balance"] == approx(balance)
    assert result["deviation"]["balance"]["amount"] == approx(-50 - balance)
    assert result["deviation"]["consumption"] is None
    assert result["deviation"]["consumption_effect"] is None
    assert result["deviation"]["price_effect"] is None


async def test_unmatched_bills(
    hass: HomeAssistant, hass_storage: dict[str, Any], client: Client
) -> None:
    """An unmatched bill without billed dates has no own figures; with
    billed dates it is compared over them, without advances."""
    await power_household(hass, hass_storage)
    result = await compare(client, power_bill(period_end="2026-11-30"))
    assert result["period"] == {
        "start": None,
        "end": "2026-11-30",
        "matched": False,
    }
    assert result["range"] is None
    assert result["own"] is None
    assert result["deviation"] == {
        "consumption": None,
        "total": None,
        "advances": None,
        "balance": None,
        "consumption_effect": None,
        "price_effect": None,
    }

    result = await compare(
        client,
        power_bill(
            period_end="2026-11-30", billed_from="2026-11-01", billed_to="2026-11-30"
        ),
    )
    own = result["own"]
    assert own["consumption"] == approx(300)
    assert own["costs"] == approx(300 * 0.2975 + 11.90)
    assert (own["advances"], own["instalments"], own["balance"]) == (None, None, None)
    assert result["deviation"]["advances"] is None
    assert result["deviation"]["balance"] is None
    assert result["deviation"]["total"]["amount"] == approx(1300 - 89.25 - 11.90)


async def test_refused_scaling_with_a_zero_meter(
    hass: HomeAssistant, hass_storage: dict[str, Any], client: Client
) -> None:
    """A meter total of zero over the range refuses the scaling."""
    await add_meter(
        hass, POWER_METER, day_rows("2025-12-01", "2027-06-14", lambda d: 0)
    )
    await setup_household(
        hass, hass_storage, (meter_subentry(1), record(power_contract()))
    )
    result = await compare(client, power_bill())
    own = result["own"]
    assert own["scale_refused"] is True
    assert own["scale"] is None
    assert own["costs_at_billed_consumption"] is None
    assert own["costs"] == approx(142.80)
    # Without costs at the billed consumption, the balance is the own one.
    assert own["balance"] == approx(1200 - 142.80 + 50)
    assert result["deviation"]["balance"]["amount"] == approx(-50 - 1107.20)
    assert result["deviation"]["consumption"] == {"amount": 3800.0, "percent": None}


def gas_record(conversion_from: str = "2000-01-01") -> dict[str, Any]:
    """Gas in m³ from 2026-01-01: 0.10 net per kWh (19 %), factor 10 until
    June 2026 and 11 from 2026-07-01; calendar-year billing."""
    return record(
        contract(
            1,
            "gas_1",
            "2026-01-01",
            period(1, "2026-01-01", unit_price("0.1000")),
            billing_first_end="2026-12-31",
        ),
        conversions=((conversion_from, "10", "1"), ("2026-07-01", "11", "1")),
    )


async def test_gas_bill_in_kwh_with_a_factor_change(
    hass: HomeAssistant, hass_storage: dict[str, Any], client: Client
) -> None:
    """1 m³ a day; 181 days at factor 10 and 184 at 11 give 3834 kWh.

    Billed 4217.4 kWh: scale 1.1, 401.5 m³. Costs 3834 × 0.119 = 456.246,
    at the billed consumption 501.8706.
    """
    await add_meter(
        hass,
        GAS_METER,
        day_rows("2025-12-01", "2027-06-14", lambda d: 1.0),
        unit="m³",
        unit_class="volume",
    )
    await setup_household(
        hass,
        hass_storage,
        (
            meter_subentry(1, "Synthetic gas", "gas", GAS_METER, gas_unit="m³"),
            gas_record(),
        ),
    )
    bill = {
        "period_end": "2026-12-31",
        "consumption": "4217.4",
        "consumption_unit": "kWh",
        "total": "500",
    }
    result = await compare(client, bill)
    assert result["unit"] == "m³"
    own = result["own"]
    assert own["consumption"] == approx(365)
    assert own["consumption_kwh"] == approx(3834)
    assert own["scale"] == approx(1.1)
    assert own["costs"] == approx(456.246)
    assert own["costs_at_billed_consumption"] == approx(501.8706)
    assert (own["advances"], own["instalments"]) == (0.0, 0)
    assert result["bill"]["consumption"] == approx(4217.4)
    assert result["bill"]["consumption_unit"] == "kWh"
    assert result["bill"]["consumption_in_unit"] == approx(401.5)
    assert result["deviation"]["consumption"]["amount"] == approx(36.5)
    assert result["deviation"]["consumption_effect"] == approx(45.6246)
    assert result["deviation"]["price_effect"] == approx(500 - 501.8706)
    # Without an advance stated, the bill's balance is not available.
    assert result["bill"]["balance"] is None


async def test_gas_bill_in_kwh_without_a_factor_is_refused(
    hass: HomeAssistant, hass_storage: dict[str, Any], client: Client
) -> None:
    """Billed dates reaching before the first conversion period: no factor
    on a day refuses the scaling."""
    await setup_household(
        hass,
        hass_storage,
        (
            subentry(1, "Synthetic gas", "gas", gas_unit="m³"),
            gas_record("2026-01-01"),
        ),
    )
    bill = {
        "period_end": "2026-12-31",
        "billed_from": "2025-12-15",
        "billed_to": "2026-12-14",
        "consumption": "4000",
        "consumption_unit": "kWh",
        "total": "500",
    }
    result = await compare(client, bill)
    own = result["own"]
    assert own["scale_refused"] is True
    assert own["costs_at_billed_consumption"] is None
    # 17 days before the contract have no price.
    assert own["days_without_price"] == 17
    assert own["days_without_meter"] is None
    assert own["complete"] is False
    assert result["bill"]["consumption_in_unit"] is None


async def test_heat_without_meter_spreads_the_billed_consumption(
    hass: HomeAssistant, hass_storage: dict[str, Any], client: Client
) -> None:
    """Heat: 3650 kWh spread evenly, 10 a day at 0.119: 434.35."""
    heat = record(
        contract(
            1,
            "heat_1",
            "2026-01-01",
            period(1, "2026-01-01", unit_price("0.1000")),
            billing_first_end="2026-12-31",
        )
    )
    await setup_household(hass, hass_storage, (subentry(1, "Heat", "heat"), heat))
    result = await compare(client, {"period_end": "2026-12-31", "total": "450"})
    assert result["own"]["costs"] == 0.0
    assert result["own"]["consumption"] is None
    result = await compare(
        client, {"period_end": "2026-12-31", "total": "450", "consumption": 3650}
    )
    own = result["own"]
    assert own["consumption"] is None
    assert own["scale"] is None
    assert own["costs_at_billed_consumption"] == approx(434.35)
    assert result["deviation"]["consumption"] is None
    assert result["deviation"]["consumption_effect"] == approx(434.35)
    assert result["deviation"]["price_effect"] == approx(450 - 434.35)


async def test_insurance_and_feed_in(
    hass: HomeAssistant, hass_storage: dict[str, Any], client: Client
) -> None:
    """Insurance has no consumption; feed-in counts revenue − advances +
    credits."""
    insurance = record(
        contract(
            1,
            "insurance_1",
            "2026-01-01",
            period(1, "2026-01-01", fee("120.00", "per_year")),
            billing_first_end="2026-12-31",
        ),
        taxes=(("2000-01-01", "0"),),
    )
    feed_in = record(
        contract(
            2,
            "electricity_feed_in_1",
            "2026-01-01",
            period(2, "2026-01-01", {**unit_price("0.0800"), "taxed": False}),
            billing_first_end="2026-12-31",
            advances=[
                {"advance_id": uid(2, 5), "valid_from": "2026-01-15", "amount": "20"}
            ],
        ),
        taxes=(("2000-01-01", "0"),),
    )
    await setup_household(
        hass,
        hass_storage,
        (subentry(1, "Insurance", "insurance"), insurance),
        (subentry(2, "Feed-in", "electricity_feed_in"), feed_in),
    )
    result = await client.result(
        "compare_bill",
        service_id=service_id(1),
        contract_id=uid(1),
        bill={"period_end": "2026-12-31", "total": "120", "consumption": 5},
    )
    assert result["valid"] is False
    assert [(f["path"], f["code"]) for f in result["findings"]] == [
        ("bill.consumption", "invalid_value")
    ]
    result = await compare(client, {"period_end": "2026-12-31", "total": "120"})
    assert result["unit"] is None
    assert result["own"]["costs"] == approx(120)
    assert result["deviation"]["total"] == {"amount": 0.0, "percent": 0.0}

    # Feed-in without a meter: no revenue counted, 12 × 20 received; the
    # bill's derived balance is 300 − 240.
    result = await compare(
        client,
        {"period_end": "2026-12-31", "total": "300", "advances": "240"},
        number=2,
        contract_number=2,
    )
    assert result["bill"]["balance"] == approx(60)
    assert result["own"]["advances"] == approx(240)
    assert result["own"]["balance"] == approx(0 - 240)


# --- T-IFC-20: command, errors, security ----------------------------------------------


async def test_invalid_bill_findings(
    hass: HomeAssistant, hass_storage: dict[str, Any], client: Client
) -> None:
    """Field findings with paths `bill.…`, translated (DAT-18)."""
    await power_household(hass, hass_storage)
    bill = {
        "period_end": "2027-06-15",
        "billed_from": "2026-01-01",
        "total": "-1",
        "credits": "1.1234567",
        "new_advance": 0,
    }
    result = await client.result(
        "compare_bill",
        service_id=POWER,
        contract_id=POWER_CONTRACT,
        bill=bill,
        language="de",
    )
    assert result["valid"] is False
    found = {(f["path"], f["code"]) for f in result["findings"]}
    assert found == {
        ("bill.period_end", "bill_period_not_closed"),
        ("bill.billed_to", "required"),
        ("bill.total", "negative"),
        ("bill.credits", "too_many_decimals"),
        ("bill.new_advance", "not_positive"),
        ("bill.new_advance_from", "required"),
    }
    texts = {f["code"]: f["message"] for f in result["findings"]}
    assert texts["negative"] == "Der Betrag darf nicht negativ sein: bill.total."

    result = await client.result(
        "compare_bill",
        service_id=POWER,
        contract_id=POWER_CONTRACT,
        bill={"period_end": "soon", "total": "1"},
    )
    assert [(f["path"], f["code"]) for f in result["findings"]] == [
        ("bill.period_end", "invalid_value")
    ]


async def test_errors_and_nothing_stored(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    client: Client,
    caplog: pytest.LogCaptureFixture,
) -> None:
    """Unknown service and contract, a failing meter read; the store and the
    revision stay unchanged; debug logs carry no amount or date."""
    await power_household(hass, hass_storage)
    caplog.set_level(logging.DEBUG, logger="custom_components.household_contracts")
    before = json.dumps(hass_storage["household_contracts"], sort_keys=True)
    revision = (await client.result("service", service_id=POWER))["revision"]

    message = await client.call(
        "compare_bill", service_id="nothing", contract_id=uid(1), bill=power_bill()
    )
    assert message["error"]["code"] == "unknown_service"
    message = await client.call(
        "compare_bill", service_id=POWER, contract_id="draft", bill=power_bill()
    )
    assert message["error"]["code"] == "unknown_contract"
    assert message["error"]["translation_placeholders"]["key"] == "draft"
    message = await client.call(
        "compare_bill", service_id=POWER, contract_id=uid(1), bill="1300"
    )
    assert message["error"]["code"] == "invalid_format"

    with patch(
        "custom_components.household_contracts.api.queries.async_daily_consumption",
        side_effect=RuntimeError,
    ):
        message = await client.call(
            "compare_bill",
            service_id=POWER,
            contract_id=POWER_CONTRACT,
            bill=power_bill(),
        )
    assert message["error"]["code"] == "meter_unreadable"

    await compare(client, power_bill(source_ref="Synthetic folder"))
    assert json.dumps(hass_storage["household_contracts"], sort_keys=True) == before
    assert (await client.result("service", service_id=POWER))["revision"] == revision
    logs = "\n".join(
        r.getMessage() for r in caplog.records if "household_contracts" in r.name
    )
    for secret in ("1300", "3800", "1228", "2026-12-31", "Synthetic folder"):
        assert secret not in logs, logs
    assert POWER in logs


async def test_non_admin_and_not_loaded(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    hass_ws_client: Any,
    hass_read_only_access_token: str,
) -> None:
    """`unauthorized` for a non-admin, `not_loaded` without a loaded hub."""
    await power_household(hass, hass_storage)
    user = Client(await hass_ws_client(hass, hass_read_only_access_token))
    message = await user.call(
        "compare_bill", service_id=POWER, contract_id=POWER_CONTRACT, bill=power_bill()
    )
    assert message["error"]["code"] == "unauthorized"

    entry = hass.config_entries.async_entries("household_contracts")[0]
    await hass.config_entries.async_unload(entry.entry_id)
    admin = Client(await hass_ws_client(hass))
    message = await admin.call(
        "compare_bill", service_id=POWER, contract_id=POWER_CONTRACT, bill=power_bill()
    )
    assert message["error"]["code"] == "not_loaded"


# --- IFC-15: bills and billing periods in the service read ----------------------------


async def test_service_read_with_bills_and_billing_periods(
    hass: HomeAssistant, hass_storage: dict[str, Any], client: Client
) -> None:
    """`data` carries the bills; `billing_periods` the closed periods with
    their matched bill, newest first."""
    stored_bill = {
        "bill_id": BILL_ID,
        "period_end": "2026-12-31",
        "total": "1300.00",
        "balance": "-50",
    }
    await power_household(
        hass,
        hass_storage,
        billing_first_end="2026-06-30",
        billing_months=6,
        bills=[stored_bill],
    )
    result = await client.result("service", service_id=POWER)
    bills = result["data"]["contracts"][0]["bills"]
    assert [b["bill_id"] for b in bills] == [BILL_ID]
    assert bills[0]["total"] == "1300.00"
    assert result["billing_periods"] == [
        {
            "contract_id": POWER_CONTRACT,
            "start": "2026-07-01",
            "end": "2026-12-31",
            "bill_id": BILL_ID,
        },
        {
            "contract_id": POWER_CONTRACT,
            "start": "2026-01-01",
            "end": "2026-06-30",
            "bill_id": None,
        },
    ]
    # A stored bill compares as it is.
    result = await compare(client, stored_bill)
    assert result["bill"]["bill_id"] == BILL_ID
    assert result["period"]["start"] == "2026-07-01"
