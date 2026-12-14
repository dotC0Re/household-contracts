"""Calculation: proration, gross, gas, date rules, prices and fixed costs.

T-CAL-01 to T-CAL-05 (domain part; the price entity at local midnight is
tested with the entities). Every expected value is computed by hand and
written as an exact fraction. All data is synthetic.
"""

from __future__ import annotations

from datetime import date, timedelta
from decimal import Decimal
from fractions import Fraction as F

import pytest

from custom_components.household_contracts.core import constants as c
from custom_components.household_contracts.core.dates import (
    add_duration,
    add_months,
    days_in_month,
    days_in_year,
    is_month_end,
    last_notice_day,
)
from custom_components.household_contracts.core.errors import CalculationError
from custom_components.household_contracts.core.model.entities import (
    Contract,
    Duration,
    Service,
)
from custom_components.household_contracts.core.money import gross
from custom_components.household_contracts.core.pricing import (
    component_day_net,
    conversion_factor_on,
    first_contract_start,
    fixed_cost_on,
    fixed_cost_series,
    has_fixed_components,
    tax_rate_on,
    unit_price_on,
)
from custom_components.household_contracts.core.terms import (
    active_period,
    contract_last_day,
    contract_on,
    is_period_active,
    next_possible_end,
    period_spans,
    renewal_notice,
    term_end,
)

from .builders.model import comp, contract, d, months, period, service

UNTAXED = ()


# Reference forms of the rules that the integration only uses combined; kept
# here so that the rules stay tested one by one (CAL-06, DLN-01).
def earliest_end(notice_day: date, duration: Duration) -> date:
    """Earliest end reached by notice given on `notice_day`: t + N (CAL-06)."""
    return add_duration(notice_day, duration)


def cancel_by_date(item: Contract, k: int) -> date | None:
    """Last day to give `notice_period` before Eₖ (DLN-01), or None."""
    end = term_end(item, k)
    if end is None or item.notice_period is None:
        return None
    return last_notice_day(end, item.notice_period)


def cumulative_fixed_costs(svc: Service, through: date) -> F:
    """Gross fixed costs from the first contract start through `through`."""
    total = F(0)
    for entry in fixed_cost_series(svc, through):
        total = entry.cumulative
    return total


def weeks(n: int) -> Duration:
    """A duration in weeks."""
    return Duration(n, c.UNIT_WEEKS)


def days(n: int) -> Duration:
    """A duration in days."""
    return Duration(n, c.UNIT_DAYS)


def total(svc, first: str, last: str) -> F:
    """Sum of the daily fixed costs from `first` through `last`."""
    day, end, result = d(first), d(last), F(0)
    while day <= end:
        result += fixed_cost_on(svc, day)
        day += timedelta(days=1)
    return result


def fixed_service(*components, start="2027-01-01", end=None, taxes=UNTAXED):
    """An insurance-like service with one period of fixed components."""
    item = contract("other_1", start, end=end, periods=[period(start, *components)])
    return service(c.CATEGORY_OTHER, item, taxes=taxes)


# --- T-CAL-01: proration by calendar days (CAL-03) ------------------------------------


def test_calendar_lengths() -> None:
    """Days of month and year, leap years and month ends."""
    assert days_in_month(d("2027-02-10")) == 28
    assert days_in_month(d("2028-02-10")) == 29
    assert days_in_month(d("2027-04-01")) == 30
    assert days_in_year(d("2027-06-01")) == 365
    assert days_in_year(d("2028-06-01")) == 366
    assert days_in_year(d("2100-06-01")) == 365
    assert is_month_end(d("2028-02-29")) and not is_month_end(d("2027-02-27"))


def test_per_year_partial_leap_year_example() -> None:
    """CAL-03 example: 120.00 per year from 2028-02-15 to 2028-12-31."""
    svc = fixed_service(
        comp(c.KIND_BASE_FEE, "120.00", c.BASIS_PER_YEAR, taxed=False),
        start="2028-02-15",
    )
    result = total(svc, "2028-02-15", "2028-12-31")
    assert result == F(321 * 120, 366)
    assert str(float(result)).startswith("105.2459")


