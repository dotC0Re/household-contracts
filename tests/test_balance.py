"""Expected balance and recommended advance (T-CAL-10, T-CAL-12).

CAL-12 and CAL-14 with the instalments given; every expected value is
computed by hand and written as an exact fraction. All data is synthetic.
"""

from __future__ import annotations

from dataclasses import dataclass
from datetime import date, timedelta
from decimal import Decimal
from fractions import Fraction as F

import pytest

from custom_components.household_contracts import domain_const as c
from custom_components.household_contracts.balance import (
    billing_inputs,
    expected_balance,
    instalments_per_year,
    whole,
)
from custom_components.household_contracts.forecast import (
    PROJECTION_FIXED_ONLY,
    PROJECTION_PREVIOUS_YEAR,
    PROJECTION_UNAVAILABLE,
)
from custom_components.household_contracts.model import Advance

from .test_model import comp, contract, d, period, service, uid

# 0.25 net per kWh and 36.50 net per year, 19 %: 0.2975 per kWh and, in a
# year of 365 days, 0.119 a day.
PRICE = F("0.2975")
FEE = F("0.119")
START, END, TODAY = d("2027-01-01"), d("2027-12-31"), d("2027-06-15")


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
# 2028: 366 days, 732 kWh and the fee of a leap year.
YEAR_2028 = 732 * PRICE + F("36.50") * F("1.19")


def test_rounding() -> None:
    """Up to whole units, down for feed-in; instalments per year."""
    assert whole(F("21.01"), False) == 22
    assert whole(F("22"), False) == 22
    assert whole(F("24.99"), True) == 24
    assert [instalments_per_year(n) for n in (1, 2, 3, 6, 12)] == [12, 6, 4, 2, 1]


def test_monthly_balance() -> None:
    """165 actual and 200 projected days against twelve instalments of 22."""
    result = expected_balance(power(), START, END, monthly("22.00"), 1, METER, TODAY)
    assert result.so_far == 165 * DAY
    assert result.projected == 200 * DAY
    assert result.projection.projection == PROJECTION_PREVIOUS_YEAR
    assert result.advances == 264
    assert result.advances_due_so_far == 132
    assert result.balance == 264 - 365 * DAY == F("3.39")
    # 261.205 / 12 = 21.77 → 22.
    assert result.recommended_advance == 22 == whole(YEAR_2028 / 12, False)
    # (6 × 22 − 3.39) / 6 = 21.435 → 22.
    assert result.balance_neutral_advance == 22


def test_quarterly_balance() -> None:
    """Four instalments of 66; the recommendation per quarter."""
    result = expected_balance(
        power(), START, END, monthly("66.00", count=4, step=3), 3, METER, TODAY
    )
    assert result.advances == 264
    assert result.advances_due_so_far == 132
    assert result.balance == F("3.39")
    # 261.205 / 4 = 65.30 → 66; (132 − 3.39) / 2 = 64.305 → 65.
    assert result.recommended_advance == 66
    assert result.balance_neutral_advance == 65


def test_additional_payment_is_negative() -> None:
    """Advances of 20: 240 − 260.61 is an additional payment."""
    result = expected_balance(power(), START, END, monthly("20.00"), 1, METER, TODAY)
    assert result.balance == F("-20.61")
    # (120 + 20.61) / 6 = 23.435 → 24.
    assert result.balance_neutral_advance == 24


def test_feed_in_signs() -> None:
    """Revenue 292 against 300 received: the household owes 8."""
    svc = feed_in()
    days = meter("2026-01-01", "2027-06-14", 10, F("0.08"))
    result = expected_balance(svc, START, END, monthly("25.00"), 1, days, TODAY)
    assert result.so_far + result.projected == 292
    assert result.balance == -8
    # 366 × 0.8 / 12 = 24.4 → 24; (150 − 8) / 6 = 23.67 → 23.
    assert result.recommended_advance == 24
    assert result.balance_neutral_advance == 23
    attributes = result.attributes()
    assert attributes["revenue_so_far"] == float(165 * F("0.8"))
    assert attributes["revenue_projected"] == float(200 * F("0.8"))
    assert "costs_so_far" not in attributes


def test_only_instalments_of_the_period_count() -> None:
    """Instalments outside the period are ignored."""
    instalments = monthly("22.00", first="2026-07-01", count=24)
    result = expected_balance(power(), START, END, instalments, 1, METER, TODAY)
    assert [i.due for i in result.instalments] == [
        date(2027, m, 1) for m in range(1, 13)
    ]


def test_months_split_actual_and_projected() -> None:
    """June: 14 actual and 16 projected days."""
    result = expected_balance(power(), START, END, monthly("22.00"), 1, METER, TODAY)
    june = next(m for m in result.months if m.month == "2027-06")
    assert (june.actual, june.projected) == (14 * DAY, 16 * DAY)
    assert len(result.months) == 12
    response = result.response()
    assert response["months"][0] == {
        "month": "2027-01",
        "actual": float(31 * DAY),
        "projected": 0.0,
        "total": float(31 * DAY),
    }
    assert response["instalments"][0] == {
        "due": "2027-01-01",
        "covers": "2027-01-01",
        "amount": 22.0,
    }
    assert response["balance"] == 3.39


def test_unavailable_projection() -> None:
    """Too little meter data: fixed costs only, no recommendation."""
    days = meter("2027-06-01", "2027-06-14", 2, PRICE)
    result = expected_balance(power(), START, END, monthly("22.00"), 1, days, TODAY)
    assert result.projection.projection == PROJECTION_UNAVAILABLE
    assert result.so_far == 165 * FEE + 14 * 2 * PRICE
    assert result.projected == 200 * FEE
    assert result.recommended_advance is None
    assert result.balance_neutral_advance is None


