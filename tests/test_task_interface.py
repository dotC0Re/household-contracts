"""What a task system reads and may undo (T-IFC-22 to T-IFC-24, T-STO-07).

IFC-27 to IFC-29, IFC-02, IFC-04, IFC-06, IFC-08, STO-10, PAR-30. All data is
synthetic.
"""

from __future__ import annotations

import json
from copy import deepcopy
from datetime import date, timedelta
from pathlib import Path
from typing import Any

import pytest
from freezegun.api import FrozenDateTimeFactory
from homeassistant.auth.models import User
from homeassistant.components.recorder import get_instance, history
from homeassistant.core import Context, HomeAssistant
from homeassistant.exceptions import (
    ServiceValidationError,
    Unauthorized,
    UnknownUser,
)
from homeassistant.util import dt as dt_util
from pytest_homeassistant.components.recorder.common import async_wait_recording_done

import custom_components.household_contracts as integration
from custom_components.household_contracts.const import (
    DOMAIN,
    OPEN_DEADLINES_ENTITY_ID,
    STORAGE_KEY,
    STORAGE_MINOR_VERSION,
    STORAGE_VERSION,
)
from custom_components.household_contracts.core import constants as c
from custom_components.household_contracts.core import errors as ec
from custom_components.household_contracts.core.deadlines.actions import (
    complete_deadline,
    reopening_is_open_to_all,
)
from custom_components.household_contracts.core.deadlines.decisions import (
    offered_decisions,
)
from custom_components.household_contracts.core.deadlines.evaluation import (
    Deadline,
    evaluate_service,
    resolve_deadline,
)
from custom_components.household_contracts.core.errors import DeadlineError
from custom_components.household_contracts.core.model.entities import (
    Contract,
    DeadlineState,
    Service,
)
from custom_components.household_contracts.infra.store import HouseholdStore

from .builders import household as h
from .builders.actions import (
    CANCEL_1,
    GUARANTEE,
    SPECIAL,
    call,
    complete,
    fixed_contract,
    open_keys,
)
from .builders.advances import advance
from .builders.model import contract, d, months, notice, service
from .builders.store import setup_hub_with, stored_file
from .builders.time import advance_to

TODAY = d("2027-06-15")
CHECK_KINDS = (c.DEADLINE_BONUS_CHECK, c.DEADLINE_BILL_CHECK, c.DEADLINE_ADVANCE_CHECK)
BONUS_ID = h.uid(1, 6)
BONUS_KEY = f"electricity_1.bonus_check.{BONUS_ID[:8]}"


# --- IFC-27: the decisions of a record, domain part -----------------------------------


def _bonus(received: str | None = None) -> dict[str, Any]:
    return {
        "bonus_id": BONUS_ID,
        "label": "Synthetic bonus",
        "amount": "20",
        "expected": "2027-09-01",
        "received": received,
    }


def with_every_kind(kind: str) -> tuple[Service, Contract, Deadline]:
    """A service that lists a deadline of `kind`."""
    fields: dict[str, Any] = {}
    if kind == c.DEADLINE_CANCEL_BY:
        fields = {
            "renewal": c.RENEWAL_FIXED,
            "minimum_term": 12,
            "renewal_months": 12,
            "notice_period": months(1),
        }
    elif kind == c.DEADLINE_SPECIAL_CANCEL_BY:
        fields = {"notices": [notice("2027-06-01", "2027-08-01")]}
    elif kind == c.DEADLINE_PRICE_GUARANTEE_END:
        fields = {"guarantee_until": "2027-09-30", "guarantee_type": "full"}
    elif kind == c.DEADLINE_TERM_END:
        fields = {"renewal": c.RENEWAL_NONE, "minimum_term": 12}
    elif kind == c.DEADLINE_BONUS_CHECK:
        fields = {
            "bonuses": Contract.from_dict(
                h.contract(1, "electricity_1", "2027-01-01", bonuses=[_bonus()])
            ).bonuses
        }
    elif kind in (c.DEADLINE_BILL_CHECK, c.DEADLINE_ADVANCE_CHECK):
        fields = {
            "advances": [advance("2027-01-15")],
            "billing_first_end": d("2027-12-31"),
        }
    item = contract(**fields)
    svc = service(c.CATEGORY_ELECTRICITY, item)
    if kind == c.DEADLINE_ADVANCE_CHECK:
        key = "electricity_1.advance_check.20271231"
        state = item.ensure_state(key)
        state.raised, state.balance_direction = TODAY, c.DIRECTION_SHORTFALL
        deadline = resolve_deadline(svc, key)
        assert deadline is not None
        return svc, item, deadline
    (deadline,) = [x for x in evaluate_service(svc, TODAY).listed if x.kind == kind]
    return svc, item, deadline


