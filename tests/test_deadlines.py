"""Deadlines: existence, keys, records, lifecycle, completion and reopening.

T-DLN-01 to T-DLN-05 and the model effects of T-IFC-03 and T-IFC-08
(events, entities and actions are tested with the integration). All data
is synthetic.
"""

from __future__ import annotations

from datetime import date
from typing import Any

import pytest

from custom_components.household_contracts.core import constants as c
from custom_components.household_contracts.core import errors as ec
from custom_components.household_contracts.core.deadlines.actions import (
    complete_deadline,
    reopen_deadline,
)
from custom_components.household_contracts.core.deadlines.evaluation import (
    Deadline,
    apply_skips,
    evaluate_contract,
    evaluate_service,
    existing_deadlines,
    lead_days,
    resolve_deadline,
    special_cancel_end,
)
from custom_components.household_contracts.core.deadlines.keys import (
    ParsedKey,
    deadline_key,
    parse_key,
)
from custom_components.household_contracts.core.deadlines.records import deadline_record
from custom_components.household_contracts.core.errors import (
    DeadlineError,
    ValidationError,
)
from custom_components.household_contracts.core.model.entities import (
    Contract,
    Duration,
    Service,
)
from custom_components.household_contracts.core.terms import is_period_active

from .builders.model import comp, contract, d, months, notice, period, service

TODAY = d("2027-06-01")


def listed(
    svc: Service, today: date = TODAY, **kwargs: Any
) -> list[tuple[str, str, str]]:
    """Listed deadlines as (key, date, effective)."""
    return [
        (x.key, x.date.isoformat(), x.effective.isoformat())
        for x in evaluate_service(svc, today, **kwargs).listed
    ]


def keys(svc: Service, today: date = TODAY) -> list[str]:
    """Keys of the listed deadlines."""
    return [x.key for x in evaluate_service(svc, today).listed]


def mark_listed(svc: Service, today: date = TODAY) -> None:
    """Store `first_listed` as the integration does when it fires `added`."""
    for deadline in evaluate_service(svc, today).listed:
        item = svc.contract(deadline.contract_id)
        assert item is not None
        item.ensure_state(deadline.key).first_listed = today


def fixed_periods(start: str = "2027-01-01"):
    """One period with a monthly base fee (for categories without unit prices)."""
    return [period(start, comp(c.KIND_BASE_FEE, "10", c.BASIS_PER_MONTH))]


def indefinite_m(**kwargs: Any) -> Contract:
    """indefinite, 12 months minimum term from 2027-01-01, 1 month notice.

    E₁ = 2027-12-31, `cancel_by` date 2027-11-30.
    """
    return contract(minimum_term=12, notice_period=months(1), **kwargs)


def fixed_m(**kwargs: Any) -> Contract:
    """fixed, 24 months then 12-month renewals, 3 months notice.

    E₁ = 2028-12-31 (date 2028-09-30), E₂ = 2029-12-31 (date 2029-09-30).
    """
    return contract(
        renewal=c.RENEWAL_FIXED,
        minimum_term=24,
        renewal_months=12,
        notice_period=months(3),
        **kwargs,
    )


def short(item_notice) -> str:
    """Short ID of a test notice: its first 8 hex digits."""
    return item_notice.notice_id[:8]


# --- T-DLN-01: which deadlines exist (DLN-01) -----------------------------------------


@pytest.mark.parametrize(
    ("make", "expected"),
    [
        # indefinite, M, no end: cancel_by for E₁.
        (indefinite_m, [("electricity_1.cancel_by.1", "2027-11-30", "2027-12-31")]),
        # indefinite, no M: none.
        (lambda: contract(), []),
        # fixed, M: cancel_by for the next Eₖ.
        (fixed_m, [("electricity_1.cancel_by.1", "2028-09-30", "2028-12-31")]),
        # none, M: term_end at E₁.
        (
            lambda: contract(renewal=c.RENEWAL_NONE, minimum_term=12),
            [("electricity_1.term_end", "2027-12-31", "2027-12-31")],
        ),
        # any renewal with end: term_end at end only.
        (
            lambda: indefinite_m(end="2027-09-30"),
            [("electricity_1.term_end", "2027-09-30", "2027-09-30")],
        ),
        (
            lambda: fixed_m(end="2027-12-31"),
            [("electricity_1.term_end", "2027-12-31", "2027-12-31")],
        ),
        (
            lambda: contract(renewal=c.RENEWAL_NONE, minimum_term=12, end="2027-10-31"),
            [("electricity_1.term_end", "2027-10-31", "2027-10-31")],
        ),
        (
            lambda: contract(end="2027-10-31"),
            [("electricity_1.term_end", "2027-10-31", "2027-10-31")],
        ),
        # M as first_term_end.
        (
            lambda: contract(first_term_end="2027-09-30", notice_period=months(1)),
            [("electricity_1.cancel_by.1", "2027-08-31", "2027-09-30")],
        ),
    ],
)
def test_truth_table(make, expected) -> None:
    """Every row of the DLN-01 table."""
    assert listed(service(c.CATEGORY_ELECTRICITY, make())) == expected