@pytest.mark.parametrize("year", [2027, 2028])
def test_full_year_sums_to_annual_amount(year: int) -> None:
    """A full year sums exactly to the annual amount, leap year or not."""
    svc = fixed_service(
        comp(c.KIND_BASE_FEE, "120", c.BASIS_PER_YEAR, taxed=False),
        start="2027-01-01",
    )
    assert total(svc, f"{year}-01-01", f"{year}-12-31") == 120


@pytest.mark.parametrize(
    ("first", "last", "expected"),
    [
        ("2027-02-01", "2027-02-28", F(10)),
        ("2028-02-01", "2028-02-29", F(10)),
        ("2028-02-10", "2028-02-29", F(200, 29)),
        # 17 × 10/31 + 10 + 14 × 10/31 = 20
        ("2027-01-15", "2027-03-14", F(20)),
        ("2027-01-01", "2027-12-31", F(120)),
        ("2027-04-30", "2027-05-01", F(10, 30) + F(10, 31)),
    ],
)
def test_per_month_over_full_and_partial_months(first, last, expected) -> None:
    """Per-month amounts divide by the days of the month of each day."""
    svc = fixed_service(comp(c.KIND_BASE_FEE, "10", c.BASIS_PER_MONTH, taxed=False))
    assert total(svc, first, last) == expected


def test_per_day_and_mixed_components() -> None:
    """Per-day amounts add up; several fixed components are summed."""
    svc = fixed_service(
        comp(c.KIND_BASE_FEE, "0.5", c.BASIS_PER_DAY, taxed=False),
        comp(c.KIND_METERING, "36.5", c.BASIS_PER_YEAR, taxed=False),
        comp(c.KIND_GRID_REDUCTION, "-73", c.BASIS_PER_YEAR, taxed=False),
        comp(c.KIND_OTHER_FIXED, "31", c.BASIS_PER_MONTH, taxed=False, label="Fee"),
    )
    # 0.5 + 0.1 - 0.2 + 1 per day in January 2027.
    assert fixed_cost_on(svc, d("2027-01-10")) == F(14, 10)
    assert total(svc, "2027-01-01", "2027-01-30") == F(42)


def test_component_day_net_rejects_unit_price() -> None:
    """A unit price has no daily amount."""
    with pytest.raises(CalculationError):
        component_day_net(comp(), d("2027-01-01"))


def test_gross_full_year_with_tax() -> None:
    """120 net per year at 19 % gives 142.80 gross for the year (CAL-02)."""
    svc = fixed_service(
        comp(c.KIND_BASE_FEE, "120", c.BASIS_PER_YEAR),
        taxes=(("2000-01-01", "19"),),
    )
    assert total(svc, "2028-01-01", "2028-12-31") == F(14280, 100)
    assert gross(Decimal("0.25"), Decimal("19")) == F(2975, 10000)


# --- T-CAL-02: tax changes inside a period (CAL-02, DAT-04) ---------------------------

VAT_CHANGES = (("2000-01-01", "19"), ("2022-10-01", "7"), ("2024-04-01", "19"))


@pytest.mark.parametrize(
    ("day", "expected"),
    [
        ("2022-01-01", F(2975, 10000)),
        ("2022-09-30", F(2975, 10000)),
        ("2022-10-01", F(2675, 10000)),
        ("2024-03-31", F(2675, 10000)),
        ("2024-04-01", F(2975, 10000)),
    ],
)
def test_gross_changes_on_tax_dates_only(day: str, expected: F) -> None:
    """CAL-02 example: 0.25 net gives 0.2975, 0.2675, 0.2975."""
    svc = service(
        c.CATEGORY_GAS,
        contract(
            "gas_1", "2022-01-01", periods=[period("2022-01-01", comp(net="0.25"))]
        ),
        gas_unit=c.GAS_UNIT_KWH,
        taxes=VAT_CHANGES,
    )
    price = unit_price_on(svc, d(day))
    assert price is not None
    assert price.gross == expected
    assert price.net == F(1, 4)
    assert price.factor is None
    assert price.valid_from == d("2022-01-01")


