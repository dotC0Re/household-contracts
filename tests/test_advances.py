"""Advance payments and billing periods: model, validation and helpers.

T-DAT-04 (DAT-15, DAT-16, DAT-12), the instalment helper (DAT-15, CAL-06),
the billing-period helper (DAT-16), T-STO-04 (STO-06, IFC-06) and the
diagnostics part of SEC-07. All data is synthetic.
"""

from __future__ import annotations

from copy import deepcopy
from decimal import Decimal
from typing import Any

import pytest
from homeassistant.config_entries import ConfigEntryState
from homeassistant.core import HomeAssistant

from custom_components.household_contracts import diagnostics
from custom_components.household_contracts import domain_const as c
from custom_components.household_contracts.billing import (
    BillingPeriod,
    Instalment,
    advance_on,
    billing_period_end,
    billing_period_on,
    billing_periods,
    instalments,
    iter_billing_periods,
)
from custom_components.household_contracts.const import (
    STORAGE_KEY,
    STORAGE_MINOR_VERSION,
    STORAGE_VERSION,
)
from custom_components.household_contracts.model import (
    Advance,
    Contract,
    DataError,
    Service,
    ValidationError,
    validate_service,
)
from custom_components.household_contracts.store import HouseholdStore

from . import household as h
from .test_bonuses import berlin, call
from .test_model import codes, contract, d, service
from .test_model import uid as model_uid
from .test_store import setup_hub_with, stored_file

__all__ = ["berlin"]


class Release02Store(HouseholdStore):
    """The store as release 0.2 opens it: minor version 2."""

    def __init__(self, hass: HomeAssistant) -> None:
        """Lower the minor version."""
        super().__init__(hass)
        self.minor_version = 2


def advance(
    valid_from: str = "2027-01-15",
    amount: str = "80",
    interval: int = 1,
    **kwargs: Any,
) -> Advance:
    """An advance payment entry."""
    return Advance(
        advance_id=model_uid(),
        valid_from=d(valid_from),
        amount=Decimal(amount),
        interval_months=interval,
        **kwargs,
    )


def with_advances(*advances: Advance, **kwargs: Any) -> tuple[Service, Contract]:
    """An electricity service with one contract from 2027-01-01."""
    item = contract(advances=list(advances), **kwargs)
    return service(c.CATEGORY_ELECTRICITY, item), item


def periods(item: Contract, until: str | None = None) -> list[tuple[str, str]]:
    """The billing periods as ISO pairs."""
    bound = None if until is None else d(until)
    return [
        (p.start.isoformat(), p.end.isoformat()) for p in billing_periods(item, bound)
    ]


def dues(item: Contract, first: str, last: str) -> list[tuple[str, str]]:
    """The instalments as (due, amount) pairs."""
    return [
        (i.due.isoformat(), str(i.amount)) for i in instalments(item, d(first), d(last))
    ]


# --- T-DAT-04: advance and billing fields (DAT-15, DAT-16, DAT-12) --------------------


def test_valid_advances_and_billing_are_accepted() -> None:
    """Entries on the start and on the end day, every interval, limits."""
    svc, _ = with_advances(
        advance("2027-01-01", "0.000001"),
        advance("2027-04-01", "120", 3, source_ref="P" * c.SOURCE_REF_MAX),
        advance("2027-07-01", "90", 2),
        advance("2027-09-01", "500", 6),
        advance("2027-11-01", "900", 12),
        advance("2027-12-31", "70"),
        end="2027-12-31",
        billing_first_end=d("2027-01-01"),
        billing_months=1,
    )
    assert codes(svc) == set()