def test_term_end_only_without_following_contract() -> None:
    """`term_end` exists only while no contract starts after it (F-20)."""
    first = contract("electricity_1", renewal=c.RENEWAL_NONE, minimum_term=12)
    second = contract("electricity_2", "2028-01-01")
    svc = service(c.CATEGORY_ELECTRICITY, first, second)
    assert listed(svc) == []
    svc.contracts.remove(second)
    assert keys(svc) == ["electricity_1.term_end"]


def test_price_guarantee_end() -> None:
    """`price_guarantee_end` when set and not after the known last day."""
    item = contract(guarantee_type=c.GUARANTEE_FULL, guarantee_until="2027-12-31")
    svc = service(c.CATEGORY_ELECTRICITY, item)
    assert listed(svc) == [
        ("electricity_1.price_guarantee_end", "2027-12-31", "2028-01-01")
    ]
    assert evaluate_service(svc, TODAY).listed[0].guarantee_type == c.GUARANTEE_FULL
    # On the last day: kept; after it: none.
    ending = contract(
        renewal=c.RENEWAL_NONE, minimum_term=12, guarantee_until="2027-12-31"
    )
    assert keys(service(c.CATEGORY_ELECTRICITY, ending)) == [
        "electricity_1.price_guarantee_end",
        "electricity_1.term_end",
    ]
    ending.guarantee_until = d("2028-03-31")
    assert keys(service(c.CATEGORY_ELECTRICITY, ending)) == ["electricity_1.term_end"]


@pytest.mark.parametrize(
    ("category", "kwargs", "expected_date", "expected_remind"),
    [
        # energy_de: day before the change takes effect.
        (c.CATEGORY_ELECTRICITY, {}, "2027-07-31", "2027-07-17"),
        (c.CATEGORY_GAS, {}, "2027-07-31", "2027-07-17"),
        # telecom_de: receipt + 3 months.
        (c.CATEGORY_INTERNET, {}, "2027-09-10", "2027-08-27"),
        (c.CATEGORY_MOBILE, {}, "2027-09-10", "2027-08-27"),
        # window: receipt + special_window; insurance defaults to 1 month.
        (c.CATEGORY_INSURANCE, {}, "2027-07-10", "2027-06-26"),
        (
            c.CATEGORY_OTHER,
            {"special_preset": c.PRESET_WINDOW, "special_window": Duration(2, "weeks")},
            "2027-06-24",
            "2027-06-10",
        ),
        (
            c.CATEGORY_ELECTRICITY,
            {"special_preset": c.PRESET_TELECOM_DE},
            "2027-09-10",
            "2027-08-27",
        ),
    ],
)
def test_special_cancel_by_per_preset(category, kwargs, expected_date, expected_remind):
    """Last day to declare per preset (DAT-07); effective is the notice's."""
    item = contract(f"{category}_1", periods=fixed_periods(), **kwargs)
    item_notice = notice("2027-06-10", "2027-08-01")
    item.notices.append(item_notice)
    svc = service(
        category, item, gas_unit="kWh" if category == c.CATEGORY_GAS else None
    )
    [deadline] = evaluate_service(svc, TODAY).listed
    assert deadline.key == f"{category}_1.special_cancel_by.{short(item_notice)}"
    assert deadline.kind == c.DEADLINE_SPECIAL_CANCEL_BY
    assert deadline.date == d(expected_date)
    assert deadline.effective == d("2027-08-01")
    assert deadline.remind_on == d(expected_remind)
    assert deadline.notice_id == item_notice.notice_id


@pytest.mark.parametrize(
    ("category", "kind", "special", "kwargs"),
    [
        # Preset none: no special cancellation, even if set explicitly.
        (c.CATEGORY_ELECTRICITY_FEED_IN, c.NOTICE_INCREASE, True, {}),
        (c.CATEGORY_WATER, c.NOTICE_INCREASE, None, {}),
        (c.CATEGORY_ELECTRICITY, c.NOTICE_INCREASE, None, {"special_preset": "none"}),
        # Decrease: false by default (D-20).
        (c.CATEGORY_ELECTRICITY, c.NOTICE_DECREASE, None, {}),
        # Increase within a fixed-price guarantee (§ 41a Abs. 4 S. 4 EnWG).
        (
            c.CATEGORY_ELECTRICITY,
            c.NOTICE_INCREASE,
            None,
            {
                "guarantee_type": c.GUARANTEE_FIXED_PRICE,
                "guarantee_until": "2027-08-01",
            },
        ),
        # Notice effective after the contract's known last day.
        (c.CATEGORY_ELECTRICITY, c.NOTICE_INCREASE, None, {"end": "2027-07-31"}),
    ],
)
def test_no_special_cancel_by(category, kind, special, kwargs) -> None:
    """Notices that open no special cancellation."""
    item = contract(f"{category}_1", **kwargs)
    item.notices.append(notice("2027-06-10", "2027-08-01", kind, special))
    svc = service(category, item)
    assert not [x for x in evaluate_service(svc, TODAY).listed if x.notice_id]


