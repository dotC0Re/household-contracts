"""Bonuses: model, bonus check deadline, actions, events, store and history.

T-DAT-03 (bonus part: DAT-14, DAT-12), T-DLN-06 (DLN-07, IFC-04, IFC-08)
and T-STO-03 (STO-05, IFC-06). All data is synthetic.
"""

from __future__ import annotations

from copy import deepcopy
from decimal import Decimal
from typing import Any

import pytest
from freezegun.api import FrozenDateTimeFactory
from homeassistant.config_entries import ConfigEntryState
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import ServiceValidationError

from custom_components.household_contracts import domain_const as c
from custom_components.household_contracts.const import (
    DOMAIN,
    STORAGE_KEY,
    STORAGE_MINOR_VERSION,
    STORAGE_VERSION,
)
from custom_components.household_contracts.deadlines import (
    DeadlineError,
    complete_deadline,
    deadline_record,
    evaluate_service,
    parse_key,
    reopen_deadline,
    resolve_deadline,
)
from custom_components.household_contracts.model import (
    Bonus,
    Contract,
    DataError,
    Service,
    ValidationError,
    validate_service,
)
from custom_components.household_contracts.store import HouseholdStore

from . import household as h
from .test_model import codes, contract, d, service
from .test_model import uid as model_uid
from .test_runtime import advance_to
from .test_store import setup_hub_with, stored_file

TODAY = d("2027-06-01")


def bonus(
    expected: str = "2027-09-01",
    amount: str = "50",
    label: str = "Welcome bonus",
    received: str | None = None,
    **kwargs: Any,
) -> Bonus:
    """A bonus of a contract."""
    return Bonus(
        bonus_id=model_uid(),
        label=label,
        amount=Decimal(amount),
        expected=d(expected),
        received=None if received is None else d(received),
        **kwargs,
    )


def with_bonuses(*bonuses: Bonus, **kwargs: Any) -> tuple[Service, Contract]:
    """An electricity service with one contract from 2027-01-01 and bonuses."""
    item = contract(bonuses=list(bonuses), **kwargs)
    return service(c.CATEGORY_ELECTRICITY, item), item


def key_of(item: Bonus) -> str:
    """The bonus check key of a bonus of `electricity_1`."""
    return f"electricity_1.bonus_check.{item.bonus_id[:8]}"


# --- T-DAT-03: bonus fields and limits (DAT-14, DAT-12) -------------------------------


def test_valid_bonuses_are_accepted() -> None:
    """Paid early within a year, expected and received after the contract end."""
    svc, _ = with_bonuses(
        bonus("2027-09-01", received="2026-09-01"),
        bonus("2028-03-01", "0.000001", received="2028-04-01"),
        bonus("2027-01-01", source_ref="B" * c.SOURCE_REF_MAX),
        end="2027-12-31",
    )
    assert codes(svc) == set()


@pytest.mark.parametrize(
    ("changes", "field", "code"),
    [
        ({"label": " "}, "label", c.ERR_REQUIRED),
        ({"label": "L" * (c.LABEL_MAX + 1)}, "label", c.ERR_TEXT_TOO_LONG),
        ({"amount": Decimal(0)}, "amount", c.ERR_NOT_POSITIVE),
        ({"amount": Decimal("-5")}, "amount", c.ERR_NOT_POSITIVE),
        ({"amount": Decimal("1.0000001")}, "amount", c.ERR_TOO_MANY_DECIMALS),
        ({"expected": d("2026-12-31")}, "expected", c.ERR_BONUS_BEFORE_CONTRACT),
        ({"expected": d("2100-01-01")}, "expected", c.ERR_DATE_OUT_OF_RANGE),
        ({"received": d("2100-01-01")}, "received", c.ERR_DATE_OUT_OF_RANGE),
        # 367 days before `expected` (2027-09-01) is a typo of the year.
        ({"received": d("2026-08-30")}, "received", c.ERR_RECEIVED_TOO_EARLY),
        (
            {"source_ref": "R" * (c.SOURCE_REF_MAX + 1)},
            "source_ref",
            c.ERR_TEXT_TOO_LONG,
        ),
    ],
)
def test_bonus_field_limits(changes: dict[str, Any], field: str, code: str) -> None:
    """Each limit is rejected at the field of the bonus."""
    item = bonus()
    for name, value in changes.items():
        setattr(item, name, value)
    svc, _ = with_bonuses(bonus("2027-02-01"), item)
    assert codes(svc) == {(code, f"contracts[0].bonuses[1].{field}")}
    with pytest.raises(ValidationError) as err:
        validate_service(svc)
    assert err.value.problems[0].field == field


