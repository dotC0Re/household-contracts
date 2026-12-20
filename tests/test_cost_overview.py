"""Household cost overview (T-CAL-14, T-CAL-15, T-IFC-15).

CAL-15 to CAL-18, IFC-19, SEC-09, D-65, D-66. Every name, price, meter and
amount is synthetic; expected amounts are computed by hand or by
`compute_costs`. Local time is UTC unless a test changes it.
"""

from __future__ import annotations

import asyncio
import logging
import re
from datetime import UTC, date, datetime, timedelta
from fractions import Fraction
from typing import Any
from unittest.mock import patch

import pytest
from freezegun.api import FrozenDateTimeFactory
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import HomeAssistantError

from custom_components.household_contracts.api import queries
from custom_components.household_contracts.const import DOMAIN
from custom_components.household_contracts.core import overview
from custom_components.household_contracts.core.errors import CalculationError
from custom_components.household_contracts.core.overview import YearBase
from custom_components.household_contracts.infra.runtime.cache import YearCache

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
from .builders.meters import (
    FEED_IN_METER,
    POWER_METER,
    WATER_METER,
    add_meter,
    meter_subentry,
)
from .builders.store import service_id
from .builders.websocket import Client

pytestmark = pytest.mark.usefixtures("recorder_mock")


@pytest.fixture(autouse=True)
def local_time(utc_zone: Any) -> None:
    """UTC at noon of 2027-06-15, before any hub setup."""


POWER = service_id(1)
GAS = service_id(2)
FEED_IN = service_id(3)
INTERNET = service_id(4)
INSURANCE = service_id(5)
WATER = service_id(6)


# --- Synthetic household --------------------------------------------------------------


def daily_rows(
    first: str, last: str, per_day: float, skip: tuple[str, ...] = ()
) -> list[tuple[datetime, float]]:
    """One meter row per day at 00:00 UTC; skipped days carry over."""
    rows = []
    total = 0.0
    day = date.fromisoformat(first)
    end = date.fromisoformat(last)
    while day <= end:
        total += per_day
        if day.isoformat() not in skip:
            rows.append((datetime(day.year, day.month, day.day, tzinfo=UTC), total))
        day += timedelta(days=1)
    return rows


# The power meter has no rows on these days (CAL-15 `days_without_meter`).
METER_GAP = ("2026-11-10", "2026-11-11", "2026-11-12")


async def add_meters(hass: HomeAssistant) -> None:
    """10 kWh a day of power, 5 kWh of feed-in, 1 m³ of water from June 2027."""
    await add_meter(
        hass, POWER_METER, daily_rows("2024-12-31", "2027-06-14", 10.0, METER_GAP)
    )
    await add_meter(hass, FEED_IN_METER, daily_rows("2024-12-31", "2027-06-14", 5.0))
    await add_meter(
        hass,
        WATER_METER,
        daily_rows("2027-06-01", "2027-06-14", 1.0),
        unit="m³",
        unit_class="volume",
    )


def bonus(number: int, amount: str, expected: str, received: str | None = None):
    """A bonus record (DAT-14)."""
    return {
        "bonus_id": uid(number, 4),
        "label": f"Synthetic bonus {number}",
        "amount": amount,
        "expected": expected,
        "received": received,
    }


def power() -> dict[str, Any]:
    """A switch on 2026-03-16, a tax change on 2026-07-01 and five days
    without price from 2026-09-01; a bonus received, one expected in 2027."""
    return record(
        contract(
            1,
            "electricity_1",
            "2025-01-01",
            period(1, "2025-01-01", unit_price("0.2000"), fee("10.00")),
            end="2026-03-15",
            outcome="switched",
        ),
        contract(
            2,
            "electricity_2",
            "2026-03-16",
            period(
                2,
                "2026-03-16",
                unit_price("0.2500"),
                fee("12.00"),
                valid_to="2026-08-31",
            ),
            period(3, "2026-09-06", unit_price("0.3000"), fee("12.00")),
            bonuses=[
                bonus(1, "25.00", "2026-05-01", "2026-05-10"),
                bonus(2, "40.00", "2027-09-30"),
            ],
        ),
        taxes=(("2000-01-01", "19"), ("2026-07-01", "7")),
    )


def gas() -> dict[str, Any]:
    """Gas in kWh without a meter."""
    return record(
        contract(
            3,
            "gas_1",
            "2025-01-01",
            period(4, "2025-01-01", unit_price("0.1000"), fee("15.00")),
        )
    )


def feed_in() -> dict[str, Any]:
    """Feed-in at 0.08 per kWh, untaxed, with a bonus in August 2026."""
    return record(
        contract(
            4,
            "electricity_feed_in_1",
            "2025-01-01",
            period(5, "2025-01-01", unit_price("0.0800")),
            bonuses=[bonus(3, "50.00", "2026-08-01", "2026-08-15")],
        ),
        taxes=(("2000-01-01", "0"),),
    )


