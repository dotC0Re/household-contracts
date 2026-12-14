"""Bills as data: rules, store, import and diagnostics (T-DAT-06, T-STO-05,
T-SEC-08).

DAT-18, DAT-12, PAR-07, STO-08, IFC-06, IFC-15 and SEC-11. All data is
synthetic; today is 2027-06-15.
"""

from __future__ import annotations

import json
import logging
from copy import deepcopy
from decimal import Decimal
from typing import Any

import pytest
from homeassistant.core import HomeAssistant
from pytest_homeassistant.components.diagnostics import (
    get_diagnostics_for_config_entry,
)
from pytest_homeassistant.typing import ClientSessionGenerator

from custom_components.household_contracts import diagnostics
from custom_components.household_contracts.const import STORAGE_KEY, STORAGE_VERSION
from custom_components.household_contracts.core import constants as c
from custom_components.household_contracts.core.billing import is_matched
from custom_components.household_contracts.core.model.entities import Bill, Service
from custom_components.household_contracts.core.model.validation import check_service
from custom_components.household_contracts.infra.store import HouseholdStore

from .builders import household as h
from .builders.actions import call
from .builders.advances import advance
from .builders.forecast import BALANCE
from .builders.forecast import setup as balance_household
from .builders.model import comp, contract, d, period, service
from .builders.model import uid as model_uid
from .builders.store import setup_hub_with, stored_file
from .builders.websocket import Client

pytestmark = pytest.mark.usefixtures("recorder_mock")

TODAY = d("2027-06-15")
BILL_ID = "00000006-0000-4000-8000-000000000001"
OTHER_ID = "00000006-0000-4000-8000-000000000002"


def bill(end: str = "2026-12-31", **fields: Any) -> Bill:
    """A bill of the period ending on `end`."""
    values: dict[str, Any] = {"total": Decimal("900")} | fields
    return Bill(bill_id=model_uid(), period_end=d(end), **values)


def billed(category: str = c.CATEGORY_ELECTRICITY, **kwargs: Any):
    """A contract from 2026-01-01, calendar-year billing, with an advance."""
    item = contract(
        f"{category}_1",
        "2026-01-01",
        advances=[advance("2026-01-15")],
        billing_first_end=d("2026-12-31"),
        **kwargs,
    )
    if category != c.CATEGORY_GAS:
        return service(category, item), item
    gas = service(
        category,
        item,
        gas_unit=c.GAS_UNIT_M3,
        conversions=(("2000-01-01", "11.2", "0.95"),),
    )
    return gas, item


def found(svc: Service) -> set[tuple[str, str]]:
    """The findings as (code, path), with today."""
    return {(p.code, p.path) for p in check_service(svc, TODAY)}


# --- T-DAT-06: field rules (DAT-18, DAT-12) -------------------------------------------


def test_a_full_bill_is_valid() -> None:
    """Every field set within its rules."""
    svc, item = billed()
    item.bills = [
        bill(
            billed_from=d("2025-12-20"),
            billed_to=d("2026-12-19"),
            issued=d("2027-01-20"),
            consumption=Decimal("3650.5"),
            credits=Decimal("50"),
            advances=Decimal("960"),
            balance=Decimal("-12.34"),
            new_advance=Decimal("85"),
            new_advance_from=d("2027-02-15"),
            source_ref="Synthetic folder",
        )
    ]
    assert found(svc) == set()


