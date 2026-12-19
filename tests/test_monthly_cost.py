"""Monthly cost of a service (T-CAL-22, T-IFC-21).

CAL-27 through the overview command (IFC-14); it replaces the offer tests
of CAL-19 and CAL-20 (D-159). Every name, price, meter and amount is
synthetic; expected amounts are computed by hand in the docstrings. Local
time is UTC, today 2027-06-15, so the 365 days run from 2027-06-15 through
2028-06-13. A fee per month is prorated by the days of its month (CAL-03):
the window holds 11 whole months and 16/30 + 13/30 of a June, 11 + 29/30
months in all.
"""

from __future__ import annotations

from collections.abc import Callable
from datetime import date, timedelta
from fractions import Fraction
from typing import Any
from unittest.mock import patch

import pytest
from homeassistant.core import HomeAssistant

from custom_components.household_contracts.core.model.entities import Service
from custom_components.household_contracts.core.projection import monthly_cost
from custom_components.household_contracts.infra.runtime import (
    runtime as runtime_module,
)

from .builders.days import approx, day_rows, power_record, untaxed
from .builders.household import contract, fee, period, record, setup_household, subentry
from .builders.meters import FEED_IN_METER, POWER_METER, add_meter, meter_subentry
from .builders.store import service_id
from .builders.websocket import Client

pytestmark = pytest.mark.usefixtures("recorder_mock")

# 11 + 29/30 months of a fee per month (see the module docstring).
MONTHS = 11 + 29 / 30


@pytest.fixture(autouse=True)
def local_time(utc_zone: Any) -> None:
    """UTC at noon of 2027-06-15, before any hub setup."""


def ten_a_day(day: date) -> float:
    """10 kWh a day; 6 on 2027-02-28 and 14 on 2027-03-01 (mean 10)."""
    return {date(2027, 2, 28): 6.0, date(2027, 3, 1): 14.0}.get(day, 10.0)


async def overview(client: Client) -> dict[str, dict[str, Any]]:
    """The overview's services by name."""
    result = await client.result("overview")
    return {item["name"]: item for item in result["services"]}


async def power_household(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    value: Callable[[date], float | None] = ten_a_day,
) -> None:
    """The power service of `power_record` with its meter up to yesterday."""
    await add_meter(hass, POWER_METER, day_rows("2026-06-01", "2027-06-14", value))
    await setup_household(hass, hass_storage, (meter_subentry(1), power_record()))


# Power (`power_record`): 0.25 net per kWh until 2027-09-30, 0.30 from the
# stored future period of 2027-10-01, 10 net a month, 19 %. The 108 days to
# 2027-09-30 use 1080 kWh × 0.2975 = 321.30; the 257 days from 2027-10-01
# use 2570 kWh × 0.357 = 917.49 (2028-02-28 takes 6, 2028-03-01 takes 14
# and 2028-02-29 their mean). The fee is 11.90 × (11 + 29/30) = 142.40333.
POWER_FIXED = 11.9 * MONTHS
POWER_TOTAL = 321.3 + 917.49 + POWER_FIXED


# --- T-CAL-22: monthly cost -----------------------------------------------------------


async def test_meter_profile_of_the_previous_year_and_a_future_period(
    hass: HomeAssistant, hass_storage: dict[str, Any], client: Client
) -> None:
    """Every day has its counterpart: `previous_year`, 3650 kWh, and the
    stored period of 2027-10-01 is used from its day."""
    await power_household(hass, hass_storage)
    item = (await overview(client))["Synthetic power"]
    assert item["monthly_cost"] == {
        "amount": approx(POWER_TOTAL / 12),
        "basis": "previous_year",
        "consumption_per_year": approx(3650),
        "unit": "kWh",
        "incomplete": False,
        "income": False,
    }


async def test_counterparts_without_meter_data_take_the_average(
    hass: HomeAssistant, hass_storage: dict[str, Any], client: Client
) -> None:
    """No rows 2026-08-01 to 2026-08-10: those ten days take the average of
    the 355 days with data, 10 kWh, so the amount stays; the basis is the
    weaker `average`."""

    def with_gap(day: date) -> float | None:
        if date(2026, 8, 1) <= day <= date(2026, 8, 10):
            return None
        return ten_a_day(day)

    await power_household(hass, hass_storage, with_gap)
    cost = (await overview(client))["Synthetic power"]["monthly_cost"]
    assert cost["basis"] == "average"
    assert cost["consumption_per_year"] == approx(3650)
    assert cost["amount"] == approx(POWER_TOTAL / 12)


async def test_fewer_than_30_meter_days_give_fixed_costs_only(
    hass: HomeAssistant, hass_storage: dict[str, Any], client: Client
) -> None:
    """20 days of meter data: no counterpart and no average, so the cost is
    the fixed costs only."""
    await add_meter(
        hass, POWER_METER, day_rows("2027-05-26", "2027-06-14", lambda _: 10.0)
    )
    await setup_household(hass, hass_storage, (meter_subentry(1), power_record()))
    cost = (await overview(client))["Synthetic power"]["monthly_cost"]
    assert cost["basis"] == "fixed_only"
    assert cost["consumption_per_year"] is None
    assert cost["amount"] == approx(POWER_FIXED / 12)
    assert cost["incomplete"] is False


async def test_without_a_meter(
    hass: HomeAssistant, hass_storage: dict[str, Any], client: Client
) -> None:
    """Without a meter: `fixed_only`, the fee 142.40333 a year."""
    await setup_household(hass, hass_storage, (subentry(1), power_record()))
    assert (await overview(client))["Synthetic power"]["monthly_cost"] == {
        "amount": approx(POWER_FIXED / 12),
        "basis": "fixed_only",
        "consumption_per_year": None,
        "unit": "kWh",
        "incomplete": False,
        "income": False,
    }