def test_fixed_costs_follow_tax_change_inside_month() -> None:
    """A fixed amount changes its gross on the tax date (CAL-02, CAL-07)."""
    svc = fixed_service(
        comp(c.KIND_BASE_FEE, "1", c.BASIS_PER_DAY),
        start="2022-09-01",
        taxes=VAT_CHANGES,
    )
    assert fixed_cost_on(svc, d("2022-09-30")) == F(119, 100)
    assert fixed_cost_on(svc, d("2022-10-01")) == F(107, 100)
    # 30 × 1.19 + 31 × 1.07
    assert total(svc, "2022-09-01", "2022-10-31") == F(3570 + 3317, 100)


def test_tax_rate_lookup_and_untaxed_component() -> None:
    """Latest tax period on or before the day; untaxed parts stay net."""
    svc = service(
        c.CATEGORY_ELECTRICITY,
        contract(
            periods=[
                period("2027-01-01", comp(net="0.20"), comp(net="0.10", taxed=False))
            ]
        ),
        taxes=VAT_CHANGES,
    )
    assert tax_rate_on(svc, d("1999-12-31")) is None
    assert tax_rate_on(svc, d("2023-01-01")) == Decimal("7")
    price = unit_price_on(svc, d("2027-01-01"))
    assert price is not None
    # 0.20 × 1.19 + 0.10
    assert price.gross == F(338, 1000)
    assert price.net == F(3, 10)
    assert price.tax_rate == Decimal("19")


def test_taxed_component_without_tax_period_raises() -> None:
    """Validation prevents it; the calculator refuses to guess."""
    svc = service(c.CATEGORY_ELECTRICITY, contract(), taxes=())
    with pytest.raises(CalculationError):
        unit_price_on(svc, d("2027-01-01"))


# --- T-CAL-03: gas in m³ and kWh (CAL-05, DAT-05) -------------------------------------


def gas_service(unit: str):
    """Gas with 0.10 net per kWh at 19 % and two conversion periods."""
    return service(
        c.CATEGORY_GAS,
        contract(
            "gas_1",
            periods=[
                period("2027-01-01", comp(net="0.10"), comp(c.KIND_BASE_FEE, "100"))
            ],
        ),
        gas_unit=unit,
        conversions=(
            ("2027-01-01", "11.2", "0.95"),
            ("2027-07-01", "11.0", "0.96"),
        ),
    )


def test_gas_in_m3_uses_factor_of_the_day() -> None:
    """Price per m³ = gross per kWh × calorific value × z-number."""
    svc = gas_service(c.GAS_UNIT_M3)
    assert conversion_factor_on(svc, d("2026-12-31")) is None
    assert conversion_factor_on(svc, d("2027-06-30")) == F(1064, 100)
    june = unit_price_on(svc, d("2027-06-30"))
    july = unit_price_on(svc, d("2027-07-01"))
    assert june is not None and july is not None
    # 0.119 × 10.64 and 0.119 × 10.56
    assert june.gross == F(126616, 100000)
    assert june.net == F(1064, 1000)
    assert june.factor == F(1064, 100)
    assert july.gross == F(125664, 100000)
    assert july.factor == F(1056, 100)


def test_gas_in_kwh_has_no_factor() -> None:
    """No factor applies for kWh, even with conversion periods stored."""
    price = unit_price_on(gas_service(c.GAS_UNIT_KWH), d("2027-07-01"))
    assert price is not None
    assert price.gross == F(119, 1000)
    assert price.factor is None


