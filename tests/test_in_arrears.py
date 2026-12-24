"""Advance payments collected in arrears [F-36].

The 0.3.1 parts of T-DAT-04, T-CAL-10, T-CAL-12, T-STO-04 and T-SEC-05
(DAT-15 `in_arrears`, CAL-12, CAL-14, STO-07, IFC-06, SEC-07): the attributed
day of an instalment, its assignment to billing periods, the contract end,
the store and the history round trip. All data is synthetic.
"""

from __future__ import annotations

from copy import deepcopy
from datetime import date
from decimal import Decimal
from fractions import Fraction as F
from typing import Any

import pytest
from homeassistant.core import HomeAssistant

from custom_components.household_contracts import diagnostics
from custom_components.household_contracts.const import (
    STORAGE_KEY,
    STORAGE_MINOR_VERSION,
    STORAGE_VERSION,
)
from custom_components.household_contracts.core import constants as c
from custom_components.household_contracts.core.balance import (
    billing_inputs,
    expected_balance,
)
from custom_components.household_contracts.core.billing import (
    attributed_day,
    billing_period_on,
    instalments,
    is_advance_active,
    period_instalments,
)
from custom_components.household_contracts.core.errors import DataError, ValidationError
from custom_components.household_contracts.core.model.entities import Advance, Contract
from custom_components.household_contracts.core.model.validation import validate_service
from custom_components.household_contracts.infra.store import HouseholdStore

from .builders import household as h
from .builders.actions import call
from .builders.advances import ADVANCE_ID, LATER_ID, advance_data, with_advances
from .builders.balance import DAY, METER, tariff
from .builders.model import contract, d, service
from .builders.model import uid as model_uid
from .builders.store import setup_hub_with, stored_file


def arrears(valid_from: str, amount: str = "80", interval: int = 1) -> Advance:
    """An advance payment entry collected in arrears."""
    return Advance(
        advance_id=model_uid(),
        valid_from=d(valid_from),
        amount=Decimal(amount),
        interval_months=interval,
        in_arrears=True,
    )


def normal(valid_from: str, amount: str = "80", interval: int = 1) -> Advance:
    """An advance payment entry not collected in arrears."""
    return Advance(
        advance_id=model_uid(),
        valid_from=d(valid_from),
        amount=Decimal(amount),
        interval_months=interval,
    )


def of_period(item: Contract, start: str, end: str) -> list[tuple[str, str, str]]:
    """The instalments of a billing period as (due, covers, amount)."""
    return [
        (i.due.isoformat(), i.covers.isoformat(), str(i.amount))
        for i in period_instalments(item, d(start), d(end))
    ]


