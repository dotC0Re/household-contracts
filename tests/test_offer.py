"""Offer comparison: consumption basis, costs and results (T-CAL-16, T-CAL-17).

CAL-19 to CAL-21 through `household_contracts/compare_offer` (IFC-20). Every
name, price, meter and amount is synthetic; expected amounts are computed by
hand in the docstrings and comments. Local time is UTC, today 2027-06-15.
"""

from __future__ import annotations

from collections.abc import Callable
from datetime import UTC, date, datetime, timedelta
from typing import Any

import pytest
from freezegun.api import FrozenDateTimeFactory
from homeassistant.core import HomeAssistant
from pytest_homeassistant.typing import WebSocketGenerator

from .household import contract, fee, period, record, setup_household, subentry
from .household import unit as unit_price
from .meters import POWER_METER, add_meter, meter_subentry
from .test_store import service_id
from .test_websocket import Client

pytestmark = pytest.mark.usefixtures("recorder_mock")

POWER = service_id(1)


@pytest.fixture(autouse=True)
async def utc_zone(
    recorder_mock: Any, hass: HomeAssistant, freezer: FrozenDateTimeFactory
) -> None:
    """UTC as time zone, noon of 2027-06-15."""
    await hass.config.async_set_time_zone("UTC")
    freezer.move_to("2027-06-15T12:00:00+00:00")


@pytest.fixture
async def client(hass: HomeAssistant, hass_ws_client: WebSocketGenerator) -> Client:
    """A client of an administrator."""
    return Client(await hass_ws_client(hass))


def approx(value: float) -> Any:
    """A float of an exact amount, compared to the hundred-thousandth."""
    return pytest.approx(value, abs=1e-5)


# --- Synthetic data -------------------------------------------------------------------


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


def ten_a_day(day: date) -> float:
    """10 kWh a day; 6 on 2027-02-28 and 14 on 2027-03-01 (mean 10)."""
    return {date(2027, 2, 28): 6.0, date(2027, 3, 1): 14.0}.get(day, 10.0)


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


async def power_household(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    value: Callable[[date], float | None] = ten_a_day,
    first: str = "2026-06-01",
) -> None:
    """The power service with its meter up to yesterday."""
    await add_meter(hass, POWER_METER, day_rows(first, "2027-06-14", value))
    await setup_household(hass, hass_storage, (meter_subentry(1), power_record()))


async def compare(client: Client, number: int, offer: dict, **fields: Any) -> dict:
    """A successful comparison of a valid offer."""
    result = await client.result(
        "compare_offer", service_id=service_id(number), offer=offer, **fields
    )
    assert result["valid"] is True, result
    return result


# --- T-CAL-16: consumption basis and costs --------------------------------------------