def test_received_exactly_366_days_early_is_allowed() -> None:
    """The limit is `expected` minus 366 days."""
    svc, _ = with_bonuses(bonus("2027-09-01", received="2026-08-31"))
    assert codes(svc) == set()


def test_duplicate_bonus_id_in_the_service() -> None:
    """A bonus ID is unique in the service, across contracts."""
    first = bonus()
    second = contract("electricity_2", "2028-01-01")
    copy = bonus("2028-02-01")
    copy.bonus_id = first.bonus_id
    second.bonuses = [copy]
    svc = service(
        c.CATEGORY_ELECTRICITY, contract(end="2027-12-31", bonuses=[first]), second
    )
    assert codes(svc) == {(c.ERR_DUPLICATE_ID, "contracts[1].bonuses[0].bonus_id")}


@pytest.mark.parametrize(
    ("changes", "path", "code"),
    [
        ({"amount": "many"}, "bonuses[0].amount", c.ERR_INVALID_VALUE),
        ({"amount": None}, "bonuses[0].amount", c.ERR_REQUIRED),
        ({"label": None}, "bonuses[0].label", c.ERR_REQUIRED),
        ({"expected": "2027-13-01"}, "bonuses[0].expected", c.ERR_INVALID_VALUE),
        ({"received": 5}, "bonuses[0].received", c.ERR_INVALID_VALUE),
    ],
)
def test_malformed_bonus_raises_data_error(
    changes: dict[str, Any], path: str, code: str
) -> None:
    """A stored or imported bonus that cannot be read names its field."""
    data = contract(bonuses=[bonus()]).to_dict()
    data["bonuses"][0].update(changes)
    with pytest.raises(DataError) as err:
        Contract.from_dict(data)
    assert (err.value.problems[0].code, err.value.problems[0].path) == (code, path)


def test_bonus_round_trip_and_defaults() -> None:
    """Unknown keys are kept; a contract without `bonuses` has none (STO-05)."""
    item = contract(bonuses=[bonus(source_ref="Letter 3")])
    data = item.to_dict()
    data["bonuses"][0]["future_bonus_key"] = [1]
    assert Contract.from_dict(data).to_dict() == data
    assert data["bonuses"][0]["amount"] == "50"
    del data["bonuses"]
    assert Contract.from_dict(data).bonuses == []


def test_bonus_short_ids_extend_on_collision() -> None:
    """Short IDs as for notices: 8 hex digits, extended on a collision."""
    first = bonus()
    second = bonus()
    first.bonus_id = "abcdef01-0000-4000-8000-000000000001"
    second.bonus_id = "ABCDEF01-1000-4000-8000-000000000002"
    _, item = with_bonuses(first, second)
    assert item.bonus_short_ids() == {
        first.bonus_id: "abcdef01",
        second.bonus_id: "abcdef011",
    }


# --- T-DLN-06: bonus check (DLN-07, IFC-04, IFC-08), domain part ----------------------


