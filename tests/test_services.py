"""Deadline actions (T-IFC-03, T-IFC-04, T-IFC-08, T-ARC-04 action part).

IFC-03, IFC-04, IFC-08, SEC-01, D-09, F-19. All data is synthetic.
"""

from __future__ import annotations

from typing import Any

import pytest
from freezegun.api import FrozenDateTimeFactory
from homeassistant.auth.models import User
from homeassistant.core import Context, HomeAssistant
from homeassistant.exceptions import ServiceValidationError, Unauthorized

from custom_components.household_contracts.calculator import is_period_active
from custom_components.household_contracts.const import DOMAIN

from .household import (
    NOON,
    capture,
    changes,
    contract,
    months,
    period,
    record,
    service_id,
    setup_household,
    stored,
    subentry,
    uid,
    unit,
)

pytestmark = pytest.mark.usefixtures("recorder_mock")

CANCEL_1 = "electricity_1.cancel_by.1"
CANCEL_2 = "electricity_1.cancel_by.2"
SPECIAL = "electricity_1.special_cancel_by.00000003"
GUARANTEE = "electricity_1.price_guarantee_end"
TERM_END = "electricity_1.term_end"


@pytest.fixture(autouse=True)
async def berlin(
    recorder_mock: Any, hass: HomeAssistant, freezer: FrozenDateTimeFactory
) -> None:
    """Local time zone Europe/Berlin, noon of the synthetic today."""
    await hass.config.async_set_time_zone("Europe/Berlin")
    freezer.move_to(NOON)


def fixed_contract(**fields: Any) -> dict[str, Any]:
    """A yearly renewing contract with a later period, a notice and a guarantee.

    E₁ = 2027-12-31, cancel_by.1 on 2027-11-30; the notice takes effect on
    2027-08-01 (special_cancel_by on 2027-07-31); guarantee until 2027-09-30.
    """
    return contract(
        1,
        "electricity_1",
        "2027-01-01",
        period(1, "2027-01-01", unit("0.2500")),
        period(2, "2028-03-01", unit("0.2800")),
        renewal="fixed",
        minimum_term=12,
        renewal_months=12,
        notice_period=months(1),
        guarantee_type="full",
        guarantee_until="2027-09-30",
        notices=[
            {
                "notice_id": uid(1, 3),
                "received": "2027-06-01",
                "effective": "2027-08-01",
                "kind": "increase",
            }
        ],
        **fields,
    )


async def setup_fixed(hass: HomeAssistant, hass_storage: dict[str, Any], **fields):
    """A hub with one electricity service holding the fixed contract."""
    return await setup_household(
        hass, hass_storage, (subentry(1), record(fixed_contract(**fields)))
    )


def stored_contract(hass_storage: dict[str, Any]) -> dict[str, Any]:
    """The saved contract."""
    return stored(hass_storage)["services"][service_id(1)]["contracts"][0]


def listed(hass: HomeAssistant) -> list[str]:
    """Keys of the open deadlines."""
    state = hass.states.get("sensor.household_contracts_open_deadlines")
    return [record["key"] for record in state.attributes["deadlines"]]


async def complete(
    hass: HomeAssistant, key: str, decision: str, **data: Any
) -> dict[str, Any]:
    """Call `complete_deadline` and return its response."""
    context = data.pop("context", None)
    return await hass.services.async_call(
        DOMAIN,
        "complete_deadline",
        {"key": key, "decision": decision, **data},
        blocking=True,
        return_response=True,
        context=context,
    )


async def rejected(hass: HomeAssistant, key: str, decision: str, **data) -> str:
    """The translation key of a rejected `complete_deadline`."""
    with pytest.raises(ServiceValidationError) as err:
        await complete(hass, key, decision, **data)
    assert err.value.translation_domain == DOMAIN
    return err.value.translation_key


