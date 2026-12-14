"""Switch dates of an offer (T-DLN-08).

DLN-10 on the pure function `offer.switch_dates`, today 2027-06-15. Every
contract is synthetic; expected dates are computed by hand with CAL-06.
"""

from __future__ import annotations

from datetime import date
from typing import Any

import pytest

from custom_components.household_contracts.core.model.entities import (
    Contract,
    Duration,
    PricePeriod,
)
from custom_components.household_contracts.core.offer.switch import (
    earliest_start,
    switch_dates,
)

TODAY = date(2027, 6, 15)
MONTH = Duration(1, "months")


def current(start: str, renewal: str = "indefinite", **fields: Any) -> Contract:
    """A current contract of supplier A."""
    return Contract(
        contract_id="00000001-0000-4000-8000-000000000001",
        contract_key="electricity_1",
        supplier="Supplier A",
        start=date.fromisoformat(start),
        renewal=renewal,
        **fields,
    )


def offer(start: str, term: int | None = None, renewal: str = "indefinite") -> Contract:
    """An offer as a contract from `start` with one month's notice."""
    return Contract(
        contract_id="offer",
        contract_key="electricity_offer",
        supplier="Synthetic Offer",
        start=date.fromisoformat(start),
        renewal=renewal,
        minimum_term=term,
        notice_period=MONTH,
        price_periods=[PricePeriod("p", date.fromisoformat(start))],
    )


def dates(
    contract: Contract | None,
    start: str | None = None,
    records: list[dict[str, Any]] | None = None,
) -> dict[str, Any]:
    """The switch dates for an offer from `start`, else the earliest start."""
    day = (
        earliest_start(contract, TODAY) if start is None else date.fromisoformat(start)
    )
    return switch_dates(contract, offer(day.isoformat()), day, TODAY, records or [])


def picked(result: dict[str, Any], *names: str) -> tuple:
    return tuple(result[name] for name in names)


FIELDS = (
    "current_end",
    "last_cancel_day",
    "earliest_start",
    "gap_days",
    "overlap_days",
)


def test_indefinite_without_term() -> None:
    """Cancellable any day with the renewal notice of one month."""
    contract = current("2026-01-01")
    assert picked(dates(contract), *FIELDS) == (
        "2027-07-15",
        "2027-06-15",
        "2027-07-16",
        0,
        0,
    )
    # A later start: the contract can end the day before it.
    assert picked(dates(contract, "2027-09-01"), *FIELDS) == (
        "2027-08-31",
        "2027-07-31",
        "2027-07-16",
        0,
        0,
    )
    # An earlier start: both run from 2027-07-01 to 2027-07-15.
    assert picked(dates(contract, "2027-07-01"), *FIELDS) == (
        "2027-07-15",
        "2027-06-15",
        "2027-07-16",
        0,
        15,
    )
    assert dates(contract)["cancelled"] is False


def test_indefinite_with_term_before_and_after_the_first_end() -> None:
    """Before E₁ its `cancel_by`; after it the renewal notice."""
    before = current("2026-08-01", minimum_term=24, notice_period=Duration(3, "months"))
    assert picked(dates(before), *FIELDS) == (
        "2028-07-31",
        "2028-04-30",
        "2028-08-01",
        0,
        0,
    )
    after = current("2025-01-01", minimum_term=24, notice_period=Duration(3, "months"))
    assert picked(dates(after), *FIELDS)[:3] == (
        "2027-07-15",
        "2027-06-15",
        "2027-07-16",
    )
    # E₁ ahead, but its `cancel_by` is past: E₁ is reached with the renewal
    # notice (2027-07-31, notice by 2027-06-30).
    passed = current("2025-08-01", minimum_term=24, notice_period=Duration(3, "months"))
    assert picked(dates(passed), *FIELDS)[:3] == (
        "2027-07-31",
        "2027-06-30",
        "2027-08-01",
    )


def test_fixed_renewal_across_cycles() -> None:
    """E₂ = 2027-06-30 is past its `cancel_by`; E₃ = 2028-06-30 is next. A
    start in September 2029 reaches E₄ = 2029-06-30 with a gap of 62 days."""
    contract = current(
        "2025-07-01",
        "fixed",
        minimum_term=12,
        renewal_months=12,
        notice_period=MONTH,
    )
    assert picked(dates(contract), *FIELDS) == (
        "2028-06-30",
        "2028-05-31",
        "2028-07-01",
        0,
        0,
    )
    assert picked(dates(contract, "2029-09-01"), *FIELDS) == (
        "2029-06-30",
        "2029-05-31",
        "2028-07-01",
        62,
        0,
    )
    # Before the next end the contracts overlap.
    assert dates(contract, "2028-06-01")["overlap_days"] == 30