@pytest.mark.parametrize(
    ("changes", "field", "code"),
    [
        ({"amount": Decimal(0)}, "amount", c.ERR_NOT_POSITIVE),
        ({"amount": Decimal("-80")}, "amount", c.ERR_NOT_POSITIVE),
        ({"amount": Decimal("1.0000001")}, "amount", c.ERR_TOO_MANY_DECIMALS),
        ({"interval_months": 4}, "interval_months", c.ERR_INVALID_VALUE),
        ({"interval_months": 0}, "interval_months", c.ERR_INVALID_VALUE),
        ({"interval_months": 24}, "interval_months", c.ERR_INVALID_VALUE),
        ({"valid_from": d("2026-12-31")}, "valid_from", c.ERR_ADVANCE_OUTSIDE_CONTRACT),
        ({"valid_from": d("2100-01-01")}, "valid_from", c.ERR_DATE_OUT_OF_RANGE),
        ({"valid_from": d("2027-01-15")}, "valid_from", c.ERR_DUPLICATE_DATE),
        (
            {"source_ref": "R" * (c.SOURCE_REF_MAX + 1)},
            "source_ref",
            c.ERR_TEXT_TOO_LONG,
        ),
    ],
)
def test_advance_field_limits(changes: dict[str, Any], field: str, code: str) -> None:
    """Each limit is rejected at the field of the entry."""
    item = advance("2027-06-15")
    for name, value in changes.items():
        setattr(item, name, value)
    svc, _ = with_advances(advance("2027-01-15"), item)
    assert codes(svc) == {(code, f"contracts[0].advances[1].{field}")}
    with pytest.raises(ValidationError) as err:
        validate_service(svc)
    assert err.value.problems[0].field == field


def test_advance_after_contract_end_rejected() -> None:
    """After `end`, and after E₁ of renewal `none`; on the last day it is fine."""
    svc, _ = with_advances(
        advance("2027-01-15"), advance("2028-01-01"), end="2027-12-31"
    )
    assert codes(svc) == {
        (c.ERR_ADVANCE_OUTSIDE_CONTRACT, "contracts[0].advances[1].valid_from")
    }
    svc, _ = with_advances(
        advance("2028-12-31"),
        advance("2029-01-01"),
        renewal=c.RENEWAL_NONE,
        minimum_term=24,
    )
    assert codes(svc) == {
        (c.ERR_ADVANCE_OUTSIDE_CONTRACT, "contracts[0].advances[1].valid_from")
    }


@pytest.mark.parametrize(
    ("changes", "field", "code"),
    [
        (
            {"billing_first_end": d("2026-12-31")},
            "billing_first_end",
            c.ERR_END_BEFORE_START,
        ),
        (
            {"billing_first_end": d("2100-01-31")},
            "billing_first_end",
            c.ERR_DATE_OUT_OF_RANGE,
        ),
        ({"billing_months": 0}, "billing_months", c.ERR_INVALID_VALUE),
        ({"billing_months": 13}, "billing_months", c.ERR_INVALID_VALUE),
    ],
)
def test_billing_field_limits(changes: dict[str, Any], field: str, code: str) -> None:
    """Billing fields out of range are rejected at the contract field."""
    svc, item = with_advances()
    for name, value in changes.items():
        setattr(item, name, value)
    assert codes(svc) == {(code, f"contracts[0].{field}")}


def test_billing_first_end_after_contract_end_accepted() -> None:
    """The last period ends at the contract end anyway (DAT-16)."""
    svc, item = with_advances(end="2027-06-30", billing_first_end=d("2027-12-31"))
    assert codes(svc) == set()
    assert periods(item) == [("2027-01-01", "2027-06-30")]


def test_duplicate_advance_id_in_the_service() -> None:
    """An advance ID is unique in the service; a date only per contract."""
    first = advance("2027-01-15")
    copy = advance("2028-01-15")
    copy.advance_id = first.advance_id
    same_date = advance("2028-01-15")
    second = contract("electricity_2", "2028-01-01", advances=[copy, same_date])
    svc = service(
        c.CATEGORY_ELECTRICITY, contract(end="2027-12-31", advances=[first]), second
    )
    assert codes(svc) == {
        (c.ERR_DUPLICATE_ID, "contracts[1].advances[0].advance_id"),
        (c.ERR_DUPLICATE_DATE, "contracts[1].advances[1].valid_from"),
    }