def test_bonus_check_exists_until_received() -> None:
    """Key, dates and lead days; a received bonus has no deadline."""
    open_bonus = bonus("2027-09-01", source_ref="Letter 9")
    svc, item = with_bonuses(open_bonus, bonus("2027-07-01", received="2027-05-30"))
    (deadline,) = evaluate_service(svc, TODAY).listed
    assert deadline.key == key_of(open_bonus)
    assert (deadline.kind, deadline.bonus_id) == (
        c.DEADLINE_BONUS_CHECK,
        open_bonus.bonus_id,
    )
    # date = effective = expected; PAR-11 is 0 days.
    assert deadline.date == deadline.effective == deadline.remind_on == d("2027-09-01")
    assert deadline.source_ref == "Letter 9"

    hub = {**c.DEFAULT_LEAD_DAYS, c.DEADLINE_BONUS_CHECK: 10}
    (deadline,) = evaluate_service(svc, TODAY, hub).listed
    assert deadline.remind_on == d("2027-08-22")
    item.lead_days = {c.DEADLINE_BONUS_CHECK: 30}
    (deadline,) = evaluate_service(svc, TODAY, hub).listed
    assert deadline.remind_on == d("2027-08-02")


def test_bonus_check_after_contract_end_and_with_following_contract() -> None:
    """A bonus expected after the contract end and a later contract keep it."""
    late = bonus("2028-02-01")
    first = contract(end="2027-12-31", bonuses=[late])
    svc = service(
        c.CATEGORY_ELECTRICITY, first, contract("electricity_2", "2028-01-01")
    )
    assert [x.key for x in evaluate_service(svc, TODAY).listed] == [key_of(late)]


def test_bonus_check_lifecycle() -> None:
    """Listed, due, overdue until completed; past at first computation skipped."""
    item = bonus("2027-06-10")
    svc, owner = with_bonuses(item)
    (deadline,) = evaluate_service(svc, TODAY).listed
    assert not deadline.is_due(TODAY)
    assert deadline.is_due(d("2027-06-10")) and not deadline.is_overdue(d("2027-06-10"))
    owner.ensure_state(deadline.key).first_listed = TODAY
    # A bonus check never expires: overdue until completed.
    late = d("2028-06-01")
    (still,) = evaluate_service(svc, late).listed
    assert still.is_overdue(late)
    record = deadline_record(svc, still, "Bonus check", late)
    assert record["bonus_id"] == item.bonus_id
    assert (record["due"], record["overdue"]) == (True, True)
    assert record["title"] == "Service A: Bonus check (Supplier A)"

    # Entered when already past: skipped (DLN-04).
    past = bonus("2027-05-01")
    svc, _ = with_bonuses(past)
    evaluation = evaluate_service(svc, TODAY)
    assert [x.key for x in evaluation.skip] == [key_of(past)]
    assert evaluation.listed == []


def test_keep_sets_received_and_reopen_clears_it() -> None:
    """`keep` sets `received` to today; reopening clears it again."""
    item = bonus("2027-09-01")
    svc, owner = with_bonuses(item)
    key = key_of(item)
    done = complete_deadline(svc, key, c.DECISION_KEEP, today=TODAY)
    assert (done.deadline.key, done.changed_contract, done.end) == (key, False, None)
    assert item.received == TODAY
    state = owner.state(key)
    assert state is not None and state.set_received and state.is_completed
    assert evaluate_service(svc, TODAY).listed == []
    # Repeated with the same decision: unchanged.
    again = complete_deadline(svc, key, c.DECISION_KEEP, today=d("2027-06-05"))
    assert again.repeated and item.received == TODAY

    reopened = reopen_deadline(svc, key)
    assert not reopened.restored_contract
    assert item.received is None
    assert not state.set_received and not state.is_completed
    assert [x.key for x in evaluate_service(svc, TODAY).listed] == [key]


@pytest.mark.parametrize("decision", [c.DECISION_SWITCHED, c.DECISION_CANCELLED])
def test_switched_and_cancelled_rejected(decision: str) -> None:
    """A bonus check knows only `keep`; nothing changes."""
    item = bonus()
    svc, owner = with_bonuses(item)
    with pytest.raises(DeadlineError) as err:
        complete_deadline(svc, key_of(item), decision, today=TODAY)
    assert err.value.code == c.ERR_DECISION_NOT_ALLOWED
    with pytest.raises(DeadlineError) as err:
        complete_deadline(
            svc, key_of(item), c.DECISION_KEEP, today=TODAY, end=d("2027-12-31")
        )
    assert err.value.code == c.ERR_END_NOT_ALLOWED
    assert item.received is None and owner.deadline_states == {}
    assert owner.end is None and owner.outcome is None