def test_special_cancel_by_on_last_day_and_explicit_decrease() -> None:
    """Effective on the last day counts; a decrease set explicitly counts."""
    item = contract(end="2027-08-01")
    item.notices.append(notice("2027-06-10", "2027-08-01"))
    item.notices.append(notice("2027-06-11", "2027-07-01", c.NOTICE_DECREASE, True))
    kinds = [
        x.kind
        for x in evaluate_service(service(c.CATEGORY_ELECTRICITY, item), TODAY).listed
    ]
    assert kinds.count(c.DEADLINE_SPECIAL_CANCEL_BY) == 2


# --- DLN-05: lead time ----------------------------------------------------------------


def test_lead_days_default_override_and_hub_default() -> None:
    """Contract override, else hub default, else PAR-01 to PAR-04."""
    item = indefinite_m()
    assert lead_days(item, c.DEADLINE_CANCEL_BY) == 42
    assert lead_days(item, c.DEADLINE_SPECIAL_CANCEL_BY) == 14
    assert lead_days(item, c.DEADLINE_PRICE_GUARANTEE_END) == 56
    assert lead_days(item, c.DEADLINE_TERM_END) == 56
    hub = {c.DEADLINE_CANCEL_BY: 20}
    assert lead_days(item, c.DEADLINE_CANCEL_BY, hub) == 20
    item.lead_days = {c.DEADLINE_CANCEL_BY: 10}
    assert lead_days(item, c.DEADLINE_CANCEL_BY, hub) == 10
    svc = service(c.CATEGORY_ELECTRICITY, item)
    # 2027-11-30 − 10 days.
    assert evaluate_service(svc, TODAY, hub).listed[0].remind_on == d("2027-11-20")
    item.lead_days = {}
    assert evaluate_service(svc, TODAY, hub).listed[0].remind_on == d("2027-11-10")
    # Default: 2027-11-30 − 42 days.
    assert evaluate_service(svc, TODAY).listed[0].remind_on == d("2027-10-19")


def test_special_remind_on_not_before_receipt() -> None:
    """A long lead time does not put `remind_on` before the notice's receipt."""
    item = contract(
        "insurance_1",
        periods=fixed_periods(),
        lead_days={c.DEADLINE_SPECIAL_CANCEL_BY: 60},
    )
    item.notices.append(notice("2027-06-10", "2027-08-01"))
    [deadline] = evaluate_service(service(c.CATEGORY_INSURANCE, item), TODAY).listed
    assert deadline.date == d("2027-07-10")
    assert deadline.remind_on == d("2027-06-10")


def test_due_and_overdue() -> None:
    """`due` from `remind_on` on, `overdue` after `date`."""
    [deadline] = evaluate_service(
        service(c.CATEGORY_ELECTRICITY, indefinite_m()), TODAY
    ).listed
    assert not deadline.is_due(d("2027-10-18"))
    assert deadline.is_due(d("2027-10-19"))
    assert not deadline.is_overdue(d("2027-11-30"))
    assert deadline.is_overdue(d("2027-12-01"))


# --- T-DLN-02: records and keys (DLN-02, DLN-03) --------------------------------------


def test_record_fields() -> None:
    """Every DLN-02 field; title with the kind label in the given language."""
    item = indefinite_m(tariff="Basic", source_ref="Folder 3")
    svc = service(c.CATEGORY_ELECTRICITY, item, name="Power")
    [deadline] = evaluate_service(svc, TODAY).listed
    assert deadline_record(svc, deadline, "Cancel by", TODAY) == {
        "key": "electricity_1.cancel_by.1",
        "kind": "cancel_by",
        "title": "Power: Cancel by (Supplier A)",
        "date": "2027-11-30",
        "remind_on": "2027-10-19",
        "effective": "2027-12-31",
        "service": "Power",
        "service_id": svc.service_id,
        "contract": "Supplier A Basic",
        "contract_key": "electricity_1",
        "contract_id": item.contract_id,
        "source_ref": "Folder 3",
        "due": False,
        "overdue": False,
    }
    german = deadline_record(svc, deadline, "Kündigen bis", d("2027-12-01"))
    assert german["title"] == "Power: Kündigen bis (Supplier A)"
    assert german["due"] is True and german["overdue"] is True
    # A rename changes the title, not the key.
    svc.name = "Electricity"
    renamed = deadline_record(
        svc, evaluate_service(svc, TODAY).listed[0], "Cancel by", TODAY
    )
    assert renamed["key"] == "electricity_1.cancel_by.1"
    assert renamed["title"] == "Electricity: Cancel by (Supplier A)"


