"""Hub config flow and hub options flow (CFG-01), and the service subentries.

One step shows the currency of the Home Assistant configuration and creates
the hub entry "Household". A second hub is refused by Home Assistant itself,
because the manifest sets `single_config_entry` (ARC-01). The options hold the
default lead days per deadline kind (DAT-01). Services are subentries of type
`service` with their own flow (`flow_service.py`, CFG-02 to CFG-05).
"""

from __future__ import annotations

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
from homeassistant.helpers.selector import (
    NumberSelector,
    NumberSelectorConfig,
    NumberSelectorMode,
)

from .const import (
    CONF_BILL_CHECK_DAYS_OTHER,
    CONF_CURRENCY,
    DEFAULT_BILL_CHECK_DAYS_OTHER,
    DEFAULT_LEAD_DAYS,
    DOMAIN,
    MAX_LEAD_DAYS,
    SUBENTRY_TYPE_SERVICE,
    TITLE,
)
from .flow_service import ServiceSubentryFlow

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

OPTIONS_SCHEMA = probatio.Schema(
    {
        probatio.Required(option, default=default): _LEAD_DAYS
        for option, default in DEFAULT_LEAD_DAYS.items()
    }
    | {
        probatio.Required(
            CONF_BILL_CHECK_DAYS_OTHER, default=DEFAULT_BILL_CHECK_DAYS_OTHER
        ): _LEAD_DAYS
    }
)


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
        """Services are subentries of the hub (ARC-01)."""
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
    """Default lead days per deadline kind (PAR-01 to PAR-04, PAR-11, PAR-13)
    and the days of a bill check without unit prices (PAR-14)."""

    async def async_step_init(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Show and store the lead days."""
        if user_input is not None:
            return self.async_create_entry(data=user_input)
        return self.async_show_form(
            step_id="init",
            data_schema=self.add_suggested_values_to_schema(
                OPTIONS_SCHEMA, self.config_entry.options
            ),
        )