def internet() -> dict[str, Any]:
    """30.00 a month from 2025-06-01."""
    return record(
        contract(5, "internet_1", "2025-06-01", period(6, "2025-06-01", fee("30.00")))
    )


def insurance() -> dict[str, Any]:
    """120.00 a year, untaxed."""
    return record(
        contract(
            6,
            "insurance_1",
            "2025-01-01",
            period(7, "2025-01-01", fee("120.00", "per_year")),
        ),
        taxes=(("2000-01-01", "0"),),
    )


def water() -> dict[str, Any]:
    """Water from 2027 on; its meter starts in June 2027."""
    return record(
        contract(
            7,
            "water_1",
            "2027-01-01",
            period(8, "2027-01-01", unit_price("2.0000"), fee("8.00")),
        ),
        taxes=(("2000-01-01", "7"),),
    )


async def setup(hass: HomeAssistant, hass_storage: dict[str, Any]):
    """The synthetic household of T-CAL-14 and T-CAL-15."""
    await add_meters(hass)
    return await setup_household(
        hass,
        hass_storage,
        (meter_subentry(1), power()),
        (subentry(2, "Synthetic gas", "gas", "kWh"), gas()),
        (
            meter_subentry(
                3, "Synthetic feed-in", "electricity_feed_in", FEED_IN_METER
            ),
            feed_in(),
        ),
        (subentry(4, "Synthetic internet", "internet"), internet()),
        (subentry(5, "Synthetic insurance", "insurance"), insurance()),
        (meter_subentry(6, "Synthetic water", "water", WATER_METER), water()),
    )


async def compute(hass: HomeAssistant, service: str, start: str, end: str):
    """`compute_costs` of a service (IFC-10)."""
    return await hass.services.async_call(
        DOMAIN,
        "compute_costs",
        {"service": service, "start": start, "end": end},
        blocking=True,
        return_response=True,
    )


def by_id(result: dict[str, Any]) -> dict[str, dict[str, Any]]:
    """The services of a response by ID."""
    return {item["service_id"]: item for item in result["services"]}


def gross(*parts: str) -> Fraction:
    """A product of decimal strings, exact."""
    value = Fraction(1)
    for part in parts:
        value *= Fraction(part)
    return value


# --- T-CAL-14: a past year (CAL-15, CAL-18) -------------------------------------------


async def test_months_add_up_to_compute_costs(
    hass: HomeAssistant, hass_storage: dict[str, Any], client: Client
) -> None:
    """Per service, the months add up to `compute_costs` of the year (D-66)."""
    await setup(hass, hass_storage)
    result = await client.result("costs", year=2026)
    services = by_id(result)
    # Water has no contract in 2026 and is left out.
    assert set(services) == {POWER, GAS, FEED_IN, INTERNET, INSURANCE}
    for sid, item in services.items():
        year = await compute(hass, sid, "2026-01-01", "2026-12-31")
        total = item["total"]
        months = item["months"]
        assert [m["month"] for m in months] == [f"2026-{m:02d}" for m in range(1, 13)]
        assert {m["kind"] for m in months} == {"actual"}
        # The totals are floats of the exact sums: equal to the year's.
        assert total["total"] == year["total"]["gross"], sid
        assert total["fixed"] == pytest.approx(
            sum(v["gross"] for v in year["fixed_costs"].values()), abs=1e-9
        )
        # The months add up to the cent.
        assert sum(m["total"] for m in months) == pytest.approx(
            year["total"]["gross"], abs=0.005
        )
        assert sum(m["days"] for m in months) == year["days"] == 365
        assert (
            sum(m["days_without_price"] for m in months) == (year["days_without_price"])
        )
        if year["consumption"] is None:
            assert total["consumption"] is None
            assert total["consumption_costs"] is None
            assert "days_without_meter" not in months[0]
        else:
            assert total["consumption"] == year["consumption"]
            assert total["consumption_costs"] == year["consumption_costs"]["gross"]
            assert (
                sum(m["days_without_meter"] for m in months)
                == (year["days_without_meter"])
            )


