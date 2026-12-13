"""Price entities in the Energy dashboard (T-ENE-01, place P).

ENE-01, GRD-01. The price entities are selected as the prices of grid import,
grid export, gas in m³ and in kWh, and water; the Energy validation reports
nothing about them except a non-numeric state during a gap, and the Energy
cost sensor prices meter changes with the price in force, gap consumption
with the next price, also across a restart. All data is synthetic.
"""

from __future__ import annotations

from typing import Any

import pytest
from freezegun.api import FrozenDateTimeFactory
from homeassistant.components.energy.data import async_get_manager
from homeassistant.components.energy.validate import async_validate
from homeassistant.core import HomeAssistant, State
from homeassistant.setup import async_setup_component
from pytest_homeassistant.common import mock_restore_cache_with_extra_data

from .conftest import CURRENCY
from .household import (
    NOON,
    contract,
    period,
    record,
    setup_household,
    subentry,
    unit,
)
from .test_runtime import advance_to

pytestmark = pytest.mark.usefixtures("recorder_mock")

IMPORT_PRICE = "sensor.synthetic_power_price"
EXPORT_PRICE = "sensor.synthetic_feed_in_price"
GAS_M3_PRICE = "sensor.synthetic_gas_m3_price"
GAS_KWH_PRICE = "sensor.synthetic_gas_kwh_price"
WATER_PRICE = "sensor.synthetic_water_price"
PRICES = (IMPORT_PRICE, EXPORT_PRICE, GAS_M3_PRICE, GAS_KWH_PRICE, WATER_PRICE)


@pytest.fixture(autouse=True)
async def berlin(
    recorder_mock: Any, hass: HomeAssistant, freezer: FrozenDateTimeFactory
) -> None:
    """Local time zone Europe/Berlin, the household currency, synthetic today."""
    await hass.config.async_set_time_zone("Europe/Berlin")
    await hass.config.async_update(currency=CURRENCY)
    freezer.move_to(NOON)


def meter(hass: HomeAssistant, entity_id: str, value: float, unit_: str) -> None:
    """Set a meter state as a utility meter would."""
    device_class = "energy" if unit_ == "kWh" else "gas"
    if entity_id == "sensor.water_meter":
        device_class = "water"
    hass.states.async_set(
        entity_id,
        str(value),
        {
            "device_class": device_class,
            "state_class": "total_increasing",
            "unit_of_measurement": unit_,
        },
    )


def simple(number: int, category: str, net: str) -> dict[str, Any]:
    """One open-ended contract from 2027-01-01."""
    return record(
        contract(
            number,
            f"{category}_{number}",
            "2027-01-01",
            period(number, "2027-01-01", unit(net)),
        ),
        conversions=(("2000-01-01", "11.0", "0.95"),),
    )


async def setup_energy(
    hass: HomeAssistant, hass_storage: dict[str, Any], grid_import: float = 100
) -> None:
    """A household whose electricity has a one-day gap, and the Energy prefs."""
    power = record(
        contract(
            1,
            "electricity_1",
            "2027-01-01",
            period(1, "2027-01-01", unit("0.2500")),
            end="2027-06-30",
        ),
        contract(
            2,
            "electricity_2",
            "2027-07-02",
            period(2, "2027-07-02", unit("0.3000")),
        ),
    )
    await setup_household(
        hass,
        hass_storage,
        (subentry(1, "Synthetic power"), power),
        (
            subentry(2, "Synthetic feed-in", "electricity_feed_in"),
            simple(2, "x", "0.08"),
        ),
        (subentry(3, "Synthetic gas m3", "gas", "m³"), simple(3, "gas", "0.1000")),
        (subentry(4, "Synthetic gas kWh", "gas", "kWh"), simple(4, "gas", "0.1000")),
        (subentry(5, "Synthetic water", "water"), simple(5, "water", "2.0000")),
    )
    for entity_id in PRICES:
        assert hass.states.get(entity_id) is not None, entity_id
    meter(hass, "sensor.grid_import", grid_import, "kWh")
    meter(hass, "sensor.grid_export", 50, "kWh")
    meter(hass, "sensor.gas_m3", 10, "m³")
    meter(hass, "sensor.gas_kwh", 1000, "kWh")
    meter(hass, "sensor.water_meter", 5, "m³")
    assert await async_setup_component(hass, "energy", {})
    manager = await async_get_manager(hass)
    await manager.async_update(
        {
            "energy_sources": [
                {
                    "type": "grid",
                    "stat_energy_from": "sensor.grid_import",
                    "stat_energy_to": "sensor.grid_export",
                    "stat_cost": None,
                    "entity_energy_price": IMPORT_PRICE,
                    "number_energy_price": None,
                    "stat_compensation": None,
                    "entity_energy_price_export": EXPORT_PRICE,
                    "number_energy_price_export": None,
                },
                {
                    "type": "gas",
                    "stat_energy_from": "sensor.gas_m3",
                    "stat_cost": None,
                    "entity_energy_price": GAS_M3_PRICE,
                    "number_energy_price": None,
                },
                {
                    "type": "gas",
                    "stat_energy_from": "sensor.gas_kwh",
                    "stat_cost": None,
                    "entity_energy_price": GAS_KWH_PRICE,
                    "number_energy_price": None,
                },
                {
                    "type": "water",
                    "stat_energy_from": "sensor.water_meter",
                    "stat_cost": None,
                    "entity_energy_price": WATER_PRICE,
                    "number_energy_price": None,
                },
            ],
        }
    )
    await hass.async_block_till_done()