async def test_power_with_meter_and_stored_future_period(
    hass: HomeAssistant, hass_storage: dict[str, Any], client: Client
) -> None:
    """The first year 2027-08-01 to 2028-07-31 has 366 days of 10 kWh: 3660.

    29 February 2028 takes the mean of 28 February (6) and 1 March (14) 2027.
    Current: 61 days × 10 × 0.2975 = 181.475 until September, then 3050 kWh ×
    0.357 = 1088.85 at the stored period from October; fixed 12 × 11.90 =
    142.80; total 1413.125. Offer: 3660 × 0.357 = 1306.62 + 142.80 = 1449.42.
    """
    await power_household(hass, hass_storage)
    result = await compare(client, 1, power_offer())
    assert result["service_id"] == POWER
    assert result["today"] == "2027-06-15"
    assert result["currency"] == "CHF"
    assert result["unit"] == "kWh"
    assert result["start"] == "2027-08-01"
    assert result["first_year"] == {"first": "2027-08-01", "last": "2028-07-31"}
    assert result["term_months"] == 12
    assert result["horizon_months"] == 36
    assert result["basis"] == {
        "source": "previous_year",
        "consumption": approx(3660),
        # 2027-08-01 to 2030-07-31, every counterpart with meter data.
        "basis_days": {"previous_year": 1096, "average": 0},
        "scale": None,
    }
    current = result["current"]
    assert current == {
        "contract_key": "electricity_1",
        "supplier": "Supplier A",
        "tariff": None,
        "fixed": approx(142.8),
        "consumption_costs": approx(1270.325),
        "total": approx(1413.125),
        "term_total": approx(1413.125),
        "days_without_price": 0,
        "days_beyond_guarantee": 1096,
        "assumed_prices": False,
        "assumed_days": 0,
        "guarantee_until": None,
    }
    offer = result["offer"]
    assert offer == {
        "fixed": approx(142.8),
        "consumption_costs": approx(1306.62),
        "total": approx(1449.42),
        "term_total": approx(1449.42),
        "days_without_price": 0,
        "days_beyond_guarantee": 730,
        "bonuses": [
            {"label": "Synthetic welcome", "amount": 50.0, "expected": "2027-08-01"}
        ],
        "guarantee_until": "2028-07-31",
    }
    assert result["saving_per_year"] == approx(-36.295)
    assert result["bonuses_in_term"] == 50.0
    assert result["saving_over_term"] == approx(13.705)
    assert result["complete"] is True
    months = result["months"]
    assert len(months) == 36
    # August: 104.125 against 122.57 and the bonus of 50.
    assert months[0] == {
        "month": 1,
        "first": "2027-08-01",
        "last": "2027-08-31",
        "current": approx(104.125),
        "offer": approx(122.57),
        "bonuses": 50.0,
        "saving": approx(31.555),
        "cumulative": approx(31.555),
    }
    assert months[1]["saving"] == approx(-17.85)
    # February 2028: 27 days of 10, 6 on the 28th and 10 on the 29th.
    assert months[6]["first"] == "2028-02-01"
    assert months[6]["last"] == "2028-02-29"
    assert months[6]["offer"] == approx(11.9 + 286 * 0.357)
    assert months[6]["saving"] == approx(0)
    assert months[35]["last"] == "2030-07-31"
    assert months[35]["cumulative"] == approx(13.705)
    assert result["break_even"] == {"month": 1, "last": "2027-08-31"}
    assert result["advantage_ends"] is None
    # The current contract ends at the latest end before the start; the
    # renewal notice reaches 2027-07-31 (DLN-10).
    assert result["switch"] == {
        "current_end": "2027-07-31",
        "cancelled": False,
        "last_cancel_day": "2027-06-30",
        "earliest_start": "2027-07-16",
        "gap_days": 0,
        "overlap_days": 0,
        "special_cancellation": None,
        "offer_first_end": "2028-07-31",
        "offer_first_cancel_by": "2028-06-30",
    }


async def test_offer_as_follow_up_contract(
    hass: HomeAssistant, hass_storage: dict[str, Any], client: Client
) -> None:
    """`contract` is the offer in the export format without IDs (CFG-18)."""
    await power_household(hass, hass_storage)
    result = await compare(client, 1, power_offer())
    assert result["contract"] == {
        "supplier": "Synthetic Offer Power",
        "tariff": "Synthetic Green",
        "start": "2027-08-01",
        "end": None,
        "minimum_term": 12,
        "first_term_end": None,
        "notice_period": {"number": 1, "unit": "months"},
        "renewal": "indefinite",
        "renewal_notice": None,
        "renewal_months": None,
        "guarantee_type": "full",
        "guarantee_until": "2028-07-31",
        "special_preset": None,
        "special_window": None,
        "lead_days": {},
        "outcome": None,
        "source_ref": None,
        "price_periods": [
            {
                "valid_from": "2027-08-01",
                "valid_to": None,
                "components": [
                    {
                        "kind": "unit_price",
                        "net": "0.3",
                        "basis": "per_unit",
                        "taxed": True,
                        "label": None,
                        "gross": "0.357",
                        "includes_tax": True,
                    },
                    {
                        "kind": "base_fee",
                        "net": "10",
                        "basis": "per_month",
                        "taxed": True,
                        "label": None,
                        "gross": "11.9",
                        "includes_tax": True,
                    },
                ],
                "source_ref": None,
            }
        ],
        "notices": [],
        "bonuses": [
            {
                "label": "Synthetic welcome",
                "amount": "50",
                "expected": "2027-08-01",
                "received": None,
                "source_ref": None,
            }
        ],
        "advances": [],
        "billing_first_end": None,
        "billing_months": 12,
        "bills": [],
    }