@pytest.mark.parametrize(
    ("changes", "path", "code"),
    [
        ({"amount": "lots"}, "advances[0].amount", c.ERR_INVALID_VALUE),
        ({"amount": None}, "advances[0].amount", c.ERR_REQUIRED),
        ({"advance_id": None}, "advances[0].advance_id", c.ERR_REQUIRED),
        ({"valid_from": "2027-02-30"}, "advances[0].valid_from", c.ERR_INVALID_VALUE),
        ({"interval_months": "3"}, "advances[0].interval_months", c.ERR_INVALID_VALUE),
        ({"interval_months": True}, "advances[0].interval_months", c.ERR_INVALID_VALUE),
    ],
)
def test_malformed_advance_raises_data_error(
    changes: dict[str, Any], path: str, code: str
) -> None:
    """A stored or imported entry that cannot be read names its field."""
    data = contract(advances=[advance()]).to_dict()
    data["advances"][0].update(changes)
    with pytest.raises(DataError) as err:
        Contract.from_dict(data)
    assert (err.value.problems[0].code, err.value.problems[0].path) == (code, path)


@pytest.mark.parametrize(
    ("name", "value"),
    [("billing_first_end", "2027-12-32"), ("billing_months", "12")],
)
def test_malformed_billing_raises_data_error(name: str, value: Any) -> None:
    """Malformed billing fields name their field."""
    data = contract().to_dict()
    data[name] = value
    with pytest.raises(DataError) as err:
        Contract.from_dict(data)
    assert err.value.problems[0].path == name


def test_round_trip_and_defaults() -> None:
    """Unknown keys are kept; a 1.2 contract has no advances, months 12."""
    item = contract(
        advances=[advance(source_ref="Plan 2", interval=3)],
        billing_first_end=d("2027-12-31"),
        billing_months=6,
    )
    data = item.to_dict()
    data["advances"][0]["future_advance_key"] = {"a": 1}
    assert Contract.from_dict(data).to_dict() == data
    assert data["advances"][0] == {
        "advance_id": item.advances[0].advance_id,
        "valid_from": "2027-01-15",
        "amount": "80",
        "interval_months": 3,
        "source_ref": "Plan 2",
        "future_advance_key": {"a": 1},
    }
    assert (data["billing_first_end"], data["billing_months"]) == ("2027-12-31", 6)
    for name in ("advances", "billing_first_end", "billing_months"):
        del data[name]
    plain = Contract.from_dict(data)
    assert (plain.advances, plain.billing_first_end, plain.billing_months) == (
        [],
        None,
        12,
    )
    assert not plain.has_billing_data
    entry = item.to_dict()["advances"][0]
    del entry["interval_months"]
    assert Advance.from_dict(entry).interval_months == 1


def test_contract_helpers() -> None:
    """`advance()` by ID and `has_billing_data`."""
    entry = advance()
    _, item = with_advances(entry)
    assert item.advance(entry.advance_id) is entry
    assert item.advance("unknown") is None
    assert item.has_billing_data
    _, other = with_advances(billing_first_end=d("2027-03-31"))
    assert other.has_billing_data


# --- Instalments (DAT-15, CAL-06) -----------------------------------------------------


def test_monthly_instalments_keep_the_day_of_month() -> None:
    """31 January monthly: month ends clamp, each computed from `valid_from`."""
    _, item = with_advances(advance("2027-01-31", "80"))
    assert dues(item, "2027-01-01", "2027-05-31") == [
        ("2027-01-31", "80"),
        ("2027-02-28", "80"),
        ("2027-03-31", "80"),
        ("2027-04-30", "80"),
        ("2027-05-31", "80"),
    ]
    _, leap = with_advances(advance("2027-01-31"), start="2027-01-01")
    assert dues(leap, "2028-02-01", "2028-02-29") == [("2028-02-29", "80")]


def test_next_entry_and_contract_end_stop_the_instalments() -> None:
    """A gross amount change and a quarterly plan; the end stops it."""
    _, item = with_advances(
        advance("2027-01-15", "80"),
        advance("2027-07-01", "250", 3),
        advance("2027-03-15", "85"),
        end="2027-12-20",
    )
    assert dues(item, "2027-01-01", "2028-12-31") == [
        ("2027-01-15", "80"),
        ("2027-02-15", "80"),
        ("2027-03-15", "85"),
        ("2027-04-15", "85"),
        ("2027-05-15", "85"),
        ("2027-06-15", "85"),
        ("2027-07-01", "250"),
        ("2027-10-01", "250"),
    ]
    first = instalments(item, d("2027-01-01"), d("2027-01-31"))
    assert first == [
        Instalment(d("2027-01-15"), Decimal(80), item.advances[0].advance_id, 1)
    ]


