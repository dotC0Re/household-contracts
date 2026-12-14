"""Balance range, consumption drift and advance warning (T-CAL-18, T-CAL-19).

CAL-22 to CAL-24 with PAR-20 to PAR-22, PAR-24 and PAR-25 on the household
of `test_balance`: 0.25 net per kWh and 36.50 net per year at 19 %, so a day
of 2 kWh costs 0.595 in consumption and 0.714 in all. Expected values are
computed by hand. All data is synthetic.
"""

from __future__ import annotations

from datetime import date, timedelta
from decimal import Decimal
from fractions import Fraction as F

from custom_components.household_contracts.core import constants as c
from custom_components.household_contracts.core.balance import (
    WarningSettings,
    consumption_drift,
    expected_balance,
)
from custom_components.household_contracts.core.forecast import (
    PROJECTION_FIXED_ONLY,
    PROJECTION_UNAVAILABLE,
)

from .builders.balance import (
    END,
    METER,
    PRICE,
    START,
    TODAY,
    Day,
    Instalment,
    feed_in,
    meter,
    monthly,
    power,
)
from .builders.model import comp, contract, d, period, service

CONSUMPTION = 2 * PRICE  # 0.595 a day
SETTINGS = WarningSettings(percent=F(10), minimum=F(50))


def days(first: str, last: str, value: F) -> dict[date, Day]:
    """`value` kWh a day, priced as the power service."""
    result, day = {}, d(first)
    while day <= d(last):
        result[day] = Day(value, value * PRICE)
        day += timedelta(days=1)
    return result


def balance(
    instalments=None,
    meter_days=METER,
    as_of: date = TODAY,
    svc=None,
    settings: WarningSettings | None = SETTINGS,
):
    """The expected balance of the period 2027."""
    return expected_balance(
        power() if svc is None else svc,
        START,
        END,
        monthly("22.00") if instalments is None else instalments,
        1,
        meter_days,
        as_of,
        settings,
    )


# --- T-CAL-18: range (CAL-22) ---------------------------------------------------------


def test_range_on_a_middle_day() -> None:
    """200 projected previous-year days: U = 200 × 0.595 × 20 % = 23.80; the
    same 2 kWh every day: drift 0."""
    result = balance()
    assert result.balance == F("3.39")
    assert result.consumption_drift == 0
    assert result.uncertainty == 200 * CONSUMPTION * F(20, 100) == F("23.8")
    assert (result.balance_low, result.balance_high) == (F("-20.41"), F("27.19"))
    attributes = result.attributes()
    assert attributes["balance_low"] == float(F("-20.41"))
    assert attributes["balance_high"] == float(F("27.19"))
    assert attributes["consumption_drift"] == 0.0


def test_range_on_the_first_and_the_last_day() -> None:
    """First day: 365 projected days, no paired day. Last day: one."""
    first = balance(as_of=START)
    assert first.consumption_drift is None
    assert first.uncertainty == 365 * CONSUMPTION * F(20, 100) == F("43.435")
    full = meter("2026-01-01", "2027-12-30", 2, PRICE)
    last = balance(meter_days=full, as_of=END)
    assert last.consumption_drift == 0
    assert last.uncertainty == CONSUMPTION * F(20, 100) == F("0.119")
    assert last.balance == F("3.39")


def test_drift_above_and_below_the_share() -> None:
    """3 kWh against 2: +50 % replaces the 20 %; 2.2 against 2: +10 % does
    not. The projected days still use the previous year's 2 kWh."""
    more = {**METER, **days("2027-01-01", "2027-06-14", F(3))}
    result = balance(meter_days=more)
    assert result.consumption_drift == 50
    assert result.uncertainty == 200 * CONSUMPTION * F(50, 100) == F("59.5")
    slightly = {**METER, **days("2027-01-01", "2027-06-14", F("2.2"))}
    result = balance(meter_days=slightly)
    assert result.consumption_drift == 10
    assert result.uncertainty == F("23.8")
    less = {**METER, **days("2027-01-01", "2027-06-14", F(1))}
    # −50 %: the absolute value counts.
    assert balance(meter_days=less).consumption_drift == -50
    assert balance(meter_days=less).uncertainty == F("59.5")


def test_average_and_mixed_projection() -> None:
    """No previous year: average, PAR-25 = 100 %. From 2026-09-01: the 78
    days to 2027-08-31 average, the 122 from 2027-09-01 previous year."""
    young = days("2027-01-01", "2027-06-14", F(2))
    result = balance(meter_days=young)
    assert result.consumption_drift is None
    assert result.uncertainty == 200 * CONSUMPTION == F("119")
    mixed = days("2026-09-01", "2027-06-14", F(2))
    result = balance(meter_days=mixed)
    assert result.consumption_drift is None
    expected = 78 * CONSUMPTION + 122 * CONSUMPTION * F(20, 100)
    assert result.uncertainty == expected == F("60.928")


