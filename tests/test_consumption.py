"""Consumption per hour and its costs (T-CAL-06: CAL-08, CAL-09; DAT-13 checks).

Meters are synthetic external statistics; every expected value is computed by
hand. Local time is Europe/Berlin: summer time begins on 2027-03-28 (23
hours) and ends on 2027-10-31 (25 hours).
"""

from __future__ import annotations

from datetime import date
from decimal import Decimal
from fractions import Fraction
from typing import Any

import pytest
from homeassistant.core import HomeAssistant

from custom_components.household_contracts.core import constants as c
from custom_components.household_contracts.core.categories import meter_unit
from custom_components.household_contracts.core.consumption import (
    MeterHour,
    daily_totals,
    first_price_change,
    price_segments,
)
from custom_components.household_contracts.core.errors import (
    ERR_METER_NO_SUM,
    ERR_METER_UNIT_CLASS,
    ERR_METER_UNKNOWN,
)
from custom_components.household_contracts.core.model.entities import Component
from custom_components.household_contracts.infra.recorder.meter import (
    Meter,
    async_daily_consumption,
    async_first_meter_day,
    async_meter_problem,
    async_read_hours,
    service_meter,
)
from custom_components.household_contracts.infra.recorder.meter import (
    price_meter_hours as price_hours,
)
from custom_components.household_contracts.infra.recorder.time import first_hour_of

from .builders.meters import (
    GAS_METER,
    NO_SUM_METER,
    POWER_METER,
    POWER_METER_WH,
    add_meter,
    hourly,
    utc,
)
from .builders.model import comp, contract, d, period, service

pytestmark = pytest.mark.usefixtures("recorder_mock")

KWH = Meter(POWER_METER, "energy", "kWh")
WH = Meter(POWER_METER_WH, "energy", "kWh")
GAS = Meter(GAS_METER, "volume", "m³")


@pytest.fixture(autouse=True)
async def berlin(recorder_mock: Any, hass: HomeAssistant) -> None:
    """Local time zone Europe/Berlin."""
    await hass.config.async_set_time_zone("Europe/Berlin")


def untaxed(net: str) -> Component:
    """A unit price without tax."""
    return comp(c.KIND_UNIT_PRICE, net, c.BASIS_PER_UNIT, taxed=False)


def spring_power():
    """Electricity from 2027-03-28: 0.30 per kWh, 0.40 from 2027-03-29.

    2027-03-27 has no contract, so it has no price.
    """
    return service(
        c.CATEGORY_ELECTRICITY,
        contract(
            start="2027-03-28",
            periods=[
                period("2027-03-28", untaxed("0.30")),
                period("2027-03-29", untaxed("0.40")),
            ],
        ),
    )


# Hourly changes in kWh from 2027-03-27 21:00 UTC (22:00 local): 2 hours on
# 03-27, the 23 hours of 03-28 with a correction of -0.5 kWh at 04:00 local,
# and one hour on 03-29. An earlier row (sum 100) precedes them.
SPRING = [1.0] * 2 + [1.0] * 5 + [-0.5] + [1.0] * 17 + [2.0]


async def add_spring_meters(hass: HomeAssistant) -> None:
    """The same consumption counted in kWh and in Wh."""
    rows = [(utc("2027-03-26T10:00"), 100.0)]
    rows += hourly(utc("2027-03-27T21:00"), SPRING, before=100.0)
    await add_meter(hass, POWER_METER, rows)
    await add_meter(
        hass, POWER_METER_WH, [(start, total * 1000) for start, total in rows], "Wh"
    )