@pytest.mark.parametrize(
    ("fields", "expected"),
    [
        ({"total": Decimal("-1")}, {("negative", "total")}),
        ({"credits": Decimal("-1")}, {("negative", "credits")}),
        ({"advances": Decimal("-0.01")}, {("negative", "advances")}),
        ({"consumption": Decimal("-1")}, {("negative", "consumption")}),
        ({"total": Decimal("1.1234567")}, {("too_many_decimals", "total")}),
        ({"balance": Decimal("1.1234567")}, {("too_many_decimals", "balance")}),
        (
            {"new_advance": Decimal("0"), "new_advance_from": d("2027-02-01")},
            {("not_positive", "new_advance")},
        ),
        ({"new_advance": Decimal("80")}, {("required", "new_advance_from")}),
        ({"new_advance_from": d("2027-02-01")}, {("required", "new_advance")}),
        (
            {"new_advance": Decimal("80"), "new_advance_from": d("2026-12-31")},
            {("end_before_start", "new_advance_from")},
        ),
        ({"billed_from": d("2026-01-01")}, {("required", "billed_to")}),
        ({"billed_to": d("2026-12-31")}, {("required", "billed_from")}),
        (
            {"billed_from": d("2026-06-01"), "billed_to": d("2026-05-31")},
            {("end_before_start", "billed_to")},
        ),
        (
            {"billed_from": d("2016-12-01"), "billed_to": d("2026-12-31")},
            {("range_too_long", "billed_to")},
        ),
        (
            {"billed_from": d("2026-01-01"), "billed_to": TODAY},
            {("bill_period_not_closed", "billed_to")},
        ),
        ({"consumption_unit": "kWh"}, {("invalid_value", "consumption_unit")}),
        ({"source_ref": "x" * 201}, {("text_too_long", "source_ref")}),
    ],
)
def test_field_rules(fields: dict[str, Any], expected: set[tuple[str, str]]) -> None:
    """One finding per broken rule, with its path."""
    svc, item = billed()
    item.bills = [bill(**fields)]
    prefix = "contracts[0].bills[0]."
    assert found(svc) == {(code, prefix + name) for code, name in expected}


def test_period_end_rules_and_duplicates() -> None:
    """Before the contract, open, duplicate `period_end`, duplicate ID."""
    svc, item = billed()
    item.bills = [bill("2025-12-31"), bill("2027-06-15")]
    assert found(svc) == {
        ("bill_outside_contract", "contracts[0].bills[0].period_end"),
        ("bill_period_not_closed", "contracts[0].bills[1].period_end"),
    }
    # Without `today` (stored data) an open period is not checked.
    assert {p.code for p in check_service(svc)} == {"bill_outside_contract"}
    twice = bill()
    item.bills = [bill(), bill()]
    assert ("duplicate_date", "contracts[0].bills[1].period_end") in found(svc)
    item.bills = [
        twice,
        Bill(bill_id=twice.bill_id, period_end=d("2025-12-31"), total=Decimal(1)),
    ]
    item.start = d("2025-01-01")
    assert ("duplicate_id", "contracts[0].bills[1].bill_id") in found(svc)


def test_consumption_by_category_and_gas_unit() -> None:
    """No consumption without unit prices; kWh or m³ only for gas in m³."""
    svc, item = billed(
        c.CATEGORY_INSURANCE,
        periods=[period("2026-01-01", comp(c.KIND_BASE_FEE, "120"))],
    )
    item.bills = [bill(consumption=Decimal("1"))]
    assert found(svc) == {("invalid_value", "contracts[0].bills[0].consumption")}
    svc, item = billed(c.CATEGORY_GAS)
    item.bills = [
        bill("2026-12-31", consumption=Decimal("9000"), consumption_unit="kWh")
    ]
    assert found(svc) == set()
    item.bills[0].consumption_unit = "m3"
    assert found(svc) == set()
    item.bills[0].consumption_unit = "liters"
    assert found(svc) == {("invalid_value", "contracts[0].bills[0].consumption_unit")}


def test_unmatched_bills_are_kept_after_edits() -> None:
    """Moving the billing periods or the contract end, or removing the billing
    data, never fails on a bill; the bill is then unmatched."""
    svc, item = billed()
    item.bills = [bill()]
    assert is_matched(item, item.bills[0])
    item.billing_first_end = d("2026-11-30")
    assert found(svc) == set() and not is_matched(item, item.bills[0])
    item.billing_first_end = d("2026-12-31")
    item.end = d("2026-10-31")
    assert found(svc) == set() and not is_matched(item, item.bills[0])
    item.end = None
    item.advances, item.billing_first_end = [], None
    assert found(svc) == set() and not is_matched(item, item.bills[0])
    assert len(item.bills) == 1


