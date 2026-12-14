"""Fixed-cost statistic (T-ENE-02 to T-ENE-05: ENE-02, ENE-04 to ENE-06).

The functions of `statistics.py` are called on a runtime built directly, so a
new runtime object stands for a restart or reload. All data is synthetic and
every expected sum is computed by hand.
"""

from __future__ import annotations

from collections.abc import Generator
from datetime import UTC, date, datetime, timedelta
from decimal import Decimal
from typing import Any
from unittest.mock import MagicMock, patch

import pytest
from freezegun.api import FrozenDateTimeFactory
from homeassistant.components.recorder import get_instance
from homeassistant.components.recorder.models import StatisticMeanType
from homeassistant.components.recorder.statistics import (
    async_add_external_statistics,
    async_list_statistic_ids,
    statistic_during_period,
    statistics_during_period,
)
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import HomeAssistantError
from homeassistant.util import dt as dt_util
from pytest_homeassistant.common import MockConfigEntry
from pytest_homeassistant.components.recorder.common import async_wait_recording_done

from custom_components.household_contracts.const import CONF_CURRENCY, DOMAIN, TITLE
from custom_components.household_contracts.core import constants as c
from custom_components.household_contracts.core.model.entities import Service, TaxPeriod
from custom_components.household_contracts.infra.recorder.fixed_costs import (
    LABEL_KEY,
    async_clear_all_statistics,
    async_clear_statistic,
    statistic_id,
)
from custom_components.household_contracts.infra.runtime.runtime import HouseholdRuntime
from custom_components.household_contracts.infra.store import HouseholdStore

from .builders.model import comp, contract, d, period, service
from .builders.store import CURRENCY, service_id, service_subentry

pytestmark = pytest.mark.usefixtures("recorder_mock")

SID = service_id(1)
STAT_ID = f"{DOMAIN}:fixed_costs_00000000000040008000000000000001"
IMPORT = (
    "custom_components.household_contracts.infra.recorder.fixed_costs."
    "async_add_external_statistics"
)


async def async_update_statistics(runtime: HouseholdRuntime) -> None:
    """Bring the fixed-cost statistics of `runtime` up to date."""
    await runtime.fixed_costs.async_update()


def make_runtime(hass: HomeAssistant, *services: Service) -> HouseholdRuntime:
    """A runtime with one electricity subentry per service, IDs from 1 on."""
    subentries = [
        service_subentry(number, svc.name)
        for number, svc in enumerate(services, start=1)
    ]
    entry = MockConfigEntry(
        domain=DOMAIN,
        title=TITLE,
        data={CONF_CURRENCY: CURRENCY},
        subentries_data=[subentry.as_dict() for subentry in subentries],
    )
    entry.add_to_hass(hass)
    data = {
        "services": {
            service_id(number): svc.record_dict()
            for number, svc in enumerate(services, start=1)
        }
    }
    return HouseholdRuntime(hass, entry, HouseholdStore(hass), data)


def restarted(runtime: HouseholdRuntime) -> HouseholdRuntime:
    """The runtime of the next setup: same entry and data, nothing remembered."""
    return HouseholdRuntime(runtime.hass, runtime.entry, runtime.store, runtime.data)


def store(runtime: HouseholdRuntime, svc: Service, number: int = 1) -> None:
    """Put changed contract data into the store content."""
    runtime.data["services"][service_id(number)] = svc.record_dict()


def fixed_service(
    start: str = "2027-01-01", *, name: str = "Electricity", taxed: bool = True
) -> Service:
    """A base fee of 1.00 per day; 19 % tax makes it 1.19 gross."""
    base_fee = comp(c.KIND_BASE_FEE, "1.00", c.BASIS_PER_DAY, taxed=taxed)
    return service(
        c.CATEGORY_ELECTRICITY,
        contract(start=start, periods=[period(start, comp(), base_fee)]),
        name=name,
    )


def days(first: str, *sums: float) -> dict[date, float]:
    """Expected sums of consecutive days from `first`."""
    return {d(first) + timedelta(days=i): value for i, value in enumerate(sums)}


def steady(first: str, count: int, cents: int = 119, before: int = 0) -> dict:
    """`count` days of `cents` each, on top of `before` cents."""
    return days(first, *((before + cents * n) / 100 for n in range(1, count + 1)))


async def read_rows(
    hass: HomeAssistant, stat_id: str = STAT_ID, grouped: str = "hour"
) -> list[dict[str, Any]]:
    """The stored rows of a statistic, after the recorder's queue is done."""
    await async_wait_recording_done(hass)
    found = await get_instance(hass).async_add_executor_job(
        statistics_during_period,
        hass,
        datetime(1990, 1, 1, tzinfo=UTC),
        None,
        {stat_id},
        grouped,
        None,
        {"state", "sum"},
    )
    return found.get(stat_id, [])