def test_fixed_only_and_unavailable() -> None:
    """No range for `unavailable` and for a unit-price category without a
    meter (developer decision); U = 0 without unit prices."""
    unavailable = balance(meter_days=meter("2027-06-01", "2027-06-14", 2, PRICE))
    assert unavailable.projection.projection == PROJECTION_UNAVAILABLE
    assert unavailable.uncertainty is None
    assert unavailable.balance_low is None and unavailable.balance_high is None
    assert unavailable.warning is None
    assert unavailable.attributes()["balance_low"] is None

    no_meter = balance(meter_days=None)
    assert no_meter.projection.projection == PROJECTION_FIXED_ONLY
    assert no_meter.uncertainty is None and no_meter.consumption_drift is None

    item = contract(
        "insurance_1",
        "2026-01-01",
        periods=[period("2026-01-01", comp(c.KIND_BASE_FEE, "240"))],
    )
    insurance = service(c.CATEGORY_INSURANCE, item, taxes=(("2000-01-01", "0"),))
    result = balance(monthly("20.00"), None, svc=insurance)
    assert result.projection.projection == PROJECTION_FIXED_ONLY
    assert result.balance == 0
    assert (result.uncertainty, result.balance_low, result.balance_high) == (0, 0, 0)
    assert result.consumption_drift is None


def test_drift_rules() -> None:
    """Fewer than 30 paired days, a zero counterpart sum, no meter."""
    more = {**METER, **days("2027-01-01", "2027-06-14", F(3))}
    values = {day: m.consumption for day, m in more.items()}
    assert consumption_drift(START, d("2027-01-30"), values) is None
    assert consumption_drift(START, d("2027-01-31"), values) == 50
    zero = {
        **days("2026-01-01", "2026-12-31", F(0)),
        **days("2027-01-01", "2027-06-14", F(2)),
    }
    assert (
        consumption_drift(START, TODAY, {k: v.consumption for k, v in zero.items()})
        is None
    )
    assert consumption_drift(START, TODAY, None) is None


def test_drift_over_29_february() -> None:
    """29 February 2028 pairs with the mean of 28 February (2 kWh) and
    1 March 2027 (4 kWh). 30 paired days: 90 kWh against 28 × 2 + 3 + 4 = 63;
    (90 / 63 − 1) × 100 = 300/7 %."""
    values = {day: F(2) for day in days("2027-02-01", "2027-02-28", F(2))}
    values[d("2027-03-01")] = F(4)
    values.update({day: F(3) for day in days("2028-02-01", "2028-03-01", F(3))})
    assert consumption_drift(d("2028-02-01"), d("2028-03-02"), values) == F(300, 7)


def test_feed_in_range() -> None:
    """Revenue 0.8 a day: U = 200 × 0.8 × 20 % = 32 around −8."""
    svc = feed_in()
    produced = meter("2026-01-01", "2027-06-14", 10, F("0.08"))
    result = balance(monthly("25.00"), produced, svc=svc)
    assert result.balance == -8
    assert result.consumption_drift == 0
    assert (result.balance_low, result.balance_high) == (-40, 24)


# --- T-CAL-19: warning (CAL-24) -------------------------------------------------------


def test_threshold_from_the_percentage_and_the_minimum() -> None:
    """10 % of 1200 = 120; 10 % of 264 = 26.40 → 50; no advances → 50."""
    assert balance(monthly("100.00")).warning_threshold == 120
    assert balance().warning_threshold == 50
    assert balance([]).warning_threshold == 50
    off = balance(settings=None)
    assert (off.warning_threshold, off.warning) == (None, None)
    assert off.resolved(c.DIRECTION_SHORTFALL) and off.resolved(c.DIRECTION_SURPLUS)
    assert off.balance_low is not None
    assert off.attributes()["warning_threshold"] is None


def test_shortfall_and_surplus() -> None:
    """Wholly beyond, straddling and inside, on both sides (T = 50)."""
    # 120 − 260.61 = −140.61; high −116.81 ≤ −50.
    assert balance(monthly("10.00")).warning == c.DIRECTION_SHORTFALL
    # 200.64 − 260.61 = −59.97; high −36.17: the range straddles −50.
    straddling = balance(monthly("16.72"))
    assert straddling.balance < -50 and straddling.warning is None
    assert balance().warning is None
    # 480 − 260.61 = 219.39; T = 48 → 50; low 195.59 ≥ 50.
    surplus = balance(monthly("40.00"))
    assert surplus.warning == c.DIRECTION_SURPLUS
    assert surplus.attributes()["warning"] == "surplus"
    # 320.64 − 260.61 = 60.03; low 36.23 < 50.
    assert balance(monthly("26.72")).warning is None


def test_feed_in_warning() -> None:
    """Revenue 292 ± 32: 480 received must be paid back (shortfall); 120
    received leaves a further payment (surplus)."""
    svc = feed_in()
    produced = meter("2026-01-01", "2027-06-14", 10, F("0.08"))
    back = balance(monthly("40.00"), produced, svc=svc)
    assert (back.balance, back.warning) == (-188, c.DIRECTION_SHORTFALL)
    further = balance(monthly("10.00"), produced, svc=svc)
    assert (further.balance, further.warning) == (172, c.DIRECTION_SURPLUS)


def test_release_level() -> None:
    """Resolved at 50 % of T on the warning's side: −25 for T = 50."""
    single = [Instalment(d("2027-01-01"), Decimal("235.61"))]
    at_level = balance(single)
    assert at_level.balance == -25 and at_level.warning_threshold == 50
    assert at_level.resolved(c.DIRECTION_SHORTFALL)
    below = balance([Instalment(d("2027-01-01"), Decimal("235.60"))])
    assert not below.resolved(c.DIRECTION_SHORTFALL)
    assert balance(monthly("20.00")).resolved(c.DIRECTION_SHORTFALL)  # −20.61
    assert not balance(monthly("16.72")).resolved(c.DIRECTION_SHORTFALL)
    assert balance().resolved(c.DIRECTION_SURPLUS)  # 3.39
    assert not balance(monthly("26.72")).resolved(c.DIRECTION_SURPLUS)  # 60.03
