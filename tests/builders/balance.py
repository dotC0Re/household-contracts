"""Builders of a synthetic billing period for the expected balance."""

from __future__ import annotations

from dataclasses import dataclass
from datetime import date, timedelta
from decimal import Decimal
from fractions import Fraction as F

from custom_components.household_contracts.core import constants as c

from .model import comp, contract, d, period, service

START, END, TODAY = d("2027-01-01"), d("2027-12-31"), d("2027-06-15")


# 0.25 net per kWh and 36.50 net per year, 19 %: 0.2975 per kWh and, in a
# year of 365 days, 0.119 a day.
PRICE = F("0.2975")


FEE = F("0.119")


@dataclass(frozen=True)
class Instalment:
    """An instalment as DAT-15 gives it; not in arrears, so attributed to its
    due date."""

    due: date
    amount: Decimal

    @property
    def covers(self) -> date:
        """The attributed day: the due date."""
        return self.due


@dataclass(frozen=True)
class Day:
    """A meter day as `consumption.py` gives it."""

    consumption: F
    cost: F


def monthly(amount: str, first: str = "2027-01-01", count: int = 12, step: int = 1):
    """Instalments on the first of every `step`-th month."""
    day = d(first)
    result = []
    for index in range(count):
        month = day.month - 1 + index * step
        due = date(day.year + month // 12, month % 12 + 1, 1)
        result.append(Instalment(due, Decimal(amount)))
    return result


def meter(first: str, last: str, value: int, price: F) -> dict[date, Day]:
    """`value` kWh every day, priced at `price`."""
    days, day = {}, d(first)
    while day <= d(last):
        days[day] = Day(F(value), F(value) * price)
        day += timedelta(days=1)
    return days


def power(end: str | None = None):
    """Electricity from 2026-01-01 with unit price and yearly fee."""
    item = contract(
        "electricity_1",
        "2026-01-01",
        end=end,
        periods=[
            period("2026-01-01", comp(net="0.25"), comp(c.KIND_BASE_FEE, "36.50"))
        ],
    )
    return service(c.CATEGORY_ELECTRICITY, item)


def feed_in():
    """Feed-in: 0.08 per kWh, untaxed, no fixed component."""
    item = contract(
        "electricity_feed_in_1",
        "2026-01-01",
        periods=[period("2026-01-01", comp(net="0.08", taxed=False))],
    )
    return service(c.CATEGORY_ELECTRICITY_FEED_IN, item, taxes=(("2000-01-01", "0"),))


METER = meter("2026-01-01", "2027-06-14", 2, PRICE)


DAY = FEE + 2 * PRICE  # 0.714 a day


def tariff(start: str):
    """Unit price 0.25 and 36.50 a year from `start`."""
    return period(start, comp(net="0.25"), comp(c.KIND_BASE_FEE, "36.50"))