def test_record_kind_specific_fields() -> None:
    """`guarantee_type` and `notice_id` only for their kinds; `source_ref` if set."""
    item = contract(guarantee_type=c.GUARANTEE_RESTRICTED, guarantee_until="2027-12-31")
    item_notice = notice("2027-06-10", "2027-08-01", source_ref="Letter 2")
    item.notices.append(item_notice)
    svc = service(c.CATEGORY_ELECTRICITY, item)
    records = {
        x.kind: deadline_record(svc, x, x.kind, TODAY)
        for x in evaluate_service(svc, TODAY).listed
    }
    guarantee = records[c.DEADLINE_PRICE_GUARANTEE_END]
    special = records[c.DEADLINE_SPECIAL_CANCEL_BY]
    assert guarantee["guarantee_type"] == c.GUARANTEE_RESTRICTED
    assert "notice_id" not in guarantee and "source_ref" not in guarantee
    assert special["notice_id"] == item_notice.notice_id
    assert special["source_ref"] == "Letter 2"
    assert "guarantee_type" not in special
    assert special["effective"] == "2027-08-01"


def test_keys_stable_when_dates_change() -> None:
    """A corrected notice period changes the date, not the key (D-06)."""
    item = indefinite_m()
    svc = service(c.CATEGORY_ELECTRICITY, item)
    before = evaluate_service(svc, TODAY).listed[0]
    item.notice_period = months(3)
    after = evaluate_service(svc, TODAY).listed[0]
    assert before.key == after.key
    assert (before.date, after.date) == (d("2027-11-30"), d("2027-09-30"))
    notice_item = notice("2027-06-10", "2027-08-01")
    item.notices.append(notice_item)
    first = [x.key for x in evaluate_service(svc, TODAY).listed if x.notice_id]
    notice_item.effective = d("2027-09-01")
    assert [x.key for x in evaluate_service(svc, TODAY).listed if x.notice_id] == first


def test_parse_and_build_keys() -> None:
    """Key syntax of DLN-03."""
    assert deadline_key("gas_2", "cancel_by", 3) == "gas_2.cancel_by.3"
    assert deadline_key("gas_2", "term_end") == "gas_2.term_end"
    assert parse_key("gas_2.cancel_by.3") == ParsedKey("gas_2", "cancel_by", "3")
    assert parse_key("gas_2.special_cancel_by.0a1b2c3d") == ParsedKey(
        "gas_2", "special_cancel_by", "0a1b2c3d"
    )
    assert parse_key("gas_2.term_end") == ParsedKey("gas_2", "term_end", None)
    for bad in (
        "gas_2",
        "gas_2.unknown",
        "gas_2.cancel_by",
        "gas_2.cancel_by.x",
        "gas_2.term_end.1",
        "gas_2.special_cancel_by.",
        ".term_end",
        "a.b.c.d",
    ):
        with pytest.raises(DeadlineError) as info:
            parse_key(bad)
        assert info.value.code == ec.ERR_UNKNOWN_KEY


def test_resolve_deadline() -> None:
    """Keys resolve from their basis; a vanished basis gives None."""
    item = fixed_m(guarantee_until="2027-12-31")
    item_notice = notice("2027-06-10", "2027-08-01")
    item.notices.append(item_notice)
    svc = service(c.CATEGORY_ELECTRICITY, item)
    assert resolve_deadline(svc, "electricity_1.cancel_by.2").date == d("2029-09-30")
    assert resolve_deadline(svc, "electricity_1.cancel_by.0") is None
    special = resolve_deadline(
        svc, f"electricity_1.special_cancel_by.{short(item_notice)}"
    )
    assert special is not None and special.date == d("2027-07-31")
    assert resolve_deadline(svc, "electricity_1.special_cancel_by.ffffffff") is None
    assert resolve_deadline(svc, "electricity_1.price_guarantee_end").date == d(
        "2027-12-31"
    )
    assert resolve_deadline(svc, "electricity_1.term_end") is None
    assert resolve_deadline(svc, "electricity_9.term_end") is None


# --- T-DLN-03: history with past dates (DLN-04, D-07) ---------------------------------


def test_history_import_skips_past_deadlines() -> None:
    """Past deadlines are skipped without decision; only the next cycle listed."""
    item = contract(
        start="2020-01-01",
        renewal=c.RENEWAL_FIXED,
        minimum_term=12,
        renewal_months=12,
        notice_period=months(1),
        guarantee_type=c.GUARANTEE_FULL,
        guarantee_until="2021-06-30",
        periods=[period("2020-01-01")],
    )
    past = notice("2020-05-01", "2020-07-01")
    item.notices.append(past)
    svc = service(c.CATEGORY_ELECTRICITY, item)
    evaluation = evaluate_service(svc, TODAY)
    # E₈ = 2027-12-31 is the first term end whose cancel_by date is not past.
    assert [(x.key, x.date) for x in evaluation.listed] == [
        ("electricity_1.cancel_by.8", d("2027-11-30"))
    ]
    special_key = f"electricity_1.special_cancel_by.{short(past)}"
    assert [x.key for x in evaluation.skip] == [
        special_key,
        "electricity_1.price_guarantee_end",
    ]
    assert apply_skips(svc, evaluation) == [
        special_key,
        "electricity_1.price_guarantee_end",
    ]
    for key in (special_key, "electricity_1.price_guarantee_end"):
        state = item.deadline_states[key]
        assert state.skipped and state.decision is None and state.completed is None
    # Earlier cycles get no record.
    assert not [k for k in item.deadline_states if ".cancel_by." in k]
    again = evaluate_service(svc, TODAY)
    assert again.skip == [] and [x.key for x in again.listed] == [
        "electricity_1.cancel_by.8"
    ]