async def test_cancel_by_keep_lists_next_cycle(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """`keep` on a fixed renewal lists the next cycle (IFC-04)."""
    await setup_fixed(hass, hass_storage)
    assert CANCEL_1 in listed(hass)

    response = await complete(hass, CANCEL_1, "keep")
    assert response["deadline"]["key"] == CANCEL_1
    assert response == response | {
        "decision": "keep",
        "end": None,
        "outcome": None,
        "interface_version": 1,
    }
    assert CANCEL_1 not in listed(hass)
    assert CANCEL_2 in listed(hass)
    saved = stored_contract(hass_storage)
    assert saved["end"] is None
    assert saved["deadline_states"][CANCEL_1]["decision"] == "keep"


@pytest.mark.parametrize(
    ("decision", "given", "end"),
    [
        ("switched", None, "2027-12-31"),
        ("cancelled", "2027-10-31", "2027-10-31"),
    ],
)
async def test_cancel_by_switched_or_cancelled(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    decision: str,
    given: str | None,
    end: str,
) -> None:
    """`end` = given end, default Eₖ; later periods inactive; term_end (F-20)."""
    entry = await setup_fixed(hass, hass_storage)
    data = {} if given is None else {"end": given}

    response = await complete(hass, CANCEL_1, decision, **data)
    assert (response["end"], response["outcome"]) == (end, decision)
    saved = stored_contract(hass_storage)
    assert (saved["end"], saved["outcome"]) == (end, decision)
    # The later period is kept, but inactive (D-19).
    assert len(saved["price_periods"]) == 2
    model = entry.runtime_data.models[service_id(1)].contracts[0]
    assert not is_period_active(model, model.price_periods[1])
    assert TERM_END in listed(hass)
    assert CANCEL_2 not in listed(hass)


async def test_special_cancel_by(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """`keep` continues; `cancelled` ends before the change takes effect."""
    await setup_fixed(hass, hass_storage)
    assert SPECIAL in listed(hass)

    response = await complete(hass, SPECIAL, "cancelled")
    assert (response["end"], response["outcome"]) == ("2027-07-31", "cancelled")


async def test_special_cancel_by_keep(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """`keep` on a special cancellation changes no contract data."""
    await setup_fixed(hass, hass_storage)
    response = await complete(hass, SPECIAL, "keep")
    assert (response["end"], response["outcome"]) == (None, None)
    assert SPECIAL not in listed(hass)


async def test_price_guarantee_end(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """A guarantee end needs a given `end` to cancel (IFC-04)."""
    await setup_fixed(hass, hass_storage)
    assert await rejected(hass, GUARANTEE, "cancelled") == "end_required"
    assert stored_contract(hass_storage).get("end") is None

    response = await complete(hass, GUARANTEE, "switched", end="2027-11-30")
    assert (response["end"], response["outcome"]) == ("2027-11-30", "switched")


async def test_price_guarantee_end_keep(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """`keep` on a guarantee end continues the contract."""
    await setup_fixed(hass, hass_storage)
    response = await complete(hass, GUARANTEE, "keep")
    assert response["end"] is None


async def test_term_end(hass: HomeAssistant, hass_storage: dict[str, Any]) -> None:
    """`keep` and a given `end` are rejected; `end` set to E₁ (IFC-04)."""
    rec = record(
        contract(1, "electricity_1", "2027-01-01", renewal="none", minimum_term=12)
    )
    await setup_household(hass, hass_storage, (subentry(1), rec))
    assert listed(hass) == [TERM_END]

    assert await rejected(hass, TERM_END, "keep") == "keep_not_allowed"
    assert (
        await rejected(hass, TERM_END, "switched", end="2027-12-30")
        == "end_not_allowed"
    )
    response = await complete(hass, TERM_END, "switched")
    assert (response["end"], response["outcome"]) == ("2027-12-31", "switched")
    assert listed(hass) == []


async def test_end_before_start_rejected(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """A given `end` must not lie before the contract start."""
    await setup_fixed(hass, hass_storage)
    assert (
        await rejected(hass, CANCEL_1, "cancelled", end="2026-12-31")
        == "end_before_start"
    )
    assert "deadline_states" not in stored_contract(hass_storage) or not (
        stored_contract(hass_storage)["deadline_states"][CANCEL_1].get("completed")
    )


async def test_repeated_and_conflicting_calls(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """The same decision returns the stored result; another one is rejected."""
    await setup_fixed(hass, hass_storage)
    first = await complete(hass, CANCEL_1, "cancelled")
    saved = stored_contract(hass_storage)

    again = await complete(hass, CANCEL_1, "cancelled")
    assert again["end"] == first["end"]
    assert again["outcome"] == first["outcome"]
    assert again["deadline"]["key"] == CANCEL_1
    assert stored_contract(hass_storage) == saved
    assert await rejected(hass, CANCEL_1, "keep") == "decision_conflict"


async def test_unknown_and_unlisted_keys(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """Malformed, unknown and not listed keys are rejected."""
    await setup_fixed(hass, hass_storage)
    assert await rejected(hass, "nonsense", "keep") == "unknown_key"
    assert await rejected(hass, "gas_9.term_end", "keep") == "unknown_key"
    assert await rejected(hass, TERM_END, "switched") == "not_listed"


async def test_complete_allowed_for_non_admin(
    hass: HomeAssistant, hass_storage: dict[str, Any], hass_read_only_user: User
) -> None:
    """Every household member may complete a deadline (D-09)."""
    await setup_fixed(hass, hass_storage)
    context = Context(user_id=hass_read_only_user.id)
    response = await complete(hass, CANCEL_1, "keep", context=context)
    assert response["decision"] == "keep"


@pytest.mark.parametrize(
    ("action", "data"),
    [
        ("reopen_deadline", {"key": CANCEL_1}),
        ("import_history", {"service": service_id(1), "data": {}}),
        ("export_history", {"service": service_id(1)}),
    ],
)
async def test_admin_only_actions(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    hass_read_only_user: User,
    action: str,
    data: dict[str, Any],
) -> None:
    """Writing actions other than completion need an admin (IFC-03, F-19)."""
    await setup_fixed(hass, hass_storage)
    with pytest.raises(Unauthorized):
        await hass.services.async_call(
            DOMAIN,
            action,
            data,
            blocking=True,
            return_response=True,
            context=Context(user_id=hass_read_only_user.id),
        )


async def test_action_schemas(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """Fields of IFC-03; none for customer, contract, meter or location numbers."""
    await setup_fixed(hass, hass_storage)
    services = hass.services.async_services_for_domain(DOMAIN)
    fields = {
        name: {str(key) for key in service.schema.schema}
        for name, service in services.items()
    }
    assert fields == {
        "complete_deadline": {"key", "decision", "end"},
        "reopen_deadline": {"key"},
        "import_history": {"service", "data", "dry_run"},
        "export_history": {"service"},
        "compute_costs": {"service", "start", "end", "consumption"},
        "forecast_balance": {"service", "date"},
    }
    text = " ".join(sorted(set().union(*fields.values())))
    for word in ("customer", "number", "meter", "location", "iban", "address"):
        assert word not in text


async def test_hub_not_loaded(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """Actions of an unloaded hub give a translated error (IFC-03)."""
    entry = await setup_fixed(hass, hass_storage)
    await hass.config_entries.async_unload(entry.entry_id)
    await hass.async_block_till_done()
    assert await rejected(hass, CANCEL_1, "keep") == "hub_not_loaded"


async def test_store_edit_through_action_recomputes_without_reload(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """An action recomputes with the same runtime object (T-ARC-04)."""
    entry = await setup_fixed(hass, hass_storage)
    runtime = entry.runtime_data
    await complete(hass, CANCEL_1, "keep")
    assert entry.runtime_data is runtime
    assert CANCEL_2 in listed(hass)


# --- reopen_deadline (IFC-08) ---------------------------------------------------------


async def reopen(hass: HomeAssistant, key: str) -> dict[str, Any]:
    """Call `reopen_deadline` as the admin."""
    return await hass.services.async_call(
        DOMAIN, "reopen_deadline", {"key": key}, blocking=True, return_response=True
    )


async def test_reopen_after_keep(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """The completion is cleared and the key listed again with `added`."""
    await setup_fixed(hass, hass_storage)
    await complete(hass, CANCEL_1, "keep")
    events = capture(hass)

    response = await reopen(hass, CANCEL_1)
    assert response == response | {
        "key": CANCEL_1,
        "restored_contract": False,
        "end": None,
        "outcome": None,
    }
    assert CANCEL_1 in listed(hass)
    assert ("added", CANCEL_1) in changes(events)
    state = stored_contract(hass_storage)["deadline_states"][CANCEL_1]
    assert (state["completed"], state["decision"]) == (None, None)


async def test_reopen_after_cancelled(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """`end` and `outcome` of the contract are restored (DAT-11)."""
    await setup_fixed(hass, hass_storage, outcome=None)
    await complete(hass, CANCEL_1, "cancelled")
    assert stored_contract(hass_storage)["end"] == "2027-12-31"
    events = capture(hass)

    response = await reopen(hass, CANCEL_1)
    assert (response["restored_contract"], response["end"], response["outcome"]) == (
        True,
        None,
        None,
    )
    saved = stored_contract(hass_storage)
    assert (saved["end"], saved["outcome"]) == (None, None)
    assert CANCEL_1 in listed(hass)
    assert ("added", CANCEL_1) in changes(events)
    assert ("removed", TERM_END) in changes(events)


async def test_reopen_listed_and_skipped_keys_rejected(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """Only completed keys can be reopened (IFC-08)."""
    skipped = "electricity_1.special_cancel_by.00000004"
    rec = record(
        fixed_contract(
            deadline_states={skipped: {"skipped": True}},
        )
    )
    rec["contracts"][0]["notices"].append(
        {
            "notice_id": uid(2, 4),
            "received": "2027-02-01",
            "effective": "2027-04-01",
            "kind": "increase",
        }
    )
    await setup_household(hass, hass_storage, (subentry(1), rec))
    for key in (CANCEL_1, skipped):
        with pytest.raises(ServiceValidationError) as err:
            await reopen(hass, key)
        assert err.value.translation_key == "not_completed"