async def test_typed_consumption_scales_the_meter_profile(
    hass: HomeAssistant, hass_storage: dict[str, Any], client: Client
) -> None:
    """1830 kWh typed: every day × 1830 ÷ 3660 = 0.5; offer 1830 × 0.357."""
    await power_household(hass, hass_storage)
    result = await compare(client, 1, power_offer(), consumption=1830)
    assert result["basis"] == {
        "source": "typed",
        "consumption": approx(1830),
        "basis_days": {"previous_year": 1096, "average": 0},
        "scale": 0.5,
    }
    assert result["offer"]["consumption_costs"] == approx(653.31)
    assert result["current"]["consumption_costs"] == approx(1270.325 / 2)


async def test_counterparts_without_meter_data_take_the_average(
    hass: HomeAssistant, hass_storage: dict[str, Any], client: Client
) -> None:
    """No rows 2026-08-01 to 2026-08-10: those calendar days take the
    window's average of 10 in each of the three years of the horizon."""

    def with_gap(day: date) -> float | None:
        if date(2026, 8, 1) <= day <= date(2026, 8, 10):
            return None
        return 10.0

    await power_household(hass, hass_storage, with_gap)
    result = await compare(client, 1, power_offer())
    assert result["basis"] == {
        "source": "average",
        "consumption": approx(3660),
        "basis_days": {"previous_year": 1066, "average": 30},
        "scale": None,
    }
    assert result["complete"] is True


async def test_fewer_than_30_meter_days_give_no_consumption(
    hass: HomeAssistant, hass_storage: dict[str, Any], client: Client
) -> None:
    """20 days of meter data: no counterpart and no average, `unavailable`.
    Consumption costs are compared for neither side; fixed costs only."""
    await power_household(hass, hass_storage, first="2027-05-26")
    result = await compare(client, 1, power_offer())
    assert result["basis"] == {
        "source": "unavailable",
        "consumption": None,
        "basis_days": {"previous_year": 0, "average": 0},
        "scale": None,
    }
    assert result["current"]["consumption_costs"] is None
    assert result["current"]["total"] == approx(142.8)
    assert result["offer"]["consumption_costs"] is None
    assert result["offer"]["total"] == approx(142.8)
    assert result["saving_per_year"] == approx(0)
    assert result["complete"] is False


async def test_zero_profile_cannot_be_scaled(
    hass: HomeAssistant, hass_storage: dict[str, Any], client: Client
) -> None:
    """A typed consumption on a profile whose total is not positive (a meter
    running backwards) is refused."""
    await power_household(hass, hass_storage, lambda day: -1.0)
    message = await client.call(
        "compare_offer", service_id=POWER, offer=power_offer(), consumption=1000
    )
    assert message["success"] is False
    assert message["error"]["code"] == "scale_not_possible"
    assert message["error"]["translation_key"] == "scale_not_possible"