def test_skipped_key_stays_skipped_when_corrected() -> None:
    """A skipped key is never listed, even if its date moves to the future."""
    item = contract(guarantee_until="2027-05-31")
    svc = service(c.CATEGORY_ELECTRICITY, item)
    apply_skips(svc, evaluate_service(svc, TODAY))
    item.guarantee_until = d("2027-12-31")
    assert keys(svc) == []


def test_apply_skips_ignores_removed_contract() -> None:
    """A deadline of a contract removed meanwhile is ignored."""
    item = contract(guarantee_until="2027-05-31")
    svc = service(c.CATEGORY_ELECTRICITY, item)
    evaluation = evaluate_service(svc, TODAY)
    svc.contracts = []
    assert apply_skips(svc, evaluation) == []


# --- T-DLN-05: lifecycle (DLN-04) -----------------------------------------------------


def test_listed_cancel_by_overdue_until_effective() -> None:
    """Listed stays listed overdue; removed once its effective has passed."""
    svc = service(c.CATEGORY_ELECTRICITY, indefinite_m())
    mark_listed(svc)
    [late] = evaluate_service(svc, d("2027-12-15")).listed
    assert late.is_overdue(d("2027-12-15"))
    assert keys(svc, d("2027-12-31")) == ["electricity_1.cancel_by.1"]
    gone = evaluate_service(svc, d("2028-01-01"))
    assert gone.listed == [] and gone.skip == []


def test_unlisted_deadline_with_past_date_is_skipped() -> None:
    """Never listed and already past when first computed: skipped."""
    svc = service(c.CATEGORY_ELECTRICITY, indefinite_m())
    evaluation = evaluate_service(svc, d("2027-12-15"))
    assert evaluation.listed == []
    assert [x.key for x in evaluation.skip] == ["electricity_1.cancel_by.1"]


def test_guarantee_and_term_end_stay_until_completed() -> None:
    """Non-expiring kinds stay listed after their effective."""
    item = contract(
        renewal=c.RENEWAL_NONE, minimum_term=12, guarantee_until="2027-09-30"
    )
    svc = service(c.CATEGORY_ELECTRICITY, item)
    mark_listed(svc)
    assert keys(svc, d("2029-01-01")) == [
        "electricity_1.price_guarantee_end",
        "electricity_1.term_end",
    ]


def test_telecom_special_listed_until_its_date() -> None:
    """A telecom date after the effective keeps the deadline until the date."""
    item = contract("internet_1", periods=fixed_periods())
    item.notices.append(notice("2027-06-10", "2027-08-01"))
    svc = service(c.CATEGORY_INTERNET, item)
    mark_listed(svc)
    assert len(keys(svc, d("2027-08-15"))) == 1
    assert len(keys(svc, d("2027-09-10"))) == 1
    assert keys(svc, d("2027-09-11")) == []


def test_fixed_next_cycle_after_removal() -> None:
    """A listed cycle whose term end passed is removed; the next one appears."""
    svc = service(c.CATEGORY_ELECTRICITY, fixed_m())
    mark_listed(svc)
    assert listed(svc, d("2028-12-31")) == [
        ("electricity_1.cancel_by.1", "2028-09-30", "2028-12-31")
    ]
    assert listed(svc, d("2029-01-01")) == [
        ("electricity_1.cancel_by.2", "2029-09-30", "2029-12-31")
    ]


def test_basis_removed() -> None:
    """Deadlines vanish with their basis (DLN-04)."""
    item = indefinite_m(guarantee_until="2027-10-31")
    item_notice = notice("2027-06-10", "2027-08-01")
    item.notices.append(item_notice)
    svc = service(c.CATEGORY_ELECTRICITY, item)
    mark_listed(svc)
    special_key = f"electricity_1.special_cancel_by.{short(item_notice)}"
    assert keys(svc) == [
        special_key,
        "electricity_1.price_guarantee_end",
        "electricity_1.cancel_by.1",
    ]
    item.guarantee_until = None
    item.notices.remove(item_notice)
    assert keys(svc) == ["electricity_1.cancel_by.1"]
    item.end = d("2027-09-30")
    assert keys(svc) == ["electricity_1.term_end"]
    svc.contracts.append(contract("electricity_2", "2027-10-01"))
    assert keys(svc) == []