async def test_coverage_and_hand_computed_months(
    hass: HomeAssistant, hass_storage: dict[str, Any], client: Client
) -> None:
    """Switch, tax change, a gap without price, a meter gap and a bonus."""
    await setup(hass, hass_storage)
    result = await client.result("costs", year=2026)
    assert (result["year"], result["today"], result["current"]) == (
        2026,
        "2027-06-15",
        False,
    )
    assert result["currency"] == "CHF"
    assert result["first_year"] == 2025
    assert result["errors"] == []
    item = by_id(result)[POWER]
    assert (item["group"], item["unit"], item["meter"], item["income"]) == (
        "energy_water",
        "kWh",
        True,
        False,
    )
    months = item["months"]
    march, may, july, september, november = (months[i] for i in (2, 4, 6, 8, 10))
    # The switch on 2026-03-16 leaves no day without contract or price.
    assert {k: march[k] for k in ("days", "days_without_contract")} == {
        "days": 31,
        "days_without_contract": 0,
    }
    assert march["complete"] is True
    # Five days with a contract but without a price.
    assert september["days_without_price"] == 5
    assert september["days_without_contract"] == 0
    assert september["complete"] is False
    # Three days without meter rows; their consumption arrives on the 13th.
    assert november["days_without_meter"] == 3
    assert november["consumption"] == 300.0
    assert november["complete"] is False
    assert item["incomplete_months"] == item["total"]["incomplete_months"] == 2
    assert item["total"]["complete"] is False

    # July 2026: 7 %, 310 kWh at 0.25 and 12.00 a month.
    consumption_costs = gross("310", "0.25", "1.07")
    fixed = gross("12", "1.07")
    assert july["consumption"] == 310.0
    assert july["consumption_costs"] == float(consumption_costs)
    assert july["fixed"] == float(fixed)
    assert july["total"] == float(consumption_costs + fixed)
    assert july["projected"] is None
    assert july["expected_total"] == july["total"]
    # July 2025: 19 %, 310 kWh at 0.20 and 10.00 a month.
    before = gross("310", "0.20", "1.19") + gross("10", "1.19")
    assert july["previous"]["total"] == float(before)
    assert july["previous"]["complete"] is True
    assert july["delta"] == pytest.approx(float(consumption_costs + fixed - before))
    assert july["delta_percent"] == pytest.approx(
        float((consumption_costs + fixed - before) / before * 100)
    )
    assert july["comparison_complete"] is True

    # The bonus received in May is apart and only in the totals after it.
    assert may["bonuses"] == 25.0
    assert may["total_after_bonuses"] == pytest.approx(may["total"] - 25.0)
    assert item["total"]["bonuses"] == 25.0
    assert item["total"]["total_after_bonuses"] == pytest.approx(
        item["total"]["total"] - 25.0
    )
    assert item["bonuses_expected"] == []

    # Average price per unit over the complete months only.
    complete = [m for m in months if m["complete"]]
    assert item["average_unit_price"] == pytest.approx(
        sum(m["total"] for m in complete) / sum(m["consumption"] for m in complete)
    )

    # Without meter: no consumption, no meter days, complete by contract.
    gas_item = by_id(result)[GAS]
    assert gas_item["meter"] is False
    assert gas_item["average_unit_price"] is None
    assert gas_item["months"][0]["consumption"] is None
    assert gas_item["incomplete_months"] == 0

    # Internet began on 2025-06-01: the comparison of January is incomplete.
    january = by_id(result)[INTERNET]["months"][0]
    assert january["complete"] is True
    assert january["previous"]["complete"] is False
    assert january["previous"]["total"] == 0.0
    assert january["delta_percent"] is None
    assert january["comparison_complete"] is False


async def test_groups_income_and_household(
    hass: HomeAssistant, hass_storage: dict[str, Any], client: Client
) -> None:
    """Feed-in is income with its bonus; the household total is net of it."""
    await setup(hass, hass_storage)
    result = await client.result("costs", year=2026)
    services = by_id(result)
    feed = services[FEED_IN]
    assert feed["income"] is True
    august = feed["months"][7]
    assert august["total"] == float(gross("155", "0.08"))
    assert august["bonuses"] == 50.0
    assert august["total_after_bonuses"] == pytest.approx(august["total"] + 50.0)

    groups = {g["group"]: g for g in result["groups"]}
    assert [g["group"] for g in result["groups"]] == [
        "energy_water",
        "telecommunication",
        "insurance",
    ]
    energy = groups["energy_water"]
    assert energy["service_ids"] == [POWER, FEED_IN, GAS]
    assert energy["costs"]["service_ids"] == [POWER, GAS]
    assert energy["costs"]["total"]["total"] == pytest.approx(
        services[POWER]["total"]["total"] + services[GAS]["total"]["total"]
    )
    assert energy["costs"]["total"]["incomplete_months"] == 2
    assert energy["income"]["total"]["total"] == feed["total"]["total"]
    assert energy["income"]["total"]["total_after_bonuses"] == pytest.approx(
        feed["total"]["total"] + 50.0
    )
    assert groups["insurance"]["income"] is None
    assert groups["insurance"]["costs"]["total"]["total"] == 120.0
    assert groups["telecommunication"]["costs"]["months"][0]["total"] == float(
        gross("30", "1.19")
    )

    household = result["household"]
    costs = household["costs"]["total"]
    income = household["income"]["total"]
    cost_services = [s for s in services.values() if not s["income"]]
    assert costs["total"] == pytest.approx(
        sum(s["total"]["total"] for s in cost_services)
    )
    assert costs["bonuses"] == 25.0
    assert household["costs"]["incomplete_months"] == 2
    net = household["net"]
    assert net["total"] == pytest.approx(costs["total"] - income["total"])
    assert net["total_after_bonuses"] == pytest.approx(
        (costs["total"] - 25.0) - (income["total"] + 50.0)
    )
    assert net["previous"]["total"] == pytest.approx(
        costs["previous"]["total"] - income["previous"]["total"]
    )
    assert net["delta"] == pytest.approx(net["total"] - net["previous"]["total"])
    assert result["previous"]["year"] == 2025
    assert result["previous"]["net"] == net["previous"]
    assert result["previous"]["costs"]["total"] == costs["previous"]["total"]