OFFERED = {
    c.DEADLINE_CANCEL_BY: [
        ("keep", "none"),
        ("switched", "optional"),
        ("cancelled", "optional"),
    ],
    c.DEADLINE_SPECIAL_CANCEL_BY: [
        ("keep", "none"),
        ("switched", "optional"),
        ("cancelled", "optional"),
    ],
    c.DEADLINE_PRICE_GUARANTEE_END: [
        ("keep", "none"),
        ("switched", "required"),
        ("cancelled", "required"),
    ],
    c.DEADLINE_TERM_END: [("switched", "none"), ("cancelled", "none")],
    c.DEADLINE_BONUS_CHECK: [("keep", "none")],
    c.DEADLINE_BILL_CHECK: [("keep", "none")],
    c.DEADLINE_ADVANCE_CHECK: [("keep", "none")],
}


@pytest.mark.parametrize("kind", c.DEADLINE_KINDS)
def test_offered_decisions_are_the_accepted_ones(kind: str) -> None:
    """What a record offers succeeds, everything else is rejected, and an
    optional `end` left out becomes exactly `default_end` (T-IFC-22)."""
    _, item, deadline = with_every_kind(kind)
    offered = {
        entry["decision"]: entry
        for entry in offered_decisions(item, deadline, {}, TODAY)
    }
    assert [(e["decision"], e["end"]) for e in offered.values()] == OFFERED[kind]

    given = d("2027-11-15")
    for decision in c.DECISIONS:
        svc, item, deadline = with_every_kind(kind)

        def run(
            svc: Service = svc,
            key: str = deadline.key,
            decision: str = decision,
            **kwargs: Any,
        ) -> date | None:
            return complete_deadline(svc, key, decision, today=TODAY, **kwargs).end

        if decision not in offered:
            with pytest.raises(DeadlineError) as err:
                run()
            assert err.value.code == (
                ec.ERR_KEEP_NOT_ALLOWED
                if decision == c.DECISION_KEEP
                else ec.ERR_DECISION_NOT_ALLOWED
            )
            continue
        entry = offered[decision]
        assert ("default_end" in entry) == (entry["end"] == "optional")
        if entry["end"] == "none":
            with pytest.raises(DeadlineError) as err:
                run(end=given)
            assert err.value.code == ec.ERR_END_NOT_ALLOWED
            run()
        elif entry["end"] == "required":
            with pytest.raises(DeadlineError) as err:
                run()
            assert err.value.code == ec.ERR_END_REQUIRED
            assert run(end=given) == given
        else:
            assert run() == d(entry["default_end"])
            svc, _, deadline = with_every_kind(kind)
            assert run(svc=svc, key=deadline.key, end=given) == given


