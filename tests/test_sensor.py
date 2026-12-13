"""Entities (T-IFC-01, T-IFC-06, T-CAL-05 entity part, T-ARC-02 entity part).

IFC-01, ENE-01, ARC-05. All data is synthetic.
"""

from __future__ import annotations

import json
from datetime import timedelta
from pathlib import Path
from typing import Any

import pytest
from freezegun.api import FrozenDateTimeFactory
from homeassistant.components.recorder import get_instance, history
from homeassistant.core import HomeAssistant
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers import entity_registry as er
from homeassistant.util import dt as dt_util
from pytest_homeassistant.components.recorder.common import async_wait_recording_done

from custom_components.household_contracts.const import (
    DOMAIN,
    OPEN_DEADLINES_ENTITY_ID,
)

from .household import (
    NOON,
    contract,
    fee,
    months,
    period,
    record,
    service_id,
    setup_household,
    subentry,
    unit,
)
from .test_runtime import advance_to

pytestmark = pytest.mark.usefixtures("recorder_mock")

TRANSLATIONS = Path(__file__).parents[1] / "custom_components" / DOMAIN / "translations"


def kind_label(language: str, kind: str) -> str:
    """The deadline kind label of a language (DLN-02)."""
    data = json.loads((TRANSLATIONS / f"{language}.json").read_text(encoding="utf-8"))
    return data["selector"]["deadline_kind"]["options"][kind]


def chain() -> dict[str, Any]:
    """An electricity chain: an ended contract, a one-day gap, a fixed contract.

    The first contract has a period after its end, which is inactive.
    """
    return record(
        contract(
            1,
            "electricity_1",
            "2026-01-01",
            period(1, "2026-01-01", unit("0.2500"), fee("12.00")),
            period(2, "2027-07-10", unit("0.9000")),
            end="2027-06-30",
            source_ref="REF-A1",
        ),
        contract(
            2,
            "electricity_2",
            "2027-07-02",
            period(3, "2027-07-02", unit("0.3000")),
            renewal="fixed",
            minimum_term=12,
            renewal_months=12,
            notice_period=months(1),
            supplier="Supplier B",
            tariff="Tariff B",
        ),
    )


@pytest.fixture(autouse=True)
async def berlin(
    recorder_mock: Any, hass: HomeAssistant, freezer: FrozenDateTimeFactory
) -> None:
    """Local time zone Europe/Berlin, noon of the synthetic today."""
    await hass.config.async_set_time_zone("Europe/Berlin")
    freezer.move_to(NOON)


def entity_id(hass: HomeAssistant, number: int, key: str) -> str | None:
    """The entity ID of a service entity by its unique ID."""
    return er.async_get(hass).async_get_entity_id(
        "sensor", DOMAIN, f"{service_id(number)}_{key}"
    )