def test_gas_in_m3_without_conversion_raises() -> None:
    """Validation prevents it; the calculator refuses to guess."""
    svc = gas_service(c.GAS_UNIT_M3)
    svc.conversion_periods = []
    with pytest.raises(CalculationError):
        unit_price_on(svc, d("2027-01-01"))


# --- T-CAL-04: date rules (CAL-06) ----------------------------------------------------


@pytest.mark.parametrize(
    ("start", "n", "expected"),
    [
        ("2027-01-31", 1, "2027-02-28"),
        ("2028-01-31", 1, "2028-02-29"),
        ("2027-03-31", -1, "2027-02-28"),
        ("2027-08-31", 1, "2027-09-30"),
        ("2027-12-15", 1, "2028-01-15"),
        ("2027-01-15", -13, "2025-12-15"),
        ("2028-02-29", 12, "2029-02-28"),
        ("2027-05-31", 0, "2027-05-31"),
    ],
)
def test_add_months_clamps_to_month_end(start: str, n: int, expected: str) -> None:
    """d + n months keeps the day or takes the last day (§ 188 Abs. 3 BGB)."""
    assert add_months(d(start), n) == d(expected)


def test_add_duration_units() -> None:
    """Days, weeks and months; an unknown unit is refused."""
    assert add_duration(d("2027-01-31"), months(1)) == d("2027-02-28")
    assert add_duration(d("2027-12-25"), weeks(1)) == d("2028-01-01")
    assert add_duration(d("2028-02-28"), days(1)) == d("2028-02-29")
    # Receipt + 3 months (telecom_de).
    assert earliest_end(d("2027-11-30"), months(3)) == d("2028-02-29")
    with pytest.raises(CalculationError):
        add_duration(d("2027-01-01"), Duration(1, "years"))
    with pytest.raises(CalculationError):
        last_notice_day(d("2027-01-01"), Duration(1, "years"))


@pytest.mark.parametrize(
    ("end", "duration", "expected"),
    [
        # CAL-06 example.
        ("2027-02-28", months(1), "2027-01-31"),
        ("2027-03-31", months(1), "2027-02-28"),
        ("2028-03-31", months(1), "2028-02-29"),
        ("2027-04-30", months(1), "2027-03-31"),
        ("2027-12-31", months(3), "2027-09-30"),
        ("2027-06-15", months(1), "2027-05-15"),
        ("2028-02-29", months(12), "2027-02-28"),
        ("2027-06-30", weeks(6), "2027-05-19"),
        ("2027-06-30", days(14), "2027-06-16"),
        ("2027-06-30", days(0), "2027-06-30"),
    ],
)
def test_last_notice_day(end: str, duration: Duration, expected: str) -> None:
    """Latest R with R + N ≤ E, and R + 1 day + N is beyond E."""
    result = last_notice_day(d(end), duration)
    assert result == d(expected)
    assert add_duration(result, duration) <= d(end)
    assert add_duration(result + timedelta(days=1), duration) > d(end)


@pytest.mark.parametrize(
    ("kwargs", "expected"),
    [
        # E₁ = start + term − 1 day; Eₖ₊₁ from the start, so no drift.
        (
            {"start": "2027-03-01", "minimum_term": 12, "renewal_months": 12},
            ["2028-02-29", "2029-02-28", "2030-02-28", "2031-02-28"],
        ),
        (
            {"start": "2027-01-01", "minimum_term": 24, "renewal_months": 12},
            ["2028-12-31", "2029-12-31", "2030-12-31"],
        ),
        (
            {"start": "2027-01-31", "minimum_term": 1, "renewal_months": 1},
            ["2027-02-27", "2027-03-30", "2027-04-29", "2027-05-30"],
        ),
        # A month-end first_term_end gives month ends.
        (
            {"first_term_end": "2027-02-28", "renewal_months": 12},
            ["2027-02-28", "2028-02-29", "2029-02-28"],
        ),
        (
            {"first_term_end": "2027-04-30", "renewal_months": 1},
            ["2027-04-30", "2027-05-31", "2027-06-30", "2027-07-31"],
        ),
        # Not a month end: computed from E₁ each time.
        (
            {"first_term_end": "2027-01-30", "renewal_months": 1},
            ["2027-01-30", "2027-02-28", "2027-03-30"],
        ),
    ],
)
def test_term_ends(kwargs: dict, expected: list[str]) -> None:
    """Term ends Eₖ with `minimum_term` and with `first_term_end`."""
    item = contract(renewal=c.RENEWAL_FIXED, notice_period=months(1), **kwargs)
    assert [term_end(item, k) for k in range(1, len(expected) + 1)] == [
        d(x) for x in expected
    ]


