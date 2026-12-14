"""A synthetic household for the forecast and balance interfaces."""

from __future__ import annotations

from datetime import timedelta
from typing import Any

from homeassistant.core import HomeAssistant

from custom_components.household_contracts.const import DOMAIN

from .household import contract, fee, period, record, setup_household, uid
from .meters import POWER_METER, add_meter, meter_subentry, utc
from .store import service_id

BALANCE = "sensor.synthetic_power_expected_balance"


def advance(number: int, valid_from: str, amount: str, interval: int = 1):
    """An advance payment entry (DAT-15)."""
    return {
        "advance_id": uid(number, 5),
        "valid_from": valid_from,
        "amount": amount,
        "interval_months": interval,
        "source_ref": None,
    }


def power_record(amount: str = "22.00") -> dict[str, Any]:
    """Electricity from 2026-01-01, calendar-year billing, monthly advances."""
    return record(
        contract(
            1,
            "electricity_1",
            "2026-01-01",
            period(
                1,
                "2026-01-01",
                {"kind": "unit_price", "net": "0.2500", "basis": "per_unit"},
                fee("36.50", "per_year"),
            ),
            billing_first_end="2026-12-31",
            advances=[advance(1, "2026-01-01", amount)],
        )
    )


def insurance() -> tuple[Any, dict[str, Any]]:
    """An insurance without billing data."""
    rec = record(
        contract(
            2,
            "insurance_1",
            "2026-01-01",
            period(2, "2026-01-01", fee("120.00", "per_year")),
        ),
        taxes=(("2000-01-01", "0"),),
    )
    return meter_subentry(2, "Synthetic insurance", "insurance", None), rec


async def add_daily_meter(hass: HomeAssistant) -> None:
    """2 kWh at noon of every day from 2026-01-01 to 2027-06-14."""
    rows = [(utc("2025-12-31T12:00"), 0.0)]
    moment, total = utc("2026-01-01T12:00"), 0.0
    while moment < utc("2027-06-15T00:00"):
        total += 2.0
        rows.append((moment, total))
        moment += timedelta(days=1)
    await add_meter(hass, POWER_METER, rows)


async def setup(hass: HomeAssistant, hass_storage: dict[str, Any], **kwargs: Any):
    """The household with the meter and the insurance."""
    await add_daily_meter(hass)
    return await setup_household(
        hass, hass_storage, (meter_subentry(1), power_record(**kwargs)), insurance()
    )


async def forecast(hass: HomeAssistant, **data: Any) -> dict[str, Any]:
    """Call `forecast_balance` for the power service."""
    context = data.pop("context", None)
    return await hass.services.async_call(
        DOMAIN,
        "forecast_balance",
        {"service": service_id(1), **data},
        blocking=True,
        return_response=True,
        context=context,
    )