def test_evaluate_contract_and_existing_deadlines() -> None:
    """Per-contract evaluation; `existing_deadlines` leaves out fixed cycles."""
    first = fixed_m(guarantee_until="2027-12-31")
    svc = service(c.CATEGORY_ELECTRICITY, first)
    assert [x.kind for x in existing_deadlines(svc, first)] == [
        c.DEADLINE_PRICE_GUARANTEE_END
    ]
    assert [x.key for x in evaluate_contract(svc, first, TODAY).listed] == [
        "electricity_1.price_guarantee_end",
        "electricity_1.cancel_by.1",
    ]


# --- T-IFC-03: complete_deadline (IFC-04) ---------------------------------------------


def complete(svc: Service, key: str, decision: str, **kwargs: Any):
    """complete_deadline on TODAY unless given."""
    kwargs.setdefault("today", TODAY)
    return complete_deadline(svc, key, decision, **kwargs)


def test_cancel_by_keep() -> None:
    """keep: the contract continues; the key is completed and no longer listed."""
    item = indefinite_m()
    svc = service(c.CATEGORY_ELECTRICITY, item)
    result = complete(svc, "electricity_1.cancel_by.1", c.DECISION_KEEP)
    assert result.deadline.key == "electricity_1.cancel_by.1"
    assert (result.end, result.outcome, result.changed_contract) == (None, None, False)
    assert not result.repeated
    state = item.deadline_states["electricity_1.cancel_by.1"]
    assert state.completed == TODAY and state.decision == c.DECISION_KEEP
    assert not state.changed_contract
    assert keys(svc) == []


def test_fixed_keep_lists_next_cycle() -> None:
    """For `fixed`, keep lists the next cycle at once."""
    svc = service(c.CATEGORY_ELECTRICITY, fixed_m())
    complete(svc, "electricity_1.cancel_by.1", c.DECISION_KEEP)
    assert listed(svc) == [("electricity_1.cancel_by.2", "2029-09-30", "2029-12-31")]
    complete(svc, "electricity_1.cancel_by.2", c.DECISION_KEEP)
    assert keys(svc) == ["electricity_1.cancel_by.3"]


def test_cancel_by_switched_defaults_to_term_end() -> None:
    """switched without end: end = Eₖ; term_end appears without a follow-up."""
    item = indefinite_m()
    svc = service(c.CATEGORY_ELECTRICITY, item)
    result = complete(svc, "electricity_1.cancel_by.1", c.DECISION_SWITCHED)
    assert (result.end, result.outcome) == (d("2027-12-31"), c.DECISION_SWITCHED)
    assert result.changed_contract
    assert (item.end, item.outcome) == (d("2027-12-31"), c.DECISION_SWITCHED)
    state = item.deadline_states["electricity_1.cancel_by.1"]
    assert state.changed_contract
    assert (state.previous_end, state.previous_outcome) == (None, None)
    assert keys(svc) == ["electricity_1.term_end"]


def test_cancel_by_cancelled_with_end_makes_later_periods_inactive() -> None:
    """A given end is used; periods after it become inactive (D-19)."""
    later = period("2027-11-01")
    item = indefinite_m(periods=[period("2027-01-01"), later])
    svc = service(c.CATEGORY_ELECTRICITY, item)
    result = complete(
        svc, "electricity_1.cancel_by.1", c.DECISION_CANCELLED, end=d("2027-10-31")
    )
    assert result.end == d("2027-10-31") and result.outcome == c.DECISION_CANCELLED
    assert later in item.price_periods
    assert not is_period_active(item, later)


def test_end_before_start_rejected() -> None:
    """A given end before the contract start changes nothing."""
    item = indefinite_m()
    svc = service(c.CATEGORY_ELECTRICITY, item)
    with pytest.raises(DeadlineError) as info:
        complete(
            svc, "electricity_1.cancel_by.1", c.DECISION_SWITCHED, end=d("2026-12-31")
        )
    assert info.value.code == ec.ERR_END_BEFORE_START
    assert item.end is None and item.deadline_states == {}


def test_special_cancel_by_decisions() -> None:
    """keep continues; cancelled ends the day before the notice takes effect."""
    item = contract()
    item_notice = notice("2027-06-10", "2027-08-01")
    item.notices.append(item_notice)
    svc = service(c.CATEGORY_ELECTRICITY, item)
    key = f"electricity_1.special_cancel_by.{short(item_notice)}"
    result = complete(svc, key, c.DECISION_CANCELLED)
    assert result.end == d("2027-07-31")
    assert result.deadline.notice_id == item_notice.notice_id
    assert keys(svc) == ["electricity_1.term_end"]
    reopen_deadline(svc, key)
    assert complete(svc, key, c.DECISION_KEEP).end is None