def test_diagnostics_count_bills_only() -> None:
    """Bills counted, matched and unmatched; no figure, date or reference."""
    _, item = billed()
    item.bills = [
        bill(total=Decimal("1234.56"), source_ref="Synthetic folder"),
        bill("2026-11-30", total=Decimal("77.70")),
    ]
    part = diagnostics._contract(item)
    assert (part["bills"], part["bills_matched"]) == (2, 1)
    text = repr(part)
    for secret in ("1234.56", "77.7", "2026-12-31", "2026-11-30", "Synthetic folder"):
        assert secret not in text


# --- T-STO-05: store 1.5, the 0.6.0 code path, export and import ----------------------


class Release06Store(HouseholdStore):
    """The store as release 0.6.0 opens it: minor version 4."""

    def __init__(self, hass: HomeAssistant) -> None:
        """Lower the minor version."""
        super().__init__(hass)
        self.minor_version = 4


def stored_bill(**fields: Any) -> dict[str, Any]:
    """A stored bill of the period 2026 with an unknown key."""
    return {
        "bill_id": BILL_ID,
        "period_end": "2026-12-31",
        "billed_from": None,
        "billed_to": None,
        "issued": "2027-01-20",
        "consumption": "3650",
        "consumption_unit": None,
        "total": "1086.00",
        "credits": None,
        "advances": "960",
        "balance": "-126",
        "new_advance": "95",
        "new_advance_from": "2027-02-15",
        "source_ref": "Synthetic folder",
        "future_bill_key": "kept",
    } | fields


def bill_data(**fields: Any) -> dict[str, Any]:
    """Store content: a billed contract with a bill, an advance check state
    and a settled bill check."""
    return {
        "services": {
            h.service_id(1): h.record(
                h.contract(
                    1,
                    "electricity_1",
                    "2026-01-01",
                    advances=[
                        {
                            "advance_id": h.uid(1, 5),
                            "valid_from": "2026-01-15",
                            "amount": "80",
                        }
                    ],
                    billing_first_end="2026-12-31",
                    bills=[stored_bill()],
                    deadline_states={
                        "electricity_1.advance_check.20271231": {
                            "first_listed": "2027-06-01",
                            "raised": "2027-06-01",
                            "balance_direction": "shortfall",
                        }
                    },
                    **fields,
                )
            )
        }
    }