def test_keep_rolled_back_when_invalid() -> None:
    """Received today would be more than a year early: rejected, unchanged."""
    item = bonus("2028-09-01")
    svc, owner = with_bonuses(item)
    with pytest.raises(ValidationError) as err:
        complete_deadline(svc, key_of(item), c.DECISION_KEEP, today=TODAY)
    assert err.value.problems[0].code == c.ERR_RECEIVED_TOO_EARLY
    assert item.received is None and owner.deadline_states == {}


def test_reopen_after_bonus_deleted_and_received_edited() -> None:
    """Reopening clears only what the completion set; a deleted bonus is gone."""
    item = bonus("2027-09-01")
    svc, owner = with_bonuses(item)
    key = key_of(item)
    complete_deadline(svc, key, c.DECISION_KEEP, today=TODAY)
    owner.bonuses = []
    assert resolve_deadline(svc, key) is None
    reopen_deadline(svc, key)
    assert evaluate_service(svc, TODAY).listed == []


def test_bonus_check_keys() -> None:
    """The key needs a short ID; resolve finds the bonus by it."""
    item = bonus()
    svc, _ = with_bonuses(item)
    parsed = parse_key(key_of(item))
    assert (parsed.kind, parsed.suffix) == (c.DEADLINE_BONUS_CHECK, item.bonus_id[:8])
    for bad in ("electricity_1.bonus_check", "electricity_1.bonus_check."):
        with pytest.raises(DeadlineError):
            parse_key(bad)
    resolved = resolve_deadline(svc, key_of(item))
    assert resolved is not None and resolved.bonus_id == item.bonus_id
    assert resolve_deadline(svc, "electricity_1.bonus_check.ffffffff") is None


# --- T-DLN-06 with the integration: actions and events --------------------------------

BONUS_ID = h.uid(1, 4)
BONUS_KEY = "electricity_1.bonus_check.00000004"
PAST_ID = h.uid(2, 4)


@pytest.fixture
async def berlin(
    recorder_mock: Any, hass: HomeAssistant, freezer: FrozenDateTimeFactory
) -> FrozenDateTimeFactory:
    """Local time zone Europe/Berlin, noon of the synthetic today (2027-06-15)."""
    await hass.config.async_set_time_zone("Europe/Berlin")
    freezer.move_to(h.NOON)
    return freezer


def bonus_record(*bonuses: dict[str, Any]) -> dict[str, Any]:
    """An electricity record with one open-ended contract from 2027-01-01."""
    return h.record(h.contract(1, "electricity_1", "2027-01-01", bonuses=list(bonuses)))


def stored_bonus(hass_storage: dict[str, Any], index: int = 0) -> dict[str, Any]:
    """A saved bonus of the contract."""
    services = h.stored(hass_storage)["services"]
    return services[h.service_id(1)]["contracts"][0]["bonuses"][index]


def open_keys(hass: HomeAssistant) -> list[str]:
    """Keys of the open deadlines."""
    state = hass.states.get("sensor.household_contracts_open_deadlines")
    return [record["key"] for record in state.attributes["deadlines"]]


async def call(hass: HomeAssistant, action: str, **data: Any) -> dict[str, Any]:
    """Call an action of the integration with a response."""
    return await hass.services.async_call(
        DOMAIN, action, data, blocking=True, return_response=True
    )