def monthly_firsts(first: str, count: int) -> list[str]:
    """The first of `count` consecutive months from `first`, as ISO dates."""
    day = d(first)
    result = []
    for index in range(count):
        month = day.month - 1 + index
        result.append(date(day.year + month // 12, month % 12 + 1, 1).isoformat())
    return result


# --- Attributed day and billing periods (DAT-15, CAL-12) ------------------------------


def test_monthly_in_arrears_across_a_period_boundary() -> None:
    """Period 1 Oct to 30 Sep, 12 instalments due 1 Nov to 1 Oct: all count,
    the last one due after the period end; due dates stay real."""
    _, item = with_advances(
        arrears("2026-11-01"), start="2026-10-01", billing_first_end=d("2027-09-30")
    )
    period = billing_period_on(item, d("2027-03-15"))
    assert period is not None
    assert (period.start, period.end) == (d("2026-10-01"), d("2027-09-30"))
    counted = of_period(item, "2026-10-01", "2027-09-30")
    assert [due for due, _, _ in counted] == monthly_firsts("2026-11-01", 12)
    assert [covers for _, covers, _ in counted] == monthly_firsts("2026-10-01", 12)
    assert counted[-1] == ("2027-10-01", "2027-09-01", "80")
    # By due date only 11 fall in the period.
    assert len(instalments(item, d("2026-10-01"), d("2027-09-30"))) == 11
    # The next period starts with the instalment due 1 Nov.
    assert of_period(item, "2027-10-01", "2027-11-30")[0][:2] == (
        "2027-11-01",
        "2027-10-01",
    )


def test_attributed_day_uses_the_month_arithmetic_from_the_due_date() -> None:
    """d − interval months (CAL-06), computed from each due date; an entry
    without the flag is attributed to its due date."""
    entry = arrears("2027-03-31")
    assert attributed_day(entry, d("2027-03-31")) == d("2027-02-28")
    assert attributed_day(entry, d("2027-04-30")) == d("2027-03-30")
    assert attributed_day(arrears("2027-05-31", interval=3), d("2027-05-31")) == d(
        "2027-02-28"
    )
    assert attributed_day(normal("2027-03-31"), d("2027-04-30")) == d("2027-04-30")


def test_contract_end_limits_by_the_attributed_day() -> None:
    """A contract ending 31 Dec keeps its instalment due 1 Jan and no later
    one; an entry from 1 Jan in arrears is active, a normal one is not."""
    _, item = with_advances(arrears("2027-02-01"), end="2027-12-31")
    dues = instalments(item, d("2027-01-01"), d("2029-12-31"))
    assert [i.due.isoformat() for i in dues] == monthly_firsts("2027-02-01", 12)
    assert dues[-1].covers == d("2027-12-01")
    assert len(of_period(item, "2027-01-01", "2027-12-31")) == 12

    later = arrears("2028-01-01", "90")
    _, changed = with_advances(arrears("2027-02-01"), later, end="2027-12-31")
    assert is_advance_active(changed, later)
    assert of_period(changed, "2027-01-01", "2027-12-31")[-2:] == [
        ("2027-12-01", "2027-11-01", "80"),
        ("2028-01-01", "2027-12-01", "90"),
    ]
    plain = normal("2028-01-01", "90")
    _, inactive = with_advances(normal("2027-01-01"), plain, end="2027-12-31")
    assert not is_advance_active(inactive, plain)
    assert len(of_period(inactive, "2027-01-01", "2027-12-31")) == 12
    assert not is_advance_active(with_advances(later, end="2027-11-30")[1], later)


def test_change_of_amount_between_entries() -> None:
    """The next entry's `valid_from` limits by due date."""
    _, item = with_advances(arrears("2027-02-01", "80"), arrears("2027-07-01", "90"))
    counted = of_period(item, "2027-01-01", "2027-12-31")
    assert [(due, amount) for due, _, amount in counted] == [
        (due, "80") for due in monthly_firsts("2027-02-01", 5)
    ] + [(due, "90") for due in monthly_firsts("2027-07-01", 7)]
    assert counted[5][1] == "2027-06-01"
    assert sum(Decimal(amount) for _, _, amount in counted) == 1030


def test_quarterly_in_arrears() -> None:
    """Quarterly from 1 April: four instalments for the calendar year, the
    last one due 1 January; the next year starts with 1 April."""
    _, item = with_advances(arrears("2027-04-01", "240", 3))
    assert of_period(item, "2027-01-01", "2027-12-31") == [
        ("2027-04-01", "2027-01-01", "240"),
        ("2027-07-01", "2027-04-01", "240"),
        ("2027-10-01", "2027-07-01", "240"),
        ("2028-01-01", "2027-10-01", "240"),
    ]
    assert of_period(item, "2028-01-01", "2028-12-31")[0][:2] == (
        "2028-04-01",
        "2028-01-01",
    )


def test_mixing_with_a_normal_entry() -> None:
    """A normal entry keeps its due dates; the order is by due date."""
    _, item = with_advances(normal("2027-01-01", "80"), arrears("2027-07-01", "90"))
    counted = of_period(item, "2027-01-01", "2027-12-31")
    assert [(due, covers) for due, covers, _ in counted[:6]] == [
        (due, due) for due in monthly_firsts("2027-01-01", 6)
    ]
    assert [due for due, _, _ in counted[6:]] == monthly_firsts("2027-07-01", 7)
    assert counted[6][1] == "2027-06-01"

    _, reverse = with_advances(arrears("2027-02-01", "80"), normal("2027-07-01", "90"))
    counted = of_period(reverse, "2027-01-01", "2027-12-31")
    assert [(due, amount) for due, _, amount in counted] == [
        (due, "80") for due in monthly_firsts("2027-02-01", 5)
    ] + [(due, "90") for due in monthly_firsts("2027-07-01", 6)]


def test_instalment_before_the_contract_start_belongs_to_no_period() -> None:
    """An entry in arrears from the contract start pays for the month before."""
    _, item = with_advances(arrears("2027-01-01"))
    counted = of_period(item, "2027-01-01", "2027-12-31")
    assert counted[0] == ("2027-02-01", "2027-01-01", "80")
    assert len(counted) == 12
    assert of_period(item, "2026-01-01", "2026-12-31") == [
        ("2027-01-01", "2026-12-01", "80")
    ]


# --- Balance (CAL-12, CAL-14) ---------------------------------------------------------


def test_balance_with_advances_in_arrears() -> None:
    """Calendar-year billing, 22 a month in arrears from 2026-02-01: twelve
    instalments for 2027, five due by 2027-06-15, seven still to come."""
    item = contract(
        "electricity_1",
        "2026-01-01",
        periods=[tariff("2026-01-01")],
        billing_first_end=d("2026-12-31"),
        advances=[arrears("2026-02-01", "22.00")],
    )
    svc = service(c.CATEGORY_ELECTRICITY, item)
    today = d("2027-06-15")
    inputs = billing_inputs(svc, today)
    assert inputs is not None
    assert (inputs.start, inputs.end, inputs.interval_months) == (
        d("2027-01-01"),
        d("2027-12-31"),
        1,
    )
    result = expected_balance(
        svc,
        inputs.start,
        inputs.end,
        inputs.instalments,
        inputs.interval_months,
        METER,
        today,
    )
    assert [i.due.isoformat() for i in result.instalments] == monthly_firsts(
        "2027-02-01", 12
    )
    assert result.advances == 264
    assert result.advances_due_so_far == 110
    assert result.balance == 264 - 365 * DAY == F("3.39")
    # 261.205 / 12 = 21.77 → 22 (the year 2028 at 2 kWh a day).
    assert result.recommended_advance == 22
    # (7 × 22 − 3.39) / 7 = 21.52 → 22.
    assert result.balance_neutral_advance == 22
    response = result.response()
    assert response["instalments"][-1] == {
        "due": "2028-01-01",
        "covers": "2027-12-01",
        "amount": 22.0,
    }
    assert response["advances_due_so_far"] == 110.0


def test_instalments_outside_the_period_by_attributed_day_are_ignored() -> None:
    """`expected_balance` keeps the instalments whose attributed day lies in
    the period, whatever their due date."""
    item = contract(
        "electricity_1",
        "2026-01-01",
        periods=[tariff("2026-01-01")],
        billing_first_end=d("2026-12-31"),
        advances=[arrears("2026-02-01", "22.00")],
    )
    svc = service(c.CATEGORY_ELECTRICITY, item)
    every = instalments(item, d("2026-01-01"), d("2028-12-31"))
    result = expected_balance(
        svc, d("2027-01-01"), d("2027-12-31"), every, 1, METER, d("2027-06-15")
    )
    assert len(result.instalments) == 12
    assert result.instalments[0].covers == d("2027-01-01")


# --- Model, store and history (DAT-15, STO-07, IFC-06, SEC-07) ------------------------


def test_flag_defaults_round_trip_and_validation() -> None:
    """Missing is false; written always; a non-boolean is rejected."""
    entry = arrears("2027-02-01")
    data = entry.to_dict()
    assert data["in_arrears"] is True
    assert Advance.from_dict(data).to_dict() == data
    del data["in_arrears"]
    assert Advance.from_dict(data).in_arrears is False
    with pytest.raises(DataError) as err:
        Advance.from_dict(data | {"in_arrears": "yes"}, "advances[0]")
    assert err.value.problems[0].path == "advances[0].in_arrears"
    svc, item = with_advances(arrears("2027-02-01"))
    validate_service(svc)
    item.advances[0].in_arrears = 1  # type: ignore[assignment]
    with pytest.raises(ValidationError) as failed:
        validate_service(svc)
    assert [(p.code, p.path) for p in failed.value.problems] == [
        ("invalid_value", "contracts[0].advances[0].in_arrears")
    ]


def test_diagnostics_do_not_carry_the_flag() -> None:
    """Diagnostics still count the entries only (SEC-07)."""
    _, item = with_advances(arrears("2027-02-01"))
    part = diagnostics._contract(item)
    assert part["advances"] == 1
    assert "in_arrears" not in repr(part)


class Release03Store(HouseholdStore):
    """The store as release 0.3.0 opens it: minor version 3."""

    def __init__(self, hass: HomeAssistant) -> None:
        """Lower the minor version."""
        super().__init__(hass)
        self.minor_version = 3


def arrears_data() -> dict[str, Any]:
    """`advance_data` with the first entry collected in arrears."""
    data = advance_data()
    record = data["services"][h.service_id(1)]
    record["contracts"][0]["advances"][0]["in_arrears"] = True
    return data


@pytest.mark.usefixtures("berlin")
async def test_version_1_3_file_without_the_flag_loads(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """A 1.3 file loads with every entry not in arrears and is saved as 1.4."""
    hass_storage[STORAGE_KEY] = stored_file(deepcopy(advance_data()), 1, 3)
    entry = await setup_hub_with(hass, h.subentry(1))
    item = entry.runtime_data.models[h.service_id(1)].contracts[0]
    assert [a.in_arrears for a in item.advances] == [False, False]
    assert item.advances[0].extra == {"future_advance_key": "kept"}

    await entry.runtime_data.async_save_and_recompute()
    saved = hass_storage[STORAGE_KEY]
    assert (saved["version"], saved["minor_version"]) == (
        STORAGE_VERSION,
        STORAGE_MINOR_VERSION,
    )
    assert STORAGE_MINOR_VERSION == 7
    advances = saved["data"]["services"][h.service_id(1)]["contracts"][0]["advances"]
    assert [a.get("in_arrears", False) for a in advances] == [False, False]
    assert advances[0]["future_advance_key"] == "kept"


@pytest.mark.usefixtures("berlin")
async def test_version_1_4_file_kept_by_release_0_3_0(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """Release 0.3.0 keeps a 1.4 file as it is; this release reads it again."""
    hass_storage[STORAGE_KEY] = stored_file(deepcopy(arrears_data()), 1, 4)
    old = Release03Store(hass)
    content = await old.async_load()
    assert content == arrears_data()
    await old.async_save(content)

    entry = await setup_hub_with(hass, h.subentry(1))
    item = entry.runtime_data.models[h.service_id(1)].contracts[0]
    assert [a.in_arrears for a in item.advances] == [True, False]


@pytest.mark.usefixtures("berlin")
async def test_export_import_round_trip_with_the_flag(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """The export carries `in_arrears`; the unchanged import changes nothing;
    a toggled flag is a change; a non-boolean is a finding."""
    hass_storage[STORAGE_KEY] = stored_file(deepcopy(arrears_data()), 1, 4)
    await setup_hub_with(hass, h.subentry(1))
    before = deepcopy(h.stored(hass_storage))

    exported = await call(hass, "export_history", service=h.service_id(1))
    assert exported["format_version"] == 1
    advances = exported["contracts"][0]["advances"]
    assert [(a["advance_id"], a["in_arrears"]) for a in advances] == [
        (ADVANCE_ID, True),
        (LATER_ID, False),
    ]
    response = await call(
        hass, "import_history", service=h.service_id(1), data=deepcopy(exported)
    )
    assert response == {"dry_run": False, "changes": []}
    assert h.stored(hass_storage) == before

    malformed = deepcopy(exported)
    malformed["contracts"][0]["advances"][1]["in_arrears"] = "yes"
    dry = await call(
        hass, "import_history", service=h.service_id(1), data=malformed, dry_run=True
    )
    assert dry["valid"] is False
    assert {(f["code"], f["path"]) for f in dry["findings"]} == {
        ("invalid_value", "contracts[0].advances[1].in_arrears")
    }

    toggled = deepcopy(exported)
    toggled["contracts"][0]["advances"][1]["in_arrears"] = True
    del toggled["contracts"][0]["advances"][0]["in_arrears"]
    response = await call(hass, "import_history", service=h.service_id(1), data=toggled)
    assert response["changes"] == [
        {
            "change": "changed",
            "type": "advance",
            "id": ADVANCE_ID,
            "contract_key": "electricity_1",
        },
        {
            "change": "changed",
            "type": "advance",
            "id": LATER_ID,
            "contract_key": "electricity_1",
        },
    ]
    stored = h.stored(hass_storage)["services"][h.service_id(1)]["contracts"][0]
    assert [a.get("in_arrears", False) for a in stored["advances"]] == [False, True]