def test_instalments_inside_a_range() -> None:
    """Both bounds are inclusive; an empty range and no entries give none."""
    _, item = with_advances(advance("2027-01-15", "80", 2))
    assert dues(item, "2027-03-15", "2027-07-15") == [
        ("2027-03-15", "80"),
        ("2027-05-15", "80"),
        ("2027-07-15", "80"),
    ]
    assert dues(item, "2027-03-16", "2027-05-14") == []
    assert dues(item, "2026-01-01", "2026-12-31") == []
    _, empty = with_advances()
    assert dues(empty, "2027-01-01", "2027-12-31") == []


def test_instalments_end_at_e1_of_renewal_none() -> None:
    """The known last day is E₁ for renewal `none`."""
    _, item = with_advances(
        advance("2027-01-01", "60", 6), renewal=c.RENEWAL_NONE, minimum_term=12
    )
    assert dues(item, "2027-01-01", "2029-12-31") == [
        ("2027-01-01", "60"),
        ("2027-07-01", "60"),
    ]


def test_advance_on() -> None:
    """The entry in force on a day; none before the first or after the end."""
    first = advance("2027-02-01", "80")
    second = advance("2027-06-01", "90", 3)
    _, item = with_advances(second, first, end="2027-12-31")
    assert advance_on(item, d("2027-01-31")) is None
    assert advance_on(item, d("2027-02-01")) is first
    assert advance_on(item, d("2027-05-31")) is first
    assert advance_on(item, d("2027-12-31")) is second
    assert advance_on(item, d("2028-01-01")) is None
    assert advance_on(item, d("2026-12-31")) is None


# --- Billing periods (DAT-16) ---------------------------------------------------------


def test_periods_without_first_end_follow_the_contract_start() -> None:
    """Every 12 months after the start, minus one day; the last ends at the end."""
    _, item = with_advances(start="2027-03-15", end="2029-08-31", periods=[])
    assert periods(item) == [
        ("2027-03-15", "2028-03-14"),
        ("2028-03-15", "2029-03-14"),
        ("2029-03-15", "2029-08-31"),
    ]


def test_calendar_year_periods_with_a_short_first_period() -> None:
    """A feed-in style calendar year: the first period is shorter."""
    _, item = with_advances(
        start="2027-05-10", billing_first_end=d("2027-12-31"), periods=[]
    )
    assert periods(item, "2029-06-30") == [
        ("2027-05-10", "2027-12-31"),
        ("2028-01-01", "2028-12-31"),
        ("2029-01-01", "2029-12-31"),
    ]


def test_month_end_first_end_gives_month_ends() -> None:
    """Monthly billing from 28 February keeps month ends (as CAL-06 terms)."""
    _, item = with_advances(
        start="2027-02-01", billing_first_end=d("2027-02-28"), billing_months=1
    )
    assert periods(item, "2027-05-01") == [
        ("2027-02-01", "2027-02-28"),
        ("2027-03-01", "2027-03-31"),
        ("2027-04-01", "2027-04-30"),
        ("2027-05-01", "2027-05-31"),
    ]
    _, mid = with_advances(billing_first_end=d("2027-01-30"), billing_months=1)
    assert billing_period_end(mid, 2) == d("2027-02-28")
    assert billing_period_end(mid, 3) == d("2027-03-30")


def test_quarterly_periods_and_billing_months_without_first_end() -> None:
    """`billing_months` sets the length with or without `billing_first_end`."""
    _, item = with_advances(billing_first_end=d("2027-03-31"), billing_months=3)
    assert periods(item, "2027-10-01") == [
        ("2027-01-01", "2027-03-31"),
        ("2027-04-01", "2027-06-30"),
        ("2027-07-01", "2027-09-30"),
        ("2027-10-01", "2027-12-31"),
    ]
    _, plain = with_advances(start="2027-01-31", billing_months=1)
    assert periods(plain, "2027-03-31") == [
        ("2027-01-31", "2027-02-27"),
        ("2027-02-28", "2027-03-30"),
        ("2027-03-31", "2027-04-29"),
    ]


