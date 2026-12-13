"""Constants of Household Contracts."""

from __future__ import annotations

from collections.abc import Mapping
from types import MappingProxyType
from typing import Final

DOMAIN: Final = "household_contracts"

# Title of the hub entry (CFG-01).
TITLE: Final = "Household"

# Hub entry data: the currency of the Home Assistant configuration at setup.
CONF_CURRENCY: Final = "currency"

# Subentry type of a service and the key of its stable ID (ARC-01, DAT-02).
SUBENTRY_TYPE_SERVICE: Final = "service"
CONF_SERVICE_ID: Final = "service_id"

# Hub options: default lead days per deadline kind (DAT-01, PAR-01 to PAR-04).
# The option key is "lead_" and the deadline kind of DLN-01.
CONF_LEAD_CANCEL_BY: Final = "lead_cancel_by"
CONF_LEAD_SPECIAL_CANCEL_BY: Final = "lead_special_cancel_by"
CONF_LEAD_PRICE_GUARANTEE_END: Final = "lead_price_guarantee_end"
CONF_LEAD_TERM_END: Final = "lead_term_end"
LEAD_PREFIX: Final = "lead_"
DEFAULT_LEAD_DAYS: Final[Mapping[str, int]] = MappingProxyType(
    {
        CONF_LEAD_CANCEL_BY: 42,
        CONF_LEAD_SPECIAL_CANCEL_BY: 14,
        CONF_LEAD_PRICE_GUARANTEE_END: 56,
        CONF_LEAD_TERM_END: 56,
    }
)
# Upper bound of the input, so that date arithmetic cannot overflow.
MAX_LEAD_DAYS: Final = 3650

# Store `.storage/household_contracts` (STO-01, STO-02).
STORAGE_KEY: Final = DOMAIN
STORAGE_VERSION: Final = 1
STORAGE_MINOR_VERSION: Final = 1