@pytest.mark.usefixtures("berlin")
async def test_bonus_check_through_actions_and_events(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    berlin: FrozenDateTimeFactory,
) -> None:
    """Listed, due, overdue, completed with `keep`, `switched` rejected, reopened."""
    events = h.capture(hass)
    entry = await h.setup_household(
        hass,
        hass_storage,
        (
            h.subentry(1),
            bonus_record(
                {
                    "bonus_id": BONUS_ID,
                    "label": "Welcome bonus",
                    "amount": "75.5",
                    "expected": "2027-06-20",
                },
                # Past at the first computation: skipped, without event.
                {
                    "bonus_id": PAST_ID,
                    "label": "Instant bonus",
                    "amount": "20",
                    "expected": "2027-03-01",
                },
            ),
        ),
    )
    await hass.async_block_till_done()
    assert open_keys(hass) == [BONUS_KEY]
    assert h.changes(events) == [("added", BONUS_KEY)]
    record = events[0].data["deadline"]
    assert record["kind"] == "bonus_check"
    assert record["bonus_id"] == BONUS_ID
    assert (
        record["title"]
        == "Synthetic power: Check that a bonus was received (Supplier A)"
    )
    # Events carry no amounts and no bonus label.
    assert "75.5" not in str(events[0].data) and "Welcome" not in str(events[0].data)
    states = h.stored(hass_storage)["services"][h.service_id(1)]["contracts"][0][
        "deadline_states"
    ]
    assert states["electricity_1.bonus_check.000000040"]["skipped"] is True

    # Due on the expected day (PAR-11 = 0), overdue the day after.
    await advance_to(hass, berlin, "2027-06-20 00:00:01+02:00")
    assert h.changes(events)[-1] == ("due", BONUS_KEY)
    await advance_to(hass, berlin, "2027-06-21 00:00:01+02:00")
    state = hass.states.get("sensor.household_contracts_open_deadlines")
    assert state.attributes["deadlines"][0]["overdue"] is True

    with pytest.raises(ServiceValidationError) as err:
        await call(hass, "complete_deadline", key=BONUS_KEY, decision="switched")
    assert err.value.translation_key == "decision_not_allowed"
    assert stored_bonus(hass_storage)["received"] is None

    response = await call(hass, "complete_deadline", key=BONUS_KEY, decision="keep")
    assert response["deadline"]["key"] == BONUS_KEY
    assert response["deadline"]["bonus_id"] == BONUS_ID
    assert (response["end"], response["outcome"]) == (None, None)
    assert stored_bonus(hass_storage)["received"] == "2027-06-21"
    assert open_keys(hass) == []
    assert h.changes(events)[-1] == ("completed", BONUS_KEY)
    assert events[-1].data["decision"] == "keep"

    response = await call(hass, "reopen_deadline", key=BONUS_KEY)
    assert response["restored_contract"] is False
    assert stored_bonus(hass_storage)["received"] is None
    assert open_keys(hass) == [BONUS_KEY]
    assert h.changes(events)[-1] == ("added", BONUS_KEY)
    assert entry.state is ConfigEntryState.LOADED