async def test_gas_in_cubic_metres_with_a_factor_change(
    hass: HomeAssistant, hass_storage: dict[str, Any], client: Client
) -> None:
    """365 m³ typed over 2028-03-01 to 2029-02-28: 1 m³ a day.

    Factor 10 until 2028-06-30 (122 days), 11 from 2028-07-01 (243 days).
    Offer 0.1 net (0.119 gross) per kWh: 122 × 1.19 + 243 × 1.309 = 463.267.
    Current 0.08 net: 122 × 0.952 + 243 × 1.0472 = 370.6136.
    """
    gas = record(
        contract(2, "gas_1", "2026-01-01", period(2, "2026-01-01", unit_price("0.08"))),
        conversions=(("2000-01-01", "10", "1"), ("2028-07-01", "11", "1")),
    )
    await setup_household(
        hass, hass_storage, (subentry(2, "Synthetic gas", "gas", "m³"), gas)
    )
    offer = {
        "supplier": "Synthetic Offer Gas",
        "start": "2028-03-01",
        "components": [{"kind": "unit_price", "basis": "per_unit", "net": "0.1"}],
    }
    result = await compare(client, 2, offer, consumption=365)
    assert result["unit"] == "m³"
    assert result["basis"] == {
        "source": "typed",
        "consumption": approx(365),
        "basis_days": {"previous_year": 0, "average": 0},
        "scale": None,
    }
    assert result["offer"]["consumption_costs"] == approx(463.267)
    assert result["current"]["consumption_costs"] == approx(370.6136)
    assert result["saving_per_year"] == approx(370.6136 - 463.267)
    component = result["contract"]["price_periods"][0]["components"][0]
    assert component["net"] == "0.1"
    assert component["gross"] == "0.119"
    assert component["includes_tax"] is False


async def test_heat_with_and_without_a_typed_consumption(
    hass: HomeAssistant, hass_storage: dict[str, Any], client: Client
) -> None:
    """Heat has no meter: 3650 kWh typed, spread over the 366 days of the
    first year; current 3650 × 0.119, offer 3650 × 0.1309. Without a typed
    consumption only the fixed costs are compared, and the result is
    incomplete."""
    heat = record(
        contract(4, "heat_1", "2026-01-01", period(4, "2026-01-01", unit_price("0.1")))
    )
    await setup_household(
        hass, hass_storage, (subentry(4, "Synthetic heat", "heat"), heat)
    )
    offer = {
        "supplier": "Synthetic Offer Heat",
        "start": "2027-07-01",
        "components": [gross_entry("unit_price", "0.1309", "per_unit")],
    }
    result = await compare(client, 4, offer, consumption=3650)
    assert result["unit"] == "kWh"
    assert result["basis"]["source"] == "typed"
    assert result["basis"]["consumption"] == approx(3650)
    assert result["current"]["consumption_costs"] == approx(434.35)
    assert result["offer"]["consumption_costs"] == approx(477.785)
    assert result["complete"] is True

    result = await compare(client, 4, offer)
    assert result["basis"]["source"] == "fixed_only"
    assert result["basis"]["consumption"] is None
    assert result["offer"]["consumption_costs"] is None
    assert result["offer"]["total"] == 0.0
    assert result["complete"] is False


async def test_tax_change_in_the_first_year(
    hass: HomeAssistant, hass_storage: dict[str, Any], client: Client
) -> None:
    """19 % until 2027-12-31, 7 % from 2028-01-01. The offer's 35.70 gross is
    converted with the rate on its start (net 30): 6 × 35.70 + 6 × 32.10 =
    406.80. Current 25 net: 6 × 29.75 + 6 × 26.75 = 339."""
    internet = record(
        contract(6, "internet_1", "2026-01-01", period(6, "2026-01-01", fee("25"))),
        taxes=(("2000-01-01", "19"), ("2028-01-01", "7")),
    )
    await setup_household(
        hass, hass_storage, (subentry(6, "Synthetic internet", "internet"), internet)
    )
    offer = {
        "supplier": "Synthetic Offer Net",
        "start": "2027-07-01",
        "components": [gross_entry("base_fee", 35.7, "per_month")],
    }
    result = await compare(client, 6, offer)
    assert result["unit"] is None
    assert result["basis"]["source"] == "fixed_only"
    assert result["offer"]["total"] == approx(406.8)
    assert result["offer"]["consumption_costs"] is None
    assert result["current"]["total"] == approx(339)
    assert result["saving_per_year"] == approx(-67.8)
    assert result["complete"] is True
    component = result["contract"]["price_periods"][0]["components"][0]
    assert (component["net"], component["gross"]) == ("30", "35.7")