async def test_first_year_has_no_previous(
    hass: HomeAssistant, hass_storage: dict[str, Any], client: Client
) -> None:
    """2025 is the first year: no previous values; missing days are marked."""
    await setup(hass, hass_storage)
    result = await client.result("costs", year=2025)
    assert result["previous"] is None
    item = by_id(result)[INTERNET]
    assert item["months"][0]["days_without_contract"] == 31
    assert item["months"][0]["complete"] is False
    assert item["incomplete_months"] == 5
    assert item["total"]["previous"] is None
    assert item["total"]["delta"] is None
    assert item["total"]["comparison_complete"] is False


# --- T-CAL-15: the current year (CAL-16, CAL-17) --------------------------------------


async def test_current_year_mid_year(
    hass: HomeAssistant, hass_storage: dict[str, Any], client: Client
) -> None:
    """Actual, mixed and projected months; expected bonus listed, not added."""
    await setup(hass, hass_storage)
    result = await client.result("costs", year=2027)
    assert result["current"] is True
    item = by_id(result)[POWER]
    kinds = [m["kind"] for m in item["months"]]
    assert kinds == ["actual"] * 5 + ["mixed"] + ["projected"] * 6
    june, july = item["months"][5], item["months"][6]
    # June: 14 actual days, 16 projected from the same days of 2026.
    assert june["days"] == 14
    assert june["consumption"] == 140.0
    assert june["projected"]["days"] == 16
    assert june["projected"]["consumption"] == 160.0
    assert june["projected"]["projection"] == "previous_year"
    assert june["projected"]["basis_days"] == {"previous_year": 16, "average": 0}
    # July: 310 kWh at 0.30 with 7 % and 12.00 a month, all projected.
    assert july["days"] == 0
    assert july["total"] == 0.0
    projected = gross("310", "0.30", "1.07") + gross("12", "1.07")
    assert july["projected"]["total"] == float(projected)
    assert july["expected_total"] == float(projected)
    assert july["complete"] is True
    previous_july = gross("310", "0.25", "1.07") + gross("12", "1.07")
    assert july["delta"] == pytest.approx(float(projected - previous_july))

    # The meter gap of November 2026 is filled with the average (CAL-13).
    november = item["months"][10]
    assert november["projected"]["projection"] == "average"
    assert november["projected"]["basis_days"] == {"previous_year": 27, "average": 3}
    total = item["total"]
    assert total["projected"]["projection"] == "average"
    assert total["projected"]["basis_days"] == {"previous_year": 197, "average": 3}
    assert total["expected_total"] == pytest.approx(
        total["total"] + total["projected"]["total"]
    )
    assert total["expected_total"] == pytest.approx(
        sum(m["expected_total"] for m in item["months"])
    )
    # The bonus expected in September is listed, not added (F-28).
    assert item["bonuses_expected"] == [
        {
            "bonus_id": uid(2, 4),
            "label": "Synthetic bonus 2",
            "amount": 40.0,
            "expected": "2027-09-30",
        }
    ]
    assert total["bonuses_expected"] == 40.0
    assert total["bonuses"] == 0.0
    assert total["expected_total_after_bonuses"] == total["expected_total"]
    # The annual comparison: expected against the previous year's total.
    assert total["delta"] == pytest.approx(
        total["expected_total"] - total["previous"]["total"]
    )
    assert total["comparison_complete"] is False  # 2026 is incomplete
    # The year to date against the same days of 2026.
    so_far = await compute(hass, POWER, "2026-01-01", "2026-06-14")
    ytd = total["year_to_date"]
    assert ytd["previous"]["total"] == so_far["total"]["gross"]
    assert ytd["previous"]["bonuses"] == 25.0
    assert ytd["delta"] == pytest.approx(total["total"] - so_far["total"]["gross"])
    assert ytd["comparison_complete"] is True
    # The months so far equal `compute_costs` up to yesterday.
    actual = await compute(hass, POWER, "2027-01-01", "2027-06-14")
    assert total["total"] == actual["total"]["gross"]

    # The household: expected bonuses summed, still not added.
    household = result["household"]
    assert household["costs"]["total"]["bonuses_expected"] == 40.0
    assert household["net"]["expected_total"] == pytest.approx(
        household["costs"]["total"]["expected_total"]
        - household["income"]["total"]["expected_total"]
    )


