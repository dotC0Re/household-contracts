"""Annual cost change and compute_costs (T-CAL-07, T-CAL-08, T-IFC-09, T-SEC-04).

CAL-10, DLN-08, CAL-11, IFC-09, IFC-10, SEC-06. Meters are synthetic external
statistics; every expected amount is computed by hand. Local time is UTC.
"""

from __future__ import annotations

import json
import logging
from fractions import Fraction
from typing import Any

import probatio
import pytest
from freezegun.api import FrozenDateTimeFactory
from homeassistant.auth.models import User
from homeassistant.core import Context, HomeAssistant
from homeassistant.exceptions import ServiceValidationError
from pytest_homeassistant.components.diagnostics import (
    get_diagnostics_for_config_entry,
)
from pytest_homeassistant.typing import ClientSessionGenerator

from custom_components.household_contracts.const import DOMAIN

from .household import capture, contract, fee, period, record, setup_household, uid
from .meters import (
    POWER_METER,
    add_meter,
    meter_subentry,
    utc,
)
from .test_store import service_id

pytestmark = pytest.mark.usefixtures("recorder_mock")

SPECIAL = "electricity_1.special_cancel_by.00000003"
SPECIAL_INSURANCE = "insurance_1.special_cancel_by.00000004"
ATTRIBUTE = "sensor.household_contracts_open_deadlines"


@pytest.fixture(autouse=True)
async def utc_zone(
    recorder_mock: Any, hass: HomeAssistant, freezer: FrozenDateTimeFactory
) -> None:
    """UTC as time zone, noon of 2027-06-15."""
    await hass.config.async_set_time_zone("UTC")
    freezer.move_to("2027-06-15T12:00:00+00:00")


def comp(kind: str, net: str, basis: str, *, taxed: bool = True) -> dict[str, Any]:
    """A component record."""
    return {"kind": kind, "net": net, "basis": basis, "taxed": taxed}


def unit_price(net: str, *, taxed: bool = True) -> dict[str, Any]:
    """A unit price component."""
    return comp("unit_price", net, "per_unit", taxed=taxed)


# --- T-CAL-07: annual cost change (CAL-10, DLN-08) ------------------------------------


def notice_contract() -> dict[str, Any]:
    """Electricity with a price increase effective 2027-07-01.

    Old: 0.2500 per kWh and 120.00 per year; new: 0.3000 and 144.00. The tax
    rate changes from 19 % to 7 % on the same day.
    """
    return contract(
        1,
        "electricity_1",
        "2026-01-01",
        period(1, "2026-01-01", unit_price("0.2500"), fee("120.00", "per_year")),
        period(2, "2027-07-01", unit_price("0.3000"), fee("144.00", "per_year")),
        notices=[
            {
                "notice_id": uid(1, 3),
                "received": "2027-06-01",
                "effective": "2027-07-01",
                "kind": "increase",
            }
        ],
    )


TAXES = (("2000-01-01", "19"), ("2027-07-01", "7"))


def insurance() -> tuple[Any, dict[str, Any]]:
    """An insurance without meter: 240.00 a year, 300.00 from 2027-07-01."""
    rec = record(
        contract(
            2,
            "insurance_1",
            "2026-01-01",
            period(3, "2026-01-01", fee("240.00", "per_year")),
            period(4, "2027-07-01", fee("300.00", "per_year")),
            notices=[
                {
                    "notice_id": uid(1, 4),
                    "received": "2027-06-10",
                    "effective": "2027-07-01",
                    "kind": "increase",
                }
            ],
        ),
        taxes=(("2000-01-01", "0"),),
    )
    return meter_subentry(2, "Synthetic insurance", "insurance", None), rec


def shown(hass: HomeAssistant) -> dict[str, dict[str, Any]]:
    """The records of the open-deadlines attribute by key."""
    state = hass.states.get(ATTRIBUTE)
    assert state is not None
    return {r["key"]: r for r in state.attributes["deadlines"]}


async def add_year_meter(hass: HomeAssistant) -> None:
    """3050 kWh in the window 2026-06-15 to 2027-06-14, 100 kWh more today."""
    await add_meter(
        hass,
        POWER_METER,
        [
            (utc("2026-06-01T00:00"), 100.0),
            (utc("2026-06-15T00:00"), 150.0),
            (utc("2027-06-14T23:00"), 3150.0),
            (utc("2027-06-15T05:00"), 3250.0),
        ],
    )