def test_without_meter() -> None:
    """Fixed costs only; the recommendation covers them."""
    result = expected_balance(power(), START, END, monthly("4.00"), 1, None, TODAY)
    assert result.projection.projection == PROJECTION_FIXED_ONLY
    assert result.so_far + result.projected == 365 * FEE
    # 43.435 / 12 = 3.62 → 4.
    assert result.recommended_advance == 4


def test_contract_ending_with_the_period() -> None:
    """No period follows: no recommendation, the balance-neutral value stays."""
    result = expected_balance(
        power(end="2027-12-31"), START, END, monthly("22.00"), 1, METER, TODAY
    )
    assert result.recommended_advance is None
    assert result.balance_neutral_advance == 22


def test_balance_neutral_never_below_zero() -> None:
    """A refund larger than the instalments still due."""
    result = expected_balance(power(), START, END, monthly("60.00"), 1, METER, TODAY)
    assert result.balance_neutral_advance == 0


def test_no_instalment_left() -> None:
    """On the last instalment day nothing is still due after it."""
    result = expected_balance(
        power(), START, END, monthly("22.00"), 1, METER, d("2027-12-01")
    )
    assert result.balance_neutral_advance is None
    assert result.advances_due_so_far == 264


def test_as_of_inside_the_period() -> None:
    """A day outside the period is rejected."""
    with pytest.raises(ValueError):
        expected_balance(power(), START, END, [], 1, None, d("2028-01-01"))


# --- T-CAL-10: with the advance schedule and billing periods (DAT-15, DAT-16) ---------


def schedule(valid_from: str, amount: str, interval: int = 1) -> Advance:
    """An advance payment entry."""
    return Advance(uid(), d(valid_from), Decimal(amount), interval)


def tariff(start: str):
    """Unit price 0.25 and 36.50 a year from `start`."""
    return period(start, comp(net="0.25"), comp(c.KIND_BASE_FEE, "36.50"))


def from_inputs(svc, day: date, meter_days=METER):
    """The balance of the period containing `day`, from the stored data."""
    inputs = billing_inputs(svc, day)
    assert inputs is not None
    return inputs, expected_balance(
        svc,
        inputs.start,
        inputs.end,
        inputs.instalments,
        inputs.interval_months,
        meter_days,
        day,
    )


def test_switch_with_a_shorter_first_period_and_quarterly_advances() -> None:
    """The new contract's first period runs from 2027-04-01 to 2027-12-31."""
    old = contract(
        "electricity_1",
        "2026-01-01",
        end="2027-03-31",
        periods=[tariff("2026-01-01")],
        advances=[schedule("2026-01-01", "22.00")],
    )
    new = contract(
        "electricity_2",
        "2027-04-01",
        periods=[tariff("2027-04-01")],
        billing_first_end=d("2027-12-31"),
        advances=[schedule("2027-04-01", "66.00", 3)],
    )
    svc = service(c.CATEGORY_ELECTRICITY, old, new)
    inputs, result = from_inputs(svc, TODAY)
    assert (inputs.start, inputs.end, inputs.interval_months) == (
        d("2027-04-01"),
        END,
        3,
    )
    assert [i.due for i in result.instalments] == [
        d("2027-04-01"),
        d("2027-07-01"),
        d("2027-10-01"),
    ]
    assert result.so_far == 75 * DAY
    assert result.projected == 200 * DAY
    # 198 − 275 × 0.714 = 1.65.
    assert result.balance == F("1.65")
    # 261.205 / 4 = 65.30 → 66; (132 − 1.65) / 2 = 65.175 → 66.
    assert result.recommended_advance == 66
    assert result.balance_neutral_advance == 66


def test_contract_end_and_tax_change_with_monthly_advances() -> None:
    """The last period ends with the contract; 7 % from 2027-07-01."""
    item = contract(
        "electricity_1",
        "2026-01-01",
        end="2027-09-30",
        periods=[tariff("2026-01-01")],
        billing_first_end=d("2026-12-31"),
        advances=[schedule("2026-01-01", "22.00")],
    )
    svc = service(
        c.CATEGORY_ELECTRICITY,
        item,
        taxes=(("2000-01-01", "19"), ("2027-07-01", "7")),
    )
    inputs, result = from_inputs(svc, TODAY)
    assert (inputs.start, inputs.end) == (START, d("2027-09-30"))
    assert len(result.instalments) == 9
    assert result.advances == 198
    # 181 days at 0.714, 92 at 0.107 + 0.535 = 0.642.
    assert result.so_far + result.projected == 181 * DAY + 92 * F("0.642")
    assert result.balance == F("9.702")
    assert result.recommended_advance is None
    # (66 − 9.702) / 3 = 18.766 → 19.
    assert result.balance_neutral_advance == 19


def test_no_balance_without_billing_data_or_contract() -> None:
    """No advance and no first period end, or no contract on the day."""
    plain = contract("electricity_1", "2026-01-01", periods=[tariff("2026-01-01")])
    assert billing_inputs(service(c.CATEGORY_ELECTRICITY, plain), TODAY) is None
    billed = contract(
        "electricity_1",
        "2026-01-01",
        periods=[tariff("2026-01-01")],
        billing_first_end=d("2026-12-31"),
    )
    svc = service(c.CATEGORY_ELECTRICITY, billed)
    assert billing_inputs(svc, d("2025-12-31")) is None
    inputs = billing_inputs(svc, TODAY)
    assert inputs is not None
    assert (inputs.instalments, inputs.interval_months) == ((), 1)
