"""Deadline events (T-IFC-02, T-DLN-04 and T-DLN-02 interface part).

IFC-02, IFC-05, DLN-02, DLN-05, DLN-06, STO-04. All data is synthetic.
"""

from __future__ import annotations

import json
from typing import Any

import pytest
from freezegun.api import FrozenDateTimeFactory
from homeassistant.const import EVENT_HOMEASSISTANT_STARTED
from homeassistant.core import CoreState, HomeAssistant

from custom_components.household_contracts.const import DOMAIN

from .household import (
    NOON,
    capture,
    changes,
    contract,
    period,
    record,
    service_id,
    setup_household,
    stored,
    subentry,
    unit,
)
from .test_runtime import advance_to
from .test_store import setup_hub_with, stored_file

pytestmark = pytest.mark.usefixtures("recorder_mock")

TERM_END = "electricity_1.term_end"
GUARANTEE = "electricity_2.price_guarantee_end"
RECORD_FIELDS = {
    "key",
    "kind",
    "title",
    "date",
    "remind_on",
    "effective",
    "service",
    "service_id",
    "contract",
    "contract_key",
    "contract_id",
    "due",
    "overdue",
}


@pytest.fixture(autouse=True)
async def berlin(
    recorder_mock: Any, hass: HomeAssistant, freezer: FrozenDateTimeFactory
) -> None:
    """Local time zone Europe/Berlin, noon of the synthetic today."""
    await hass.config.async_set_time_zone("Europe/Berlin")
    freezer.move_to(NOON)


def household() -> list[tuple[Any, dict[str, Any]]]:
    """Two services: a term end whose reminder is reached, and a guarantee end."""
    first = record(
        contract(
            1,
            "electricity_1",
            "2026-08-01",
            period(1, "2026-08-01", unit("0.2500")),
            renewal="none",
            minimum_term=12,
        )
    )
    second = record(
        contract(
            2,
            "electricity_2",
            "2027-01-01",
            period(2, "2027-01-01", unit("0.3100")),
            guarantee_type="full",
            guarantee_until="2027-12-31",
            source_ref="REF-G2",
        )
    )
    return [(subentry(1, "First power"), first), (subentry(2, "Second power"), second)]


def states(hass_storage: dict[str, Any], number: int) -> dict[str, Any]:
    """The deadline states of the first contract of a service."""
    services = stored(hass_storage)["services"]
    return services[service_id(number)]["contracts"][0]["deadline_states"]


async def start(hass: HomeAssistant) -> None:
    """Home Assistant finishes starting."""
    hass.set_state(CoreState.running)
    hass.bus.async_fire(EVENT_HOMEASSISTANT_STARTED)
    await hass.async_block_till_done()