def expected_change(consumption: int) -> float:
    """Δ with the tax rate of `effective` (7 %) on both sides."""
    unit = (Fraction("0.30") - Fraction("0.25")) * Fraction("1.07")
    fixed = (Fraction(144) - Fraction(120)) * Fraction("1.07")
    return float(unit * consumption + fixed)


async def test_cost_change_with_meter_data(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """Δ in the attribute and the action response, never in events."""
    await add_year_meter(hass)
    events = capture(hass)
    await setup_household(
        hass,
        hass_storage,
        (meter_subentry(1), record(notice_contract(), taxes=TAXES)),
        insurance(),
    )
    records = shown(hass)
    assert records[SPECIAL]["annual_cost_change"] == expected_change(3050)
    # The insurance has no unit prices: its fixed part is complete.
    assert records[SPECIAL_INSURANCE]["annual_cost_change"] == 60.0
    # Other kinds carry no Δ.
    assert all(
        "annual_cost_change" not in r
        for key, r in records.items()
        if ".special_cancel_by." not in key
    )

    response = await hass.services.async_call(
        DOMAIN,
        "complete_deadline",
        {"key": SPECIAL, "decision": "keep"},
        blocking=True,
        return_response=True,
    )
    assert response["deadline"]["annual_cost_change"] == expected_change(3050)
    await hass.async_block_till_done()
    assert events
    for event in events:
        assert "annual_cost_change" not in json.dumps(event.data)


@pytest.mark.parametrize(
    ("late_meter", "meter"),
    [(True, POWER_METER), (False, None)],
    ids=["meter_starts_too_late", "no_meter"],
)
async def test_cost_change_not_available(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    late_meter: bool,
    meter: str | None,
) -> None:
    """A unit-price category needs a meter covering the window."""
    if late_meter:
        # The first row lies after 2026-06-15, the first day of the window.
        await add_meter(
            hass,
            POWER_METER,
            [(utc("2026-07-01T00:00"), 100.0), (utc("2027-06-14T23:00"), 3100.0)],
        )
    await setup_household(
        hass,
        hass_storage,
        (meter_subentry(1, meter=meter), record(notice_contract(), taxes=TAXES)),
    )
    assert SPECIAL in shown(hass)
    assert "annual_cost_change" not in shown(hass)[SPECIAL]


async def test_cost_change_without_old_period(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """Without a new period starting on `effective` there is no Δ."""
    await add_year_meter(hass)
    rec = notice_contract()
    del rec["price_periods"][1]
    await setup_household(hass, hass_storage, (meter_subentry(1), record(rec)))
    assert "annual_cost_change" not in shown(hass)[SPECIAL]


async def test_cost_change_follows_the_daily_tick(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    freezer: FrozenDateTimeFactory,
) -> None:
    """The window moves with the day; the record is updated at midnight."""
    await add_year_meter(hass)
    await setup_household(
        hass, hass_storage, (meter_subentry(1), record(notice_contract(), taxes=TAXES))
    )
    freezer.move_to("2027-06-16T00:00:01+00:00")
    await hass.config_entries.async_entries(DOMAIN)[0].runtime_data.async_recompute()
    # 2027-06-15 05:00 (+100 kWh) is now in the window; 2026-06-15 (+50) is not.
    assert shown(hass)[SPECIAL]["annual_cost_change"] == expected_change(3100)


# --- T-CAL-08: compute_costs (CAL-11, IFC-10) -----------------------------------------


def switch_record() -> dict[str, Any]:
    """Contract A to 2027-01-31, then B; 10 % tax, 20 % from 2027-02-10.

    A: 0.20 per kWh, 1.00 a day. B: 0.30 per kWh, 2.00 a day, metering 0.50 a
    day untaxed, a bonus of 10.00 received on 2027-02-08 and one of 25.00
    expected on 2027-02-10.
    """
    return record(
        contract(
            1,
            "electricity_1",
            "2027-01-01",
            period(
                1, "2027-01-01", unit_price("0.20"), comp("base_fee", "1.00", "per_day")
            ),
            renewal="none",
            end="2027-01-31",
        ),
        contract(
            2,
            "electricity_2",
            "2027-02-01",
            period(
                2,
                "2027-02-01",
                unit_price("0.30"),
                comp("base_fee", "2.00", "per_day"),
                comp("metering", "0.50", "per_day", taxed=False),
            ),
            bonuses=[
                {
                    "bonus_id": uid(1, 5),
                    "label": "Synthetic welcome bonus",
                    "amount": "10.00",
                    "expected": "2027-02-05",
                    "received": "2027-02-08",
                },
                {
                    "bonus_id": uid(2, 5),
                    "label": "Synthetic loyalty bonus",
                    "amount": "25.00",
                    "expected": "2027-02-10",
                },
            ],
        ),
        taxes=(("2000-01-01", "10"), ("2027-02-10", "20")),
    )


async def add_daily_meter(hass: HomeAssistant) -> None:
    """1 kWh at noon of each day from 2027-01-30 to 2027-02-11 but 2027-02-03."""
    rows = [(utc("2027-01-29T12:00"), 0.0)]
    total = 0.0
    for day in range(13):
        start = utc("2027-01-30T12:00") + day * (utc("2027-01-02") - utc("2027-01-01"))
        if start.date().isoformat() == "2027-02-03":
            continue
        total += 1.0
        rows.append((start, total))
    await add_meter(hass, POWER_METER, rows)


async def compute(hass: HomeAssistant, **data: Any) -> dict[str, Any]:
    """Call `compute_costs`."""
    context = data.pop("context", None)
    return await hass.services.async_call(
        DOMAIN,
        "compute_costs",
        {"service": service_id(1), **data},
        blocking=True,
        return_response=True,
        context=context,
    )


async def test_costs_over_a_switch_and_a_tax_change(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """Range totals, tax split, segments and bonuses as computed by hand."""
    await add_daily_meter(hass)
    await setup_household(hass, hass_storage, (meter_subentry(1), switch_record()))
    result = await compute(hass, start="2027-01-30", end="2027-02-11")

    assert {
        k: result[k] for k in ("interface_version", "service_id", "start", "end")
    } == {
        "interface_version": 1,
        "service_id": service_id(1),
        "start": "2027-01-30",
        "end": "2027-02-11",
    }
    assert (result["currency"], result["unit"]) == ("CHF", "kWh")
    assert (result["days"], result["days_without_price"]) == (13, 0)
    assert result["days_without_meter"] == 1
    assert result["consumption"] == 12.0
    assert "scale" not in result
    assert result["consumption_costs"] == {"net": 3.4, "gross": 3.8}
    assert result["fixed_costs"] == {
        "base_fee": {"net": 24.0, "gross": 26.8},
        "metering": {"net": 5.5, "gross": 5.5},
    }
    assert result["tax"] == [
        {"rate": 0.0, "net": 5.5, "tax": 0.0},
        {"rate": 10.0, "net": 22.8, "tax": 2.28},
        {"rate": 20.0, "net": 4.6, "tax": 0.92},
    ]
    assert result["total"] == {"net": 32.9, "tax": 3.2, "gross": 36.1}
    assert result["bonuses_received"] == [
        {
            "bonus_id": uid(1, 5),
            "label": "Synthetic welcome bonus",
            "amount": 10.0,
            "received": "2027-02-08",
        }
    ]
    assert result["bonuses_pending"] == [
        {
            "bonus_id": uid(2, 5),
            "label": "Synthetic loyalty bonus",
            "amount": 25.0,
            "expected": "2027-02-10",
        }
    ]
    assert result["total_after_bonuses"] == 26.1

    first, second = result["contracts"]
    assert first == {
        "contract_key": "electricity_1",
        "from": "2027-01-30",
        "to": "2027-01-31",
        "days": 2,
        "days_without_price": 0,
        "days_without_meter": 0,
        "consumption": 2.0,
        "consumption_costs": {"net": 0.4, "gross": 0.44},
        "fixed_costs": {"base_fee": {"net": 2.0, "gross": 2.2}},
        "tax": [{"rate": 10.0, "net": 2.4, "tax": 0.24}],
        "total": {"net": 2.4, "tax": 0.24, "gross": 2.64},
        "bonuses_received": [],
        "bonuses_pending": [],
        "total_after_bonuses": 2.64,
    }
    assert (second["contract_key"], second["from"], second["to"]) == (
        "electricity_2",
        "2027-02-01",
        "2027-02-11",
    )
    assert (second["days"], second["days_without_meter"]) == (11, 1)
    assert second["total"] == {"net": 30.5, "tax": 2.96, "gross": 33.46}
    assert second["total_after_bonuses"] == 23.46
    assert len(second["bonuses_received"]) == len(second["bonuses_pending"]) == 1


async def test_billed_consumption_is_scaled(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """A given consumption scales each day's consumption (CAL-11)."""
    await add_daily_meter(hass)
    await setup_household(hass, hass_storage, (meter_subentry(1), switch_record()))
    result = await compute(hass, start="2027-01-30", end="2027-02-11", consumption=24)
    assert result["scale"] == 2.0
    assert result["consumption"] == 12.0
    assert result["consumption_costs"] == {"net": 6.8, "gross": 7.6}
    assert result["total"]["gross"] == 39.9

    # Without consumption in the range the scaling is refused.
    with pytest.raises(ServiceValidationError) as err:
        await compute(hass, start="2027-03-01", end="2027-03-02", consumption=5)
    assert err.value.translation_key == "scale_not_possible"


async def test_costs_without_meter(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """Without a meter consumption is null; fixed costs are still computed."""
    rec = record(
        contract(
            1,
            "water_1",
            "2027-01-01",
            period(
                1, "2027-01-01", unit_price("2.00"), comp("base_fee", "0.70", "per_day")
            ),
        ),
        taxes=(("2000-01-01", "7"),),
    )
    await setup_household(
        hass, hass_storage, (meter_subentry(1, "Synthetic water", "water", None), rec)
    )
    result = await compute(hass, start="2026-12-31", end="2027-01-09")
    assert result["unit"] == "m³"
    assert (result["days"], result["days_without_price"]) == (10, 1)
    assert "days_without_meter" not in result
    assert result["consumption"] is None
    assert result["consumption_costs"] is None
    assert result["fixed_costs"] == {"base_fee": {"net": 6.3, "gross": 6.741}}
    assert result["contracts"][0]["from"] == "2027-01-01"

    with pytest.raises(ServiceValidationError) as err:
        await compute(hass, start="2027-01-01", end="2027-01-02", consumption=3)
    assert err.value.translation_key == "consumption_without_meter"


# --- T-IFC-09: interface --------------------------------------------------------------


async def test_compute_costs_interface(
    hass: HomeAssistant, hass_storage: dict[str, Any], hass_read_only_user: User
) -> None:
    """Non-admins may compute; limits and unknown services are rejected."""
    await setup_household(
        hass, hass_storage, (meter_subentry(1, meter=None), switch_record())
    )
    context = Context(user_id=hass_read_only_user.id)
    result = await compute(hass, start="2017-01-01", end="2027-01-09", context=context)
    assert result["interface_version"] == 1
    assert result["days"] == 3660 + 1

    for data, code in (
        ({"start": "2027-01-02", "end": "2027-01-01"}, "end_before_start"),
        ({"start": "2017-01-01", "end": "2027-01-10"}, "range_too_long"),
        (
            {"service": "no-such-service", "start": "2027-01-01", "end": "2027-01-02"},
            "unknown_service",
        ),
    ):
        with pytest.raises(ServiceValidationError) as err:
            await compute(hass, **data)
        assert err.value.translation_key == code
    # The schema rejects a consumption that is not positive.
    with pytest.raises(probatio.Invalid, match="consumption"):
        await compute(hass, start="2027-01-01", end="2027-01-02", consumption=0)


# --- T-SEC-04: no amounts in diagnostics and logs -------------------------------------


async def test_no_cost_figures_in_diagnostics_or_logs(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    hass_client: ClientSessionGenerator,
    caplog: pytest.LogCaptureFixture,
) -> None:
    """Δ and compute_costs results never appear there (SEC-06)."""
    caplog.set_level(logging.DEBUG, logger="custom_components.household_contracts")
    await add_year_meter(hass)
    entry = await setup_household(
        hass,
        hass_storage,
        (meter_subentry(1), record(notice_contract(), taxes=TAXES)),
        insurance(),
    )
    result = await compute(hass, start="2027-06-01", end="2027-06-14")
    change = shown(hass)[SPECIAL]["annual_cost_change"]

    secrets = [
        str(change),
        str(result["total"]["gross"]),
        str(result["consumption"]),
    ]
    data = json.dumps(await get_diagnostics_for_config_entry(hass, hass_client, entry))
    ours = "\n".join(
        r.getMessage()
        for r in caplog.records
        if r.name.startswith("custom_components.household_contracts")
    )
    for secret in secrets:
        assert secret not in data
        assert secret not in ours