@pytest.mark.parametrize("meter", [KWH, WH], ids=["kWh", "Wh"])
async def test_spring_day_and_price_change(hass: HomeAssistant, meter: Meter) -> None:
    """23-hour day, price change at local midnight, no price, negative change."""
    await add_spring_meters(hass)
    days = await async_daily_consumption(
        hass, spring_power(), meter, d("2027-03-27"), d("2027-03-29")
    )
    assert sorted(days) == [d("2027-03-27"), d("2027-03-28"), d("2027-03-29")]

    no_price = days[d("2027-03-27")]
    assert (no_price.hours, no_price.consumption) == (2, Fraction(2))
    assert no_price.cost == 0
    assert not no_price.priced

    summer = days[d("2027-03-28")]
    assert summer.hours == 23
    assert summer.consumption == Fraction(43, 2)  # 22 × 1 − 0.5
    assert summer.cost == Fraction(43, 2) * Fraction("0.30")
    assert summer.net == summer.cost

    changed = days[d("2027-03-29")]
    assert (changed.hours, changed.consumption) == (1, Fraction(2))
    assert changed.cost == Fraction("0.80")


async def test_hours_start_on_meter_rows(hass: HomeAssistant) -> None:
    """Each meter row is an hour; the first change follows the earlier sum."""
    await add_spring_meters(hass)
    hours = await async_read_hours(
        hass, KWH, utc("2027-03-27T21:00"), utc("2027-03-28T01:00")
    )
    assert hours == [
        MeterHour(utc("2027-03-27T21:00"), Fraction(1)),
        MeterHour(utc("2027-03-27T22:00"), Fraction(1)),
        MeterHour(utc("2027-03-27T23:00"), Fraction(1)),
        MeterHour(utc("2027-03-28T00:00"), Fraction(1)),
    ]
    priced = price_hours(spring_power(), hours)
    # 22:00 UTC is 23:00 on 03-27 (no price); 23:00 UTC is midnight of 03-28.
    assert [h.day for h in priced] == [d("2027-03-27")] * 2 + [d("2027-03-28")] * 2
    assert [h.cost for h in priced] == [0, 0, Fraction("0.30"), Fraction("0.30")]
    assert [h.price is None for h in priced] == [True, True, False, False]


async def test_autumn_day_with_gas_factor_change(hass: HomeAssistant) -> None:
    """25-hour day; the m³ price follows the conversion factor of the day."""
    gas = service(
        c.CATEGORY_GAS,
        contract(start="2027-10-01", periods=[period("2027-10-01", untaxed("0.10"))]),
        gas_unit=c.GAS_UNIT_M3,
        conversions=(("2027-10-01", "10", "1"), ("2027-10-31", "11", "1")),
    )
    # 0.5 m³ an hour from 23:00 local on 10-30 through 00:00 local on 11-01.
    await add_meter(
        hass, GAS_METER, hourly(utc("2027-10-30T21:00"), [0.5] * 27), "m³", "volume"
    )
    days = await async_daily_consumption(
        hass, gas, GAS, d("2027-10-30"), d("2027-11-01")
    )
    assert {day: (v.hours, v.consumption, v.cost) for day, v in days.items()} == {
        d("2027-10-30"): (1, Fraction(1, 2), Fraction(1, 2)),  # 0.5 × 0.10 × 10
        d("2027-10-31"): (25, Fraction(25, 2), Fraction("13.75")),  # × 1.10
        d("2027-11-01"): (1, Fraction(1, 2), Fraction("0.55")),
    }


async def test_volume_meter_in_litres(hass: HomeAssistant) -> None:
    """A volume meter in L is read in m³."""
    await add_meter(
        hass, GAS_METER, hourly(utc("2027-10-30T21:00"), [500.0, 250.0]), "L", "volume"
    )
    hours = await async_read_hours(hass, GAS, utc("2027-10-30T00:00"), None)
    assert [h.consumption for h in hours] == [Fraction(1, 2), Fraction(1, 4)]


def test_daily_totals_tax_and_net() -> None:
    """Net and gross per day from a taxed unit price."""
    power = service(
        c.CATEGORY_ELECTRICITY,
        contract(start="2027-01-01", periods=[period("2027-01-01", comp())]),
    )
    hours = [
        MeterHour(utc("2027-01-05T10:00"), Fraction(2)),
        MeterHour(utc("2027-01-05T11:00"), Fraction(3)),
    ]
    totals = daily_totals(price_hours(power, hours))
    day = totals[d("2027-01-05")]
    unit_net = Fraction(power.contracts[0].price_periods[0].components[0].net)
    assert day.net == 5 * unit_net
    assert day.cost == 5 * unit_net * Fraction(119, 100)
    assert day.price is not None
    assert day.price.tax_rate == Decimal("19")


