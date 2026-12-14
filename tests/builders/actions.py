"""Calls of the integration's actions and what they leave open."""

from __future__ import annotations

from typing import Any

from homeassistant.core import HomeAssistant

from custom_components.household_contracts.const import DOMAIN

from .household import (
    contract,
    months,
    period,
    uid,
    unit,
)


def open_keys(hass: HomeAssistant) -> list[str]:
    """Keys of the open deadlines."""
    state = hass.states.get("sensor.household_contracts_open_deadlines")
    return [record["key"] for record in state.attributes["deadlines"]]


async def call(hass: HomeAssistant, action: str, **data: Any) -> dict[str, Any]:
    """Call an action of the integration with a response."""
    return await hass.services.async_call(
        DOMAIN, action, data, blocking=True, return_response=True
    )


CANCEL_1 = "electricity_1.cancel_by.1"


SPECIAL = "electricity_1.special_cancel_by.00000003"


GUARANTEE = "electricity_1.price_guarantee_end"


def fixed_contract(**fields: Any) -> dict[str, Any]:
    """A yearly renewing contract with a later period, a notice and a guarantee.

    E₁ = 2027-12-31, cancel_by.1 on 2027-11-30; the notice takes effect on
    2027-08-01 (special_cancel_by on 2027-07-31); guarantee until 2027-09-30.
    """
    return contract(
        1,
        "electricity_1",
        "2027-01-01",
        period(1, "2027-01-01", unit("0.2500")),
        period(2, "2028-03-01", unit("0.2800")),
        renewal="fixed",
        minimum_term=12,
        renewal_months=12,
        notice_period=months(1),
        guarantee_type="full",
        guarantee_until="2027-09-30",
        notices=[
            {
                "notice_id": uid(1, 3),
                "received": "2027-06-01",
                "effective": "2027-08-01",
                "kind": "increase",
            }
        ],
        **fields,
    )


async def complete(
    hass: HomeAssistant, key: str, decision: str, **data: Any
) -> dict[str, Any]:
    """Call `complete_deadline` and return its response."""
    context = data.pop("context", None)
    return await hass.services.async_call(
        DOMAIN,
        "complete_deadline",
        {"key": key, "decision": decision, **data},
        blocking=True,
        return_response=True,
        context=context,
    )


async def reopen(hass: HomeAssistant, key: str) -> dict[str, Any]:
    """Call `reopen_deadline` as the admin."""
    return await hass.services.async_call(
        DOMAIN, "reopen_deadline", {"key": key}, blocking=True, return_response=True
    )
