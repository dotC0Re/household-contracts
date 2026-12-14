"""One service's failure stays its own (T-ARC-09: ARC-02 amended, B-02, B-06).

A service whose stored data can be read but not evaluated, and a recorder
error for one service while writing statistics, must not stop the other
services. All data is synthetic.
"""

from __future__ import annotations

import logging
from typing import Any
from unittest.mock import patch

import pytest
from freezegun.api import FrozenDateTimeFactory
from homeassistant.config_entries import ConfigEntryState
from homeassistant.core import HomeAssistant
from homeassistant.helpers import issue_registry as ir

from custom_components.household_contracts import cost_statistics, statistics
from custom_components.household_contracts.const import DOMAIN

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
from .meters import POWER_METER, add_meter, hourly, meter_subentry, utc

pytestmark = pytest.mark.usefixtures("recorder_mock")

OPEN_DEADLINES = "sensor.household_contracts_open_deadlines"
ISSUE = "service_not_evaluated"
BROKEN_METER = "test:synthetic_broken_meter"


@pytest.fixture(autouse=True)
async def berlin(
    recorder_mock: Any, hass: HomeAssistant, freezer: FrozenDateTimeFactory
) -> None:
    """Local time zone Europe/Berlin, noon of the synthetic today."""
    await hass.config.async_set_time_zone("Europe/Berlin")
    freezer.move_to(NOON)


def good(number: int = 2) -> dict[str, Any]:
    """A fixed-term contract with a price guarantee and a base fee."""
    return record(
        contract(
            number,
            f"electricity_{number}",
            "2027-01-01",
            period(number, "2027-01-01", unit("0.3000"), fee("12.00")),
            renewal="fixed",
            minimum_term=12,
            renewal_months=12,
            notice_period=months(1),
            guarantee_type="fixed_price",
            guarantee_until="2027-12-31",
        )
    )


def unknown_unit() -> dict[str, Any]:
    """A notice period in a unit this release does not know (STO-02)."""
    return record(
        contract(
            1,
            "electricity_1",
            "2027-01-01",
            renewal="fixed",
            minimum_term=12,
            renewal_months=12,
            notice_period={"number": 2, "unit": "fortnights"},
        )
    )


def unknown_renewal() -> dict[str, Any]:
    """A renewal value this release does not know (STO-02)."""
    return record(
        contract(
            1,
            "electricity_1",
            "2027-01-01",
            renewal="evergreen",
            minimum_term=12,
            notice_period=months(1),
        )
    )


@pytest.mark.xfail(strict=True, reason="B-02")
@pytest.mark.parametrize("bad", [unknown_unit, unknown_renewal])
async def test_service_that_cannot_be_evaluated_is_skipped(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    caplog: pytest.LogCaptureFixture,
    bad: Any,
) -> None:
    """The other service is evaluated, setup succeeds, an issue is raised and
    the log names the error class."""
    entry = await setup_household(
        hass,
        hass_storage,
        (subentry(1, "Synthetic bad"), bad()),
        (subentry(2, "Synthetic good"), good()),
    )

    assert entry.state is ConfigEntryState.LOADED
    keys = [r["key"] for r in hass.states.get(OPEN_DEADLINES).attributes["deadlines"]]
    assert "electricity_2.price_guarantee_end" in keys
    assert not any(key.startswith("electricity_1.") for key in keys)
    issue = ir.async_get(hass).async_get_issue(DOMAIN, f"{ISSUE}_{service_id(1)}")
    assert issue is not None
    assert issue.translation_key == ISSUE
    assert issue.translation_placeholders == {"service": "Synthetic bad"}
    assert (
        ir.async_get(hass).async_get_issue(DOMAIN, f"{ISSUE}_{service_id(2)}") is None
    )
    messages = [r.getMessage() for r in caplog.records if r.levelno >= logging.WARNING]
    assert any(
        service_id(1) in message and "CalculationError" in message
        for message in messages
    )


@pytest.mark.xfail(strict=True, reason="B-06")
async def test_recorder_error_of_one_service_writes_the_others(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    caplog: pytest.LogCaptureFixture,
) -> None:
    """A recorder error reading the first service's fixed-cost statistic does
    not stop the second one's (ENE-04)."""
    first = statistics.statistic_id(service_id(1))
    original = statistics.async_read_stored

    async def failing(hass: HomeAssistant, stat_id: str) -> Any:
        if stat_id == first:
            raise OSError("synthetic recorder failure")
        return await original(hass, stat_id)

    with (
        patch.object(statistics, "async_read_stored", failing),
        patch.object(
            statistics,
            "async_add_external_statistics",
            wraps=statistics.async_add_external_statistics,
        ) as written,
    ):
        await setup_household(
            hass,
            hass_storage,
            (subentry(1, "Synthetic one"), good(1)),
            (subentry(2, "Synthetic two"), good(2)),
        )

    ids = {call.args[1]["statistic_id"] for call in written.call_args_list}
    assert ids == {statistics.statistic_id(service_id(2))}
    messages = [r.getMessage() for r in caplog.records if r.levelno >= logging.WARNING]
    assert any(
        service_id(1) in message and "OSError" in message for message in messages
    )


@pytest.mark.xfail(strict=True, reason="B-06")
async def test_meter_error_of_one_service_writes_the_others(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    freezer: FrozenDateTimeFactory,
    caplog: pytest.LogCaptureFixture,
) -> None:
    """A recorder error checking the first service's meter does not stop the
    second one's consumption cost statistic (ENE-08)."""
    await hass.config.async_set_time_zone("UTC")
    freezer.move_to("2027-01-03T12:30:00+00:00")
    await add_meter(hass, POWER_METER, hourly(utc("2027-01-02T00:00"), [1.0] * 24))
    original = cost_statistics.async_meter_problem

    async def failing(hass: HomeAssistant, stat_id: str, *args: Any) -> Any:
        if stat_id == BROKEN_METER:
            raise OSError("synthetic recorder failure")
        return await original(hass, stat_id, *args)

    def priced(number: int) -> dict[str, Any]:
        return record(
            contract(
                number,
                f"electricity_{number}",
                "2027-01-01",
                period(number, "2027-01-01", unit("1")),
            )
        )

    with (
        patch.object(cost_statistics, "async_meter_problem", failing),
        patch.object(
            cost_statistics,
            "async_add_external_statistics",
            wraps=cost_statistics.async_add_external_statistics,
        ) as written,
    ):
        await setup_household(
            hass,
            hass_storage,
            (meter_subentry(1, "Synthetic one", meter=BROKEN_METER), priced(1)),
            (meter_subentry(2, "Synthetic two"), priced(2)),
        )

    ids = {call.args[1]["statistic_id"] for call in written.call_args_list}
    assert ids == {cost_statistics.statistic_id(service_id(2), "electricity")}
    messages = [r.getMessage() for r in caplog.records if r.levelno >= logging.WARNING]
    assert any(
        service_id(1) in message and "OSError" in message for message in messages
    )