async def read_sums(
    hass: HomeAssistant, stat_id: str = STAT_ID, grouped: str = "hour"
) -> dict[date, float]:
    """Sum per local day; every row has `state` equal to `sum`."""
    result = {}
    for row in await read_rows(hass, stat_id, grouped):
        assert row["state"] == row["sum"]
        start = dt_util.as_local(dt_util.utc_from_timestamp(row["start"]))
        assert start.date() not in result
        result[start.date()] = row["sum"]
    return result


async def read_starts(hass: HomeAssistant) -> list[datetime]:
    """UTC starts of the rows."""
    return [dt_util.utc_from_timestamp(row["start"]) for row in await read_rows(hass)]


async def metadata(hass: HomeAssistant) -> dict[str, dict[str, Any]]:
    """Metadata of all statistics by ID."""
    await async_wait_recording_done(hass)
    return {
        found["statistic_id"]: found for found in await async_list_statistic_ids(hass)
    }


def written_days(import_mock: MagicMock) -> list[date]:
    """Local days of all rows handed to the recorder since the last reset."""
    result = [
        dt_util.as_local(row["start"]).date()
        for call in import_mock.call_args_list
        for row in call.args[2]
    ]
    import_mock.reset_mock()
    return result


def day_range(first: str, last: str) -> list[date]:
    """All days from `first` through `last`."""
    return [d(first) + timedelta(days=i) for i in range((d(last) - d(first)).days + 1)]


@pytest.fixture
def import_spy() -> Generator[MagicMock]:
    """Record the imports, which still reach the recorder."""
    with patch(IMPORT, wraps=async_add_external_statistics) as spy:
        yield spy


@pytest.fixture
async def utc(hass: HomeAssistant, freezer: FrozenDateTimeFactory):
    """UTC as time zone; returns a setter for noon of a day."""
    await hass.config.async_set_time_zone("UTC")

    def set_day(day: str) -> None:
        freezer.move_to(f"{day}T12:00:00+00:00")

    return set_day


# --- T-ENE-02: rows and metadata ------------------------------------------------------


@pytest.mark.parametrize(
    ("time_zone", "first_start", "april_start"),
    [
        # Berlin changes to summer time on 2027-03-28.
        ("Europe/Berlin", "2027-02-28T23:00:00+00:00", "2027-03-31T22:00:00+00:00"),
        # +05:30: local midnight is rounded up to the full UTC hour.
        ("Asia/Kolkata", "2027-02-28T19:00:00+00:00", "2027-03-31T19:00:00+00:00"),
    ],
)
async def test_rows_of_several_contracts(
    hass: HomeAssistant,
    freezer: FrozenDateTimeFactory,
    time_zone: str,
    first_start: str,
    april_start: str,
) -> None:
    """One row per local day with the cumulative gross fixed costs."""
    await hass.config.async_set_time_zone(time_zone)
    freezer.move_to("2027-04-05T12:00:00+00:00")
    per_day = comp(c.KIND_BASE_FEE, "1.00", c.BASIS_PER_DAY)
    per_month = comp(c.KIND_METERING, "30.00", c.BASIS_PER_MONTH, taxed=False)
    chain = service(
        c.CATEGORY_ELECTRICITY,
        contract(
            start="2027-03-01",
            end="2027-03-31",
            periods=[period("2027-03-01", comp(), per_day)],
        ),
        # A gap on April 1 and 2; April has 30 days, so 1.00 per day.
        contract(
            "electricity_2",
            "2027-04-03",
            periods=[period("2027-04-03", comp(), per_month)],
        ),
        name="Electricity",
    )
    # A service with a unit price only has no statistic.
    unit_only = service(c.CATEGORY_ELECTRICITY, contract(), name="Water")
    runtime = make_runtime(hass, chain, unit_only)

    await async_update_statistics(runtime)

    expected = steady("2027-03-01", 31) | days(
        "2027-04-01", 36.89, 36.89, 37.89, 38.89, 39.89
    )
    assert await read_sums(hass) == expected
    assert await read_sums(hass, grouped="day") == expected
    starts = await read_starts(hass)
    assert starts[0] == datetime.fromisoformat(first_start)
    assert starts[31] == datetime.fromisoformat(april_start)

    april = await get_instance(hass).async_add_executor_job(
        statistic_during_period,
        hass,
        dt_util.start_of_local_day(d("2027-04-01")) + timedelta(hours=1),
        None,
        STAT_ID,
        {"change"},
        None,
    )
    assert april["change"] == pytest.approx(3.0)

    found = await metadata(hass)
    assert set(found) == {STAT_ID}
    assert found[STAT_ID]["name"].casefold() == "electricity fixed costs"
    assert found[STAT_ID]["source"] == DOMAIN
    assert found[STAT_ID]["statistics_unit_of_measurement"] == CURRENCY
    assert found[STAT_ID]["unit_class"] is None
    assert found[STAT_ID]["mean_type"] is StatisticMeanType.NONE
    assert found[STAT_ID]["has_sum"] is True