async def test_internet_with_a_tax_change(
    hass: HomeAssistant, hass_storage: dict[str, Any], client: Client
) -> None:
    """25 net a month at 19 % until 2027-12-31 and 7 % from 2028-01-01:
    29.75 × (6 + 16/30) + 26.75 × (5 + 13/30) = 339.70833 a year."""
    internet = record(
        contract(6, "internet_1", "2026-01-01", period(6, "2026-01-01", fee("25"))),
        taxes=(("2000-01-01", "19"), ("2028-01-01", "7")),
    )
    await setup_household(
        hass, hass_storage, (subentry(6, "Synthetic internet", "internet"), internet)
    )
    yearly = 29.75 * (6 + 16 / 30) + 26.75 * (5 + 13 / 30)
    assert (await overview(client))["Synthetic internet"]["monthly_cost"] == {
        "amount": approx(yearly / 12),
        "basis": "fixed_only",
        "consumption_per_year": None,
        "unit": None,
        "incomplete": False,
        "income": False,
    }


async def test_feed_in_is_income(
    hass: HomeAssistant, hass_storage: dict[str, Any], client: Client
) -> None:
    """5 kWh a day at 0.08 untaxed: 1825 × 0.08 = 146 a year, received."""
    await add_meter(
        hass, FEED_IN_METER, day_rows("2026-06-01", "2027-06-14", lambda _: 5.0)
    )
    feed_in = record(
        contract(
            3,
            "electricity_feed_in_1",
            "2026-01-01",
            period(3, "2026-01-01", untaxed("unit_price", "0.08", "per_unit")),
        ),
        taxes=(("2000-01-01", "0"),),
    )
    await setup_household(
        hass,
        hass_storage,
        (
            meter_subentry(
                3, "Synthetic feed-in", "electricity_feed_in", FEED_IN_METER
            ),
            feed_in,
        ),
    )
    assert (await overview(client))["Synthetic feed-in"]["monthly_cost"] == {
        "amount": approx(146 / 12),
        "basis": "previous_year",
        "consumption_per_year": approx(1825),
        "unit": "kWh",
        "incomplete": False,
        "income": True,
    }


async def test_contract_ending_in_three_months_is_continued(
    hass: HomeAssistant, hass_storage: dict[str, Any], client: Client
) -> None:
    """An insurance ending 2027-09-14 with 10 a month and a stored period of
    12 from 2027-08-01; its successor from 2027-09-15 costs 20 and is not
    used. 10 × (16/30 + 1) + 12 × (10 + 13/30) = 140.53333 a year."""
    insurance = record(
        contract(
            7,
            "insurance_1",
            "2026-01-01",
            period(7, "2026-01-01", untaxed("base_fee", "10")),
            period(8, "2027-08-01", untaxed("base_fee", "12")),
            end="2027-09-14",
        ),
        contract(
            9,
            "insurance_2",
            "2027-09-15",
            period(9, "2027-09-15", untaxed("base_fee", "20")),
        ),
    )
    await setup_household(
        hass, hass_storage, (subentry(7, "Synthetic cover", "insurance"), insurance)
    )
    yearly = 10 * (16 / 30 + 1) + 12 * (10 + 13 / 30)
    cost = (await overview(client))["Synthetic cover"]["monthly_cost"]
    assert cost["amount"] == approx(yearly / 12)
    assert cost["basis"] == "fixed_only"
    assert cost["incomplete"] is False


def test_day_without_a_price_is_counted_and_marks_incomplete() -> None:
    """A period without a unit price from 2027-10-01 prices no consumption
    for its 257 days: they cost nothing beyond the fee and mark the result
    incomplete. 108 × 10 × 0.2975 + 11.90 × (11 + 29/30)."""
    data = power_record()
    data["contracts"][0]["price_periods"][1]["components"] = [fee("10.00")]
    service = Service.from_parts(
        {
            "service_id": service_id(1),
            "name": "Synthetic power",
            "category": "electricity",
        },
        data,
    )
    meter_days = {
        date(2026, 6, 1) + timedelta(days=n): Fraction(10) for n in range(379)
    }
    cost = monthly_cost(service, date(2027, 6, 15), meter_days)
    assert cost is not None
    assert cost.days_without_price == 257
    assert cost.record()["incomplete"] is True
    assert float(cost.amount) == approx((321.3 + POWER_FIXED) / 12)


# --- T-IFC-21: the overview command ---------------------------------------------------


async def test_overview_reads_the_cached_monthly_cost(
    hass: HomeAssistant, hass_storage: dict[str, Any], client: Client
) -> None:
    """Two services, one without a contract: `monthly_cost` present, or
    null. The meter is read once a day by the recomputation, never by the
    command."""
    await add_meter(hass, POWER_METER, day_rows("2026-06-01", "2027-06-14", ten_a_day))
    reads = 0
    original = runtime_module.async_daily_consumption

    async def counted(*args: Any) -> Any:
        nonlocal reads
        reads += 1
        return await original(*args)

    with patch.object(runtime_module, "async_daily_consumption", counted):
        entry = await setup_household(
            hass,
            hass_storage,
            (meter_subentry(1), power_record()),
            (subentry(8, "Synthetic mobile", "mobile"), record()),
        )
        assert reads == 1
        services = await overview(client)
        await overview(client)
        await entry.runtime_data.async_recompute()
        await overview(client)
    assert reads == 1
    assert services["Synthetic mobile"]["monthly_cost"] is None
    assert services["Synthetic power"]["monthly_cost"]["amount"] == approx(
        POWER_TOTAL / 12
    )