async def test_open_deadlines_entity(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """Fixed entity ID, count, sorted records, interface version (IFC-01)."""
    gas = record(
        contract(
            5,
            "gas_1",
            "2027-01-01",
            period(5, "2027-01-01", unit("0.1000")),
            end="2027-09-30",
        )
    )
    await setup_household(
        hass,
        hass_storage,
        (subentry(1), chain()),
        (subentry(2, "Synthetic gas", "gas", "kWh"), gas),
    )

    state = hass.states.get(OPEN_DEADLINES_ENTITY_ID)
    assert state is not None
    assert state.state == "2"
    assert state.attributes["interface_version"] == 1
    records = state.attributes["deadlines"]
    assert [(r["date"], r["key"]) for r in records] == [
        ("2027-09-30", "gas_1.term_end"),
        ("2028-06-01", "electricity_2.cancel_by.1"),
    ]
    assert records[0]["title"] == (
        f"Synthetic gas: {kind_label('en', 'term_end')} (Supplier A)"
    )
    entry = er.async_get(hass).async_get(OPEN_DEADLINES_ENTITY_ID)
    assert entry is not None
    assert entry.unique_id.endswith("_open_deadlines")
    device = dr.async_get(hass).async_get(entry.device_id)
    assert device is not None
    assert device.name == "Household"


async def test_open_deadlines_entity_in_german(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """Same entity ID in German; titles carry the German kind label."""
    hass.config.language = "de"
    await setup_household(hass, hass_storage, (subentry(1), chain()))

    state = hass.states.get(OPEN_DEADLINES_ENTITY_ID)
    assert state is not None
    assert state.attributes["deadlines"][0]["title"] == (
        f"Synthetic power: {kind_label('de', 'cancel_by')} (Supplier B)"
    )
    assert state.name == "Household Offene Fristen"


async def test_deadlines_attribute_not_recorded(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """The recorder keeps the count and the interface version only (D-12)."""
    start = dt_util.utcnow() - timedelta(minutes=1)
    await setup_household(hass, hass_storage, (subentry(1), chain()))
    await async_wait_recording_done(hass)

    states = await get_instance(hass).async_add_executor_job(
        history.get_significant_states,
        hass,
        start,
        None,
        [OPEN_DEADLINES_ENTITY_ID],
    )
    recorded = states[OPEN_DEADLINES_ENTITY_ID][-1]
    assert recorded.state == "1"
    assert "deadlines" not in recorded.attributes
    assert recorded.attributes["interface_version"] == 1


async def test_entities_over_a_chain(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    freezer: FrozenDateTimeFactory,
) -> None:
    """Price, contract and next deadline across a gap and a switch (T-IFC-06).

    The price changes exactly at local midnight and is unknown in the gap;
    the inactive period of the first contract counts for nothing (T-CAL-05).
    """
    await setup_household(hass, hass_storage, (subentry(1), chain()))
    price = entity_id(hass, 1, "price")
    contract_entity = entity_id(hass, 1, "contract")
    next_deadline = entity_id(hass, 1, "next_deadline")
    assert (price, contract_entity, next_deadline) == (
        "sensor.synthetic_power_price",
        "sensor.synthetic_power_contract",
        "sensor.synthetic_power_next_deadline",
    )

    state = hass.states.get(price)
    assert float(state.state) == pytest.approx(0.2975)
    assert state.attributes["unit_of_measurement"] == "CHF/kWh"
    assert state.attributes["state_class"] == "measurement"
    assert state.attributes["valid_from"] == "2026-01-01"
    assert state.attributes["contract_key"] == "electricity_1"
    assert state.attributes["net"] == pytest.approx(0.25)
    assert state.attributes["tax_rate"] == 19.0
    assert "factor" not in state.attributes
    options = er.async_get(hass).async_get(price).options
    assert options["sensor"]["suggested_display_precision"] == 4

    state = hass.states.get(contract_entity)
    assert state.state == "Supplier A"
    assert state.attributes == state.attributes | {
        "contract_key": "electricity_1",
        "start": "2026-01-01",
        "end": "2027-06-30",
        "next_possible_end": "2027-06-30",
        "notice_period": None,
        "guarantee_type": None,
        "guarantee_until": None,
        "outcome": None,
        "source_ref": "REF-A1",
    }

    state = hass.states.get(next_deadline)
    assert state.state == "2028-06-01"
    assert state.attributes["device_class"] == "date"
    assert state.attributes["key"] == "electricity_2.cancel_by.1"
    assert state.attributes["kind"] == "cancel_by"

    await advance_to(hass, freezer, "2027-06-30 23:59:59+02:00")
    assert float(hass.states.get(price).state) == pytest.approx(0.2975)
    await advance_to(hass, freezer, "2027-07-01 00:00:01+02:00")
    assert hass.states.get(price).state == "unknown"
    assert hass.states.get(contract_entity).state == "unknown"

    await advance_to(hass, freezer, "2027-07-02 00:00:01+02:00")
    state = hass.states.get(price)
    assert float(state.state) == pytest.approx(0.357)
    assert state.attributes["contract_key"] == "electricity_2"
    state = hass.states.get(contract_entity)
    assert state.state == "Supplier B Tariff B"
    assert state.attributes["next_possible_end"] == "2028-07-01"
    assert state.attributes["notice_period"] == {"number": 1, "unit": "months"}

    # After the first cancel_by date, the next term end is the next one.
    await advance_to(hass, freezer, "2028-06-02 00:00:01+02:00")
    assert hass.states.get(contract_entity).attributes["next_possible_end"] == (
        "2029-07-01"
    )


async def test_indefinite_contract_next_possible_end(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """Indefinite without a term: today + renewal notice (IFC-01)."""
    rec = record(contract(1, "electricity_1", "2026-01-01"))
    await setup_household(hass, hass_storage, (subentry(1), rec))

    state = hass.states.get(entity_id(hass, 1, "contract"))
    assert state.attributes["next_possible_end"] == "2027-07-15"
    assert hass.states.get(entity_id(hass, 1, "next_deadline")).state == "unknown"


@pytest.mark.parametrize(
    ("category", "gas_unit", "unit_of_measurement", "price", "factor"),
    [
        ("gas", "m³", "CHF/m³", 0.1 * 1.19 * 10.45, 10.45),
        ("gas", "kWh", "CHF/kWh", 0.1 * 1.19, None),
        ("water", None, "CHF/m³", 0.1 * 1.07, None),
        ("electricity_feed_in", None, "CHF/kWh", 0.1, None),
    ],
)
async def test_price_entity_units(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    category: str,
    gas_unit: str | None,
    unit_of_measurement: str,
    price: float,
    factor: float | None,
) -> None:
    """Units per DAT-03; the factor only for gas in m³ (T-CAL-03)."""
    tax = {"gas": "19", "water": "7", "electricity_feed_in": "0"}[category]
    rec = record(
        contract(
            1, f"{category}_1", "2027-01-01", period(1, "2027-01-01", unit("0.1"))
        ),
        taxes=(("2000-01-01", tax),),
        conversions=(("2000-01-01", "11.0", "0.95"),) if gas_unit == "m³" else (),
    )
    await setup_household(
        hass, hass_storage, (subentry(1, "Synthetic supply", category, gas_unit), rec)
    )

    state = hass.states.get(entity_id(hass, 1, "price"))
    assert state.attributes["unit_of_measurement"] == unit_of_measurement
    assert float(state.state) == pytest.approx(price)
    assert state.attributes.get("factor") == (
        None if factor is None else pytest.approx(factor)
    )


async def test_no_price_entity_without_unit_prices(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """Internet and heat have contract and next deadline only (DAT-03)."""
    await setup_household(
        hass,
        hass_storage,
        (subentry(1, "Synthetic line", "internet"), record()),
        (subentry(2, "Synthetic heat", "heat"), record()),
    )

    for number in (1, 2):
        assert entity_id(hass, number, "price") is None
        assert entity_id(hass, number, "contract") is not None
        assert entity_id(hass, number, "next_deadline") is not None


async def test_identifiers_survive_rename_and_switch(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """Unique IDs, entity IDs and devices stay on rename and switch (T-ARC-02)."""
    entry = await setup_household(hass, hass_storage, (subentry(1), chain()))
    registry = er.async_get(hass)
    before = {
        key: entity_id(hass, 1, key) for key in ("price", "contract", "next_deadline")
    }
    device = dr.async_get(hass).async_get_device_by_identifier(
        (DOMAIN, service_id(1)), entry.entry_id
    )
    assert device is not None
    assert device.name == "Synthetic power"

    sub = next(iter(entry.subentries.values()))
    hass.config_entries.async_update_subentry(entry, sub, title="Renamed power")
    await hass.async_block_till_done()

    assert {
        key: entity_id(hass, 1, key) for key in ("price", "contract", "next_deadline")
    } == before
    assert registry.async_get(before["price"]).config_subentry_id == sub.subentry_id
    device = dr.async_get(hass).async_get_device_by_identifier(
        (DOMAIN, service_id(1)), entry.entry_id
    )
    assert device.name == "Renamed power"