def test_period_ending_on_the_contract_end_and_one_day_contract() -> None:
    """A nominal end on the contract end, and a contract of one day."""
    _, item = with_advances(end="2027-12-31")
    assert periods(item) == [("2027-01-01", "2027-12-31")]
    _, short = with_advances(end="2027-01-01", billing_first_end=d("2027-01-01"))
    assert periods(short) == [("2027-01-01", "2027-01-01")]


def test_open_ended_contract_needs_a_bound() -> None:
    """`billing_periods` without `until` refuses an open-ended contract."""
    _, item = with_advances()
    with pytest.raises(ValueError, match="until"):
        billing_periods(item)
    assert periods(item, "2026-12-31") == []
    assert next(iter_billing_periods(item)) == BillingPeriod(
        1, d("2027-01-01"), d("2027-12-31")
    )
    with pytest.raises(ValueError, match="k starts"):
        billing_period_end(item, 0)


def test_period_containing_a_day() -> None:
    """The period of a day; none before the start or after the end."""
    _, item = with_advances(end="2029-03-31", billing_first_end=d("2027-06-30"))
    period = billing_period_on(item, d("2028-02-29"))
    assert period == BillingPeriod(2, d("2027-07-01"), d("2028-06-30"))
    assert period is not None and period.contains(d("2027-07-01"))
    assert not period.contains(d("2028-07-01"))
    assert billing_period_on(item, d("2027-01-01")) == BillingPeriod(
        1, d("2027-01-01"), d("2027-06-30")
    )
    assert billing_period_on(item, d("2029-03-31")) == BillingPeriod(
        3, d("2028-07-01"), d("2029-03-31")
    )
    assert billing_period_on(item, d("2029-04-01")) is None
    assert billing_period_on(item, d("2026-12-31")) is None


# --- T-STO-04: store 1.3 and the history round trip (STO-06, IFC-06) ------------------

ADVANCE_ID = h.uid(1, 5)
LATER_ID = h.uid(2, 5)


def advance_data() -> dict[str, Any]:
    """Store content with two advance entries, billing data and an unknown key."""
    return {
        "services": {
            h.service_id(1): h.record(
                h.contract(
                    1,
                    "electricity_1",
                    "2027-01-01",
                    advances=[
                        {
                            "advance_id": ADVANCE_ID,
                            "valid_from": "2027-01-15",
                            "amount": "85.00",
                            "interval_months": 1,
                            "source_ref": "Plan 1",
                            "future_advance_key": "kept",
                        },
                        {
                            "advance_id": LATER_ID,
                            "valid_from": "2027-07-15",
                            "amount": "92",
                            "interval_months": 3,
                            "source_ref": None,
                        },
                    ],
                    billing_first_end="2027-12-31",
                    billing_months=12,
                )
            )
        }
    }