@pytest.mark.usefixtures("berlin")
async def test_version_1_4_file_is_migrated(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """A 1.4 file is read unchanged, without bills, and saved as 1.5."""
    content = {
        "services": {
            h.service_id(1): h.record(h.contract(1, "electricity_1", "2027-01-01"))
        }
    }
    hass_storage[STORAGE_KEY] = stored_file(deepcopy(content), 1, 4)
    entry = await setup_hub_with(hass, h.subentry(1))
    item = entry.runtime_data.models[h.service_id(1)].contracts[0]
    assert item.bills == []
    await entry.runtime_data.async_save_and_recompute()
    saved = hass_storage[STORAGE_KEY]
    assert (saved["version"], saved["minor_version"]) == (STORAGE_VERSION, 5)
    assert saved["data"] == content


@pytest.mark.usefixtures("berlin")
async def test_version_1_5_file_kept_by_release_0_6(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """The 0.6.0 store keeps a 1.5 file with bills and an advance check state
    as it is; this release reads it again, the bill and the state intact.

    Recorded on 2026-12-14 with the code of tag v0.6.0 (R-23): it loads the
    file, keeps bills and the state's unknown keys on save, export and an
    unchanged re-import; it fires `removed` for a listed `advance_check` and
    clears its `first_listed` (`raised` and the direction stay, so this
    release lists it again with `added`); `complete_deadline` answers
    `unknown_key` for it; a settled period whose bill check date is still
    ahead gets its bill check listed again (`added`), which this release
    withdraws (`removed`) after an upgrade; the file is saved as 1.4.
    """
    hass_storage[STORAGE_KEY] = stored_file(deepcopy(bill_data()), 1, 5)
    old = Release06Store(hass)
    content = await old.async_load()
    assert content == bill_data()
    await old.async_save(content)
    assert hass_storage[STORAGE_KEY]["minor_version"] == 4

    entry = await setup_hub_with(hass, h.subentry(1))
    item = entry.runtime_data.models[h.service_id(1)].contracts[0]
    (read,) = item.bills
    assert (read.bill_id, read.total, read.extra) == (
        BILL_ID,
        Decimal("1086.00"),
        {"future_bill_key": "kept"},
    )
    state = item.state("electricity_1.advance_check.20271231")
    assert state is not None
    assert (state.raised, state.balance_direction) == (d("2027-06-01"), "shortfall")
    # The settled period's bill check is not listed (D-92).
    keys = [r["key"] for r in entry.runtime_data.deadlines]
    assert "electricity_1.bill_check.20261231" not in keys


@pytest.mark.usefixtures("berlin")
async def test_export_import_round_trip_with_bills(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """Export carries the bills with IDs and unknown keys; the unchanged
    import changes nothing; a changed and a new bill are reported by ID."""
    hass_storage[STORAGE_KEY] = stored_file(deepcopy(bill_data()), 1, 5)
    await setup_hub_with(hass, h.subentry(1))
    before = deepcopy(h.stored(hass_storage))

    exported = await call(hass, "export_history", service=h.service_id(1))
    (exported_bill,) = exported["contracts"][0]["bills"]
    assert exported_bill == stored_bill()

    response = await call(
        hass, "import_history", service=h.service_id(1), data=deepcopy(exported)
    )
    assert response == {"dry_run": False, "changes": []}
    assert h.stored(hass_storage) == before

    changed = deepcopy(exported)
    changed["contracts"][0]["bills"][0]["total"] = "1090"
    changed["contracts"][0]["bills"].append({"period_end": "2025-12-31", "total": "10"})
    dry = await call(
        hass, "import_history", service=h.service_id(1), data=changed, dry_run=True
    )
    assert dry["findings"] == [
        {"code": "bill_outside_contract", "path": "contracts[0].bills[1].period_end"}
    ]
    changed["contracts"][0]["start"] = "2025-01-01"
    changed["contracts"][0]["price_periods"][0]["valid_from"] = "2025-01-01"
    response = await call(hass, "import_history", service=h.service_id(1), data=changed)
    saved = h.stored(hass_storage)["services"][h.service_id(1)]["contracts"][0]
    new_id = saved["bills"][1]["bill_id"]
    assert len(new_id) == 36 and new_id != BILL_ID
    bill_changes = [x for x in response["changes"] if x["type"] == "bill"]
    assert bill_changes == [
        {
            "change": "changed",
            "type": "bill",
            "id": BILL_ID,
            "contract_key": "electricity_1",
        },
        {
            "change": "added",
            "type": "bill",
            "id": new_id,
            "contract_key": "electricity_1",
        },
    ]


@pytest.mark.usefixtures("berlin")
async def test_import_of_a_settled_period_and_the_limit(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """Monthly billing: the May period's check is listed without a bill and
    absent with one; more than 100 bills are refused."""
    await h.setup_household(hass, hass_storage, (h.subentry(1), h.record()))
    data = {
        "format_version": 1,
        "tax_periods": [{"valid_from": "2000-01-01", "rate": "19"}],
        "contracts": [
            {
                "supplier": "Supplier B",
                "start": "2027-01-01",
                "renewal": "indefinite",
                "price_periods": [h.period(1, "2027-01-01")],
                "advances": [{"valid_from": "2027-01-10", "amount": "60"}],
                "billing_first_end": "2027-01-31",
                "billing_months": 1,
            }
        ],
    }
    may = "electricity_1.bill_check.20270531"
    dry = await call(
        hass, "import_history", service=h.service_id(1), data=data, dry_run=True
    )
    assert may in dry["deadlines"]["listed"]
    data["contracts"][0]["bills"] = [{"period_end": "2027-05-31", "total": "61"}]
    dry = await call(
        hass, "import_history", service=h.service_id(1), data=data, dry_run=True
    )
    assert dry["valid"] is True
    assert may not in dry["deadlines"]["listed"] + dry["deadlines"]["skipped"]

    data["contracts"][0]["bills"] = [{"period_end": "2027-01-31", "total": "1"}] * (
        c.IMPORT_MAX_BILLS + 1
    )
    dry = await call(
        hass, "import_history", service=h.service_id(1), data=data, dry_run=True
    )
    assert dry["findings"] == [{"code": "import_limit", "path": "bills"}]


@pytest.mark.usefixtures("berlin")
async def test_panel_findings_in_english_and_german(
    hass: HomeAssistant, hass_storage: dict[str, Any], client: Client
) -> None:
    """The draft's bill findings carry translated messages (DAT-12)."""
    hass_storage[STORAGE_KEY] = stored_file(deepcopy(bill_data()), 1, 5)
    await setup_hub_with(hass, h.subentry(1))
    data = (await client.result("service", service_id=h.service_id(1)))["data"]
    data["contracts"][0]["bills"][0]["advances"] = "-1"
    data["contracts"][0]["bills"].append({"period_end": "2027-06-30", "total": "1"})
    english = await client.result("validate", service_id=h.service_id(1), data=data)
    german = await client.result(
        "validate", service_id=h.service_id(1), data=data, language="de"
    )
    assert {(f["path"], f["code"]) for f in english["findings"]} == {
        ("contracts[0].bills[0].advances", "negative"),
        ("contracts[0].bills[1].period_end", "bill_period_not_closed"),
    }
    texts = {f["code"]: f["message"] for f in english["findings"]}
    assert texts["negative"] == (
        "The amount must not be negative: contracts[0].bills[0].advances."
    )
    german_texts = {f["code"]: f["message"] for f in german["findings"]}
    assert german_texts["negative"] == (
        "Der Betrag darf nicht negativ sein: contracts[0].bills[0].advances."
    )
    assert german_texts["bill_period_not_closed"] != texts["bill_period_not_closed"]


# --- T-SEC-08: diagnostics and logs with bills, ranges and a raised check -------------


@pytest.mark.usefixtures("berlin")
async def test_diagnostics_and_logs_with_bills_and_a_raised_check(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    hass_client: ClientSessionGenerator,
    caplog: pytest.LogCaptureFixture,
) -> None:
    """A shortfall raised for the period 2027 of the balance household, a
    bill of 2026: diagnostics count and flag, nothing more."""
    caplog.set_level(logging.DEBUG, logger="custom_components.household_contracts")
    events = h.capture(hass)
    entry = await balance_household(hass, hass_storage, amount="10.00")
    runtime = entry.runtime_data
    contract_data = runtime.data["services"][h.service_id(1)]["contracts"][0]
    contract_data["bills"] = [stored_bill(consumption="730", balance="-11.11")]
    await runtime.async_save_and_recompute()
    attributes = hass.states.get(BALANCE).attributes
    assert attributes["warning"] == "shortfall"

    data = await get_diagnostics_for_config_entry(hass, hass_client, entry)
    power = next(s for s in data["services"] if s["service_id"] == h.service_id(1))
    assert power["balance"] == {
        "available": True,
        "projection": "previous_year",
        "range": True,
        "warning": True,
    }
    part = power["contracts"][0]
    assert (part["bills"], part["bills_matched"]) == (1, 1)
    # The period end is a running number in diagnostics (SEC-07 amended):
    # the settled bill check of 2026 is p1, the period 2027 p2.
    state = part["deadline_states"]["electricity_1.advance_check_p2"]
    assert state["raised"] is True
    assert "advance_check" in {d["kind"] for d in data["open_deadlines"]}

    secrets = [
        str(attributes["balance_low"]),
        str(attributes["balance_high"]),
        hass.states.get(BALANCE).state,
        "1086",
        "730",
        "11.11",
        "Synthetic folder",
        "2027-01-20",
        "2027-02-15",
        "2026-12-31",
    ]
    text = json.dumps(data)
    ours = "\n".join(
        r.getMessage()
        for r in caplog.records
        if r.name.startswith("custom_components.household_contracts")
    )
    fired = json.dumps([e.data for e in events])
    for secret in secrets:
        assert secret not in text, secret
        assert secret not in ours, secret
    for secret in secrets[:7]:
        assert secret not in fired, secret
    assert "shortfall" in fired
