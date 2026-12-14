"""Projection of future costs (T-CAL-11).

CAL-13. Every expected value is computed by hand and written as an exact
fraction. All data is synthetic.
"""

from __future__ import annotations

from datetime import date, timedelta
from fractions import Fraction as F

import pytest

from custom_components.household_contracts.core import constants as c
from custom_components.household_contracts.core.errors import CalculationError
from custom_components.household_contracts.core.forecast import (
    PROJECTION_AVERAGE,
    PROJECTION_FIXED_ONLY,
    PROJECTION_PREVIOUS_YEAR,
    PROJECTION_UNAVAILABLE,
    basis_window,
    counterpart_days,
    last_priced_day,
    project,
    twelve_months_after,
)

from .builders.model import comp, contract, d, period, service

# 0.25 net per kWh and 36.50 net per year (0.10 a day in 365-day years),
# 19 % tax: 0.2975 gross per kWh and 0.119 gross a day.
PRICE = F("0.2975")
FEE = F("0.119")
UNTAXED = (("2000-01-01", "0"),)


def fee(net: str = "36.50") -> object:
    """A yearly base fee."""
    return comp(c.KIND_BASE_FEE, net, c.BASIS_PER_YEAR)


def power(*periods, end: str | None = None, start: str = "2026-01-01"):
    """Electricity from 2026-01-01; one period with unit price and fee."""
    item = contract(
        "electricity_1",
        start,
        end=end,
        periods=list(periods) or [period(start, comp(net="0.25"), fee())],
    )
    return service(c.CATEGORY_ELECTRICITY, item)


def daily(first: str, last: str, value=None) -> dict[date, F]:
    """Meter days from `first` through `last`: `value`, else the day of month."""
    days, day, end = {}, d(first), d(last)
    while day <= end:
        days[day] = F(day.day) if value is None else F(value)
        day += timedelta(days=1)
    return days


# --- Counterparts ---------------------------------------------------------------------


def test_counterpart_is_the_same_day_one_year_earlier() -> None:
    """The same calendar day of the latest year before `as_of`."""
    assert counterpart_days(d("2027-06-15"), d("2027-06-15")) == (d("2026-06-15"),)
    # More than a year ahead: as many years back as needed.
    assert counterpart_days(d("2028-07-01"), d("2027-06-15")) == (d("2026-07-01"),)
    assert counterpart_days(d("2027-06-14"), d("2026-06-15")) == (d("2026-06-14"),)


def test_counterpart_of_29_february() -> None:
    """28 February and 1 March without a 29 February in that year."""
    assert counterpart_days(d("2028-02-29"), d("2028-02-01")) == (
        d("2027-02-28"),
        d("2027-03-01"),
    )
    # Four years back the leap day exists.
    assert counterpart_days(d("2032-02-29"), d("2028-03-01")) == (d("2028-02-29"),)


def test_basis_window() -> None:
    """At most 366 days back, never `as_of` itself."""
    assert basis_window(d("2027-06-15")) == (d("2026-06-14"), d("2027-06-14"))


def test_twelve_months_after() -> None:
    """The 12 months after a period end."""
    assert twelve_months_after(d("2027-12-31")) == (d("2028-01-01"), d("2028-12-31"))
    assert twelve_months_after(d("2027-03-14")) == (d("2027-03-15"), d("2028-03-14"))


# --- Previous year --------------------------------------------------------------------


def test_previous_year_projection() -> None:
    """Each future day gets the consumption of its counterpart."""
    svc = power()
    meter = daily("2026-06-01", "2027-06-14")
    result = project(svc, d("2027-06-15"), d("2027-06-17"), meter, d("2027-06-15"))
    assert result.projection == PROJECTION_PREVIOUS_YEAR
    assert dict(result.basis_days) == {"previous_year": 3, "average": 0}
    assert [x.consumption for x in result.days] == [F(15), F(16), F(17)]
    assert not result.assumed_prices
    assert result.consumption == F(48)
    assert result.fixed_costs == 3 * FEE
    assert result.consumption_costs == 48 * PRICE
    assert result.costs == 3 * FEE + 48 * PRICE
    assert result.available


def test_29_february_is_the_mean_of_its_neighbours() -> None:
    """(28 + 1) / 2 for 2028-02-29; 2028 has 366 days for the fee."""
    svc = power()
    meter = daily("2027-02-01", "2027-03-31")
    result = project(svc, d("2028-02-28"), d("2028-03-01"), meter, d("2028-02-01"))
    assert [x.consumption for x in result.days] == [F(28), F(29, 2), F(1)]
    assert result.projection == PROJECTION_PREVIOUS_YEAR
    assert result.fixed_costs == 3 * F("36.50") / 366 * F("1.19")