@pytest.mark.usefixtures("berlin")
async def test_bonus_received_or_deleted_removes_the_check(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """Setting `received` or deleting the bonus removes its listed check."""
    events = h.capture(hass)
    entry = await h.setup_household(
        hass,
        hass_storage,
        (
            h.subentry(1),
            bonus_record(
                {
                    "bonus_id": BONUS_ID,
                    "label": "Welcome bonus",
                    "amount": "75.5",
                    "expected": "2027-07-01",
                }
            ),
        ),
    )
    await hass.async_block_till_done()
    runtime = entry.runtime_data

    def contract_data() -> dict[str, Any]:
        # A recomputation may write the record back with new lists.
        return runtime.data["services"][h.service_id(1)]["contracts"][0]

    contract_data()["bonuses"][0]["received"] = "2027-06-15"
    await runtime.async_save_and_recompute()
    assert open_keys(hass) == []
    assert h.changes(events)[-1] == ("removed", BONUS_KEY)

    contract_data()["bonuses"][0]["received"] = None
    await runtime.async_save_and_recompute()
    assert h.changes(events)[-1] == ("added", BONUS_KEY)

    contract_data()["bonuses"] = []
    await runtime.async_save_and_recompute()
    assert open_keys(hass) == []
    assert h.changes(events)[-1] == ("removed", BONUS_KEY)
    assert events[-1].data["deadline"]["key"] == BONUS_KEY


@pytest.mark.usefixtures("berlin")
async def test_imported_history_with_past_bonus(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """Bonuses without IDs get new ones; a past one is skipped, a future listed."""
    await h.setup_household(hass, hass_storage, (h.subentry(1), h.record()))
    events = h.capture(hass)
    data = {
        "format_version": 1,
        "tax_periods": [{"valid_from": "2000-01-01", "rate": "19"}],
        "contracts": [
            {
                "supplier": "Supplier B",
                "start": "2026-01-01",
                "renewal": "indefinite",
                "price_periods": [h.period(1, "2026-01-01")],
                "bonuses": [
                    {"label": "Old bonus", "amount": "30", "expected": "2026-07-01"},
                    {
                        "label": "Loyalty bonus",
                        "amount": "40",
                        "expected": "2027-12-01",
                    },
                ],
            }
        ],
    }
    dry = await call(
        hass, "import_history", service=h.service_id(1), data=data, dry_run=True
    )
    assert dry["valid"] is True
    assert sum(item["type"] == "bonus" for item in dry["changes"]) == 2
    assert len(dry["deadlines"]["listed"]) == 1
    assert len(dry["deadlines"]["skipped"]) == 1

    await call(
        hass, "import_history", service=h.service_id(1), data=data, dry_run=False
    )
    saved = h.stored(hass_storage)["services"][h.service_id(1)]["contracts"][0]
    first, second = saved["bonuses"]
    assert len(first["bonus_id"]) == len(second["bonus_id"]) == 36
    key = f"electricity_1.bonus_check.{second['bonus_id'].replace('-', '')[:8]}"
    old = f"electricity_1.bonus_check.{first['bonus_id'].replace('-', '')[:8]}"
    assert saved["deadline_states"][old]["skipped"] is True
    assert h.changes(events) == [("added", key)]


@pytest.mark.usefixtures("berlin")
async def test_import_finds_bonus_errors_and_limit(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """A dry run lists bonus findings by field; more than 100 bonuses refused."""
    await h.setup_household(hass, hass_storage, (h.subentry(1), bonus_record()))
    exported = await call(hass, "export_history", service=h.service_id(1))
    assert exported["format_version"] == 1
    assert exported["contracts"][0]["bonuses"] == []
    data = deepcopy(exported)
    data["contracts"][0]["bonuses"] = [
        {"label": "Early", "amount": "0", "expected": "2026-12-01"}
    ]
    dry = await call(
        hass, "import_history", service=h.service_id(1), data=data, dry_run=True
    )
    assert dry["valid"] is False
    assert {(f["code"], f["path"]) for f in dry["findings"]} == {
        ("not_positive", "contracts[0].bonuses[0].amount"),
        ("bonus_before_contract", "contracts[0].bonuses[0].expected"),
    }
    data["contracts"][0]["bonuses"] = [
        {"label": "B", "amount": "1", "expected": "2027-02-01"}
    ] * (c.IMPORT_MAX_BONUSES + 1)
    dry = await call(
        hass, "import_history", service=h.service_id(1), data=data, dry_run=True
    )
    assert dry["findings"] == [{"code": "import_limit", "path": "bonuses"}]


# --- T-STO-03: store 1.2 and the history round trip (STO-05, IFC-06) ------------------


def bonus_data() -> dict[str, Any]:
    """Store content with a received and an open bonus and an unknown key."""
    return {
        "services": {
            h.service_id(1): bonus_record(
                {
                    "bonus_id": BONUS_ID,
                    "label": "Welcome bonus",
                    "amount": "75.5",
                    "expected": "2027-07-01",
                    "received": None,
                    "source_ref": None,
                    "future_bonus_key": "kept",
                },
                {
                    "bonus_id": PAST_ID,
                    "label": "Instant bonus",
                    "amount": "20",
                    "expected": "2027-03-01",
                    "received": "2027-03-03",
                    "source_ref": "Letter 1",
                },
            )
        }
    }


class Release01Store(HouseholdStore):
    """The store as release 0.1 opens it: minor version 1."""

    def __init__(self, hass: HomeAssistant) -> None:
        """Lower the minor version."""
        super().__init__(hass)
        self.minor_version = 1


@pytest.mark.usefixtures("berlin")
async def test_version_1_1_file_is_migrated(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """A 1.1 file is read unchanged and saved as the current minor version."""
    content = {
        "services": {
            h.service_id(1): h.record(h.contract(1, "electricity_1", "2027-01-01"))
        }
    }
    hass_storage[STORAGE_KEY] = stored_file(deepcopy(content), 1, 1)
    entry = await setup_hub_with(hass, h.subentry(1))
    assert entry.state is ConfigEntryState.LOADED
    assert entry.runtime_data.models[h.service_id(1)].contracts[0].bonuses == []

    await entry.runtime_data.async_save_and_recompute()
    saved = hass_storage[STORAGE_KEY]
    assert (saved["version"], saved["minor_version"]) == (
        STORAGE_VERSION,
        STORAGE_MINOR_VERSION,
    )
    assert saved["data"] == content


@pytest.mark.usefixtures("berlin")
async def test_version_1_2_file_read_and_saved_by_release_0_1(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """Release 0.1 keeps a 1.2 file as it is; this release reads it again."""
    hass_storage[STORAGE_KEY] = stored_file(deepcopy(bonus_data()), 1, 2)

    old = Release01Store(hass)
    content = await old.async_load()
    assert content == bonus_data()
    await old.async_save(content)
    assert hass_storage[STORAGE_KEY] == stored_file(bonus_data(), 1, 1)

    entry = await setup_hub_with(hass, h.subentry(1))
    model = entry.runtime_data.models[h.service_id(1)]
    assert [b.bonus_id for b in model.contracts[0].bonuses] == [BONUS_ID, PAST_ID]
    assert model.contracts[0].bonuses[0].extra == {"future_bonus_key": "kept"}
    saved = h.stored(hass_storage)["services"][h.service_id(1)]["contracts"][0]
    assert (
        saved["bonuses"]
        == bonus_data()["services"][h.service_id(1)]["contracts"][0]["bonuses"]
    )


@pytest.mark.usefixtures("berlin")
async def test_export_import_round_trip_with_bonuses(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """Export with `bonuses`; the unchanged import leaves the store unchanged."""
    hass_storage[STORAGE_KEY] = stored_file(deepcopy(bonus_data()), 1, 2)
    await setup_hub_with(hass, h.subentry(1))
    before = deepcopy(h.stored(hass_storage))

    exported = await call(hass, "export_history", service=h.service_id(1))
    assert exported["format_version"] == 1
    bonuses = exported["contracts"][0]["bonuses"]
    assert [b["bonus_id"] for b in bonuses] == [BONUS_ID, PAST_ID]
    assert bonuses[0]["future_bonus_key"] == "kept"

    response = await call(
        hass, "import_history", service=h.service_id(1), data=deepcopy(exported)
    )
    assert response == {"dry_run": False, "changes": []}
    assert h.stored(hass_storage) == before

    changed = deepcopy(exported)
    changed["contracts"][0]["bonuses"][0]["received"] = "2027-06-14"
    response = await call(hass, "import_history", service=h.service_id(1), data=changed)
    assert response["changes"] == [
        {
            "change": "changed",
            "type": "bonus",
            "id": BONUS_ID,
            "contract_key": "electricity_1",
        }
    ]
    assert stored_bonus(hass_storage)["received"] == "2027-06-14"
    assert stored_bonus(hass_storage, 1)["received"] == "2027-03-03"
