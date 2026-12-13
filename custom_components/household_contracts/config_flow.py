"""Hub config flow and hub options flow (CFG-01).

One step shows the currency of the Home Assistant configuration and creates
the hub entry "Household". A second hub is refused by Home Assistant itself,
because the manifest sets `single_config_entry` (ARC-01). The options hold the
default lead days per deadline kind (DAT-01).
"""

from __future__ import annotations

from typing import Any, override

import probatio
from homeassistant.config_entries import (
    ConfigEntry,
    ConfigFlow,
    ConfigFlowResult,
    OptionsFlow,
)
from homeassistant.core import callback
from homeassistant.helpers.selector import (
    NumberSelector,
    NumberSelectorConfig,
    NumberSelectorMode,
)

from .const import (
    CONF_CURRENCY,
    DEFAULT_LEAD_DAYS,
    DOMAIN,
    MAX_LEAD_DAYS,
    TITLE,
)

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
    """Default lead days per deadline kind (PAR-01 to PAR-04)."""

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