def test_only_data_before_as_of_is_used() -> None:
    """A backtest: meter days on or after `as_of` are ignored."""
    svc = power()
    meter = daily("2025-06-01", "2027-06-30", value=2)
    meter[d("2026-06-20")] = F(7)
    meter[d("2027-06-20")] = F(99)
    result = project(svc, d("2027-06-20"), d("2027-06-20"), meter, d("2026-06-20"))
    # 2026-06-20 is not before `as_of`: two years back.
    assert result.days[0].consumption == F(2)
    result = project(svc, d("2027-06-20"), d("2027-06-20"), meter, d("2027-06-01"))
    assert result.days[0].consumption == F(7)


# --- Fallback average -----------------------------------------------------------------


def test_fallback_average() -> None:
    """Without counterparts: the mean of the meter days among the last 365."""
    svc = power()
    meter = daily("2027-05-01", "2027-06-14")  # 45 days, none a counterpart
    total = sum(meter.values(), F(0))
    result = project(svc, d("2027-06-15"), d("2027-06-16"), meter, d("2027-06-15"))
    assert result.projection == PROJECTION_AVERAGE
    assert dict(result.basis_days) == {"previous_year": 0, "average": 2}
    assert [x.consumption for x in result.days] == [total / 45] * 2
    assert result.consumption_costs == 2 * total / 45 * PRICE


def test_mixed_sources_report_the_average() -> None:
    """Days with and without a counterpart: both counted, `average` reported."""
    svc = power()
    meter = daily("2026-06-15", "2026-06-15", value=5) | daily(
        "2027-05-01", "2027-06-14", value=1
    )
    result = project(svc, d("2027-06-15"), d("2027-06-16"), meter, d("2027-06-15"))
    assert result.projection == PROJECTION_AVERAGE
    assert dict(result.basis_days) == {"previous_year": 1, "average": 1}
    # The average counts the counterpart, too: (5 + 45) / 46.
    assert [x.consumption for x in result.days] == [F(5), F(50, 46)]


def test_average_window_is_365_days() -> None:
    """Days older than 365 before `as_of` do not count."""
    svc = power()
    old = daily("2026-01-01", "2026-03-31", value=100)
    recent = daily("2027-05-16", "2027-06-14", value=3)  # exactly 30 days
    result = project(
        svc, d("2027-07-01"), d("2027-07-01"), old | recent, d("2027-06-15")
    )
    assert result.projection == PROJECTION_AVERAGE
    assert result.days[0].consumption == F(3)


def test_fewer_than_30_days_is_unavailable() -> None:
    """29 days: no projection; the days keep their fixed costs only."""
    svc = power()
    meter = daily("2027-05-17", "2027-06-14", value=3)  # 29 days
    result = project(svc, d("2027-06-20"), d("2027-06-21"), meter, d("2027-06-15"))
    assert result.projection == PROJECTION_UNAVAILABLE
    assert not result.available
    assert dict(result.basis_days) == {"previous_year": 0, "average": 0}
    assert result.consumption is None
    assert all(x.consumption is None and x.source is None for x in result.days)
    assert result.costs == result.fixed_costs == 2 * FEE


def test_unavailable_when_some_days_have_no_source() -> None:
    """A counterpart for one day does not make the others projectable."""
    svc = power()
    meter = daily("2026-06-20", "2026-06-20", value=4)
    result = project(svc, d("2027-06-20"), d("2027-06-21"), meter, d("2027-06-15"))
    assert result.projection == PROJECTION_UNAVAILABLE
    assert result.costs == 2 * FEE


# --- Without meter --------------------------------------------------------------------


def test_no_meter_is_fixed_only() -> None:
    """Unit price category without meter: fixed costs only."""
    svc = power()
    result = project(svc, d("2027-06-15"), d("2027-06-24"), None, d("2027-06-15"))
    assert result.projection == PROJECTION_FIXED_ONLY
    assert result.consumption is None
    assert result.costs == 10 * FEE
    assert dict(result.basis_days) == {"previous_year": 0, "average": 0}


def test_category_without_unit_prices_is_fixed_only() -> None:
    """An insurance: exact fixed costs, a meter mapping is ignored."""
    item = contract(
        "insurance_1",
        "2026-01-01",
        periods=[period("2026-01-01", comp(c.KIND_BASE_FEE, "73.00"))],
    )
    svc = service(c.CATEGORY_INSURANCE, item, taxes=UNTAXED)
    meter = daily("2026-06-01", "2027-06-14")
    result = project(svc, d("2027-06-15"), d("2027-06-19"), meter, d("2027-06-15"))
    assert result.projection == PROJECTION_FIXED_ONLY
    assert result.costs == 5 * F("0.2")
    assert all(x.price is None for x in result.days)