async def test_current_year_without_previous_data(
    hass: HomeAssistant, hass_storage: dict[str, Any], client: Client
) -> None:
    """Water: no 2026, 14 meter days: no projection, projected months incomplete."""
    await setup(hass, hass_storage)
    result = await client.result("costs", year=2027)
    item = by_id(result)[WATER]
    assert item["unit"] == "m³"
    july = item["months"][6]
    assert july["projected"]["projection"] == "unavailable"
    assert july["projected"]["consumption_costs"] is None
    assert july["projected"]["total"] == float(gross("8", "1.07"))
    assert july["complete"] is False
    assert item["months"][0]["days_without_meter"] == 31
    assert item["incomplete_months"] == 12
    total = item["total"]
    assert total["previous"] is None
    assert total["year_to_date"] is None
    assert total["delta"] is None
    assert total["comparison_complete"] is False
    assert item["months"][6]["previous"] is None


@pytest.mark.parametrize(
    ("moment", "kinds", "mixed_days"),
    [
        ("2027-01-01T12:00:00+00:00", ["mixed"] + ["projected"] * 11, 0),
        ("2027-01-10T12:00:00+00:00", ["mixed"] + ["projected"] * 11, 9),
        ("2027-12-20T12:00:00+00:00", ["actual"] * 11 + ["mixed"], 19),
    ],
)
async def test_current_year_on_other_days(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    client: Client,
    freezer: FrozenDateTimeFactory,
    moment: str,
    kinds: list[str],
    mixed_days: int,
) -> None:
    """January and December: kinds, the mixed month and the comparisons."""
    await setup(hass, hass_storage)
    freezer.move_to(moment)
    result = await client.result("costs", year=2027)
    today = date.fromisoformat(moment[:10])
    assert result["today"] == today.isoformat()
    item = by_id(result)[INSURANCE]
    assert [m["kind"] for m in item["months"]] == kinds
    mixed = next(m for m in item["months"] if m["kind"] == "mixed")
    assert mixed["days"] == mixed_days
    assert mixed["projected"]["projection"] == "fixed_only"
    total = item["total"]
    # 120.00 a year without tax: expected 120 whatever the day.
    assert total["expected_total"] == pytest.approx(120.0)
    if mixed_days == 0:
        assert total["year_to_date"] is None
    else:
        assert total["year_to_date"]["previous"]["total"] == pytest.approx(
            float(Fraction(120 * (today.timetuple().tm_yday - 1), 365))
        )
    power_item = by_id(result)[POWER]
    if today.month == 12:
        # The meter ends on 2027-06-14: later months are incomplete.
        assert power_item["months"][6]["days_without_meter"] == 31
        assert power_item["months"][6]["complete"] is False
        assert power_item["total"]["projected"]["projection"] == "previous_year"
    else:
        assert power_item["months"][1]["projected"]["projection"] == "previous_year"
        assert power_item["months"][0]["complete"] is True


def credited() -> dict[str, Any]:
    """Electricity without a meter: 12.00 a month, a grid-fee reduction of
    −5.00 a month (taxed) and an untaxed refund of −1.20 a month from 2026."""
    refund = {
        "kind": "other_fixed",
        "net": "-1.20",
        "basis": "per_month",
        "label": "Synthetic refund",
        "taxed": False,
    }
    return record(
        contract(
            8,
            "electricity_9",
            "2026-01-01",
            period(
                9,
                "2026-01-01",
                unit_price("0.3000"),
                fee("12.00"),
                {"kind": "grid_reduction", "net": "-5.00", "basis": "per_month"},
                refund,
            ),
        )
    )