async def test_contract_with_a_known_end_is_continued(
    hass: HomeAssistant, hass_storage: dict[str, Any], client: Client
) -> None:
    """An insurance ending 2027-09-30: the offer starts 2027-10-01 by default,
    and every day of the horizon continues its last period (assumed)."""
    insurance = record(
        contract(
            7,
            "insurance_1",
            "2026-01-01",
            period(7, "2026-01-01", untaxed("base_fee", "10")),
            end="2027-09-30",
        )
    )
    await setup_household(
        hass, hass_storage, (subentry(7, "Synthetic cover", "insurance"), insurance)
    )
    offer = {
        "supplier": "Synthetic Offer Cover",
        "components": [untaxed("base_fee", "12")],
    }
    result = await compare(client, 7, offer)
    assert result["start"] == "2027-10-01"
    current = result["current"]
    assert current["assumed_prices"] is True
    # 2027-10-01 to 2030-09-30.
    assert current["assumed_days"] == 1096
    assert current["total"] == approx(120)
    assert result["offer"]["total"] == approx(144)
    assert result["saving_per_year"] == approx(-24)
    assert result["switch"] == {
        "current_end": "2027-09-30",
        "cancelled": True,
        "last_cancel_day": None,
        "earliest_start": "2027-10-01",
        "gap_days": 0,
        "overlap_days": 0,
        "special_cancellation": None,
        "offer_first_end": None,
        "offer_first_cancel_by": None,
    }
    result = await compare(client, 7, {**offer, "start": "2027-09-01"})
    assert result["switch"]["overlap_days"] == 30
    assert result["current"]["assumed_days"] == 1096 - 30


async def test_no_contract_today(
    hass: HomeAssistant, hass_storage: dict[str, Any], client: Client
) -> None:
    """Without a contract today only the offer is priced, from tomorrow."""
    await setup_household(
        hass, hass_storage, (subentry(8, "Synthetic mobile", "mobile"), record())
    )
    offer = {
        "supplier": "Synthetic Offer Mobile",
        "components": [untaxed("base_fee", "12")],
    }
    result = await compare(client, 8, offer)
    assert result["start"] == "2027-06-16"
    assert result["current"] is None
    assert result["saving_per_year"] is None
    assert result["saving_over_term"] is None
    assert result["break_even"] is None
    assert result["advantage_ends"] is None
    assert result["months"][0]["current"] is None
    assert result["months"][0]["cumulative"] is None
    assert result["switch"]["earliest_start"] == "2027-06-16"
    assert result["switch"]["current_end"] is None
    assert result["switch"]["gap_days"] is None
    assert result["complete"] is True


# --- T-CAL-17: results ----------------------------------------------------------------


def flat(number: int, *periods: dict[str, Any]) -> dict[str, Any]:
    """An insurance from 2026-01-01; 10 a month unless periods are given."""
    return record(
        contract(
            number,
            f"insurance_{number}",
            "2026-01-01",
            *(periods or (period(number, "2026-01-01", untaxed("base_fee", "10")),)),
        )
    )


def monthly_offer(amount: str, **fields: Any) -> dict[str, Any]:
    """An offer of `amount` a month from 2027-07-01."""
    return {
        "supplier": "Synthetic Offer Cover",
        "start": "2027-07-01",
        "components": [untaxed("base_fee", amount)],
        **fields,
    }


def bonus(after: int, amount: int = 30) -> list[dict[str, Any]]:
    return [{"label": "Synthetic bonus", "amount": amount, "after_months": after}]


@pytest.fixture
async def covers(hass: HomeAssistant, hass_storage: dict[str, Any]) -> None:
    """Insurance 1 at 10 a month; insurance 2 at 10 until November 2027 and
    14 from December 2027 (a stored future period)."""
    await setup_household(
        hass,
        hass_storage,
        (subentry(1, "Synthetic cover", "insurance"), flat(1)),
        (
            subentry(2, "Synthetic cover two", "insurance"),
            flat(
                2,
                period(2, "2026-01-01", untaxed("base_fee", "10")),
                period(3, "2027-12-01", untaxed("base_fee", "14")),
            ),
        ),
    )


