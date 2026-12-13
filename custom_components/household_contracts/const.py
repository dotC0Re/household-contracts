"""Constants of Household Contracts."""

from __future__ import annotations

from typing import Final

DOMAIN: Final = "household_contracts"

# Title of the hub entry (CFG-01).
TITLE: Final = "Household"

# Hub entry data: the currency of the Home Assistant configuration at setup.
CONF_CURRENCY: Final = "currency"

# Store `.storage/household_contracts` (STO-01, STO-02).
STORAGE_KEY: Final = DOMAIN
STORAGE_VERSION: Final = 1
STORAGE_MINOR_VERSION: Final = 1