async def test_negative_fixed_components_are_credits(
    hass: HomeAssistant, hass_storage: dict[str, Any], client: Client
) -> None:
    """`fixed` holds the positive fixed components, `credits` the negative
    ones without their sign; the totals still net them (F-104)."""
    await setup_household(
        hass, hass_storage, (subentry(8, "Synthetic credited"), credited())
    )
    sid = service_id(8)
    result = await client.result("costs", year=2027)
    item = by_id(result)[sid]
    fixed = gross("12", "1.19")
    credits = gross("5", "1.19") + Fraction("1.20")
    january = item["months"][0]
    assert january["kind"] == "actual"
    assert january["fixed"] == float(fixed)
    assert january["credits"] == float(credits)
    assert january["total"] == float(fixed - credits)
    assert january["previous"]["fixed"] == float(fixed)
    assert january["previous"]["credits"] == float(credits)
    # The projected part carries its credits apart, too.
    july = item["months"][6]
    assert july["kind"] == "projected"
    assert july["projected"]["fixed"] == pytest.approx(float(fixed))
    assert july["projected"]["credits"] == pytest.approx(float(credits))
    assert july["projected"]["total"] == pytest.approx(float(fixed - credits))
    total = item["total"]
    projected = total["projected"]
    assert total["total"] == pytest.approx(total["fixed"] - total["credits"])
    assert total["expected_total"] == pytest.approx(
        total["fixed"] + projected["fixed"] - total["credits"] - projected["credits"]
    )
    # The year at 12 months: (12.00 − 5.00) × 1.19 − 1.20 a month.
    assert total["expected_total"] == pytest.approx(float((fixed - credits) * 12))
    assert total["credits"] + projected["credits"] == pytest.approx(float(credits * 12))
    # A past year agrees with `compute_costs`, whose fixed costs net them.
    past = by_id(await client.result("costs", year=2026))[sid]["total"]
    year = await compute(hass, sid, "2026-01-01", "2026-12-31")
    net = sum(v["gross"] for v in year["fixed_costs"].values())
    assert past["fixed"] - past["credits"] == pytest.approx(net, abs=1e-9)
    assert past["total"] == year["total"]["gross"]
    # The household's aggregate carries them as well.
    household = result["household"]["costs"]["total"]
    assert household["credits"] == total["credits"]
    assert household["fixed"] == total["fixed"]


async def test_services_without_credits_send_zero(
    hass: HomeAssistant, hass_storage: dict[str, Any], client: Client
) -> None:
    """Without negative components `credits` is zero and `fixed` unchanged."""
    await setup(hass, hass_storage)
    result = await client.result("costs", year=2027)
    for item in result["services"]:
        assert item["total"]["credits"] == 0.0
        assert all(m["credits"] == 0.0 for m in item["months"])
        projected = item["total"]["projected"]
        assert projected is None or projected["credits"] == 0.0


# --- T-IFC-15: the command (IFC-19, SEC-09) -------------------------------------------


async def test_year_range(
    hass: HomeAssistant, hass_storage: dict[str, Any], client: Client
) -> None:
    """From the earliest contract year to the current year."""
    await setup(hass, hass_storage)
    for year in (2024, 2028):
        message = await client.call("costs", year=year)
        assert message["success"] is False
        assert message["error"]["code"] == "year_out_of_range"
        assert message["error"]["translation_key"] == "year_out_of_range"
        assert message["error"]["translation_placeholders"]["key"] == str(year)
    message = await client.call("costs", year="last")
    assert message["error"]["code"] == "invalid_format"
    result = await client.result("costs", year=2025, language="de")
    assert result["year"] == 2025


async def test_cache_and_its_invalidation(
    hass: HomeAssistant, hass_storage: dict[str, Any], client: Client
) -> None:
    """Past years come from the cache until the store or a meter changes."""
    entry = await setup(hass, hass_storage)
    runtime = entry.runtime_data
    with patch.object(
        queries,
        "async_daily_consumption",
        wraps=queries.async_daily_consumption,
    ) as reads:
        first = await client.result("costs", year=2026)
        # One read per meter service.
        assert reads.call_count == 3
        assert len(runtime.costs_cache) == 2  # 2026 and 2025
        again = await client.result("costs", year=2026)
        assert reads.call_count == 3
        assert again == first
        # The current year reads every time.
        await client.result("costs", year=2027)
        await client.result("costs", year=2027)
        assert reads.call_count == 9

        # The hourly rewrite from yesterday keeps the past years.
        await runtime.consumption_costs.async_hourly()
        await client.result("costs", year=2026)
        assert reads.call_count == 9

        # A store change: only the changed service is read again.
        service = await client.result("service", service_id=POWER)
        data = service["data"]
        data["contracts"][1]["price_periods"][1]["components"][1]["net"] = "13.00"
        saved = await client.result(
            "save", service_id=POWER, data=data, revision=service["revision"]
        )
        assert saved["saved"] is True
        changed = await client.result("costs", year=2026)
        assert reads.call_count == 10
        september = by_id(changed)[POWER]["months"][8]
        assert september["fixed"] > by_id(first)[POWER]["months"][8]["fixed"]

        # A time zone change rewrites every meter's statistic (ENE-08).
        await hass.config.async_update(time_zone="Europe/Zurich")
        await hass.async_block_till_done()
        await client.result("costs", year=2026)
        assert reads.call_count == 13