async def price_issues(hass: HomeAssistant) -> list[tuple[str, str]]:
    """Energy validation issues that concern the price entities."""
    result = (await async_validate(hass)).as_dict()
    return [
        (issue["type"], entity_id)
        for source in result["energy_sources"]
        for issue in source
        for entity_id, _value in issue["affected_entities"]
        if entity_id in PRICES
    ]


async def test_energy_validation_and_cost_sensor(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    freezer: FrozenDateTimeFactory,
) -> None:
    """No issue except non-numeric in the gap; gap consumption at the next price."""
    await setup_energy(hass, hass_storage)
    assert await price_issues(hass) == []
    cost = "sensor.grid_import_cost"

    meter(hass, "sensor.grid_import", 110, "kWh")
    await hass.async_block_till_done()
    assert float(hass.states.get(cost).state) == pytest.approx(10 * 0.2975)
    assert hass.states.get(cost).attributes["unit_of_measurement"] == CURRENCY

    meter(hass, "sensor.gas_m3", 12, "m³")
    await hass.async_block_till_done()
    assert float(hass.states.get("sensor.gas_m3_cost").state) == pytest.approx(
        2 * 0.1 * 1.19 * 10.45
    )

    await advance_to(hass, freezer, "2027-07-01 00:00:01+02:00")
    assert hass.states.get(IMPORT_PRICE).state == "unknown"
    assert await price_issues(hass) == [("entity_state_non_numeric", IMPORT_PRICE)]
    meter(hass, "sensor.grid_import", 115, "kWh")
    await hass.async_block_till_done()
    assert float(hass.states.get(cost).state) == pytest.approx(10 * 0.2975)

    await advance_to(hass, freezer, "2027-07-02 00:00:01+02:00")
    assert await price_issues(hass) == []
    meter(hass, "sensor.grid_import", 120, "kWh")
    await hass.async_block_till_done()
    assert float(hass.states.get(cost).state) == pytest.approx(10 * 0.2975 + 10 * 0.357)


def restore_cost(cost: float, last_reading: float) -> list[tuple[State, dict]]:
    """The restore data a stopped Home Assistant left for the cost sensor."""
    return [
        (
            State("sensor.grid_import_cost", str(cost)),
            {
                "native_value": cost,
                "native_unit_of_measurement": CURRENCY,
                "last_energy_sensor_state": State(
                    "sensor.grid_import",
                    str(last_reading),
                    {
                        "device_class": "energy",
                        "state_class": "total_increasing",
                        "unit_of_measurement": "kWh",
                    },
                ).as_dict(),
            },
        )
    ]


@pytest.mark.parametrize(
    ("moment", "price_after_start"),
    [
        ("2027-07-02 12:00:00+02:00", 0.357),
        ("2027-07-01 12:00:00+02:00", None),
    ],
)
async def test_cost_sensor_across_a_restart(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    freezer: FrozenDateTimeFactory,
    moment: str,
    price_after_start: float | None,
) -> None:
    """Downtime consumption is priced with the first price after the start.

    Home Assistant stopped with the last priced reading 110 kWh and starts
    with 130 kWh, either after the gap or inside it (price unknown).
    """
    freezer.move_to(moment)
    mock_restore_cache_with_extra_data(hass, restore_cost(2.975, 110))
    await setup_energy(hass, hass_storage, grid_import=130)
    cost = "sensor.grid_import_cost"

    if price_after_start is None:
        assert hass.states.get(IMPORT_PRICE).state == "unknown"
        assert float(hass.states.get(cost).state) == 0
        meter(hass, "sensor.grid_import", 135, "kWh")
        await hass.async_block_till_done()
        assert float(hass.states.get(cost).state) == 0
        await advance_to(hass, freezer, "2027-07-02 00:00:01+02:00")
        meter(hass, "sensor.grid_import", 140, "kWh")
        await hass.async_block_till_done()
        # Everything since the last priced reading at the next price.
        assert float(hass.states.get(cost).state) == pytest.approx(30 * 0.357)
        return

    # A new cycle from the last priced reading, priced at today's price.
    assert float(hass.states.get(cost).state) == pytest.approx(20 * 0.357)
    meter(hass, "sensor.grid_import", 140, "kWh")
    await hass.async_block_till_done()
    assert float(hass.states.get(cost).state) == pytest.approx(30 * 0.357)