def test_first_hour_of_a_day(hass: HomeAssistant) -> None:
    """Local midnight in UTC, rounded up to the full hour."""
    assert first_hour_of(d("2027-03-28")) == utc("2027-03-27T23:00")
    assert first_hour_of(d("2027-03-29")) == utc("2027-03-28T22:00")


def test_price_segments_and_first_change() -> None:
    """Segments change at periods; the first differing day is found."""
    old = spring_power()
    segments = price_segments(old, d("2027-03-28"), d("2027-04-30"))
    assert segments == (
        (d("2027-03-28"), Fraction("0.30")),
        (d("2027-03-29"), Fraction("0.40")),
    )
    new = spring_power()
    new.contracts[0].price_periods[1].components[0].net = Decimal("0.45")
    changed = price_segments(new, d("2027-03-28"), d("2027-04-30"))
    assert first_price_change(segments, changed, d("2027-04-30")) == d("2027-03-29")
    assert first_price_change(segments, segments, d("2027-04-30")) is None
    assert first_price_change(segments, changed, d("2027-03-28")) is None
    ended = spring_power()
    ended.contracts[0].end = d("2027-04-10")
    gone = price_segments(ended, d("2027-03-28"), d("2027-04-30"))
    assert gone[-1] == (d("2027-04-11"), None)
    assert first_price_change(segments, gone, d("2027-04-30")) == d("2027-04-11")


def test_meter_units_by_category() -> None:
    """Unit class and unit per category (DAT-13)."""
    assert meter_unit("electricity", None) == ("energy", "kWh")
    assert meter_unit("electricity_feed_in", None) == ("energy", "kWh")
    assert meter_unit("gas", "kWh") == ("energy", "kWh")
    assert meter_unit("gas", "m³") == ("volume", "m³")
    assert meter_unit("water", None) == ("volume", "m³")
    for category in ("heat", "internet", "mobile", "insurance", "other"):
        assert meter_unit(category, None) is None
    assert service_meter({"category": "water", "meter": GAS_METER}) == Meter(
        GAS_METER, "volume", "m³"
    )
    assert service_meter({"category": "internet", "meter": GAS_METER}) is None
    assert service_meter({"category": "water"}) is None


async def test_meter_checks(hass: HomeAssistant) -> None:
    """Unknown, without sum, wrong unit class; a unit without class (DAT-13)."""
    await add_meter(hass, POWER_METER, hourly(utc("2027-01-01T00:00"), [1.0]))
    await add_meter(
        hass, NO_SUM_METER, [(utc("2027-01-01T00:00"), 20.0)], "°C", None, has_sum=False
    )
    # A meter written before unit classes: the class follows the unit.
    await add_meter(hass, GAS_METER, hourly(utc("2027-01-01T00:00"), [1.0]), "m³", None)

    assert await async_meter_problem(hass, POWER_METER, "energy") is None
    unknown = await async_meter_problem(hass, "test:unknown", "energy")
    assert unknown == ERR_METER_UNKNOWN
    assert await async_meter_problem(hass, NO_SUM_METER, "energy") == ERR_METER_NO_SUM
    assert await async_meter_problem(hass, POWER_METER, "volume") == (
        ERR_METER_UNIT_CLASS
    )
    assert await async_meter_problem(hass, GAS_METER, "volume") is None
    assert await async_meter_problem(hass, GAS_METER, "energy") == ERR_METER_UNIT_CLASS


async def test_first_meter_day(hass: HomeAssistant) -> None:
    """The local date of the first row; None without rows (CFG-06)."""
    await add_meter(
        hass,
        POWER_METER,
        hourly(utc("2026-11-30T23:00"), [1.0, 1.0])
        + hourly(utc("2027-02-01T00:00"), [1.0], before=2.0),
    )
    assert await async_first_meter_day(hass, POWER_METER) == date(2026, 12, 1)
    assert await async_first_meter_day(hass, "test:unknown") is None