@pytest.mark.usefixtures("covers")
async def test_dearer_offer_with_a_bonus_at_the_start(client: Client) -> None:
    """12 against 10 a month with 30 at the start: cumulative 30 − 2m, zero
    in month 15, negative from month 16 (2028-10-01 to 2028-10-31)."""
    result = await compare(client, 1, monthly_offer("12", bonuses=bonus(0)))
    assert result["term_months"] == 12
    assert result["saving_per_year"] == approx(-24)
    assert result["bonuses_in_term"] == 30.0
    assert result["saving_over_term"] == approx(6)
    cumulative = [m["cumulative"] for m in result["months"]]
    assert cumulative[:3] == [approx(28), approx(26), approx(24)]
    assert cumulative[14] == approx(0)
    assert result["break_even"] is None
    assert result["advantage_ends"] == {"month": 16, "last": "2028-10-31"}


@pytest.mark.usefixtures("covers")
async def test_bonus_after_12_months_is_outside_a_12_month_term(
    client: Client,
) -> None:
    """The bonus is expected on 2028-07-01, month 13: not in the term.
    Cumulative −24 in month 12, 4 in month 13, negative from month 16."""
    result = await compare(client, 1, monthly_offer("12", bonuses=bonus(12)))
    assert result["offer"]["bonuses"][0]["expected"] == "2028-07-01"
    assert result["bonuses_in_term"] == 0.0
    assert result["saving_over_term"] == approx(-24)
    assert result["months"][12]["bonuses"] == 30.0
    assert result["months"][12]["cumulative"] == approx(4)
    assert result["break_even"] is None
    assert result["advantage_ends"] == {"month": 16, "last": "2028-10-31"}


@pytest.mark.usefixtures("covers")
async def test_cheaper_offer_breaks_even_after_a_stored_increase(
    client: Client,
) -> None:
    """12 against 10, then 14 from December 2027: −2 a month for five months,
    +2 from month 6; cumulative −2 in month 9, 0 in month 10.
    First year 148 − 144 = 4; 24 months' term 316 − 288 = 28."""
    result = await compare(client, 2, monthly_offer("12", minimum_term=24))
    assert result["term_months"] == 24
    assert result["horizon_months"] == 36
    assert result["saving_per_year"] == approx(4)
    assert result["current"]["term_total"] == approx(316)
    assert result["offer"]["term_total"] == approx(288)
    assert result["saving_over_term"] == approx(28)
    assert result["months"][8]["cumulative"] == approx(-2)
    assert result["break_even"] == {"month": 10, "last": "2028-04-30"}
    assert result["advantage_ends"] is None


@pytest.mark.usefixtures("covers")
async def test_cheaper_offer_without_term_breaks_even_at_once(client: Client) -> None:
    """8 against 10 a month without a term: the term counts 12 months."""
    result = await compare(client, 1, monthly_offer("8", minimum_term=0))
    assert result["term_months"] == 12
    assert result["saving_per_year"] == approx(24)
    assert result["saving_over_term"] == approx(24)
    assert result["break_even"] == {"month": 1, "last": "2027-07-31"}
    assert result["advantage_ends"] is None
    assert result["switch"]["offer_first_end"] is None


@pytest.mark.usefixtures("covers")
async def test_long_term_extends_the_horizon(client: Client) -> None:
    """A 48 months' term: the horizon is 48 months, longer than PAR-17."""
    result = await compare(client, 1, monthly_offer("9", minimum_term=48))
    assert result["term_months"] == 48
    assert result["horizon_months"] == 48
    assert len(result["months"]) == 48
    assert result["months"][47]["last"] == "2031-06-30"
    assert result["saving_over_term"] == approx(48)
    assert result["switch"]["offer_first_end"] == "2031-06-30"
    assert result["switch"]["offer_first_cancel_by"] == "2031-05-31"