@pytest.mark.parametrize(
    ("language", "keep", "checks"),
    [
        ("en", "Keep", ("Received", "Checked", "Reviewed")),
        ("de", "Behalten", ("Erhalten", "Geprüft", "Geprüft")),
    ],
)
def test_label_texts(language: str, keep: str, checks: tuple[str, ...]) -> None:
    """`keep` has its own word for each check kind (IFC-27)."""
    path = Path(integration.__file__).parent / "translations" / f"{language}.json"
    selector = json.loads(path.read_text(encoding="utf-8"))["selector"]
    labels = {
        **selector["decision"]["options"],
        **selector["deadline_decision"]["options"],
    }
    words = {}
    for kind in c.DEADLINE_KINDS:
        _, item, deadline = with_every_kind(kind)
        for entry in offered_decisions(item, deadline, labels, TODAY):
            if entry["decision"] == c.DECISION_KEEP:
                words[kind] = entry["label"]
            else:
                assert entry["label"] == labels[entry["decision"]]
    assert words == {
        c.DEADLINE_CANCEL_BY: keep,
        c.DEADLINE_SPECIAL_CANCEL_BY: keep,
        c.DEADLINE_PRICE_GUARANTEE_END: keep,
        **dict(zip(CHECK_KINDS, checks, strict=True)),
    }


# --- IFC-29: who may reopen, domain part ----------------------------------------------


@pytest.mark.parametrize(
    ("days", "allowed"), [(-1, False), (0, True), (7, True), (8, False)]
)
def test_reopening_window(days: int, allowed: bool) -> None:
    """Seven days after the completion (PAR-30); never before it."""
    svc, _, deadline = with_every_kind(c.DEADLINE_CANCEL_BY)
    complete_deadline(svc, deadline.key, "cancelled", today=TODAY)
    day = TODAY + timedelta(days=days)
    assert reopening_is_open_to_all(svc, deadline.key, day) is allowed


def test_reopening_after_an_edit() -> None:
    """An edited `end`, `outcome` or `received` leaves it to administrators;
    a `keep` restores nothing of the contract, so its edits do not matter."""
    svc, item, deadline = with_every_kind(c.DEADLINE_CANCEL_BY)
    complete_deadline(svc, deadline.key, "cancelled", today=TODAY)
    end = item.end
    assert reopening_is_open_to_all(svc, deadline.key, TODAY)
    item.end = d("2027-10-31")
    assert not reopening_is_open_to_all(svc, deadline.key, TODAY)
    item.end, item.outcome = end, "switched"
    assert not reopening_is_open_to_all(svc, deadline.key, TODAY)

    svc, item, deadline = with_every_kind(c.DEADLINE_CANCEL_BY)
    complete_deadline(svc, deadline.key, "keep", today=TODAY)
    item.end = d("2027-10-31")
    assert reopening_is_open_to_all(svc, deadline.key, TODAY)

    svc, item, deadline = with_every_kind(c.DEADLINE_BONUS_CHECK)
    complete_deadline(svc, deadline.key, "keep", today=TODAY)
    assert reopening_is_open_to_all(svc, deadline.key, TODAY)
    item.bonuses[0].received = d("2027-06-10")
    assert not reopening_is_open_to_all(svc, deadline.key, TODAY)
    item.bonuses = []
    assert reopening_is_open_to_all(svc, deadline.key, TODAY)


def test_completed_end_is_optional() -> None:
    """Stored by every completion, null while open-ended, absent before 0.11.0
    and after a reopening (STO-10)."""
    old = {"completed": "2027-06-15", "decision": "keep"}
    state = DeadlineState.from_dict(old)
    assert not state.has_completed_end
    assert "completed_end" not in state.to_dict()
    for value in (None, "2027-12-31"):
        state = DeadlineState.from_dict({**old, "completed_end": value})
        assert state.has_completed_end
        assert state.to_dict()["completed_end"] == value
        assert state.extra == {}


# --- With the integration -------------------------------------------------------------


@pytest.fixture
def local_time(berlin: FrozenDateTimeFactory) -> FrozenDateTimeFactory:
    """Europe/Berlin at noon of the synthetic today, before any hub setup."""
    return berlin


