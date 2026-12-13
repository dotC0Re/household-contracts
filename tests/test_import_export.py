"""History export and import (T-IFC-05, T-DLN-03 interface part).

IFC-06, GRD-05, DLN-04, ARC-05, PAR-07. All data is synthetic.
"""

from __future__ import annotations

from copy import deepcopy
from typing import Any

import pytest
from freezegun.api import FrozenDateTimeFactory
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers import device_registry as dr

from custom_components.household_contracts.const import DOMAIN

from .household import (
    NOON,
    capture,
    changes,
    contract,
    fee,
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


@pytest.fixture(autouse=True)
async def berlin(
    recorder_mock: Any, hass: HomeAssistant, freezer: FrozenDateTimeFactory
) -> None:
    """Local time zone Europe/Berlin, noon of the synthetic today."""
    await hass.config.async_set_time_zone("Europe/Berlin")
    freezer.move_to(NOON)


def populated() -> dict[str, Any]:
    """A record with two contracts, a notice, deadline states and unknown keys."""
    rec = record(
        contract(
            1,
            "electricity_1",
            "2025-01-01",
            period(1, "2025-01-01", unit("0.2500"), fee("10.00")),
            end="2026-12-31",
            outcome="switched",
            deadline_states={
                "electricity_1.cancel_by.1": {"skipped": True},
            },
        ),
        contract(
            2,
            "electricity_2",
            "2027-01-01",
            period(2, "2027-01-01", unit("0.3000"), fee("11.00")),
            renewal="fixed",
            minimum_term=12,
            renewal_months=12,
            notice_period=months(1),
            notices=[
                {
                    "notice_id": uid(1, 3),
                    "received": "2027-06-01",
                    "effective": "2027-08-01",
                    "kind": "increase",
                    "future_notice_key": 1,
                }
            ],
        ),
        taxes=(("2000-01-01", "19"),),
    )
    rec["future_record_key"] = {"kept": True}
    return rec


async def export(hass: HomeAssistant, service: str) -> dict[str, Any]:
    """Call `export_history`."""
    return await hass.services.async_call(
        DOMAIN,
        "export_history",
        {"service": service},
        blocking=True,
        return_response=True,
    )


async def import_(
    hass: HomeAssistant, service: str, data: dict[str, Any], dry_run: bool = False
) -> dict[str, Any]:
    """Call `import_history`."""
    return await hass.services.async_call(
        DOMAIN,
        "import_history",
        {"service": service, "data": data, "dry_run": dry_run},
        blocking=True,
        return_response=True,
    )


async def test_export_import_round_trip(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """An export imported unchanged leaves the store unchanged (GRD-05)."""
    await setup_household(hass, hass_storage, (subentry(1), populated()))
    before = deepcopy(stored(hass_storage))

    exported = await export(hass, service_id(1))
    assert exported["format_version"] == 1
    assert exported["service_id"] == service_id(1)
    assert exported["category"] == "electricity"
    assert [c["contract_key"] for c in exported["contracts"]] == [
        "electricity_1",
        "electricity_2",
    ]
    states = exported["contracts"][1]["deadline_states"]
    assert states["electricity_2.cancel_by.1"]["first_listed"] == "2027-06-15"
    assert exported["future_record_key"] == {"kept": True}

    response = await import_(hass, service_id(1), deepcopy(exported))
    assert response == {"dry_run": False, "changes": []}
    assert stored(hass_storage) == before
    assert await export(hass, service_id(1)) == exported


async def test_export_by_device(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """The service may be given by its device (action selector)."""
    entry = await setup_household(hass, hass_storage, (subentry(1), populated()))
    device = dr.async_get(hass).async_get_device_by_identifier(
        (DOMAIN, service_id(1)), entry.entry_id
    )
    assert (await export(hass, device.id))["service_id"] == service_id(1)

    with pytest.raises(ServiceValidationError) as err:
        await export(hass, "no-such-service")
    assert err.value.translation_key == "unknown_service"


def history_without_ids() -> dict[str, Any]:
    """A history over several years without any IDs or keys (DLN-03)."""
    return {
        "format_version": 1,
        "tax_periods": [{"valid_from": "2000-01-01", "rate": "19"}],
        "contracts": [
            {
                "supplier": "Supplier C",
                "start": "2020-01-01",
                "renewal": "fixed",
                "minimum_term": 12,
                "renewal_months": 12,
                "notice_period": months(1),
                "price_periods": [
                    {"valid_from": "2020-01-01", "components": [unit("0.2000")]}
                ],
                "notices": [
                    {
                        "received": "2023-02-01",
                        "effective": "2023-04-01",
                        "kind": "increase",
                    }
                ],
            }
        ],
    }


async def test_import_without_ids_skips_past_deadlines(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """New IDs and keys; past deadlines skipped; only the next cycle listed."""
    await setup_household(
        hass,
        hass_storage,
        (subentry(1), record()),
        (
            subentry(2, "Other power"),
            record(contract(9, "electricity_4", "2027-01-01")),
        ),
    )
    events = capture(hass)

    response = await import_(hass, service_id(1), history_without_ids())
    kinds = {(c["change"], c["type"]) for c in response["changes"]}
    assert kinds == {
        ("added", "contract"),
        ("added", "price_period"),
        ("added", "notice"),
    }

    saved = stored(hass_storage)
    new = saved["services"][service_id(1)]["contracts"][0]
    # Next number above every key handed out before (ARC-05).
    assert new["contract_key"] == "electricity_5"
    assert saved["contract_numbers"]["electricity"] == 5
    assert len(new["contract_id"]) == 36
    assert len(new["price_periods"][0]["period_id"]) == 36
    assert len(new["notices"][0]["notice_id"]) == 36
    short = new["notices"][0]["notice_id"].replace("-", "")[:8]
    states = new["deadline_states"]
    # The past special cancellation is skipped without decision or event.
    assert states[f"electricity_5.special_cancel_by.{short}"]["skipped"] is True
    assert states[f"electricity_5.special_cancel_by.{short}"]["decision"] is None
    # Fixed renewal: earlier cycles get no record, the next one is listed.
    assert "electricity_5.cancel_by.1" not in states
    assert changes(events) == [("added", "electricity_5.cancel_by.8")]
    assert events[0].data["deadline"]["date"] == "2027-11-30"


async def test_dry_run_with_errors_lists_all_findings(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """A dry run writes nothing and lists every finding (IFC-06)."""
    await setup_household(hass, hass_storage, (subentry(1), populated()))
    before = deepcopy(stored(hass_storage))
    data = history_without_ids()
    second = deepcopy(data["contracts"][0])
    second["supplier"] = "S" * 101
    second["price_periods"][0]["components"][0]["net"] = "0.12345678901"
    data["contracts"].append(second)

    response = await import_(hass, service_id(1), data, dry_run=True)
    assert response["dry_run"] is True
    assert response["valid"] is False
    findings = {(f["code"], f["path"]) for f in response["findings"]}
    assert findings == {
        ("text_too_long", "contracts[1].supplier"),
        ("too_many_decimals", "contracts[1].price_periods[0].components[0].net"),
    }
    assert stored(hass_storage) == before

    with pytest.raises(ServiceValidationError) as err:
        await import_(hass, service_id(1), data)
    assert err.value.translation_key in {code for code, _ in findings}
    assert stored(hass_storage) == before


async def test_dry_run_valid_previews_without_writing(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """A valid dry run lists changes, gaps and deadlines and writes nothing."""
    await setup_household(hass, hass_storage, (subentry(1), record()))
    before = deepcopy(stored(hass_storage))
    data = history_without_ids()
    data["contracts"][0]["price_periods"][0]["valid_from"] = "2020-02-01"

    response = await import_(hass, service_id(1), data, dry_run=True)
    assert response["valid"] is True
    assert response["findings"] == []
    assert response["gaps"] == [
        {
            "kind": "period_gap",
            "contract_id": response["gaps"][0]["contract_id"],
            "first": "2020-01-01",
            "last": "2020-01-31",
        }
    ]
    assert response["deadlines"]["listed"] == ["electricity_1.cancel_by.8"]
    assert len(response["deadlines"]["skipped"]) == 1
    assert {c["type"] for c in response["changes"]} >= {"contract", "price_period"}
    assert stored(hass_storage) == before


@pytest.mark.parametrize(
    ("change", "code", "path"),
    [
        ({"format_version": 2}, "unsupported_format_version", "format_version"),
        ({"category": "gas"}, "category_mismatch", "category"),
    ],
)
async def test_header_findings(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    change: dict[str, Any],
    code: str,
    path: str,
) -> None:
    """Format version and category are checked."""
    await setup_household(hass, hass_storage, (subentry(1), record()))
    data = history_without_ids() | change

    response = await import_(hass, service_id(1), data, dry_run=True)
    assert {"code": code, "path": path} in response["findings"]


async def test_contract_key_cannot_change(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """A known contract keeps its key; a key of another service is refused."""
    await setup_household(
        hass,
        hass_storage,
        (subentry(1), populated()),
        (
            subentry(2, "Other power"),
            record(contract(9, "electricity_9", "2027-01-01")),
        ),
    )
    exported = await export(hass, service_id(1))
    exported["contracts"][0]["contract_key"] = "electricity_7"
    exported["contracts"][1]["contract_id"] = uid(9)

    response = await import_(hass, service_id(1), exported, dry_run=True)
    findings = {(f["code"], f["path"]) for f in response["findings"]}
    assert ("contract_key_changed", "contracts[0].contract_key") in findings
    assert ("duplicate_id", "contracts[1].contract_id") in findings


@pytest.mark.parametrize(
    ("contracts", "periods", "notices", "path"),
    [(101, 1, 0, "contracts"), (1, 501, 0, "price_periods"), (1, 1, 101, "notices")],
)
async def test_import_limits(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    contracts: int,
    periods: int,
    notices: int,
    path: str,
) -> None:
    """At most 100 contracts, 500 price periods and 100 notices (PAR-07)."""
    await setup_household(hass, hass_storage, (subentry(1), record()))
    item = {
        "supplier": "Supplier C",
        "start": "2027-01-01",
        "renewal": "indefinite",
        "price_periods": [{"valid_from": "2027-01-01", "components": [unit("0.2")]}]
        * periods,
        "notices": [
            {"received": "2027-02-01", "effective": "2027-04-01", "kind": "terms"}
        ]
        * notices,
    }
    data = {"format_version": 1, "contracts": [item] * contracts}

    response = await import_(hass, service_id(1), data, dry_run=True)
    assert response["findings"] == [{"code": "import_limit", "path": path}]
    with pytest.raises(ServiceValidationError) as err:
        await import_(hass, service_id(1), data)
    assert err.value.translation_key == "import_limit"


async def test_import_replaces_as_a_whole(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """Entries left out are removed; kept entries keep IDs and states."""
    await setup_household(hass, hass_storage, (subentry(1), populated()))
    exported = await export(hass, service_id(1))
    kept = exported["contracts"][1]
    del kept["deadline_states"]
    exported["contracts"] = [kept]

    response = await import_(hass, service_id(1), exported)
    assert {"change": "removed", "type": "contract", "id": "electricity_1"} in (
        response["changes"]
    )
    saved = stored(hass_storage)["services"][service_id(1)]
    assert [c["contract_key"] for c in saved["contracts"]] == ["electricity_2"]
    # States of a known contract are kept when the import leaves them out.
    assert "electricity_2.cancel_by.1" in saved["contracts"][0]["deadline_states"]
    assert saved["future_record_key"] == {"kept": True}