async def test_translated_name(hass: HomeAssistant, utc) -> None:
    """The name carries the translation of the system language."""
    utc("2027-01-02")
    runtime = make_runtime(hass, fixed_service(name="Strom"))
    with patch(
        "custom_components.household_contracts.infra.recorder.fixed_costs."
        "async_get_translations",
        return_value={LABEL_KEY: "Fixkosten"},
    ):
        await async_update_statistics(runtime)

    assert (await metadata(hass))[STAT_ID]["name"] == "Strom Fixkosten"


def test_statistic_id_contains_no_name() -> None:
    """The ID is derived from the service UUID only (ARC-05)."""
    assert statistic_id(SID) == STAT_ID


# --- T-ENE-03: rewrite on change ------------------------------------------------------


async def test_rewrite_from_the_changed_day(
    hass: HomeAssistant, utc, import_spy: MagicMock
) -> None:
    """A corrected past period or tax rate rewrites from its day on."""
    utc("2027-01-10")
    svc = fixed_service()
    runtime = make_runtime(hass, svc)
    await async_update_statistics(runtime)
    assert await read_sums(hass) == steady("2027-01-01", 10)
    written_days(import_spy)

    await async_update_statistics(runtime)
    assert written_days(import_spy) == []

    # A new price period in the past: 2.00 net from January 6.
    double = comp(c.KIND_BASE_FEE, "2.00", c.BASIS_PER_DAY)
    svc.contracts[0].price_periods.append(period("2027-01-06", comp(), double))
    store(runtime, svc)
    await async_update_statistics(runtime)
    assert written_days(import_spy) == day_range("2027-01-06", "2027-01-10")
    until_5 = steady("2027-01-01", 5)
    assert await read_sums(hass) == until_5 | steady("2027-01-06", 5, 238, 595)

    # A past tax rate: 7 % from January 8, so 2.14 per day.
    svc.tax_periods.append(TaxPeriod(d("2027-01-08"), Decimal("7")))
    store(runtime, svc)
    await async_update_statistics(runtime)
    assert written_days(import_spy) == day_range("2027-01-08", "2027-01-10")
    assert await read_sums(hass) == (
        until_5 | steady("2027-01-06", 2, 238, 595) | steady("2027-01-08", 3, 214, 1071)
    )


async def test_first_start_moves(hass: HomeAssistant, utc) -> None:
    """A later start clears the earlier rows, an earlier one adds rows."""
    utc("2027-01-10")
    runtime = make_runtime(hass, fixed_service("2027-01-03"))
    await async_update_statistics(runtime)
    assert await read_sums(hass) == steady("2027-01-03", 8)

    store(runtime, fixed_service("2027-01-05"))
    await async_update_statistics(runtime)
    assert await read_sums(hass) == steady("2027-01-05", 6)

    store(runtime, fixed_service("2027-01-02"))
    await async_update_statistics(runtime)
    assert await read_sums(hass) == steady("2027-01-02", 9)


@pytest.mark.parametrize("after", ["no_contract", "unit_price_only", "future_start"])
async def test_nothing_left_clears_the_statistic(
    hass: HomeAssistant, utc, after: str
) -> None:
    """No contract, no fixed component or no started contract: no statistic."""
    utc("2027-01-10")
    runtime = make_runtime(hass, fixed_service())
    await async_update_statistics(runtime)
    assert STAT_ID in await metadata(hass)

    changed = {
        "no_contract": service(c.CATEGORY_ELECTRICITY),
        "unit_price_only": service(c.CATEGORY_ELECTRICITY, contract()),
        "future_start": fixed_service("2027-02-01"),
    }[after]
    store(runtime, changed)
    await async_update_statistics(runtime)

    assert STAT_ID not in await metadata(hass)
    assert await read_rows(hass) == []


