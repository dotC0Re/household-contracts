"""The hub settings the runtime computes with, read from the config entry.

The options flow stores plain values under option keys; these functions give
them the shape the core takes, with the defaults of `const.py` for options
that were never saved.

Spec: DAT-01, CFG-23.
"""

from __future__ import annotations

from collections.abc import Mapping
from fractions import Fraction
from typing import Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant

from ...const import (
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
    LEAD_PREFIX,
)
from ...core.balance import WarningSettings
from ...core.constants import BILL_CHECK_DAYS_OTHER_KEY


def lead_days(options: Mapping[str, Any]) -> dict[str, int]:
    """Default lead days by deadline kind. Spec: DAT-01."""
    return {
        option.removeprefix(LEAD_PREFIX): options.get(option, default)
        for option, default in DEFAULT_LEAD_DAYS.items()
    }


def deadline_defaults(options: Mapping[str, Any]) -> dict[str, int]:
    """The default lead days and PAR-14, as the deadline functions take them.

    Spec: DLN-05, DLN-09.
    """
    return {
        **lead_days(options),
        BILL_CHECK_DAYS_OTHER_KEY: options.get(
            CONF_BILL_CHECK_DAYS_OTHER, DEFAULT_BILL_CHECK_DAYS_OTHER
        ),
    }


def advance_warning(options: Mapping[str, Any]) -> bool:
    """Whether the hub option "Advance warning" is on. Spec: CFG-23."""
    return bool(options.get(CONF_ADVANCE_WARNING, DEFAULT_ADVANCE_WARNING))


def warning_settings(options: Mapping[str, Any]) -> WarningSettings | None:
    """PAR-20 and PAR-21, None while the advance warning is off. Spec: CAL-24."""
    if not advance_warning(options):
        return None
    # Through `str`, so a stored float gives the decimal it was entered as.
    percent = options.get(CONF_ADVANCE_WARNING_PERCENT, DEFAULT_ADVANCE_WARNING_PERCENT)
    minimum = options.get(CONF_ADVANCE_WARNING_MINIMUM, DEFAULT_ADVANCE_WARNING_MINIMUM)
    return WarningSettings(
        percent=Fraction(str(percent)), minimum=Fraction(str(minimum))
    )


def currency(hass: HomeAssistant, entry: ConfigEntry) -> str:
    """The household currency stored at setup, else the system's. Spec: DAT-01."""
    stored: str | None = entry.data.get(CONF_CURRENCY)
    return stored or hass.config.currency