async def test_events_wait_for_the_start(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """Setup events come after the start; `added` before `due` (DLN-05, DLN-06)."""
    events = capture(hass)
    hass.set_state(CoreState.starting)
    await setup_household(hass, hass_storage, *household())
    assert events == []

    await start(hass)
    assert changes(events) == [
        ("added", TERM_END),
        ("due", TERM_END),
        ("added", GUARANTEE),
    ]
    first = events[0].data
    assert first["interface_version"] == 1
    assert "decision" not in first
    deadline = first["deadline"]
    assert set(deadline) == RECORD_FIELDS
    assert deadline == deadline | {
        "kind": "term_end",
        "date": "2027-07-31",
        "remind_on": "2027-06-05",
        "effective": "2027-07-31",
        "service": "First power",
        "service_id": service_id(1),
        "contract": "Supplier A",
        "contract_key": "electricity_1",
        "due": True,
        "overdue": False,
    }
    guarantee = events[2].data["deadline"]
    assert guarantee["guarantee_type"] == "full"
    assert guarantee["source_ref"] == "REF-G2"
    # Events carry no amounts.
    text = json.dumps([event.data for event in events])
    assert "0.25" not in text
    assert "0.31" not in text

    assert states(hass_storage, 1)[TERM_END] == states(hass_storage, 1)[TERM_END] | {
        "first_listed": "2027-06-15",
        "due_fired": "2027-06-15",
    }
    assert states(hass_storage, 2)[GUARANTEE]["due_fired"] is None

    # A further evaluation fires nothing.
    await hass.config_entries.async_entries(DOMAIN)[0].runtime_data.async_recompute()
    assert len(events) == 3


async def test_due_reached_while_down_fires_once_after_start(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    freezer: FrozenDateTimeFactory,
) -> None:
    """A `due` reached during a downtime is fired once after the start."""
    services = household()
    services[1][1]["contracts"][0]["deadline_states"] = {
        GUARANTEE: {"first_listed": "2027-06-15", "due_fired": None}
    }
    freezer.move_to("2027-11-10 12:00:00+01:00")
    events = capture(hass)
    hass.set_state(CoreState.starting)
    await setup_household(hass, hass_storage, services[1])
    assert events == []

    await start(hass)
    assert changes(events) == [("due", GUARANTEE)]
    assert states(hass_storage, 2)[GUARANTEE]["due_fired"] == "2027-11-10"

    await advance_to(hass, freezer, "2027-11-11 00:00:01+01:00")
    assert len(events) == 1


async def test_due_at_midnight_and_lead_change_after_due(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    freezer: FrozenDateTimeFactory,
) -> None:
    """`due` fires at the tick of `remind_on`, once, also after a lead change."""
    entry = await setup_household(hass, hass_storage, household()[1])
    events = capture(hass)

    await advance_to(hass, freezer, "2027-11-04 23:59:59+01:00")
    assert events == []
    await advance_to(hass, freezer, "2027-11-05 00:00:01+01:00")
    assert changes(events) == [("due", GUARANTEE)]

    hass.config_entries.async_update_entry(
        entry, options={"lead_price_guarantee_end": 7}
    )
    await hass.async_block_till_done()
    hass.config_entries.async_update_entry(
        entry, options={"lead_price_guarantee_end": 70}
    )
    await hass.async_block_till_done()
    assert changes(events) == [
        ("due", GUARANTEE),
        ("updated", GUARANTEE),
        ("updated", GUARANTEE),
    ]
    assert events[-1].data["deadline"]["remind_on"] == "2027-10-22"


async def test_event_sequence(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """Add, update, complete, reopen and remove (IFC-02)."""
    entry = await setup_household(hass, hass_storage, household()[1])
    runtime = entry.runtime_data
    events = capture(hass)

    # A changed date updates the deadline under the same key.
    contract_data = runtime.data["services"][service_id(2)]["contracts"][0]
    contract_data["guarantee_until"] = "2027-11-30"
    await runtime.async_save_and_recompute()
    assert changes(events) == [("updated", GUARANTEE)]
    assert events[-1].data["deadline"]["date"] == "2027-11-30"

    # Completing fires `completed` with the decision.
    await hass.services.async_call(
        DOMAIN,
        "complete_deadline",
        {"key": GUARANTEE, "decision": "keep"},
        blocking=True,
    )
    assert changes(events)[-1] == ("completed", GUARANTEE)
    assert events[-1].data["decision"] == "keep"

    # Reopening lists the key again with `added`.
    await hass.services.async_call(
        DOMAIN, "reopen_deadline", {"key": GUARANTEE}, blocking=True
    )
    assert changes(events)[-1] == ("added", GUARANTEE)

    # Clearing the guarantee removes the deadline.
    runtime = entry.runtime_data
    contract_data = runtime.data["services"][service_id(2)]["contracts"][0]
    contract_data["guarantee_until"] = None
    await runtime.async_save_and_recompute()
    assert changes(events)[-1] == ("removed", GUARANTEE)
    assert len(events) == 4


async def test_updated_on_rename_supplier_and_language(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """Service name, supplier and language change the title (DLN-02)."""
    entry = await setup_household(hass, hass_storage, household()[1])
    events = capture(hass)

    sub = next(iter(entry.subentries.values()))
    hass.config_entries.async_update_subentry(entry, sub, title="Renamed power")
    await hass.async_block_till_done()
    assert changes(events) == [("updated", GUARANTEE)]
    assert events[-1].data["deadline"]["title"].startswith("Renamed power: ")

    runtime = entry.runtime_data
    runtime.data["services"][service_id(2)]["contracts"][0]["supplier"] = "Other"
    await runtime.async_save_and_recompute()
    assert changes(events)[-1] == ("updated", GUARANTEE)
    assert events[-1].data["deadline"]["title"].endswith("(Other)")

    english = events[-1].data["deadline"]["title"]
    await hass.config.async_update(language="de")
    await hass.async_block_till_done()
    assert changes(events)[-1] == ("updated", GUARANTEE)
    assert events[-1].data["deadline"]["title"] != english
    assert len(events) == 3


async def test_removed_with_the_contract_and_the_service(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """Deleting a contract or a service removes its deadlines (DLN-04, STO-04)."""
    entry = await setup_household(hass, hass_storage, *household())
    events = capture(hass)

    runtime = entry.runtime_data
    runtime.data["services"][service_id(2)]["contracts"] = []
    await runtime.async_save_and_recompute()
    assert changes(events) == [("removed", GUARANTEE)]
    assert events[-1].data["deadline"]["service"] == "Second power"

    removed = next(
        sub for sub in entry.subentries.values() if sub.unique_id == service_id(1)
    )
    hass.config_entries.async_remove_subentry(entry, removed.subentry_id)
    await hass.async_block_till_done()
    assert changes(events)[-1] == ("removed", TERM_END)
    assert events[-1].data["deadline"]["service"] == "First power"
    assert len(events) == 2


async def test_removed_service_while_not_loaded_after_start(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """A record without its subentry gives `removed` after the start (STO-04)."""
    first = household()[0][1]
    first["contracts"][0]["deadline_states"] = {
        TERM_END: {"first_listed": "2027-06-01", "due_fired": "2027-06-05"}
    }
    second_sub, second = household()[1]
    hass_storage_data = {
        "services": {service_id(1): first, service_id(2): second},
    }
    hass_storage["household_contracts"] = stored_file(hass_storage_data, 1, 1)
    events = capture(hass)
    hass.set_state(CoreState.starting)
    await setup_hub_with(hass, second_sub)
    assert events == []

    await start(hass)
    assert ("removed", TERM_END) in changes(events)
    removed = next(e for e in events if e.data["change"] == "removed")
    # The service name went with the subentry.
    assert removed.data["deadline"]["service_id"] == service_id(1)
    assert removed.data["deadline"]["date"] == "2027-07-31"