# --- Prices ---------------------------------------------------------------------------


def test_future_price_period_is_used() -> None:
    """A stored future period prices its days; nothing is assumed."""
    svc = power(
        period("2026-01-01", comp(net="0.25"), fee()),
        period("2027-07-01", comp(net="0.30"), fee()),
    )
    meter = daily("2026-06-01", "2027-06-14", value=10)
    result = project(svc, d("2027-06-30"), d("2027-07-01"), meter, d("2027-06-15"))
    assert [x.price for x in result.days] == [PRICE, F("0.30") * F("1.19")]
    assert not result.assumed_prices
    assert result.consumption_costs == 10 * PRICE + 10 * F("0.357")


def test_assumed_price_after_the_last_period() -> None:
    """A closed period: later days take its price and set `assumed_prices`."""
    svc = power(period("2026-01-01", comp(net="0.25"), fee(), valid_to="2027-06-30"))
    meter = daily("2026-06-01", "2027-06-14", value=10)
    result = project(svc, d("2027-06-30"), d("2027-07-02"), meter, d("2027-06-15"))
    assert [x.price for x in result.days] == [PRICE] * 3
    assert [x.assumed_price for x in result.days] == [False, True, True]
    assert result.assumed_prices
    # No period in force: no fixed costs on the assumed days (CAL-07).
    assert result.fixed_costs == FEE
    assert result.consumption_costs == 30 * PRICE


def test_assumed_price_from_before_the_first_day() -> None:
    """The first projected day already lies after the last period."""
    svc = power(period("2026-01-01", comp(net="0.25"), fee(), valid_to="2027-05-31"))
    assert last_priced_day(svc, d("2027-06-15")) == d("2027-05-31")
    meter = daily("2026-06-01", "2027-06-14", value=1)
    result = project(svc, d("2027-06-15"), d("2027-06-15"), meter, d("2027-06-15"))
    assert result.days[0].price == PRICE
    assert result.assumed_prices


def test_assumed_price_is_not_reported_without_consumption() -> None:
    """Without a meter an assumed price prices nothing."""
    svc = power(period("2026-01-01", comp(net="0.25"), fee(), valid_to="2027-05-31"))
    result = project(svc, d("2027-06-15"), d("2027-06-15"), None, d("2027-06-15"))
    assert result.days[0].assumed_price
    assert not result.assumed_prices


def test_no_price_at_all() -> None:
    """A contract starting later without any earlier price: unpriced days."""
    svc = power(start="2027-07-01")
    meter = daily("2026-06-01", "2027-06-14", value=1)
    assert last_priced_day(svc, d("2027-06-20")) is None
    result = project(svc, d("2027-06-20"), d("2027-06-20"), meter, d("2027-06-15"))
    assert result.days[0].price is None
    assert result.costs == 0


def test_gas_in_cubic_metres() -> None:
    """The unit price per m³ includes the conversion factor (CAL-05)."""
    item = contract("gas_1", "2026-01-01", periods=[period("2026-01-01", comp())])
    svc = service(
        c.CATEGORY_GAS,
        item,
        gas_unit=c.GAS_UNIT_M3,
        conversions=(("2026-01-01", "10", "0.95"),),
    )
    meter = daily("2026-06-01", "2027-06-14", value=2)
    result = project(svc, d("2027-06-15"), d("2027-06-15"), meter, d("2027-06-15"))
    assert result.days[0].price == F("0.25") * F("1.19") * F("9.5")
    assert result.costs == 2 * F("0.25") * F("1.19") * F("9.5")


def test_projection_starts_on_or_after_as_of() -> None:
    """Past days are not projected."""
    with pytest.raises(ValueError):
        project(power(), d("2027-06-14"), d("2027-06-15"), None, d("2027-06-15"))


def test_fixed_costs_that_cannot_be_computed() -> None:
    """A taxed fee without a tax period raises (validation prevents it)."""
    periods = [period("2026-01-01", fee())]
    item = contract("electricity_1", "2026-01-01", periods=periods)
    svc = service(c.CATEGORY_ELECTRICITY, item, taxes=())
    with pytest.raises(CalculationError):
        project(svc, d("2027-06-15"), d("2027-06-15"), None, d("2027-06-15"))