def test_term_end_without_renewal() -> None:
    """Only E₁ outside `fixed`; None without a term; k starts at 1."""
    item = contract(minimum_term=12, notice_period=months(1))
    assert term_end(item, 1) == d("2027-12-31")
    assert term_end(item, 2) is None
    assert term_end(contract(), 1) is None
    with pytest.raises(ValueError):
        term_end(item, 0)
    assert cancel_by_date(item, 1) == d("2027-11-30")
    assert cancel_by_date(contract(), 1) is None


def test_contract_last_day() -> None:
    """`end`, else E₁ for renewal `none`, else unknown."""
    assert contract_last_day(contract(end="2027-05-31")) == d("2027-05-31")
    none = contract(renewal=c.RENEWAL_NONE, first_term_end="2027-09-30")
    assert contract_last_day(none) == d("2027-09-30")
    assert contract_last_day(contract(minimum_term=12)) is None


@pytest.mark.parametrize(
    ("kwargs", "today", "expected"),
    [
        ({"end": "2027-05-31"}, "2027-03-01", "2027-05-31"),
        ({"renewal": c.RENEWAL_NONE, "minimum_term": 12}, "2027-03-01", "2027-12-31"),
        # indefinite with E₁ 2027-12-31 and 1 month notice (date 2027-11-30).
        ({"minimum_term": 12, "notice_period": months(1)}, "2027-06-01", "2027-12-31"),
        ({"minimum_term": 12, "notice_period": months(1)}, "2027-11-30", "2027-12-31"),
        ({"minimum_term": 12, "notice_period": months(1)}, "2027-12-01", "2028-01-01"),
        (
            {
                "minimum_term": 12,
                "notice_period": months(1),
                "renewal_notice": months(3),
            },
            "2027-12-01",
            "2028-03-01",
        ),
        ({}, "2027-01-31", "2027-02-28"),
        ({"renewal_notice": weeks(2)}, "2027-01-31", "2027-02-14"),
        # fixed: E₁ 2028-12-31 by 2028-09-30, then E₂ 2029-12-31.
        (
            {
                "renewal": c.RENEWAL_FIXED,
                "minimum_term": 24,
                "renewal_months": 12,
                "notice_period": months(3),
            },
            "2028-09-30",
            "2028-12-31",
        ),
        (
            {
                "renewal": c.RENEWAL_FIXED,
                "minimum_term": 24,
                "renewal_months": 12,
                "notice_period": months(3),
            },
            "2028-10-01",
            "2029-12-31",
        ),
    ],
)
def test_next_possible_end(kwargs: dict, today: str, expected: str) -> None:
    """IFC-01 `next_possible_end`."""
    assert next_possible_end(contract(**kwargs), d(today)) == d(expected)


def test_renewal_notice_default() -> None:
    """`renewal_notice` defaults to 1 month (DAT-06)."""
    default = renewal_notice(contract())
    assert (default.number, default.unit) == (1, c.UNIT_MONTHS)
    assert renewal_notice(contract(renewal_notice=weeks(2))) == weeks(2)


# --- T-CAL-05: unit price over a chain (CAL-04, DAT-08) -------------------------------


