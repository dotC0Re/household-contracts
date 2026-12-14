"""Builders of offers and meter days for the comparisons."""

from __future__ import annotations

from collections.abc import Callable
from datetime import UTC, date, datetime, timedelta
from typing import Any

import pytest

from .household import contract, fee, period, record
from .household import unit as unit_price


def approx(value: float) -> Any:
    """A float of an exact amount, compared to the hundred-thousandth."""
    return pytest.approx(value, abs=1e-5)


def day_rows(
    first: str, last: str, value: Callable[[date], float | None]
) -> list[tuple[datetime, float]]:
    """One meter row per day at 00:00 UTC carrying that day's consumption;
    a day whose value is None has no row and adds nothing."""
    rows = []
    total = 0.0
    day = date.fromisoformat(first)
    end = date.fromisoformat(last)
    while day <= end:
        change = value(day)
        if change is not None:
            total += change
            rows.append((datetime(day.year, day.month, day.day, tzinfo=UTC), total))
        day += timedelta(days=1)
    return rows


def gross_entry(kind: str, amount: Any, basis: str) -> dict[str, Any]:
    """A component typed gross, as the panel sends it."""
    return {"kind": kind, "basis": basis, "gross": amount, "includes_tax": True}


def untaxed(kind: str, net: str, basis: str = "per_month") -> dict[str, Any]:
    """An untaxed component typed net."""
    return {"kind": kind, "basis": basis, "net": net, "taxed": False}


def power_record() -> dict[str, Any]:
    """Electricity from 2027-01-01, indefinite without a term, with a stored
    future period from 2027-10-01 (19 % tax)."""
    return record(
        contract(
            1,
            "electricity_1",
            "2027-01-01",
            period(1, "2027-01-01", unit_price("0.2500"), fee("10.00")),
            period(2, "2027-10-01", unit_price("0.3000"), fee("10.00")),
        )
    )


def power_offer(**fields: Any) -> dict[str, Any]:
    """0.357 gross per kWh, 11.90 gross a month, from 2027-08-01, 12 months'
    term and guarantee, a bonus of 50 at the start."""
    return {
        "supplier": "Synthetic Offer Power",
        "tariff": "Synthetic Green",
        "start": "2027-08-01",
        "components": [
            gross_entry("unit_price", 0.357, "per_unit"),
            gross_entry("base_fee", "11.90", "per_month"),
        ],
        "minimum_term": 12,
        "guarantee_type": "full",
        "guarantee_months": 12,
        "bonuses": [{"label": "Synthetic welcome", "amount": 50, "after_months": 0}],
        **fields,
    }
