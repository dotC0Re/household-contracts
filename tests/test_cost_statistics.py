"""Consumption cost statistic (T-ENE-06, T-ENE-07, T-IFC-10, T-SEC-04 meter part).

ENE-07 to ENE-10, IFC-11, SEC-06. Meters are synthetic external statistics;
the hub is set up with service subentries that name them. Every expected sum
is the exact cumulative cost of the meter's changes, computed by hand.
"""

from __future__ import annotations

import json
import logging
from collections.abc import Generator
from datetime import datetime
from fractions import Fraction
from typing import Any
from unittest.mock import MagicMock, patch

import pytest
from freezegun.api import FrozenDateTimeFactory
from homeassistant.components.energy import data as energy_data
from homeassistant.components.energy.validate import async_validate
from homeassistant.components.recorder import get_instance
from homeassistant.components.recorder.models import StatisticMeanType
from homeassistant.components.recorder.statistics import (
    async_add_external_statistics,
    async_list_statistic_ids,
)
from homeassistant.core import HomeAssistant
from homeassistant.helpers import issue_registry as ir
from homeassistant.setup import async_setup_component
from pytest_homeassistant.common import MockConfigEntry
from pytest_homeassistant.components.diagnostics import (
    get_diagnostics_for_config_entry,
)
from pytest_homeassistant.components.recorder.common import async_wait_recording_done
from pytest_homeassistant.typing import ClientSessionGenerator

from custom_components.household_contracts.const import DOMAIN, STORAGE_KEY

from .builders.household import contract, period, record, unit
from .builders.meters import (
    FEED_IN_METER,
    GAS_METER,
    POWER_METER,
    POWER_METER_WH,
    WATER_METER,
    add_meter,
    hourly,
    meter_subentry,
    read_rows,
    utc,
)
from .builders.store import CURRENCY, service_id, setup_hub_with, stored_file
from .builders.time import advance_to

pytestmark = pytest.mark.usefixtures("recorder_mock")

COSTS = f"{DOMAIN}:consumption_costs_00000000000040008000000000000001"
REVENUE = f"{DOMAIN}:feed_in_revenue_00000000000040008000000000000002"
IMPORT = (
    "custom_components.household_contracts.infra.recorder.consumption_costs."
    "async_add_external_statistics"
)
NOW = "2027-01-03T12:30:00+00:00"
# 0.25 net with 19 % tax.
GROSS = Fraction("0.2975")


@pytest.fixture(autouse=True)
async def utc_zone(
    recorder_mock: Any, hass: HomeAssistant, freezer: FrozenDateTimeFactory
) -> None:
    """UTC as time zone, 12:30 on the synthetic today."""
    await hass.config.async_set_time_zone("UTC")
    freezer.move_to(NOW)


@pytest.fixture
def import_spy() -> Generator[MagicMock]:
    """Record the imports, which still reach the recorder."""
    with patch(IMPORT, wraps=async_add_external_statistics) as spy:
        yield spy


def power_meter_rows() -> list[tuple[datetime, float]]:
    """1 kWh an hour from 2026-12-31 20:00 to 2027-01-03 13:00 (UTC).

    The hours 05:00 to 07:00 of 2027-01-02 have no row (D-34); 08:00 has the
    4 kWh since 04:00. Rows at 12:00 (current hour) and 13:00 (future) are
    not complete.
    """
    rows = hourly(utc("2026-12-31T20:00"), [1.0] * 66)
    return [
        (start, total)
        for start, total in rows
        if not utc("2027-01-02T05:00") <= start <= utc("2027-01-02T07:00")
    ]