async def test_clear_at_setup(hass: HomeAssistant, utc) -> None:
    """A new runtime clears a statistic the data no longer gives."""
    utc("2027-01-10")
    runtime = make_runtime(hass, fixed_service())
    await async_update_statistics(runtime)
    assert STAT_ID in await metadata(hass)

    store(runtime, service(c.CATEGORY_ELECTRICITY))
    await async_update_statistics(restarted(runtime))

    assert STAT_ID not in await metadata(hass)


# --- T-ENE-04: daily append and catch-up ----------------------------------------------


async def test_midnight_appends_one_row(
    hass: HomeAssistant, utc, freezer: FrozenDateTimeFactory, import_spy: MagicMock
) -> None:
    """The daily tick writes the new day's row only."""
    utc("2027-01-05")
    runtime = make_runtime(hass, fixed_service())
    await async_update_statistics(runtime)
    written_days(import_spy)

    freezer.move_to("2027-01-06T00:00:00+00:00")
    await async_update_statistics(runtime)

    assert written_days(import_spy) == [d("2027-01-06")]
    assert await read_sums(hass) == steady("2027-01-01", 6)


async def test_restart_catches_up(
    hass: HomeAssistant, utc, import_spy: MagicMock
) -> None:
    """After days without a tick only the missing rows are written."""
    utc("2027-01-05")
    runtime = make_runtime(hass, fixed_service())
    await async_update_statistics(runtime)
    written_days(import_spy)

    runtime = restarted(runtime)
    await async_update_statistics(runtime)
    assert written_days(import_spy) == []

    utc("2027-01-09")
    await async_update_statistics(restarted(runtime))
    assert written_days(import_spy) == day_range("2027-01-06", "2027-01-09")
    assert await read_sums(hass) == steady("2027-01-01", 9)


@pytest.mark.parametrize("cause", ["deleted", "different"])
async def test_restart_rewrites_in_full(
    hass: HomeAssistant, utc, import_spy: MagicMock, cause: str
) -> None:
    """A missing or different last row rewrites the whole statistic."""
    utc("2027-01-05")
    runtime = make_runtime(hass, fixed_service())
    await async_update_statistics(runtime)
    await async_wait_recording_done(hass)
    written_days(import_spy)

    # Untaxed now, 1.00 per day; the start moved, so old rows must go too.
    expected_first, cents = "2027-01-01", 119
    if cause == "deleted":
        get_instance(hass).async_clear_statistics([STAT_ID])
    else:
        store(runtime, fixed_service("2027-01-02", taxed=False))
        expected_first, cents = "2027-01-02", 100
    await async_update_statistics(restarted(runtime))

    assert written_days(import_spy) == day_range(expected_first, "2027-01-05")
    count = len(day_range(expected_first, "2027-01-05"))
    assert await read_sums(hass) == steady(expected_first, count, cents)


async def test_restart_after_a_rename(
    hass: HomeAssistant, utc, import_spy: MagicMock
) -> None:
    """The reload after a rename updates the name with one row."""
    utc("2027-01-05")
    runtime = make_runtime(hass, fixed_service())
    await async_update_statistics(runtime)
    written_days(import_spy)

    subentry = next(iter(runtime.entry.subentries.values()))
    hass.config_entries.async_update_subentry(runtime.entry, subentry, title="Power")
    await async_update_statistics(restarted(runtime))

    assert written_days(import_spy) == [d("2027-01-05")]
    name = (await metadata(hass))[STAT_ID]["name"]
    assert name.casefold() == "power fixed costs"
    assert await read_sums(hass) == steady("2027-01-01", 5)


@pytest.mark.parametrize("restart", [False, True])
async def test_time_zone_change_rewrites(
    hass: HomeAssistant, utc, restart: bool
) -> None:
    """Rows move to the midnights of the new time zone; none stay behind."""
    utc("2027-01-05")
    runtime = make_runtime(hass, fixed_service())
    await async_update_statistics(runtime)
    assert len(await read_starts(hass)) == 5

    await hass.config.async_set_time_zone("Asia/Kolkata")
    if restart:
        runtime = restarted(runtime)
    await async_update_statistics(runtime)

    assert await read_starts(hass) == [
        datetime(2026, 12, 31, 19, tzinfo=UTC) + timedelta(days=i) for i in range(5)
    ]
    assert await read_sums(hass) == steady("2027-01-01", 5)


async def test_no_rows_after_today(hass: HomeAssistant, utc) -> None:
    """A clock set back leaves no future rows."""
    utc("2027-01-05")
    runtime = make_runtime(hass, fixed_service())
    await async_update_statistics(runtime)

    utc("2027-01-03")
    await async_update_statistics(runtime)

    assert await read_sums(hass) == steady("2027-01-01", 3)


