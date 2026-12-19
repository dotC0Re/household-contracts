"""Driving the service subentry flow."""

from __future__ import annotations

from typing import Any

from homeassistant.config_entries import SOURCE_RECONFIGURE, SOURCE_USER
from homeassistant.core import HomeAssistant
from homeassistant.data_entry_flow import FlowResultType
from pytest_homeassistant.common import MockConfigEntry

from custom_components.household_contracts.const import (
    SUBENTRY_TYPE_SERVICE,
)


async def create_service(
    hass: HomeAssistant,
    entry: MockConfigEntry,
    name: str = "Synthetic power",
    category: str = "electricity",
    gas_unit: str | None = None,
    rate: float | None = None,
) -> str:
    """Run the create flow, keeping the proposed tax rate unless `rate` is
    given; return the subentry ID."""
    result = await hass.config_entries.subentries.async_init(
        (entry.entry_id, SUBENTRY_TYPE_SERVICE), context={"source": SOURCE_USER}
    )
    result = await hass.config_entries.subentries.async_configure(
        result["flow_id"], {"name": name, "category": category}
    )
    if gas_unit is not None:
        assert result["step_id"] == "gas_unit"
        result = await hass.config_entries.subentries.async_configure(
            result["flow_id"], {"gas_unit": gas_unit}
        )
    assert result["step_id"] == "tax", result
    if rate is None:
        rate = suggested(result, "rate")
    result = await hass.config_entries.subentries.async_configure(
        result["flow_id"], {"rate": rate}
    )
    assert result["type"] is FlowResultType.CREATE_ENTRY
    await hass.async_block_till_done()
    return next(sid for sid, sub in entry.subentries.items() if sub.title == name)


class Flow:
    """Drives one reconfigure flow."""

    def __init__(self, hass: HomeAssistant, result: dict[str, Any]) -> None:
        """Keep the flow and its last result."""
        self.hass = hass
        self.result = result

    @classmethod
    async def start(
        cls, hass: HomeAssistant, entry: MockConfigEntry, subentry_id: str
    ) -> Flow:
        """Open the reconfigure flow of a service."""
        result = await hass.config_entries.subentries.async_init(
            (entry.entry_id, SUBENTRY_TYPE_SERVICE),
            context={"source": SOURCE_RECONFIGURE, "subentry_id": subentry_id},
        )
        return cls(hass, result)

    async def send(self, user_input: dict[str, Any] | None = None) -> dict[str, Any]:
        """Submit the current step."""
        self.result = await self.hass.config_entries.subentries.async_configure(
            self.result["flow_id"], user_input or {}
        )
        return self.result

    async def menu(self, option: str) -> dict[str, Any]:
        """Choose a menu option."""
        assert self.result["type"] is FlowResultType.MENU, self.result
        assert option in self.result["menu_options"], self.result["menu_options"]
        return await self.send({"next_step_id": option})

    async def pick(self, label_part: str, field: str = "item") -> dict[str, Any]:
        """Choose the item whose label contains `label_part`."""
        options = select_options(self.result, field)
        value = next(v for v, label in options.items() if label_part in label)
        return await self.send({field: value})

    @property
    def step(self) -> str:
        """Current step ID."""
        return self.result["step_id"]

    @property
    def errors(self) -> dict[str, str]:
        """Errors of the current form."""
        return self.result.get("errors") or {}


def select_options(result: dict[str, Any], field: str) -> dict[str, str]:
    """Value → label of a select field of a form."""
    for key, validator in result["data_schema"].schema.items():
        if key.schema == field:
            return {o["value"]: o["label"] for o in validator.config["options"]}
    raise AssertionError(field)


def form_fields(result: dict[str, Any]) -> set[str]:
    """Field names of a form."""
    return {key.schema for key in result["data_schema"].schema}


def suggested(result: dict[str, Any], field: str) -> Any:
    """The suggested value of a form field."""
    for key in result["data_schema"].schema:
        if key.schema == field:
            return (key.description or {}).get("suggested_value")
    raise AssertionError(field)