async def test_cache_drop_by_rewrite_on_new_year(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    client: Client,
    freezer: FrozenDateTimeFactory,
) -> None:
    """On 1 January the hourly rewrite of 31 December drops the past year."""
    freezer.move_to("2028-01-01T00:20:00+00:00")
    entry = await setup(hass, hass_storage)
    runtime = entry.runtime_data
    with patch.object(
        queries,
        "async_daily_consumption",
        wraps=queries.async_daily_consumption,
    ) as reads:
        await client.result("costs", year=2027)
        assert reads.call_count == 3
        await runtime.consumption_costs.async_hourly()
        await client.result("costs", year=2027)
        # Power, feed-in and water were rewritten from 2027-12-31.
        assert reads.call_count == 6


async def test_failed_services_listed_in_errors(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    client: Client,
    caplog: pytest.LogCaptureFixture,
) -> None:
    """An unreadable and a failing service are left out and listed (D-70)."""
    caplog.set_level(logging.DEBUG, logger=f"custom_components.{DOMAIN}")
    await add_meters(hass)
    # The internet record is malformed: its service cannot be read.
    broken = {"contracts": [{"supplier": "Synthetic supplier", "start": "2025-06-01"}]}
    await setup_household(
        hass,
        hass_storage,
        (meter_subentry(1), power()),
        (subentry(2, "Synthetic gas", "gas", "kWh"), gas()),
        (
            meter_subentry(
                3, "Synthetic feed-in", "electricity_feed_in", FEED_IN_METER
            ),
            feed_in(),
        ),
        (subentry(4, "Synthetic internet", "internet"), broken),
        (subentry(5, "Synthetic insurance", "insurance"), insurance()),
    )
    caplog.clear()
    year_base = overview.year_base

    def failing_for_gas(service, *args, **kwargs):
        """The computation of gas fails; the message carries an amount."""
        if service.service_id == GAS:
            raise CalculationError("synthetic failure at 12.34")
        return year_base(service, *args, **kwargs)

    with patch.object(overview, "year_base", failing_for_gas):
        result = await client.result("costs", year=2026)

    assert result["errors"] == [
        {"service_id": GAS, "name": "Synthetic gas", "code": "calculation_failed"},
        {"service_id": INTERNET, "name": "Synthetic internet", "code": "unreadable"},
    ]
    # The other services are still computed, the household without the two.
    services = by_id(result)
    assert set(services) == {POWER, FEED_IN, INSURANCE}
    for sid in (POWER, INSURANCE):
        year = await compute(hass, sid, "2026-01-01", "2026-12-31")
        assert services[sid]["total"]["total"] == year["total"]["gross"]
    groups = {g["group"]: g for g in result["groups"]}
    assert set(groups) == {"energy_water", "insurance"}
    assert groups["energy_water"]["service_ids"] == [POWER, FEED_IN]
    assert result["household"]["costs"]["total"]["total"] == pytest.approx(
        services[POWER]["total"]["total"] + services[INSURANCE]["total"]["total"]
    )

    # The logs name the failing service and the error class only (SEC-09).
    messages = [
        record.getMessage()
        for record in caplog.records
        if record.name.startswith(f"custom_components.{DOMAIN}")
    ]
    text = "\n".join(messages)
    assert f"No cost overview for service {GAS}: CalculationError" in text
    assert "2 errors" in text
    assert not re.search(r"\d\.\d", text)
    for value in ("Synthetic", "synthetic failure", "kWh"):
        assert value not in text


@pytest.mark.parametrize("error", [ArithmeticError, OverflowError, ValueError])
async def test_arithmetic_error_of_one_service_listed_in_errors(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    client: Client,
    caplog: pytest.LogCaptureFixture,
    error: type[Exception],
) -> None:
    """Any calculation error of one service leaves out only that service,
    as a `CalculationError` does (B-07)."""
    await setup(hass, hass_storage)
    caplog.clear()
    year_base = overview.year_base

    def failing_for_gas(service, *args, **kwargs):
        if service.service_id == GAS:
            raise error("synthetic failure at 12.34")
        return year_base(service, *args, **kwargs)

    with patch.object(overview, "year_base", failing_for_gas):
        result = await client.result("costs", year=2026)

    assert result["errors"] == [
        {"service_id": GAS, "name": "Synthetic gas", "code": "calculation_failed"}
    ]
    services = set(by_id(result))
    assert GAS not in services
    assert {POWER, FEED_IN, INSURANCE} <= services
    text = "\n".join(
        record.getMessage()
        for record in caplog.records
        if record.name.startswith(f"custom_components.{DOMAIN}")
    )
    assert f"No cost overview for service {GAS}: {error.__name__}" in text
    assert "synthetic failure" not in text