def test_special_cancel_after_effective_ends_today() -> None:
    """Completed after the change took effect (telecom): the end is today."""
    item = contract("internet_1", periods=fixed_periods())
    item_notice = notice("2027-06-10", "2027-08-01")
    item.notices.append(item_notice)
    svc = service(c.CATEGORY_INTERNET, item)
    mark_listed(svc)
    key = f"internet_1.special_cancel_by.{short(item_notice)}"
    result = complete(svc, key, c.DECISION_SWITCHED, today=d("2027-08-15"))
    assert result.end == d("2027-08-15")
    assert special_cancel_end(item_notice, d("2027-06-01")) == d("2027-07-31")


def test_price_guarantee_end_decisions() -> None:
    """keep continues; switched and cancelled require an end."""
    item = contract(guarantee_until="2027-12-31")
    svc = service(c.CATEGORY_ELECTRICITY, item)
    key = "electricity_1.price_guarantee_end"
    with pytest.raises(DeadlineError) as info:
        complete(svc, key, c.DECISION_SWITCHED)
    assert info.value.code == ec.ERR_END_REQUIRED
    assert item.deadline_states == {}
    result = complete(svc, key, c.DECISION_SWITCHED, end=d("2028-02-29"))
    assert (result.end, result.outcome) == (d("2028-02-29"), c.DECISION_SWITCHED)
    reopen_deadline(svc, key)
    assert item.end is None
    assert complete(svc, key, c.DECISION_KEEP).changed_contract is False


def test_keep_with_end_rejected() -> None:
    """keep changes no contract, so an end is rejected."""
    svc = service(c.CATEGORY_ELECTRICITY, indefinite_m())
    with pytest.raises(DeadlineError) as info:
        complete(svc, "electricity_1.cancel_by.1", c.DECISION_KEEP, end=d("2027-12-31"))
    assert info.value.code == ec.ERR_END_NOT_ALLOWED


def test_term_end_decisions() -> None:
    """keep rejected; a given end rejected; end set to E₁ if unset."""
    item = contract(renewal=c.RENEWAL_NONE, minimum_term=12)
    svc = service(c.CATEGORY_ELECTRICITY, item)
    key = "electricity_1.term_end"
    with pytest.raises(DeadlineError) as info:
        complete(svc, key, c.DECISION_KEEP)
    assert info.value.code == ec.ERR_KEEP_NOT_ALLOWED
    with pytest.raises(DeadlineError) as info:
        complete(svc, key, c.DECISION_SWITCHED, end=d("2027-12-31"))
    assert info.value.code == ec.ERR_END_NOT_ALLOWED
    result = complete(svc, key, c.DECISION_CANCELLED)
    assert (result.end, result.outcome) == (d("2027-12-31"), c.DECISION_CANCELLED)
    assert result.changed_contract
    with_end = contract(end="2027-09-30")
    svc2 = service(c.CATEGORY_ELECTRICITY, with_end)
    result2 = complete(svc2, key, c.DECISION_SWITCHED)
    assert (result2.end, result2.outcome) == (d("2027-09-30"), c.DECISION_SWITCHED)
    state = with_end.deadline_states[key]
    assert state.previous_end == d("2027-09-30") and state.previous_outcome is None


def test_repeated_and_conflicting_calls() -> None:
    """Same decision returns the stored result; another one is rejected."""
    item = indefinite_m()
    svc = service(c.CATEGORY_ELECTRICITY, item)
    key = "electricity_1.cancel_by.1"
    first = complete(svc, key, c.DECISION_SWITCHED)
    snapshot = svc.to_dict()
    again = complete(svc, key, c.DECISION_SWITCHED, today=d("2027-07-01"))
    assert again.repeated and again.deadline == first.deadline
    assert (again.end, again.outcome) == (first.end, first.outcome)
    assert svc.to_dict() == snapshot
    with pytest.raises(DeadlineError) as info:
        complete(svc, key, c.DECISION_KEEP)
    assert info.value.code == ec.ERR_DECISION_CONFLICT


@pytest.mark.parametrize(
    ("key", "decision", "code"),
    [
        ("electricity_1.cancel_by.1", "maybe", ec.ERR_INVALID_VALUE),
        ("electricity_9.cancel_by.1", c.DECISION_KEEP, ec.ERR_UNKNOWN_KEY),
        ("electricity_1.cancel", c.DECISION_KEEP, ec.ERR_UNKNOWN_KEY),
        # Exists in no form today.
        ("electricity_1.cancel_by.2", c.DECISION_KEEP, ec.ERR_NOT_LISTED),
        ("electricity_1.term_end", c.DECISION_SWITCHED, ec.ERR_NOT_LISTED),
    ],
)
def test_completion_rejected(key: str, decision: str, code: str) -> None:
    """Invalid decisions, unknown and unlisted keys."""
    svc = service(c.CATEGORY_ELECTRICITY, indefinite_m())
    with pytest.raises(DeadlineError) as info:
        complete(svc, key, decision)
    assert info.value.code == code
    assert info.value.key == key