@pytest.mark.usefixtures("berlin")
async def test_version_1_2_file_is_migrated(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """A 1.2 file is read unchanged and saved as 1.3; missing fields default."""
    content = {
        "services": {
            h.service_id(1): h.record(h.contract(1, "electricity_1", "2027-01-01"))
        }
    }
    hass_storage[STORAGE_KEY] = stored_file(deepcopy(content), 1, 2)
    entry = await setup_hub_with(hass, h.subentry(1))
    assert entry.state is ConfigEntryState.LOADED
    item = entry.runtime_data.models[h.service_id(1)].contracts[0]
    assert (item.advances, item.billing_first_end, item.billing_months) == (
        [],
        None,
        12,
    )

    await entry.runtime_data.async_save_and_recompute()
    saved = hass_storage[STORAGE_KEY]
    assert (saved["version"], saved["minor_version"]) == (STORAGE_VERSION, 3)
    assert STORAGE_MINOR_VERSION == 3
    assert saved["data"] == content


@pytest.mark.usefixtures("berlin")
async def test_version_1_3_file_kept_by_an_older_release(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """Release 0.2 keeps a 1.3 file as it is; this release reads it again."""
    hass_storage[STORAGE_KEY] = stored_file(deepcopy(advance_data()), 1, 3)

    old = Release02Store(hass)
    content = await old.async_load()
    assert content == advance_data()
    await old.async_save(content)

    entry = await setup_hub_with(hass, h.subentry(1))
    item = entry.runtime_data.models[h.service_id(1)].contracts[0]
    assert [a.advance_id for a in item.advances] == [ADVANCE_ID, LATER_ID]
    assert item.advances[0].extra == {"future_advance_key": "kept"}
    assert (item.billing_first_end, item.billing_months) == (d("2027-12-31"), 12)


@pytest.mark.usefixtures("berlin")
async def test_export_import_round_trip_with_advances(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """Export with advances and billing data; the unchanged import changes
    nothing; a changed amount and a new entry are reported by ID."""
    hass_storage[STORAGE_KEY] = stored_file(deepcopy(advance_data()), 1, 3)
    await setup_hub_with(hass, h.subentry(1))
    before = deepcopy(h.stored(hass_storage))

    exported = await call(hass, "export_history", service=h.service_id(1))
    assert exported["format_version"] == 1
    exported_contract = exported["contracts"][0]
    assert [a["advance_id"] for a in exported_contract["advances"]] == [
        ADVANCE_ID,
        LATER_ID,
    ]
    assert exported_contract["advances"][0]["future_advance_key"] == "kept"
    assert exported_contract["billing_first_end"] == "2027-12-31"
    assert exported_contract["billing_months"] == 12

    response = await call(
        hass, "import_history", service=h.service_id(1), data=deepcopy(exported)
    )
    assert response == {"dry_run": False, "changes": []}
    assert h.stored(hass_storage) == before

    changed = deepcopy(exported)
    changed["contracts"][0]["advances"][1]["amount"] = "95"
    changed["contracts"][0]["advances"].append(
        {"valid_from": "2027-10-15", "amount": "99", "interval_months": 1}
    )
    response = await call(hass, "import_history", service=h.service_id(1), data=changed)
    new_id = h.stored(hass_storage)["services"][h.service_id(1)]["contracts"][0][
        "advances"
    ][2]["advance_id"]
    assert response["changes"] == [
        {
            "change": "changed",
            "type": "advance",
            "id": LATER_ID,
            "contract_key": "electricity_1",
        },
        {
            "change": "added",
            "type": "advance",
            "id": new_id,
            "contract_key": "electricity_1",
        },
    ]


@pytest.mark.usefixtures("berlin")
async def test_import_finds_advance_errors_and_limit(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """A dry run lists advance findings by field; over 100 entries refused."""
    await h.setup_household(
        hass, hass_storage, (h.subentry(1), advance_data()["services"][h.service_id(1)])
    )
    exported = await call(hass, "export_history", service=h.service_id(1))
    data = deepcopy(exported)
    data["contracts"][0]["advances"] = [
        {"valid_from": "2026-12-01", "amount": "0", "interval_months": 5}
    ]
    data["contracts"][0]["billing_months"] = 13
    dry = await call(
        hass, "import_history", service=h.service_id(1), data=data, dry_run=True
    )
    assert dry["valid"] is False
    assert {(f["code"], f["path"]) for f in dry["findings"]} == {
        ("advance_outside_contract", "contracts[0].advances[0].valid_from"),
        ("not_positive", "contracts[0].advances[0].amount"),
        ("invalid_value", "contracts[0].advances[0].interval_months"),
        ("invalid_value", "contracts[0].billing_months"),
    }
    data["contracts"][0]["advances"] = [{"valid_from": "2027-02-01", "amount": "1"}] * (
        c.IMPORT_MAX_ADVANCES + 1
    )
    dry = await call(
        hass, "import_history", service=h.service_id(1), data=data, dry_run=True
    )
    assert dry["findings"] == [{"code": "import_limit", "path": "advances"}]


def test_diagnostics_count_advances_only() -> None:
    """Diagnostics hold the number of entries, no amount, date or reference."""
    _, item = with_advances(
        advance(amount="73.41", source_ref="Plan 7"), advance("2027-04-15")
    )
    item.billing_first_end = d("2027-12-31")
    part = diagnostics._contract(item)
    assert part["advances"] == 2
    text = repr(part)
    for secret in ("73.41", "2027-01-15", "2027-12-31", "Plan 7"):
        assert secret not in text