@pytest.mark.parametrize("error", [HomeAssistantError, RuntimeError])
async def test_unreadable_meter_listed_in_errors(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    client: Client,
    caplog: pytest.LogCaptureFixture,
    error: type[Exception],
) -> None:
    """A meter read that raises leaves out only its service (D-70)."""
    caplog.set_level(logging.DEBUG, logger=f"custom_components.{DOMAIN}")
    await setup(hass, hass_storage)
    caplog.clear()
    read = queries.async_daily_consumption

    async def failing_for_feed_in(hass, service, *args, **kwargs):
        """The feed-in meter cannot be read; the message carries a value."""
        if service.service_id == FEED_IN:
            raise error("synthetic read failure at 12.34 kWh")
        return await read(hass, service, *args, **kwargs)

    with patch.object(queries, "async_daily_consumption", failing_for_feed_in):
        failed = await client.result("costs", year=2026)
    messages = [
        record.getMessage()
        for record in caplog.records
        if record.name.startswith(f"custom_components.{DOMAIN}")
    ]
    # Read again without the fault: nothing of the failure was cached.
    normal = await client.result("costs", year=2026)

    assert failed["errors"] == [
        {"service_id": FEED_IN, "name": "Synthetic feed-in", "code": "meter_unreadable"}
    ]
    assert normal["errors"] == []
    # The other services, metered or not, are returned unchanged.
    services = by_id(failed)
    assert FEED_IN not in services
    assert services == {
        sid: item for sid, item in by_id(normal).items() if sid != FEED_IN
    }
    groups = {g["group"]: g["service_ids"] for g in failed["groups"]}
    assert groups == {
        g["group"]: [sid for sid in g["service_ids"] if sid != FEED_IN]
        for g in normal["groups"]
    }
    # Feed-in is income: the household's costs stay the same.
    assert failed["household"]["costs"] == normal["household"]["costs"]

    # The logs name the service and the error class only (SEC-09).
    text = "\n".join(messages)
    assert (
        f"No meter read for the cost overview of service {FEED_IN}: {error.__name__}"
        in text
    )
    assert "1 errors" in text
    assert not re.search(r"\d\.\d", text)
    for value in ("Synthetic", "synthetic read failure", "kWh"):
        assert value not in text


async def test_meter_read_cancellation_propagates(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """A cancelled meter read is not turned into an error entry."""
    entry = await setup(hass, hass_storage)

    async def cancelled(*args, **kwargs):
        raise asyncio.CancelledError

    with (
        patch.object(queries, "async_daily_consumption", cancelled),
        pytest.raises(asyncio.CancelledError),
    ):
        await queries.async_cost_overview(hass, entry.runtime_data, 2026)


def test_year_cache() -> None:
    """At most PAR-16 years, least recently used first; drops by year."""
    cache = YearCache(years=10)
    base = YearBase(2000, False, ())
    for year in range(2000, 2011):
        cache.put(year, "a", "r1", base)
    assert len(cache) == 10
    assert cache.get(2000, "a", "r1") is None
    assert cache.get(2001, "a", "r1") is base
    assert cache.get(2001, "a", "r2") is None
    cache.put(2011, "a", "r1", base)
    # 2001 was used, so 2002 went.
    assert cache.get(2001, "a", "r1") is base
    assert cache.get(2002, "a", "r1") is None
    cache.put(2005, "b", "r1", base)
    generation = cache.generation
    cache.drop("a", date(2010, 12, 31))
    assert cache.generation == generation + 1
    assert cache.get(2009, "a", "r1") is base
    assert cache.get(2010, "a", "r1") is None
    cache.drop()
    assert len(cache) == 0


async def test_logs_carry_no_amounts(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    client: Client,
    caplog: pytest.LogCaptureFixture,
) -> None:
    """With debug on, the command logs the year and counts only (SEC-09)."""
    caplog.set_level(logging.DEBUG, logger=f"custom_components.{DOMAIN}")
    await setup(hass, hass_storage)
    caplog.clear()
    await client.result("costs", year=2026)
    await client.result("costs", year=2026)
    await client.result("costs", year=2027)
    await client.call("costs", year=2024)
    messages = [
        record.getMessage()
        for record in caplog.records
        if record.name.startswith(f"custom_components.{DOMAIN}")
    ]
    text = "\n".join(messages)
    assert "Cost overview of 2026" in text
    assert "Cost overview of 2024 rejected" in text
    assert not re.search(r"\d\.\d", text)
    for value in ("Synthetic power", "Synthetic bonus", "kWh"):
        assert value not in text