def expected(
    rows: list[tuple[datetime, float]],
    first: datetime,
    end: datetime,
    price: Fraction | dict[datetime, Fraction] = GROSS,
) -> list[tuple[datetime, float]]:
    """Cumulative costs for the meter rows starting in [first, end).

    `price` is a fixed price or a price from a start (UTC) on.
    """
    result = []
    total = Fraction(0)
    previous = None
    for start, value in rows:
        if start < first:
            previous = value
            continue
        if start >= end:
            break
        change = Fraction(value) - Fraction(previous or 0)
        previous = value
        if isinstance(price, Fraction):
            unit_price = price
        else:
            unit_price = next(
                p for since, p in sorted(price.items(), reverse=True) if start >= since
            )
        total += change * unit_price
        result.append((start, float(total)))
    return result


def power_record(**fields: Any) -> dict[str, Any]:
    """Electricity from 2027-01-01 at 0.25 net per kWh, 19 % tax."""
    return record(
        contract(
            1, "electricity_1", "2027-01-01", period(1, "2027-01-01", unit("0.2500"))
        ),
        **fields,
    )


async def setup_power(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    *extra: tuple[Any, dict[str, Any]],
    rec: dict[str, Any] | None = None,
) -> MockConfigEntry:
    """Meters first, then a hub with the electricity service and `extra`."""
    services = [(meter_subentry(1), rec or power_record()), *extra]
    hass_storage[STORAGE_KEY] = stored_file(
        {"services": {sub.data["service_id"]: r for sub, r in services}}, 1, 1
    )
    entry = await setup_hub_with(hass, *(sub for sub, _ in services))
    await async_wait_recording_done(hass)
    return entry


async def metadata(hass: HomeAssistant) -> dict[str, dict[str, Any]]:
    """Metadata of all statistics by ID."""
    await async_wait_recording_done(hass)
    return {m["statistic_id"]: m for m in await async_list_statistic_ids(hass)}


def imported_starts(spy: MagicMock) -> list[datetime]:
    """Starts of all rows imported since the last reset."""
    starts = [row["start"] for call in spy.call_args_list for row in call.args[2]]
    spy.reset_mock()
    return starts


# --- T-ENE-06: rows, metadata and rewrites --------------------------------------------