def test_skipped_key_cannot_be_completed() -> None:
    """A skipped key is not listed."""
    item = contract(guarantee_until="2027-05-31")
    svc = service(c.CATEGORY_ELECTRICITY, item)
    apply_skips(svc, evaluate_service(svc, TODAY))
    with pytest.raises(DeadlineError) as info:
        complete(svc, "electricity_1.price_guarantee_end", c.DECISION_KEEP)
    assert info.value.code == ec.ERR_NOT_LISTED


def test_completion_rolled_back_on_invalid_service() -> None:
    """An end overlapping the next contract is rejected; nothing changes."""
    first = contract("electricity_1", end="2027-12-31")
    item_notice = notice("2027-06-10", "2027-08-01")
    first.notices.append(item_notice)
    second = contract("electricity_2", "2028-01-01")
    svc = service(c.CATEGORY_ELECTRICITY, first, second)
    key = f"electricity_1.special_cancel_by.{short(item_notice)}"
    mark_listed(svc)
    before = svc.to_dict()
    with pytest.raises(ValidationError) as info:
        complete(svc, key, c.DECISION_SWITCHED, end=d("2028-02-29"))
    assert info.value.problems[0].code == ec.ERR_CONTRACT_OVERLAP
    assert svc.to_dict() == before


# --- T-IFC-08: reopen_deadline (IFC-08) -----------------------------------------------


def test_reopen_after_keep() -> None:
    """The completion is cleared and the key is listed again."""
    item = indefinite_m()
    svc = service(c.CATEGORY_ELECTRICITY, item)
    key = "electricity_1.cancel_by.1"
    mark_listed(svc)
    complete(svc, key, c.DECISION_KEEP)
    result = reopen_deadline(svc, key)
    assert not result.restored_contract
    assert (result.key, result.contract_id) == (key, item.contract_id)
    state = item.deadline_states[key]
    assert state.completed is None and state.decision is None
    assert state.first_listed == TODAY
    assert keys(svc) == [key]


def test_reopen_after_cancelled_restores_contract() -> None:
    """`end` and `outcome` from before the completion come back."""
    item = indefinite_m(outcome=c.DECISION_KEEP)
    svc = service(c.CATEGORY_ELECTRICITY, item)
    key = "electricity_1.cancel_by.1"
    complete(svc, key, c.DECISION_CANCELLED)
    assert keys(svc) == ["electricity_1.term_end"]
    result = reopen_deadline(svc, key)
    assert result.restored_contract
    assert (result.end, result.outcome) == (None, c.DECISION_KEEP)
    assert (item.end, item.outcome) == (None, c.DECISION_KEEP)
    assert not item.deadline_states[key].changed_contract
    assert keys(svc) == [key]
    # Completed again with another decision after reopening.
    assert complete(svc, key, c.DECISION_KEEP).decision == c.DECISION_KEEP


def test_reopened_key_removed_when_gone() -> None:
    """Reopened after its chance has passed: DLN-04 removes it."""
    svc = service(c.CATEGORY_ELECTRICITY, indefinite_m())
    key = "electricity_1.cancel_by.1"
    complete(svc, key, c.DECISION_KEEP)
    reopen_deadline(svc, key)
    assert keys(svc, d("2028-01-01")) == []


@pytest.mark.parametrize(
    ("key", "code"),
    [
        ("electricity_1.cancel_by.1", ec.ERR_NOT_COMPLETED),
        ("electricity_1.price_guarantee_end", ec.ERR_NOT_COMPLETED),
        ("electricity_1.term_end", ec.ERR_NOT_COMPLETED),
        ("electricity_9.term_end", ec.ERR_UNKNOWN_KEY),
        ("electricity_1", ec.ERR_UNKNOWN_KEY),
    ],
)
def test_reopen_rejected(key: str, code: str) -> None:
    """Listed, skipped, never seen and unknown keys are rejected."""
    item = indefinite_m(guarantee_until="2027-05-31")
    svc = service(c.CATEGORY_ELECTRICITY, item)
    evaluation = evaluate_service(svc, TODAY)
    apply_skips(svc, evaluation)
    mark_listed(svc)
    with pytest.raises(DeadlineError) as info:
        reopen_deadline(svc, key)
    assert info.value.code == code


def test_reopen_rolled_back_on_invalid_service() -> None:
    """Restoring an open end that now overlaps a later contract is rejected."""
    item = indefinite_m()
    svc = service(c.CATEGORY_ELECTRICITY, item)
    key = "electricity_1.cancel_by.1"
    complete(svc, key, c.DECISION_CANCELLED)
    svc.contracts.append(contract("electricity_2", "2028-01-01"))
    before = svc.to_dict()
    with pytest.raises(ValidationError):
        reopen_deadline(svc, key)
    assert svc.to_dict() == before


def test_deadline_is_hashable_value() -> None:
    """Deadlines compare by value, so callers can diff evaluations."""
    svc = service(c.CATEGORY_ELECTRICITY, indefinite_m())
    first = evaluate_service(svc, TODAY).listed
    second = evaluate_service(svc, TODAY).listed
    assert first == second
    assert len({*first, *second}) == 1
    assert isinstance(first[0], Deadline)