# --- ENE-06 and STO-04: removal -------------------------------------------------------


async def test_clear_one_statistic(hass: HomeAssistant, utc) -> None:
    """A removed service loses its statistic, and it is not written again."""
    utc("2027-01-05")
    other = f"{DOMAIN}:fixed_costs_00000000000040008000000000000002"
    runtime = make_runtime(hass, fixed_service(), fixed_service(name="Gas"))
    await async_update_statistics(runtime)
    assert set(await metadata(hass)) == {STAT_ID, other}

    del runtime.data["services"][SID]
    await async_clear_statistic(hass, SID)
    await async_update_statistics(runtime)

    assert set(await metadata(hass)) == {other}
    assert await read_sums(hass, other) == steady("2027-01-01", 5)


async def test_clear_all_statistics(hass: HomeAssistant, utc) -> None:
    """Removing the hub clears the statistics of this integration only."""
    utc("2027-01-05")
    runtime = make_runtime(hass, fixed_service(), fixed_service(name="Gas"))
    await async_update_statistics(runtime)
    foreign = {
        "statistic_id": "synthetic:other",
        "source": "synthetic",
        "name": "Other",
        "unit_of_measurement": CURRENCY,
        "unit_class": None,
        "mean_type": StatisticMeanType.NONE,
        "has_sum": True,
    }
    async_add_external_statistics(
        hass, foreign, [{"start": datetime(2027, 1, 1, tzinfo=UTC), "sum": 1.0}]
    )

    await async_clear_all_statistics(hass)

    assert set(await metadata(hass)) == {"synthetic:other"}


async def test_rewrite_after_clearing_all(
    hass: HomeAssistant, utc, import_spy: MagicMock
) -> None:
    """The same runtime writes in full again after all statistics were cleared."""
    utc("2027-01-05")
    runtime = make_runtime(hass, fixed_service())
    await async_update_statistics(runtime)
    written_days(import_spy)

    await async_clear_all_statistics(hass)
    await async_update_statistics(runtime)

    assert written_days(import_spy) == day_range("2027-01-01", "2027-01-05")
    assert await read_sums(hass) == steady("2027-01-01", 5)


async def test_unreadable_service_is_skipped(hass: HomeAssistant, utc) -> None:
    """Broken data of one service does not stop the others."""
    utc("2027-01-05")
    other = f"{DOMAIN}:fixed_costs_00000000000040008000000000000002"
    runtime = make_runtime(hass, fixed_service(), fixed_service(name="Gas"))
    runtime.data["services"][SID]["contracts"] = "broken"

    await async_update_statistics(runtime)

    assert set(await metadata(hass)) == {other}


# --- T-ENE-05: Core behaviour relied on (18.1) ----------------------------------------


async def test_core_behaviour(hass: HomeAssistant, utc) -> None:
    """Import updates rows, a ranged clear, and what the import rejects."""
    utc("2027-01-05")
    stat_id = "synthetic:contract"
    meta = {
        "statistic_id": stat_id,
        "source": "synthetic",
        "name": "Contract",
        "unit_of_measurement": CURRENCY,
        "unit_class": None,
        "mean_type": StatisticMeanType.NONE,
        "has_sum": True,
    }
    starts = [datetime(2027, 1, day, tzinfo=UTC) for day in (1, 2, 3)]

    def rows(*values: float) -> list[dict[str, Any]]:
        return [
            {"start": start, "state": value, "sum": value}
            for start, value in zip(starts, values, strict=False)
        ]

    async_add_external_statistics(hass, dict(meta), rows(1.0, 2.0, 3.0))
    await async_wait_recording_done(hass)
    async_add_external_statistics(hass, dict(meta), rows(4.0, 5.0))
    assert list((await read_sums(hass, stat_id)).values()) == [4.0, 5.0, 3.0]

    with pytest.raises(ValueError):
        get_instance(hass).async_clear_statistics([stat_id], end_time=starts[1])
    get_instance(hass).async_clear_statistics(
        [stat_id], start_time=datetime(1970, 1, 1, tzinfo=UTC), end_time=starts[2]
    )
    assert await read_sums(hass, stat_id) == {d("2027-01-03"): 3.0}

    for key in ("mean_type", "unit_class"):
        with pytest.raises(HomeAssistantError):
            async_add_external_statistics(
                hass, {k: v for k, v in meta.items() if k != key}, rows(1.0)
            )
    with pytest.raises(HomeAssistantError):
        async_add_external_statistics(
            hass,
            dict(meta),
            [{"start": datetime(2027, 1, 1, 0, 30, tzinfo=UTC), "sum": 1.0}],
        )