async def test_rows_follow_the_meter_hours(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """A row per complete meter hour from the first contract start (ENE-07)."""
    rows = power_meter_rows()
    await add_meter(hass, POWER_METER, rows)
    await add_meter(hass, FEED_IN_METER, hourly(utc("2027-01-03T09:00"), [2.0, 3.0]))
    feed_in = record(
        contract(
            2,
            "electricity_feed_in_1",
            "2027-01-01",
            period(2, "2027-01-01", unit("0.0800")),
        ),
        taxes=(("2000-01-01", "0"),),
    )
    await setup_power(
        hass,
        hass_storage,
        (
            meter_subentry(
                2, "Synthetic feed-in", "electricity_feed_in", FEED_IN_METER
            ),
            feed_in,
        ),
    )

    stored = await read_rows(hass, COSTS)
    assert stored == expected(rows, utc("2027-01-01T00:00"), utc("2027-01-03T12:00"))
    assert len(stored) == 24 + 21 + 12
    assert stored[-1] == (utc("2027-01-03T11:00"), float(60 * GROSS))
    assert await read_rows(hass, REVENUE) == [
        (utc("2027-01-03T09:00"), 0.16),
        (utc("2027-01-03T10:00"), 0.4),
    ]

    meta = await metadata(hass)
    assert meta[COSTS]["name"] == "Synthetic power consumption costs"
    assert meta[REVENUE]["name"] == "Synthetic feed-in feed-in revenue"
    for stat_id in (COSTS, REVENUE):
        assert meta[stat_id]["source"] == DOMAIN
        assert meta[stat_id]["statistics_unit_of_measurement"] == CURRENCY
        assert meta[stat_id]["unit_class"] is None
        assert meta[stat_id]["mean_type"] is StatisticMeanType.NONE
        assert meta[stat_id]["has_sum"] is True


async def test_price_correction_rewrites_from_the_day(
    hass: HomeAssistant, hass_storage: dict[str, Any], import_spy: MagicMock
) -> None:
    """A corrected price rewrites from local midnight of its day (ENE-08)."""
    rows = power_meter_rows()
    await add_meter(hass, POWER_METER, rows)
    entry = await setup_power(hass, hass_storage)
    import_spy.reset_mock()

    runtime = entry.runtime_data
    periods = runtime.data["services"][service_id(1)]["contracts"][0]["price_periods"]
    periods.append(period(2, "2027-01-02", unit("0.3000")))
    await runtime.async_save_and_recompute()

    starts = imported_starts(import_spy)
    assert starts[0] == utc("2027-01-02T00:00")
    assert starts[-1] == utc("2027-01-03T11:00")
    prices = {
        utc("2027-01-01T00:00"): GROSS,
        utc("2027-01-02T00:00"): Fraction("0.357"),
    }
    assert await read_rows(hass, COSTS) == expected(
        rows, utc("2027-01-01T00:00"), utc("2027-01-03T12:00"), prices
    )

    # An unrelated change (a deadline completion) writes nothing.
    await runtime.async_recompute()
    assert imported_starts(import_spy) == []


async def test_hourly_job_picks_up_late_rows(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    freezer: FrozenDateTimeFactory,
    import_spy: MagicMock,
) -> None:
    """At minute 15 the rows from the previous midnight are rewritten (ENE-08)."""
    rows = power_meter_rows()
    await add_meter(hass, POWER_METER, rows)
    await setup_power(hass, hass_storage)
    import_spy.reset_mock()

    # A late row in yesterday's gap; the 12:00 row is complete at 13:15.
    late = (utc("2027-01-02T06:00"), dict(rows)[utc("2027-01-02T04:00")] + 2.0)
    await add_meter(hass, POWER_METER, [late])
    rows = sorted([*rows, late])
    await advance_to(hass, freezer, "2027-01-03T13:15:00+00:00")
    await async_wait_recording_done(hass)

    starts = imported_starts(import_spy)
    assert starts[0] == utc("2027-01-02T00:00")
    assert starts[-1] == utc("2027-01-03T12:00")
    assert await read_rows(hass, COSTS) == expected(
        rows, utc("2027-01-01T00:00"), utc("2027-01-03T13:00")
    )

    # Before minute 15 nothing is written.
    await advance_to(hass, freezer, "2027-01-03T14:10:00+00:00")
    assert imported_starts(import_spy) == []


async def test_restart_continues_or_rewrites(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    freezer: FrozenDateTimeFactory,
    import_spy: MagicMock,
) -> None:
    """Setup compares the last row: continue after it, else rewrite in full."""
    rows = power_meter_rows()
    await add_meter(hass, POWER_METER, rows)
    entry = await setup_power(hass, hass_storage)
    assert imported_starts(import_spy)[0] == utc("2027-01-01T00:00")

    # Same data: nothing to write.
    assert await hass.config_entries.async_reload(entry.entry_id)
    await async_wait_recording_done(hass)
    assert imported_starts(import_spy) == []

    # Two hours later while unloaded: only the new rows.
    await hass.config_entries.async_unload(entry.entry_id)
    freezer.move_to("2027-01-03T14:05:00+00:00")
    assert await hass.config_entries.async_setup(entry.entry_id)
    await async_wait_recording_done(hass)
    assert imported_starts(import_spy) == [
        utc("2027-01-03T12:00"),
        utc("2027-01-03T13:00"),
    ]

    # A price changed while unloaded: the last row differs, all rows again.
    await hass.config_entries.async_unload(entry.entry_id)
    stored = hass_storage[STORAGE_KEY]["data"]["services"][service_id(1)]
    stored["contracts"][0]["price_periods"][0]["components"][0]["net"] = "0.3000"
    assert await hass.config_entries.async_setup(entry.entry_id)
    await async_wait_recording_done(hass)
    starts = imported_starts(import_spy)
    assert starts[0] == utc("2027-01-01T00:00")
    assert await read_rows(hass, COSTS) == expected(
        rows, utc("2027-01-01T00:00"), utc("2027-01-03T14:00"), Fraction("0.357")
    )


async def test_meter_changed_and_cleared(
    hass: HomeAssistant, hass_storage: dict[str, Any], import_spy: MagicMock
) -> None:
    """Another meter rewrites in full; no meter clears the statistic (ENE-10)."""
    rows = power_meter_rows()
    await add_meter(hass, POWER_METER, rows)
    other = hourly(utc("2027-01-01T00:00"), [2000.0] * 30)
    await add_meter(hass, POWER_METER_WH, other, "Wh")
    entry = await setup_power(hass, hass_storage)
    import_spy.reset_mock()

    subentry = next(iter(entry.subentries.values()))
    hass.config_entries.async_update_subentry(
        entry, subentry, data={**subentry.data, "meter": POWER_METER_WH}
    )
    await hass.async_block_till_done()
    await async_wait_recording_done(hass)
    assert imported_starts(import_spy)[0] == utc("2027-01-01T00:00")
    kwh = [(start, total / 1000) for start, total in other]
    assert await read_rows(hass, COSTS) == expected(
        kwh, utc("2027-01-01T00:00"), utc("2027-01-03T12:00")
    )

    subentry = next(iter(entry.subentries.values()))
    data = {k: v for k, v in subentry.data.items() if k != "meter"}
    hass.config_entries.async_update_subentry(entry, subentry, data=data)
    await hass.async_block_till_done()
    assert COSTS not in await metadata(hass)
    assert await read_rows(hass, COSTS) == []


async def test_time_zone_change_rewrites_in_full(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """Rows start at the new local midnight of the first contract start."""
    rows = power_meter_rows()
    await add_meter(hass, POWER_METER, rows)
    await setup_power(hass, hass_storage)
    assert (await read_rows(hass, COSTS))[0][0] == utc("2027-01-01T00:00")

    await hass.config.async_update(time_zone="Europe/Berlin")
    await hass.async_block_till_done()
    assert await read_rows(hass, COSTS) == expected(
        rows, utc("2026-12-31T23:00"), utc("2027-01-03T12:00")
    )


async def test_long_history_is_imported_in_chunks(
    hass: HomeAssistant, hass_storage: dict[str, Any], import_spy: MagicMock
) -> None:
    """More than 10,000 rows go in imports of at most 10,000 (ENE-08, R-13)."""
    rows = hourly(utc("2025-11-01T00:00"), [1.0] * 10_050)
    await add_meter(hass, POWER_METER, rows)
    rec = record(
        contract(
            1, "electricity_1", "2025-11-01", period(1, "2025-11-01", unit("0.2500"))
        )
    )
    await setup_power(hass, hass_storage, rec=rec)
    assert [len(call.args[2]) for call in import_spy.call_args_list] == [10_000, 50]
    stored = await read_rows(hass, COSTS)
    assert len(stored) == 10_050
    assert stored[-1][1] == float(10_050 * GROSS)


async def test_removal_clears_the_statistic(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """Removing the service or the hub clears the statistic (ENE-10)."""
    await add_meter(hass, POWER_METER, power_meter_rows())
    await add_meter(
        hass, WATER_METER, hourly(utc("2027-01-02T00:00"), [0.1]), "m³", "volume"
    )
    water = record(
        contract(2, "water_1", "2027-01-01", period(2, "2027-01-01", unit("2.0000")))
    )
    water_costs = f"{DOMAIN}:consumption_costs_00000000000040008000000000000002"
    entry = await setup_power(
        hass,
        hass_storage,
        (meter_subentry(2, "Synthetic water", "water", WATER_METER), water),
    )
    assert {COSTS, water_costs} <= set(await metadata(hass))

    water_subentry = next(
        sid for sid, sub in entry.subentries.items() if sub.title == "Synthetic water"
    )
    assert hass.config_entries.async_remove_subentry(entry, water_subentry)
    await hass.async_block_till_done()
    remaining = await metadata(hass)
    assert water_costs not in remaining
    assert COSTS in remaining

    await hass.config_entries.async_remove(entry.entry_id)
    await hass.async_block_till_done()
    assert COSTS not in await metadata(hass)


# --- T-IFC-10: meter missing ----------------------------------------------------------


def meter_issues(hass: HomeAssistant) -> set[str]:
    """IDs of the meter issues."""
    return {
        issue_id
        for (domain, issue_id) in ir.async_get(hass).issues
        if domain == DOMAIN and issue_id.startswith("meter_missing_")
    }


async def test_meter_missing_issue(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    freezer: FrozenDateTimeFactory,
) -> None:
    """Deleted or changed meter: issue, statistic unchanged; restored: gone."""
    rows = power_meter_rows()
    await add_meter(hass, POWER_METER, rows)
    entry = await setup_power(hass, hass_storage)
    runtime = entry.runtime_data
    before = await read_rows(hass, COSTS)
    assert meter_issues(hass) == set()

    get_instance(hass).async_clear_statistics([POWER_METER])
    await async_wait_recording_done(hass)
    await runtime.async_recompute()
    issue_id = f"meter_missing_{service_id(1)}"
    assert meter_issues(hass) == {issue_id}
    issue = ir.async_get(hass).async_get_issue(DOMAIN, issue_id)
    assert issue is not None
    assert issue.translation_key == "meter_missing"
    assert issue.translation_placeholders == {"service": "Synthetic power"}
    await advance_to(hass, freezer, "2027-01-03T13:15:00+00:00")
    assert await read_rows(hass, COSTS) == before
    assert runtime.consumption_costs.status(service_id(1))["meter_problem"] == (
        "meter_unknown"
    )

    # Restored: the hourly job removes the issue and catches up.
    await add_meter(hass, POWER_METER, rows)
    await advance_to(hass, freezer, "2027-01-03T14:15:00+00:00")
    await async_wait_recording_done(hass)
    assert meter_issues(hass) == set()
    assert (await read_rows(hass, COSTS))[-1][0] == utc("2027-01-03T13:00")

    # Another unit class: the issue again, raised by a recomputation.
    get_instance(hass).async_update_statistics_metadata(
        POWER_METER, new_unit_of_measurement="m³", new_unit_class="volume"
    )
    await async_wait_recording_done(hass)
    await runtime.async_recompute()
    assert meter_issues(hass) == {issue_id}
    get_instance(hass).async_update_statistics_metadata(
        POWER_METER, new_unit_of_measurement="kWh", new_unit_class="energy"
    )
    await async_wait_recording_done(hass)
    await runtime.async_recompute()
    assert meter_issues(hass) == set()


# --- T-ENE-07 (place P): Energy preferences -------------------------------------------


async def test_energy_preferences_accept_the_statistics(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """Cost statistics as `stat_cost` and `stat_compensation` validate (ENE-09)."""
    await add_meter(hass, POWER_METER, power_meter_rows())
    await add_meter(hass, FEED_IN_METER, hourly(utc("2027-01-02T00:00"), [1.0, 2.0]))
    await add_meter(
        hass, GAS_METER, hourly(utc("2027-01-02T00:00"), [0.5, 0.5]), "m³", "volume"
    )
    await add_meter(
        hass, WATER_METER, hourly(utc("2027-01-02T00:00"), [0.1, 0.1]), "m³", "volume"
    )
    feed_in = record(
        contract(
            2,
            "electricity_feed_in_1",
            "2027-01-01",
            period(2, "2027-01-01", unit("0.0800")),
        ),
        taxes=(("2000-01-01", "0"),),
    )
    gas = record(
        contract(3, "gas_1", "2027-01-01", period(3, "2027-01-01", unit("0.1000"))),
        conversions=(("2000-01-01", "10.000", "0.9500"),),
    )
    water = record(
        contract(4, "water_1", "2027-01-01", period(4, "2027-01-01", unit("2.0000")))
    )
    await setup_power(
        hass,
        hass_storage,
        (
            meter_subentry(
                2, "Synthetic feed-in", "electricity_feed_in", FEED_IN_METER
            ),
            feed_in,
        ),
        (meter_subentry(3, "Synthetic gas", "gas", GAS_METER, "m³"), gas),
        (meter_subentry(4, "Synthetic water", "water", WATER_METER), water),
    )
    costs = {
        number: f"{DOMAIN}:consumption_costs_0000000000004000800000000000000{number}"
        for number in (3, 4)
    }
    assert {COSTS, REVENUE, *costs.values()} <= set(await metadata(hass))

    assert await async_setup_component(hass, "energy", {})
    manager = await energy_data.async_get_manager(hass)
    await manager.async_update(
        {
            "energy_sources": [
                {
                    "type": "grid",
                    "stat_energy_from": POWER_METER,
                    "stat_energy_to": FEED_IN_METER,
                    "stat_cost": COSTS,
                    "entity_energy_price": None,
                    "number_energy_price": None,
                    "stat_compensation": REVENUE,
                    "entity_energy_price_export": None,
                    "number_energy_price_export": None,
                },
                {
                    "type": "gas",
                    "stat_energy_from": GAS_METER,
                    "stat_cost": costs[3],
                    "entity_energy_price": None,
                    "number_energy_price": None,
                },
                {
                    "type": "water",
                    "stat_energy_from": WATER_METER,
                    "stat_cost": costs[4],
                    "entity_energy_price": None,
                    "number_energy_price": None,
                },
            ]
        }
    )
    validation = (await async_validate(hass)).as_dict()
    assert validation["energy_sources"] == [[], [], []]


# --- T-SEC-04 (meter part): diagnostics and logs --------------------------------------


async def test_diagnostics_and_logs_without_meter_data(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    hass_client: ClientSessionGenerator,
    caplog: pytest.LogCaptureFixture,
) -> None:
    """Bound, unit class, rows, last write; no statistic ID or amount (SEC-06)."""
    caplog.set_level(logging.DEBUG, logger="custom_components.household_contracts")
    rows = power_meter_rows()
    await add_meter(hass, POWER_METER, rows)
    entry = await setup_power(
        hass, hass_storage, (meter_subentry(2, "Synthetic water", "water", None), {})
    )
    # The access token of `hass_client` would expire if the clock moved on.
    await entry.runtime_data.consumption_costs.async_hourly()

    data = await get_diagnostics_for_config_entry(hass, hass_client, entry)
    power, water = data["services"]
    assert power["meter"] == {
        "meter_bound": True,
        "unit_class": "energy",
        "meter_problem": None,
        "rows": 57,
        "last_write": "2027-01-03T12:30:00+00:00",
    }
    assert water["meter"] == {
        "meter_bound": False,
        "unit_class": None,
        "meter_problem": None,
        "rows": 0,
        "last_write": None,
    }
    text = json.dumps(data)
    last_cost = (await read_rows(hass, COSTS))[-1][1]
    for secret in (POWER_METER, "synthetic_power_meter", str(last_cost), "0.2975"):
        assert secret not in text
        ours = [
            record.getMessage()
            for record in caplog.records
            if record.name.startswith("custom_components.household_contracts")
        ]
        assert not any(secret in message for message in ours)


async def test_export_has_no_meter(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """The history export does not carry the meter (D-33)."""
    await add_meter(hass, POWER_METER, power_meter_rows())
    await setup_power(hass, hass_storage)
    exported = await hass.services.async_call(
        DOMAIN,
        "export_history",
        {"service": service_id(1)},
        blocking=True,
        return_response=True,
    )
    assert POWER_METER not in json.dumps(exported)
