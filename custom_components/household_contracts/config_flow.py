"""Hub config flow (CFG-01).

One step shows the currency of the Home Assistant configuration and creates
the hub entry "Household". A second hub is refused by Home Assistant itself,
because the manifest sets `single_config_entry` (ARC-01).
"""

from __future__ import annotations

from typing import Any, override

from homeassistant.config_entries import ConfigFlow, ConfigFlowResult

from .const import CONF_CURRENCY, DOMAIN, TITLE


class HouseholdContractsConfigFlow(ConfigFlow, domain=DOMAIN):
    """Create the hub entry."""

    VERSION = 1
    MINOR_VERSION = 1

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