def chain():
    """Two contracts with a gap, a price change and an inactive period."""
    first = contract(
        "electricity_1",
        end="2027-06-30",
        periods=[
            period("2027-01-01", comp(net="0.30")),
            period("2027-04-01", comp(net="0.32"), comp(net="0.08")),
            period("2027-08-01", comp(net="9")),
        ],
    )
    second = contract(
        "electricity_2",
        "2027-07-15",
        periods=[period("2027-07-15", comp(net="0.28"), valid_to="2027-12-31")],
    )
    return (
        service(c.CATEGORY_ELECTRICITY, first, second, taxes=UNTAXED_TAX),
        first,
        second,
    )


UNTAXED_TAX = (("2000-01-01", "0"),)


@pytest.mark.parametrize(
    ("day", "expected", "key"),
    [
        ("2026-12-31", None, None),
        ("2027-01-01", F(30, 100), "electricity_1"),
        ("2027-03-31", F(30, 100), "electricity_1"),
        # Several unit prices are summed (D-17).
        ("2027-04-01", F(40, 100), "electricity_1"),
        ("2027-06-30", F(40, 100), "electricity_1"),
        ("2027-07-01", None, None),
        ("2027-07-14", None, None),
        ("2027-07-15", F(28, 100), "electricity_2"),
        # The period after the first contract's end is inactive.
        ("2027-08-01", F(28, 100), "electricity_2"),
        ("2027-12-31", F(28, 100), "electricity_2"),
        # After an explicit valid_to there is no period.
        ("2028-01-01", None, None),
    ],
)
def test_unit_price_over_chain(day: str, expected: F | None, key: str | None) -> None:
    """Contract in force, active period, summed unit prices; None in gaps."""
    svc, _first, _second = chain()
    price = unit_price_on(svc, d(day))
    if expected is None:
        assert price is None
    else:
        assert price is not None
        assert price.gross == expected
        assert price.contract_key == key
        assert price.tax_rate == Decimal(0)


def test_contract_and_period_lookups() -> None:
    """Contract in force, spans and inactive periods."""
    svc, first, second = chain()
    assert contract_on(svc, d("2027-06-30")) is first
    assert contract_on(svc, d("2027-07-01")) is None
    assert contract_on(svc, d("2027-07-15")) is second
    spans = period_spans(first)
    assert [(s.first, s.last, s.active) for s in spans] == [
        (d("2027-01-01"), d("2027-03-31"), True),
        (d("2027-04-01"), d("2027-06-30"), True),
        (d("2027-08-01"), d("2027-06-30"), False),
    ]
    assert not spans[2].covers(d("2027-08-01"))
    assert not is_period_active(first, first.price_periods[2])
    assert active_period(first, d("2027-05-01")) is first.price_periods[1]
    assert active_period(first, d("2027-08-01")) is None
    open_contract = contract()
    assert period_spans(open_contract)[0].last is None
    assert period_spans(open_contract)[0].covers(d("2099-12-31"))


def test_switch_day_without_gap() -> None:
    """The price changes from one contract to the next on the switch day."""
    first = contract(
        "electricity_1",
        end="2027-06-30",
        periods=[period("2027-01-01", comp(net="0.30"))],
    )
    second = contract(
        "electricity_2", "2027-07-01", periods=[period("2027-07-01", comp(net="0.20"))]
    )
    svc = service(c.CATEGORY_ELECTRICITY, first, second, taxes=UNTAXED_TAX)
    assert unit_price_on(svc, d("2027-06-30")).gross == F(3, 10)
    assert unit_price_on(svc, d("2027-07-01")).gross == F(2, 10)


def test_period_without_unit_price_has_no_price() -> None:
    """A period with fixed components only gives no unit price."""
    item = contract(periods=[period("2027-01-01", comp(c.KIND_BASE_FEE, "10"))])
    assert unit_price_on(service(c.CATEGORY_ELECTRICITY, item), d("2027-01-01")) is None


# --- Fixed costs and the cumulative series (CAL-07, ENE-02) ---------------------------