@pytest.mark.parametrize(
    ("start", "end", "cancel"),
    [
        # E₂ = 2027-07-15: its `cancel_by` is today and still reachable.
        ("2025-07-16", "2027-07-15", "2027-06-15"),
        # E₂ = 2027-07-14: its `cancel_by` 2027-06-14 is past, so E₃.
        ("2025-07-15", "2028-07-14", "2028-06-14"),
    ],
)
def test_cancel_by_today_and_past(start: str, end: str, cancel: str) -> None:
    """A `cancel_by` date today counts; one yesterday does not."""
    contract = current(
        start, "fixed", minimum_term=12, renewal_months=12, notice_period=MONTH
    )
    assert picked(dates(contract), "current_end", "last_cancel_day") == (end, cancel)


def test_renewal_none_and_end_set() -> None:
    """A contract that ends anyway has no last day to cancel."""
    none = current("2026-07-01", "none", minimum_term=24)
    result = dates(none, "2028-09-01")
    assert picked(result, *FIELDS) == ("2028-06-30", None, "2028-07-01", 62, 0)
    assert result["cancelled"] is False
    ended = current("2026-01-01", end=date(2027, 12, 31))
    result = dates(ended)
    assert picked(result, *FIELDS) == ("2027-12-31", None, "2028-01-01", 0, 0)
    assert result["cancelled"] is True
    assert dates(ended, "2027-12-01")["overlap_days"] == 31
    assert dates(ended, "2028-02-01")["gap_days"] == 31


def test_open_special_cancellation() -> None:
    """With a start before the end, a listed `special_cancel_by` that reaches
    an end before the start is given instead of an overlap; an overdue one
    or one of another contract is not."""
    contract = current(
        "2025-07-01",
        "fixed",
        minimum_term=12,
        renewal_months=12,
        notice_period=MONTH,
    )

    def special(key: str, day: str, effective: str, contract_key: str) -> dict:
        return {
            "key": key,
            "kind": "special_cancel_by",
            "date": day,
            "effective": effective,
            "contract_key": contract_key,
        }

    records = [
        special(
            "electricity_1.special_cancel_by.aaaaaaaa",
            "2027-07-31",
            "2027-08-01",
            "electricity_1",
        ),
        special(
            "electricity_1.special_cancel_by.bbbbbbbb",
            "2027-06-14",
            "2027-06-15",
            "electricity_1",
        ),
        special(
            "electricity_9.special_cancel_by.cccccccc",
            "2027-06-20",
            "2027-06-21",
            "electricity_9",
        ),
    ]
    result = dates(contract, "2027-08-01", records)
    assert result["special_cancellation"] == {
        "key": "electricity_1.special_cancel_by.aaaaaaaa",
        "date": "2027-07-31",
    }
    assert result["overlap_days"] == 0
    assert result["current_end"] == "2028-06-30"
    # Its end 2027-07-31 is not before a start on 2027-07-31.
    result = dates(contract, "2027-07-31", records)
    assert result["special_cancellation"] is None
    assert result["overlap_days"] == 336


def test_offer_deadlines_and_no_contract() -> None:
    """The offer's first end and `cancel_by`; without a contract today the
    current dates are null and the earliest start is tomorrow."""
    termed = offer("2027-08-01", 24)
    result = switch_dates(None, termed, date(2027, 8, 1), TODAY, [])
    assert result == {
        "current_end": None,
        "cancelled": False,
        "last_cancel_day": None,
        "earliest_start": "2027-06-16",
        "gap_days": None,
        "overlap_days": None,
        "special_cancellation": None,
        "offer_first_end": "2029-07-31",
        "offer_first_cancel_by": "2029-06-30",
    }
    ending = offer("2027-08-01", 24, "none")
    result = switch_dates(None, ending, date(2027, 8, 1), TODAY, [])
    assert result["offer_first_end"] == "2029-07-31"
    assert result["offer_first_cancel_by"] is None
    assert earliest_start(None, TODAY) == date(2027, 6, 16)
