"""Deadline calendar (T-IFC-17, T-ARC-06, the P part of T-SEC-07).

ARC-10, IFC-21, IFC-22, SEC-10. The events are compared with the records of
the open-deadlines entity, which holds the same deadlines (DLN-02). All data
is synthetic; local time is Europe/Berlin, today 2027-06-15.
"""

from __future__ import annotations

import json
from datetime import timedelta
from pathlib import Path
from typing import Any

import pytest
from freezegun.api import FrozenDateTimeFactory
from homeassistant.components.recorder import get_instance, history
from homeassistant.config_entries import ConfigEntryState
from homeassistant.const import STATE_OFF, STATE_ON, STATE_UNAVAILABLE
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers import entity_registry as er
from homeassistant.util import dt as dt_util
from pytest_homeassistant.components.diagnostics import (
    get_diagnostics_for_config_entry,
)
from pytest_homeassistant.components.recorder.common import async_wait_recording_done
from pytest_homeassistant.typing import ClientSessionGenerator, WebSocketGenerator

from custom_components.household_contracts.const import (
    CALENDAR_ENTITY_ID,
    OPEN_DEADLINES_ENTITY_ID,
)

from .household import NOON, record, setup_household, subentry, uid
from .test_diagnostics import household, leaked
from .test_runtime import advance_to
from .test_services import (
    CANCEL_1,
    GUARANTEE,
    SPECIAL,
    complete,
    fixed_contract,
    reopen,
)

pytestmark = pytest.mark.usefixtures("recorder_mock")

TRANSLATIONS = (
    Path(__file__).parents[1]
    / "custom_components"
    / "household_contracts"
    / "translations"
)

# A notice whose special cancellation lay before today: skipped at setup.
SKIPPED = "electricity_1.special_cancel_by.00000004"
# A completed key whose notice is gone: no basis, no date (D-81).
GONE = "electricity_1.special_cancel_by.00000009"

# The calendar's event attributes, none recorded (IFC-21).
EVENT_ATTRIBUTES = (
    "message",
    "all_day",
    "start_time",
    "end_time",
    "location",
    "description",
)


@pytest.fixture(autouse=True)
async def berlin(
    recorder_mock: Any, hass: HomeAssistant, freezer: FrozenDateTimeFactory
) -> None:
    """Local time zone Europe/Berlin, noon of the synthetic today."""
    await hass.config.async_set_time_zone("Europe/Berlin")
    freezer.move_to(NOON)


def texts(language: str) -> dict[str, Any]:
    """The backend translations of a language."""
    return json.loads((TRANSLATIONS / f"{language}.json").read_text(encoding="utf-8"))


def fixed_record(**fields: Any) -> dict[str, Any]:
    """The fixed contract of the action tests, with a skipped notice and the
    completed state of a notice that no longer exists."""
    item = record(
        fixed_contract(
            deadline_states={
                SKIPPED: {"skipped": True},
                GONE: {"completed": "2027-05-02", "decision": "keep"},
            },
            **fields,
        )
    )
    item["contracts"][0]["notices"].append(
        {
            "notice_id": uid(2, 4),
            "received": "2027-02-01",
            "effective": "2027-04-01",
            "kind": "increase",
        }
    )
    return item


async def setup(hass: HomeAssistant, hass_storage: dict[str, Any]):
    """A hub with one electricity service holding the fixed contract."""
    return await setup_household(hass, hass_storage, (subentry(1), fixed_record()))


def records(hass: HomeAssistant) -> dict[str, dict[str, Any]]:
    """The open-deadlines records by key."""
    state = hass.states.get(OPEN_DEADLINES_ENTITY_ID)
    return {item["key"]: item for item in state.attributes["deadlines"]}


async def events(
    hass: HomeAssistant, start: str = "2027-01-01", end: str = "2029-01-01"
) -> list[dict[str, Any]]:
    """The events of a range through `calendar.get_events` (local midnights)."""
    response = await hass.services.async_call(
        "calendar",
        "get_events",
        {
            "entity_id": CALENDAR_ENTITY_ID,
            "start_date_time": f"{start} 00:00:00",
            "end_date_time": f"{end} 00:00:00",
        },
        blocking=True,
        return_response=True,
    )
    return response[CALENDAR_ENTITY_ID]["events"]


async def uids(hass: HomeAssistant) -> list[str]:
    """The `uid` of every event, from the entity's own event objects."""
    entity = hass.data["calendar"].get_entity(CALENDAR_ENTITY_ID)
    start = dt_util.parse_datetime("2027-01-01 00:00:00+01:00")
    end = dt_util.parse_datetime("2029-01-01 00:00:00+01:00")
    return [item.uid for item in await entity.async_get_events(hass, start, end)]


def listed_description(item: dict[str, Any], language: str) -> str:
    """The description of a listed deadline (IFC-22, D-79)."""
    data = texts(language)
    common = data["common"]
    kinds = data["selector"]["deadline_kind"]["options"]
    return "\n".join(
        (
            kinds[item["kind"]],
            f"{common['calendar_effective']}: {item['effective']}",
            f"{common['calendar_remind_on']}: {item['remind_on']}",
            f"{common['calendar_contract']}: {item['contract']}",
        )
    )