async def setup_fixed(hass: HomeAssistant, hass_storage: dict[str, Any], **fields: Any):
    """A hub with one electricity service holding the fixed contract."""
    return await h.setup_household(
        hass, hass_storage, (h.subentry(1), h.record(fixed_contract(**fields)))
    )


def attributes(hass: HomeAssistant) -> dict[str, Any]:
    """The attributes of the open-deadlines entity."""
    state = hass.states.get(OPEN_DEADLINES_ENTITY_ID)
    assert state is not None
    return dict(state.attributes)


def saved_contract(hass_storage: dict[str, Any]) -> dict[str, Any]:
    """The saved contract."""
    return h.stored(hass_storage)["services"][h.service_id(1)]["contracts"][0]


@pytest.mark.usefixtures("local_time")
async def test_decisions_in_the_attribute_only(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """The entity's records offer the decisions; events and the completed
    record do not; the texts follow the system language."""
    events = h.capture(hass)
    hass.config.language = "de"
    await setup_fixed(hass, hass_storage, bonuses=[_bonus()])
    records = {r["key"]: r for r in attributes(hass)["deadlines"]}
    assert records[CANCEL_1]["decisions"] == [
        {"decision": "keep", "label": "Behalten", "end": "none"},
        {
            "decision": "switched",
            "label": "Gewechselt",
            "end": "optional",
            "default_end": "2027-12-31",
        },
        {
            "decision": "cancelled",
            "label": "Gekündigt",
            "end": "optional",
            "default_end": "2027-12-31",
        },
    ]
    assert records[BONUS_KEY]["decisions"] == [
        {"decision": "keep", "label": "Erhalten", "end": "none"}
    ]
    assert [e["end"] for e in records[GUARANTEE]["decisions"]] == [
        "none",
        "required",
        "required",
    ]

    response = await complete(hass, CANCEL_1, "keep")
    assert "decisions" not in response["deadline"]
    assert ("completed", CANCEL_1) in h.changes(events)
    assert all("decisions" not in event.data["deadline"] for event in events)


async def test_new_day_moves_the_default_without_an_event(
    local_time: FrozenDateTimeFactory,
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
) -> None:
    """After the change took effect the default end of a special cancellation
    is today; that alone fires no `updated`."""
    # A telecommunications window: open for three months after the receipt.
    rec = h.record(
        h.contract(
            1,
            "internet_1",
            "2027-01-01",
            h.period(1, "2027-01-01", h.fee("30.00")),
            renewal="indefinite",
            notice_period=h.months(1),
            notices=[
                {
                    "notice_id": h.uid(1, 3),
                    "received": "2027-05-01",
                    "effective": "2027-06-01",
                    "kind": "increase",
                }
            ],
        )
    )
    await h.setup_household(
        hass, hass_storage, (h.subentry(1, "Synthetic line", "internet"), rec)
    )

    def default_end() -> str:
        (found,) = [
            r
            for r in attributes(hass)["deadlines"]
            if r["kind"] == c.DEADLINE_SPECIAL_CANCEL_BY
        ]
        return found["decisions"][1]["default_end"]

    assert default_end() == "2027-06-15"
    events = h.capture(hass)
    await advance_to(hass, local_time, "2027-06-16 00:00:05+02:00")
    assert default_end() == "2027-06-16"
    assert "updated" not in [change for change, _ in h.changes(events)]


@pytest.mark.usefixtures("local_time")
async def test_attributes_not_recorded(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """Neither the records nor the list of services is recorded (D-12)."""
    start = dt_util.utcnow() - timedelta(minutes=1)
    await setup_fixed(hass, hass_storage)
    assert attributes(hass)["unevaluated_services"] == []
    await async_wait_recording_done(hass)
    states = await get_instance(hass).async_add_executor_job(
        history.get_significant_states, hass, start, None, [OPEN_DEADLINES_ENTITY_ID]
    )
    recorded = states[OPEN_DEADLINES_ENTITY_ID][-1].attributes
    assert "deadlines" not in recorded
    assert "unevaluated_services" not in recorded


@pytest.mark.parametrize(
    "broken",
    [
        # Readable, but not evaluated; and not readable at all.
        {"notice_period": {"number": 2, "unit": "fortnights"}},
        {"start": "no date"},
    ],
)
@pytest.mark.usefixtures("local_time")
async def test_unevaluated_services(
    hass: HomeAssistant, hass_storage: dict[str, Any], broken: dict[str, Any]
) -> None:
    """A service that fails is named while the other keeps its deadlines, also
    right after a start; healed it is named no more (T-IFC-23)."""
    other = h.record(
        h.contract(
            2,
            "electricity_2",
            "2027-01-01",
            guarantee_type="full",
            guarantee_until="2027-12-31",
        )
    )
    entry = await h.setup_household(
        hass,
        hass_storage,
        (h.subentry(1), h.record({**fixed_contract(), **broken})),
        (h.subentry(2, "Synthetic other"), other),
    )
    other_key = "electricity_2.price_guarantee_end"
    # The first evaluation after a start already names it.
    assert attributes(hass)["unevaluated_services"] == [h.service_id(1)]
    assert open_keys(hass) == [other_key]

    runtime = entry.runtime_data
    runtime.data["services"][h.service_id(1)] = h.record(fixed_contract())
    await runtime.async_save_and_recompute()
    assert attributes(hass)["unevaluated_services"] == []
    assert {CANCEL_1, other_key} <= set(open_keys(hass))

    # And it is named again when it breaks while running.
    runtime.data["services"][h.service_id(1)] = h.record({**fixed_contract(), **broken})
    await runtime.async_save_and_recompute()
    assert attributes(hass)["unevaluated_services"] == [h.service_id(1)]
    assert open_keys(hass) == [other_key]


async def reopen_as(hass: HomeAssistant, key: str, user_id: str) -> dict[str, Any]:
    """Call `reopen_deadline` as this user."""
    return await hass.services.async_call(
        DOMAIN,
        "reopen_deadline",
        {"key": key},
        blocking=True,
        return_response=True,
        context=Context(user_id=user_id),
    )


async def test_every_user_reopens_within_seven_days(
    local_time: FrozenDateTimeFactory,
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    hass_read_only_user: User,
    hass_admin_user: User,
) -> None:
    """Without administrator rights on the seventh day, not on the eighth; an
    administrator always (T-IFC-24)."""
    await setup_fixed(hass, hass_storage)
    user = hass_read_only_user.id
    with pytest.raises(ServiceValidationError) as err:
        await reopen_as(hass, CANCEL_1, user)
    assert err.value.translation_key == "not_completed"

    await complete(hass, CANCEL_1, "cancelled", context=Context(user_id=user))
    state = saved_contract(hass_storage)["deadline_states"][CANCEL_1]
    assert state["completed_end"] == "2027-12-31"
    await advance_to(hass, local_time, "2027-06-22 23:00:00+02:00")
    response = await reopen_as(hass, CANCEL_1, user)
    assert (response["restored_contract"], response["end"]) == (True, None)
    assert (
        "completed_end"
        not in (saved_contract(hass_storage)["deadline_states"][CANCEL_1])
    )

    await complete(hass, CANCEL_1, "cancelled")
    await advance_to(hass, local_time, "2027-06-30 08:00:00+02:00")
    before = deepcopy(saved_contract(hass_storage))
    with pytest.raises(Unauthorized):
        await reopen_as(hass, CANCEL_1, user)
    with pytest.raises(UnknownUser):
        await reopen_as(hass, CANCEL_1, "no such user")
    assert saved_contract(hass_storage) == before
    response = await reopen_as(hass, CANCEL_1, hass_admin_user.id)
    assert response["restored_contract"] is True
    assert CANCEL_1 in open_keys(hass)


@pytest.mark.usefixtures("local_time")
async def test_reopening_never_undoes_a_later_edit(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    hass_read_only_user: User,
) -> None:
    """After an import changed the contract end only an administrator may
    reopen; export and import carry `completed_end`."""
    await setup_fixed(hass, hass_storage)
    await complete(hass, SPECIAL, "cancelled")
    service = h.service_id(1)
    exported = await call(hass, "export_history", service=service)
    item = exported["contracts"][0]
    assert item["deadline_states"][SPECIAL]["completed_end"] == item["end"]

    await call(hass, "import_history", service=service, data=deepcopy(exported))
    assert await call(hass, "export_history", service=service) == exported
    item["end"] = "2027-09-15"
    await call(hass, "import_history", service=service, data=exported)
    with pytest.raises(Unauthorized):
        await reopen_as(hass, SPECIAL, hass_read_only_user.id)
    assert saved_contract(hass_storage)["end"] == "2027-09-15"
    await call(hass, "reopen_deadline", key=SPECIAL)
    assert saved_contract(hass_storage)["end"] is None


@pytest.mark.usefixtures("local_time")
async def test_reopening_a_bonus_check(
    hass: HomeAssistant, hass_storage: dict[str, Any], hass_read_only_user: User
) -> None:
    """The received day the completion set is cleared again."""
    await setup_fixed(hass, hass_storage, bonuses=[_bonus()])
    await complete(hass, BONUS_KEY, "keep")
    assert saved_contract(hass_storage)["bonuses"][0]["received"] == "2027-06-15"
    state = saved_contract(hass_storage)["deadline_states"][BONUS_KEY]
    assert state["completed_end"] is None
    await reopen_as(hass, BONUS_KEY, hass_read_only_user.id)
    assert saved_contract(hass_storage)["bonuses"][0]["received"] is None


class Release0102Store(HouseholdStore):
    """The store as release 0.10.2 opens it: minor version 6."""

    def __init__(self, hass: HomeAssistant) -> None:
        """Lower the minor version."""
        super().__init__(hass)
        self.minor_version = 6


@pytest.mark.usefixtures("local_time")
async def test_store_1_6_and_back(
    hass: HomeAssistant, hass_storage: dict[str, Any], hass_read_only_user: User
) -> None:
    """A 1.6 file loads and is saved as 1.7 with nothing added to an old
    completion, which stays with administrators; release 0.10.2 reads a 1.7
    file unchanged (T-STO-07)."""
    old = {
        "first_listed": None,
        "due_fired": None,
        "completed": "2027-06-14",
        "decision": "cancelled",
        "skipped": False,
        "changed_contract": True,
        "previous_end": None,
        "previous_outcome": None,
        "set_received": False,
    }
    item = fixed_contract(
        end="2027-12-31", outcome="cancelled", deadline_states={CANCEL_1: old}
    )
    content = {"services": {h.service_id(1): h.record(item)}}
    hass_storage[STORAGE_KEY] = stored_file(content, 1, 6)
    entry = await setup_hub_with(hass, h.subentry(1))
    await entry.runtime_data.async_save_and_recompute()
    saved = hass_storage[STORAGE_KEY]
    assert (saved["version"], saved["minor_version"]) == (STORAGE_VERSION, 7)
    assert STORAGE_MINOR_VERSION == 7
    assert saved_contract(hass_storage)["deadline_states"][CANCEL_1] == old
    with pytest.raises(Unauthorized):
        await reopen_as(hass, CANCEL_1, hass_read_only_user.id)
    await call(hass, "reopen_deadline", key=CANCEL_1)

    await complete(hass, CANCEL_1, "cancelled")
    newer = deepcopy(h.stored(hass_storage))
    assert await hass.config_entries.async_unload(entry.entry_id)
    assert await Release0102Store(hass).async_load() == newer
    assert hass_storage[STORAGE_KEY]["minor_version"] == 6
