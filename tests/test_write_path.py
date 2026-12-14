"""One write path under the runtime's lock (T-ARC-08: ARC-12, B-01).

A recomputation that is held at an await while a flow, the panel and an
import each save a change must not write its older models back over those
changes. All data is synthetic.
"""

from __future__ import annotations

import asyncio
from collections.abc import Callable
from typing import Any
from unittest.mock import patch

import pytest
from freezegun.api import FrozenDateTimeFactory
from homeassistant.config_entries import SOURCE_RECONFIGURE
from homeassistant.core import HomeAssistant
from pytest_homeassistant.typing import WebSocketGenerator

from custom_components.household_contracts.const import DOMAIN, SUBENTRY_TYPE_SERVICE

from .household import (
    NOON,
    contract,
    record,
    service_id,
    setup_household,
    stored,
    subentry,
)

pytestmark = pytest.mark.usefixtures("recorder_mock")


@pytest.fixture(autouse=True)
async def berlin(
    recorder_mock: Any, hass: HomeAssistant, freezer: FrozenDateTimeFactory
) -> None:
    """Local time zone Europe/Berlin, noon of the synthetic today."""
    await hass.config.async_set_time_zone("Europe/Berlin")
    freezer.move_to(NOON)


# The price guarantee of every contract ends on this day; with the default
# lead of 56 days its reminder is the day after the synthetic today.
GUARANTEE_UNTIL = "2027-08-11"
NEXT_DAY = "2027-06-16"


def guaranteed(number: int, key: str) -> dict[str, Any]:
    """A service record whose price guarantee becomes due tomorrow."""
    return record(
        contract(
            number,
            key,
            "2027-01-01",
            guarantee_type="fixed_price",
            guarantee_until=GUARANTEE_UNTIL,
        )
    )


async def until(check: Callable[[], bool]) -> None:
    """Let the other tasks run until `check` holds.

    `sleep(0)` only: the frozen clock never ends a real sleep.
    """
    for _ in range(100_000):
        if check():
            return
        await asyncio.sleep(0)
    raise AssertionError("condition not reached")


@pytest.mark.xfail(strict=True, reason="B-01")
async def test_changes_saved_during_a_recomputation_are_kept(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    hass_ws_client: WebSocketGenerator,
    freezer: FrozenDateTimeFactory,
) -> None:
    """Flow, panel and import each save while a recomputation waits; all three
    changes survive, together with the states the recomputation changed."""
    entry = await setup_household(
        hass,
        hass_storage,
        (subentry(1, "Synthetic one"), guaranteed(1, "electricity_1")),
        (subentry(2, "Synthetic two"), guaranteed(2, "electricity_2")),
        (subentry(3, "Synthetic three"), guaranteed(3, "electricity_3")),
    )
    runtime = entry.runtime_data
    ws = await hass_ws_client(hass)

    # The panel's draft and the import's data are read before the hold.
    await ws.send_json_auto_id(
        {"type": f"{DOMAIN}/service", "service_id": service_id(2)}
    )
    read = (await ws.receive_json())["result"]
    draft = read["data"]
    draft["contracts"][0]["tariff"] = "Changed by the panel"
    exported = await hass.services.async_call(
        DOMAIN,
        "export_history",
        {"service": service_id(3)},
        blocking=True,
        return_response=True,
    )
    exported["contracts"][0]["tariff"] = "Changed by an import"
    subentry_one = next(
        sid for sid, sub in entry.subentries.items() if sub.title == "Synthetic one"
    )
    flow = await hass.config_entries.subentries.async_init(
        (entry.entry_id, SUBENTRY_TYPE_SERVICE),
        context={"source": SOURCE_RECONFIGURE, "subentry_id": subentry_one},
    )
    for user_input in (
        {"next_step_id": "tax_periods"},
        {"next_step_id": "tax_period_add"},
        {"valid_from": "2027-01-01", "rate": 7.0},
    ):
        flow = await hass.config_entries.subentries.async_configure(
            flow["flow_id"], user_input
        )
    assert flow["step_id"] == "confirm"

    held = asyncio.Event()
    release = asyncio.Event()
    original = runtime._async_update_balances

    async def hold(today: Any) -> None:
        if not release.is_set():
            held.set()
            await release.wait()
        await original(today)

    records = runtime.data["services"]
    with patch.object(runtime, "_async_update_balances", hold):
        freezer.move_to(f"{NEXT_DAY} 12:00:00+02:00")
        recompute = hass.async_create_task(runtime.async_recompute())
        await held.wait()

        flow_task = hass.async_create_task(
            hass.config_entries.subentries.async_configure(flow["flow_id"], {})
        )
        await until(lambda: len(records[service_id(1)]["tax_periods"]) == 2)
        await ws.send_json_auto_id(
            {
                "type": f"{DOMAIN}/save",
                "service_id": service_id(2),
                "data": draft,
                "revision": read["revision"],
            }
        )
        panel_task = hass.async_create_task(ws.receive_json())
        await until(
            lambda: (
                records[service_id(2)]["contracts"][0]["tariff"]
                == "Changed by the panel"
            )
        )
        import_task = hass.async_create_task(
            hass.services.async_call(
                DOMAIN,
                "import_history",
                {"service": service_id(3), "data": exported},
                blocking=True,
                return_response=True,
            )
        )
        await until(
            lambda: (
                records[service_id(3)]["contracts"][0]["tariff"]
                == "Changed by an import"
            )
        )

        release.set()
        await recompute
        await flow_task
        saved = await panel_task
        await import_task
        await hass.async_block_till_done()

    assert saved["success"], saved
    assert saved["result"]["saved"] is True
    content = stored(hass_storage)["services"]
    assert len(content[service_id(1)]["tax_periods"]) == 2
    assert content[service_id(2)]["contracts"][0]["tariff"] == "Changed by the panel"
    assert content[service_id(3)]["contracts"][0]["tariff"] == "Changed by an import"
    for number in (1, 2, 3):
        state = content[service_id(number)]["contracts"][0]["deadline_states"][
            f"electricity_{number}.price_guarantee_end"
        ]
        assert state["due_fired"] == NEXT_DAY
    models = runtime.models
    assert len(models[service_id(1)].tax_periods) == 2
    assert models[service_id(2)].contracts[0].tariff == "Changed by the panel"
    assert models[service_id(3)].contracts[0].tariff == "Changed by an import"