# --- T-IFC-17: entity, events and updates ---------------------------------------------


async def test_calendar_entity(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """Fixed entity ID, hub device, read-only, the next event (IFC-21)."""
    entry = await setup(hass, hass_storage)

    state = hass.states.get(CALENDAR_ENTITY_ID)
    assert state is not None
    assert state.name == "Household Deadlines"
    assert state.attributes.get("supported_features", 0) == 0
    # No event today; the next one is the special cancellation.
    assert state.state == STATE_OFF
    special = records(hass)[SPECIAL]
    assert state.attributes["message"] == special["title"]
    assert state.attributes["all_day"] is True
    assert state.attributes["start_time"] == f"{special['date']} 00:00:00"
    assert state.attributes["end_time"] == "2027-08-01 00:00:00"
    assert state.attributes["description"] == listed_description(special, "en")

    registry = er.async_get(hass)
    calendar = registry.async_get(CALENDAR_ENTITY_ID)
    assert calendar is not None
    assert calendar.unique_id == f"{entry.entry_id}_deadlines_calendar"
    sensor = registry.async_get(OPEN_DEADLINES_ENTITY_ID)
    assert calendar.device_id == sensor.device_id
    device = dr.async_get(hass).async_get(calendar.device_id)
    assert device.name == "Household"


async def test_events_of_ranges(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """Listed and completed deadlines; skipped and gone ones are left out.

    Every event is an all-day event on the deadline's date with the DLN-02
    title and no amount, location or reference (IFC-22, D-79, D-81).
    """
    await setup(hass, hass_storage)
    await complete(hass, GUARANTEE, "keep")
    listed = records(hass)
    assert GUARANTEE not in listed and SKIPPED not in listed

    found = await events(hass)
    guarantee_date = "2027-09-30"
    expected = sorted(
        [(item["date"], key) for key, item in listed.items()]
        + [(guarantee_date, GUARANTEE)]
    )
    assert await uids(hass) == [key for _, key in expected]
    assert SKIPPED not in await uids(hass) and GONE not in await uids(hass)
    assert [item["start"] for item in found] == [day for day, _ in expected]

    by_start = {item["start"]: item for item in found}
    for key, item in listed.items():
        event = by_start[item["date"]]
        assert event["summary"] == item["title"]
        assert event["description"] == listed_description(item, "en")
        end = dt_util.parse_date(item["date"]) + timedelta(days=1)
        assert event["end"] == end.isoformat()
        assert "location" not in event or not event["location"], key

    done = by_start[guarantee_date]
    kind = texts("en")["selector"]["deadline_kind"]["options"]["price_guarantee_end"]
    assert done["summary"] == f"Synthetic power: {kind} (Supplier A) – done"
    assert done["description"] == "\n".join(
        (
            kind,
            "Takes effect: 2027-10-01",
            "Contract: Supplier A",
            "Decision: Keep",
            "Completed on: 2027-06-15",
        )
    )

    # A range holds the events that overlap it; the end is exclusive.
    assert [e["start"] for e in await events(hass, "2027-09-30", "2027-10-01")] == [
        guarantee_date
    ]
    assert await events(hass, "2027-08-01", "2027-09-30") == []
    assert [e["start"] for e in await events(hass, "2027-07-31", "2027-08-01")] == [
        "2027-07-31"
    ]


async def test_german_installation(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """Same entity ID; name, summary and description in German."""
    hass.config.language = "de"
    await setup(hass, hass_storage)
    await complete(hass, GUARANTEE, "keep")

    state = hass.states.get(CALENDAR_ENTITY_ID)
    assert state is not None
    assert state.name == "Household Fristen"
    special = records(hass)[SPECIAL]
    found = {item["start"]: item for item in await events(hass)}
    assert found[special["date"]]["summary"] == special["title"]
    assert found[special["date"]]["description"] == listed_description(special, "de")
    data = texts("de")
    kind = data["selector"]["deadline_kind"]["options"]["price_guarantee_end"]
    common = data["common"]
    done = found["2027-09-30"]
    assert done["summary"] == (
        f"Synthetic power: {kind} (Supplier A) – {common['calendar_done']}"
    )
    assert done["description"] == "\n".join(
        (
            kind,
            f"{common['calendar_effective']}: 2027-10-01",
            f"{common['calendar_contract']}: Supplier A",
            f"{common['calendar_decision']}: "
            f"{data['selector']['decision']['options']['keep']}",
            f"{common['calendar_completed']}: 2027-06-15",
        )
    )


async def test_updates_after_changes(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """A renamed service, a completion and a reopening update the events."""
    entry = await setup(hass, hass_storage)
    sub = next(iter(entry.subentries.values()))
    hass.config_entries.async_update_subentry(entry, sub, title="Renamed power")
    await hass.async_block_till_done()
    summaries = [item["summary"] for item in await events(hass)]
    assert summaries and all(s.startswith("Renamed power: ") for s in summaries)
    assert (
        hass.states.get(CALENDAR_ENTITY_ID)
        .attributes["message"]
        .startswith("Renamed power: ")
    )

    await complete(hass, CANCEL_1, "keep")
    found = {item["start"]: item for item in await events(hass)}
    assert found["2027-11-30"]["summary"].endswith(" – done")
    # `keep` on a fixed renewal lists the next cycle as its own event.
    assert "electricity_1.cancel_by.2" in await uids(hass)

    await reopen(hass, CANCEL_1)
    found = {item["start"]: item for item in await events(hass)}
    assert not found["2027-11-30"]["summary"].endswith(" – done")
    assert CANCEL_1 in await uids(hass)


async def test_state_on_a_deadline_day_and_the_daily_tick(
    hass: HomeAssistant, hass_storage: dict[str, Any], freezer: FrozenDateTimeFactory
) -> None:
    """On while the deadline day lasts; the next event after the tick."""
    await setup(hass, hass_storage)
    await advance_to(hass, freezer, "2027-07-31 00:00:01+02:00")
    state = hass.states.get(CALENDAR_ENTITY_ID)
    assert state.state == STATE_ON
    assert state.attributes["message"] == records(hass)[SPECIAL]["title"]

    # The day after: off, the next event is the guarantee end; the events
    # still match the open deadlines after the tick.
    await advance_to(hass, freezer, "2027-08-01 00:00:01+02:00")
    state = hass.states.get(CALENDAR_ENTITY_ID)
    assert state.state == STATE_OFF
    assert state.attributes["start_time"] == "2027-09-30 00:00:00"
    listed = records(hass)
    assert await uids(hass) == sorted(
        listed, key=lambda key: (listed[key]["date"], key)
    )


async def test_event_texts_not_recorded(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """The recorder keeps the state, not the event's texts and times."""
    start = dt_util.utcnow() - timedelta(minutes=1)
    await setup(hass, hass_storage)
    await async_wait_recording_done(hass)

    states = await get_instance(hass).async_add_executor_job(
        history.get_significant_states, hass, start, None, [CALENDAR_ENTITY_ID]
    )
    recorded = states[CALENDAR_ENTITY_ID][-1]
    assert recorded.state == STATE_OFF
    for name in EVENT_ATTRIBUTES:
        assert name not in recorded.attributes, name
    assert recorded.attributes["friendly_name"] == "Household Deadlines"


async def test_creating_events_refused(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    hass_ws_client: WebSocketGenerator,
) -> None:
    """Neither the action nor the websocket command creates an event."""
    await setup(hass, hass_storage)
    before = await uids(hass)
    with pytest.raises(HomeAssistantError):
        await hass.services.async_call(
            "calendar",
            "create_event",
            {
                "entity_id": CALENDAR_ENTITY_ID,
                "summary": "Synthetic event",
                "start_date": "2027-07-01",
                "end_date": "2027-07-02",
            },
            blocking=True,
        )
    client = await hass_ws_client(hass)
    await client.send_json_auto_id(
        {
            "type": "calendar/event/create",
            "entity_id": CALENDAR_ENTITY_ID,
            "event": {
                "summary": "Synthetic event",
                "dtstart": "2027-07-01",
                "dtend": "2027-07-02",
            },
        }
    )
    response = await client.receive_json()
    assert response["success"] is False
    assert response["error"]["code"] == "not_supported"
    assert await uids(hass) == before


async def test_reload_and_unload(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """The entity comes back after a reload and goes with the hub (ARC-10)."""
    entry = await setup(hass, hass_storage)
    before = await events(hass)

    assert await hass.config_entries.async_reload(entry.entry_id)
    await hass.async_block_till_done()
    assert entry.state is ConfigEntryState.LOADED
    assert await events(hass) == before
    assert hass.states.get(CALENDAR_ENTITY_ID).state == STATE_OFF

    assert await hass.config_entries.async_unload(entry.entry_id)
    await hass.async_block_till_done()
    assert hass.states.get(CALENDAR_ENTITY_ID).state == STATE_UNAVAILABLE
    assert hass.data["calendar"].get_entity(CALENDAR_ENTITY_ID) is None

    assert await hass.config_entries.async_remove(entry.entry_id)
    await hass.async_block_till_done()
    assert hass.states.get(CALENDAR_ENTITY_ID) is None
    assert er.async_get(hass).async_get(CALENDAR_ENTITY_ID) is None


# --- T-SEC-07 (P): diagnostics with calendar events ----------------------------------


async def test_diagnostics_count_events_only(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    hass_client: ClientSessionGenerator,
) -> None:
    """Diagnostics count the events by state, without labels or dates."""
    entry = await setup_household(hass, hass_storage, *household())
    await complete(hass, "electricity_1.price_guarantee_end", "keep")
    assert len(await uids(hass)) == 4

    data = await get_diagnostics_for_config_entry(hass, hass_client, entry)
    assert data["calendar_events"] == {"open": 3, "completed": 1}
    assert leaked(json.dumps(data)) == []
