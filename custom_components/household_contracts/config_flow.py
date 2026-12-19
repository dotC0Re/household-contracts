"""Hub config flow and hub options flow, and the service subentries.

One step shows the currency of the Home Assistant configuration and creates
the hub entry "Household". A second hub is refused by Home Assistant itself,
because the manifest sets `single_config_entry`. The options hold the
default lead days per deadline kind and, from release 0.7.0, the
advance warning; from 0.10.0 they are shown in sections and stored flat, as
before. Services are subentries of type `service` with their own flow
(`flows/service_flow.py`, CFG-02, CFG-03, CFG-06).

Spec: CFG-01, ARC-01, DAT-01, CFG-23.
"""

from __future__ import annotations

from collections.abc import Mapping
from typing import Any, override

import probatio
from homeassistant.config_entries import (
    ConfigEntry,
    ConfigFlow,
    ConfigFlowResult,
    ConfigSubentryFlow,
    OptionsFlow,
)
from homeassistant.core import callback
from homeassistant.data_entry_flow import section
from homeassistant.helpers.selector import (
    BooleanSelector,
    NumberSelector,
    NumberSelectorConfig,
    NumberSelectorMode,
)

from .const import (
    CONF_ADVANCE_WARNING,
    CONF_ADVANCE_WARNING_MINIMUM,
    CONF_ADVANCE_WARNING_PERCENT,
    CONF_BILL_CHECK_DAYS_OTHER,
    CONF_CURRENCY,
    DEFAULT_ADVANCE_WARNING,
    DEFAULT_ADVANCE_WARNING_MINIMUM,
    DEFAULT_ADVANCE_WARNING_PERCENT,
    DEFAULT_BILL_CHECK_DAYS_OTHER,
    DEFAULT_LEAD_DAYS,
    DOMAIN,
    MAX_ADVANCE_WARNING_MINIMUM,
    MAX_ADVANCE_WARNING_PERCENT,
    MAX_LEAD_DAYS,
    SUBENTRY_TYPE_SERVICE,
    TITLE,
)
from .flows.service_flow import ServiceSubentryFlow

_LEAD_DAYS = probatio.All(
    NumberSelector(
        NumberSelectorConfig(
            min=0,
            max=MAX_LEAD_DAYS,
            step=1,
            unit_of_measurement="d",
            mode=NumberSelectorMode.BOX,
        )
    ),
    probatio.Coerce(int),
)


def _whole(maximum: int, unit: str | None = None) -> Any:
    """A whole number from 0 to `maximum` in a box."""
    config = NumberSelectorConfig(
        min=0, max=maximum, step=1, mode=NumberSelectorMode.BOX
    )
    if unit is not None:
        config["unit_of_measurement"] = unit
    return probatio.All(
        NumberSelector(config),
        probatio.Coerce(int),
        probatio.Range(min=0, max=maximum),
    )


# The sections of the options (CFG-23, 0.10.0); the values are stored flat.
SECTION_REMINDERS = "reminders"
SECTION_ADVANCE_WARNING = "advance_warning"
SECTION_ADVANCED = "advanced"

SECTIONS: dict[str, probatio.Schema] = {
    # PAR-01 to PAR-04, PAR-11, PAR-13, PAR-23.
    SECTION_REMINDERS: probatio.Schema(
        {
            probatio.Required(option, default=default): _LEAD_DAYS
            for option, default in DEFAULT_LEAD_DAYS.items()
        }
    ),
    # The advance warning, PAR-20 and PAR-21.
    SECTION_ADVANCE_WARNING: probatio.Schema(
        {
            probatio.Required(
                CONF_ADVANCE_WARNING, default=DEFAULT_ADVANCE_WARNING
            ): BooleanSelector(),
            probatio.Required(
                CONF_ADVANCE_WARNING_PERCENT, default=DEFAULT_ADVANCE_WARNING_PERCENT
            ): _whole(MAX_ADVANCE_WARNING_PERCENT, "%"),
            probatio.Required(
                CONF_ADVANCE_WARNING_MINIMUM, default=DEFAULT_ADVANCE_WARNING_MINIMUM
            ): _whole(MAX_ADVANCE_WARNING_MINIMUM),
        }
    ),
    # PAR-14.
    SECTION_ADVANCED: probatio.Schema(
        {
            probatio.Required(
                CONF_BILL_CHECK_DAYS_OTHER, default=DEFAULT_BILL_CHECK_DAYS_OTHER
            ): _LEAD_DAYS,
        }
    ),
}

OPTIONS_SCHEMA = probatio.Schema(
    {
        probatio.Required(name, default={}): section(
            schema, {"collapsed": name == SECTION_ADVANCED}
        )
        for name, schema in SECTIONS.items()
    }
)


def flat_options(user_input: Mapping[str, Any]) -> dict[str, Any]:
    """The options as stored: the values of every section side by side."""
    return {
        key: value
        for name in SECTIONS
        for key, value in dict(user_input.get(name) or {}).items()
    }


def sectioned_options(options: Mapping[str, Any]) -> dict[str, dict[str, Any]]:
    """The stored options as the sections show them."""
    return {
        name: {
            str(marker.schema): options[marker.schema]
            for marker in schema.schema
            if marker.schema in options
        }
        for name, schema in SECTIONS.items()
    }


class HouseholdContractsConfigFlow(ConfigFlow, domain=DOMAIN):
    """Create the hub entry."""

    VERSION = 1
    MINOR_VERSION = 1

    @staticmethod
    @callback
    @override
    def async_get_options_flow(config_entry: ConfigEntry) -> OptionsFlow:
        """The options of the hub."""
        return HouseholdContractsOptionsFlow()

    @classmethod
    @callback
    @override
    def async_get_supported_subentry_types(
        cls, config_entry: ConfigEntry
    ) -> dict[str, type[ConfigSubentryFlow]]:
        """Services are subentries of the hub. Spec: ARC-01."""
        return {SUBENTRY_TYPE_SERVICE: ServiceSubentryFlow}

    @override
    async def async_step_user(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Show the currency and create the hub on submit."""
        currency = self.hass.config.currency
        if user_input is not None:
            return self.async_create_entry(title=TITLE, data={CONF_CURRENCY: currency})
        return self.async_show_form(
            step_id="user", description_placeholders={CONF_CURRENCY: currency}
        )


class HouseholdContractsOptionsFlow(OptionsFlow):
    """Default lead days per deadline kind (PAR-01 to PAR-04, PAR-11, PAR-13,
    PAR-23), the advance warning with PAR-20 and PAR-21 and, collapsed, the
    days of a bill check without unit prices, in three sections.

    Spec: PAR-14, CFG-23.
    """

    async def async_step_init(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Show the options in sections and store them flat."""
        if user_input is not None:
            return self.async_create_entry(data=flat_options(user_input))
        return self.async_show_form(
            step_id="init",
            data_schema=self.add_suggested_values_to_schema(
                OPTIONS_SCHEMA, sectioned_options(self.config_entry.options)
            ),
        )