def cost_chain():
    """January per day 1, gap, from 2027-02-15 per day 2 plus a unit price."""
    first = contract(
        "electricity_1",
        end="2027-01-31",
        periods=[period("2027-01-01", comp(c.KIND_BASE_FEE, "1", c.BASIS_PER_DAY))],
    )
    second = contract(
        "electricity_2",
        "2027-02-15",
        periods=[
            period(
                "2027-02-15",
                comp(net="0.3"),
                comp(c.KIND_BASE_FEE, "2", c.BASIS_PER_DAY),
            )
        ],
    )
    return service(c.CATEGORY_ELECTRICITY, first, second, taxes=UNTAXED_TAX)


def test_fixed_cost_series_from_first_start() -> None:
    """One entry per day from the first start; gaps add nothing."""
    svc = cost_chain()
    rows = list(fixed_cost_series(svc, d("2027-02-20")))
    assert len(rows) == 31 + 14 + 6
    assert rows[0].day == d("2027-01-01") and rows[0].cumulative == 1
    assert rows[30].cumulative == 31
    gap = [r for r in rows if d("2027-02-01") <= r.day <= d("2027-02-14")]
    assert all(r.cost == 0 and r.cumulative == 31 for r in gap)
    assert rows[-1].day == d("2027-02-20")
    assert rows[-1].cumulative == 31 + 12
    assert cumulative_fixed_costs(svc, d("2027-02-20")) == 43
    assert first_contract_start(svc) == d("2027-01-01")
    assert has_fixed_components(svc)


def test_fixed_cost_series_since() -> None:
    """With `since` only later days are yielded, still cumulated from the start."""
    rows = list(fixed_cost_series(cost_chain(), d("2027-02-20"), d("2027-02-15")))
    assert [r.day for r in rows][0] == d("2027-02-15")
    assert len(rows) == 6
    assert rows[0].cumulative == 33


def test_fixed_cost_series_matches_daily_sum_over_years() -> None:
    """The series equals the sum of daily costs over a leap year boundary."""
    svc = fixed_service(
        comp(c.KIND_BASE_FEE, "120", c.BASIS_PER_YEAR),
        comp(c.KIND_METERING, "10", c.BASIS_PER_MONTH),
        start="2027-03-15",
        taxes=VAT_CHANGES,
    )
    rows = list(fixed_cost_series(svc, d("2028-12-31")))
    assert rows[-1].cumulative == total(svc, "2027-03-15", "2028-12-31")
    # 2028 alone: 120 + 12 × 10, gross at 19 %.
    assert total(svc, "2028-01-01", "2028-12-31") == F(240 * 119, 100)


def test_empty_service_has_no_series() -> None:
    """No contract: no start, no rows, no fixed components."""
    svc = service(c.CATEGORY_ELECTRICITY)
    assert first_contract_start(svc) is None
    assert list(fixed_cost_series(svc, d("2027-01-01"))) == []
    assert cumulative_fixed_costs(svc, d("2027-01-01")) == 0
    assert not has_fixed_components(svc)
    assert fixed_cost_on(svc, d("2027-01-01")) == 0
    late = cost_chain()
    assert list(fixed_cost_series(late, d("2026-12-31"))) == []


def test_inactive_period_counts_for_nothing() -> None:
    """Fixed costs of an inactive period are not counted (D-19)."""
    item = contract(
        "electricity_1",
        end="2027-01-31",
        periods=[
            period("2027-01-01", comp()),
            period("2027-03-01", comp(c.KIND_BASE_FEE, "5", c.BASIS_PER_DAY)),
        ],
    )
    svc = service(c.CATEGORY_ELECTRICITY, item, taxes=UNTAXED_TAX)
    assert not has_fixed_components(svc)
    assert cumulative_fixed_costs(svc, d("2027-03-31")) == 0
    assert fixed_cost_on(svc, d("2027-03-01")) == 0
