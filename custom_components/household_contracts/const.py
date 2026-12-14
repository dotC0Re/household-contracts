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

# Hub options: default lead days per deadline kind (DAT-01, PAR-01 to PAR-04,
# PAR-11, PAR-13).
# The option key is "lead_" and the deadline kind of DLN-01.
CONF_LEAD_CANCEL_BY: Final = "lead_cancel_by"
CONF_LEAD_SPECIAL_CANCEL_BY: Final = "lead_special_cancel_by"
CONF_LEAD_PRICE_GUARANTEE_END: Final = "lead_price_guarantee_end"
CONF_LEAD_TERM_END: Final = "lead_term_end"
CONF_LEAD_BONUS_CHECK: Final = "lead_bonus_check"
CONF_LEAD_BILL_CHECK: Final = "lead_bill_check"
CONF_LEAD_ADVANCE_CHECK: Final = "lead_advance_check"
LEAD_PREFIX: Final = "lead_"
DEFAULT_LEAD_DAYS: Final[Mapping[str, int]] = MappingProxyType(
    {
        CONF_LEAD_CANCEL_BY: 42,
        CONF_LEAD_SPECIAL_CANCEL_BY: 14,
        CONF_LEAD_PRICE_GUARANTEE_END: 56,
        CONF_LEAD_TERM_END: 56,
        CONF_LEAD_BONUS_CHECK: 0,
        CONF_LEAD_BILL_CHECK: 0,
        CONF_LEAD_ADVANCE_CHECK: 31,
    }
)
# Hub option PAR-14: days after the period end of a bill check for
# categories without unit prices (DLN-09).
CONF_BILL_CHECK_DAYS_OTHER: Final = "bill_check_days_other"
DEFAULT_BILL_CHECK_DAYS_OTHER: Final = 42
# Hub options of the advance warning (CFG-23, CAL-24): the switch, PAR-20
# (percent of the period's advances, 0 to 100) and PAR-21 (minimum in the
# household currency, 0 to 100,000).
CONF_ADVANCE_WARNING: Final = "advance_warning"
CONF_ADVANCE_WARNING_PERCENT: Final = "advance_warning_percent"
CONF_ADVANCE_WARNING_MINIMUM: Final = "advance_warning_minimum"
DEFAULT_ADVANCE_WARNING: Final = True
DEFAULT_ADVANCE_WARNING_PERCENT: Final = 10
DEFAULT_ADVANCE_WARNING_MINIMUM: Final = 50
MAX_ADVANCE_WARNING_PERCENT: Final = 100
MAX_ADVANCE_WARNING_MINIMUM: Final = 100_000
# Upper bound of the input, so that date arithmetic cannot overflow.
MAX_LEAD_DAYS: Final = 3650

# Store `.storage/household_contracts` (STO-01, STO-02).
STORAGE_KEY: Final = DOMAIN
STORAGE_VERSION: Final = 1
# 1.2 (release 0.2): contracts gain `bonuses` (STO-05).
# 1.3 (release 0.3): contracts gain `advances`, `billing_first_end` and
# `billing_months` (STO-06).
# 1.4 (release 0.3.1): advance payment entries gain `in_arrears` (STO-07).
# 1.5 (release 0.7.0): contracts gain `bills`, deadline states `raised`
# (STO-08).
STORAGE_MINOR_VERSION: Final = 5

# Interface version of deadline records, event data and action fields (IFC-05).
INTERFACE_VERSION: Final = 1

# Event fired on every deadline change (IFC-02).
EVENT_DEADLINE: Final = "household_contracts_deadline"
CHANGE_ADDED: Final = "added"
CHANGE_DUE: Final = "due"
CHANGE_UPDATED: Final = "updated"
CHANGE_COMPLETED: Final = "completed"
CHANGE_REMOVED: Final = "removed"

# Fixed entity ID of the open-deadlines entity in every language (IFC-01, D-16).
OPEN_DEADLINES_ENTITY_ID: Final = "sensor.household_contracts_open_deadlines"

# Fixed entity ID of the deadline calendar in every language (IFC-21, D-16).
CALENDAR_ENTITY_ID: Final = "calendar.household_contracts_deadlines"

# Entity keys: suffix of the unique ID and translation key (ARC-05, IFC-01).
KEY_OPEN_DEADLINES: Final = "open_deadlines"
# The deadline calendar (IFC-21): unique ID `<entry_id>_deadlines_calendar`.
KEY_DEADLINES_CALENDAR: Final = "deadlines"
KEY_PRICE: Final = "price"
KEY_CONTRACT: Final = "contract"
KEY_NEXT_DEADLINE: Final = "next_deadline"
KEY_EXPECTED_BALANCE: Final = "expected_balance"

# Translation key of the "fixed costs" text in the statistic name (ENE-02):
# `component.household_contracts.entity.sensor.fixed_costs.name`, category
# "entity". No such entity exists; the entity section holds the text.
KEY_FIXED_COSTS: Final = "fixed_costs"

# Actions (IFC-03).
SERVICE_COMPLETE_DEADLINE: Final = "complete_deadline"
SERVICE_REOPEN_DEADLINE: Final = "reopen_deadline"
SERVICE_IMPORT_HISTORY: Final = "import_history"
SERVICE_EXPORT_HISTORY: Final = "export_history"
SERVICE_COMPUTE_COSTS: Final = "compute_costs"
SERVICE_FORECAST_BALANCE: Final = "forecast_balance"
ATTR_KEY: Final = "key"
ATTR_DECISION: Final = "decision"
ATTR_END: Final = "end"
ATTR_SERVICE: Final = "service"
ATTR_DATA: Final = "data"
ATTR_DRY_RUN: Final = "dry_run"
ATTR_START: Final = "start"
ATTR_CONSUMPTION: Final = "consumption"
ATTR_DATE: Final = "date"

# Format version of `export_history` and `import_history` (IFC-06).
HISTORY_FORMAT_VERSION: Final = 1

# Repair issues (IFC-07): translation keys; issue IDs add the service ID.
ISSUE_CURRENCY_CHANGED: Final = "currency_changed"
ISSUE_NO_PRICE: Final = "no_price"
# Stored data of a service that cannot be read or evaluated (ARC-02).
ISSUE_SERVICE_NOT_EVALUATED: Final = "service_not_evaluated"
# Bound meter statistic gone or of another unit class (IFC-11).
ISSUE_METER_MISSING: Final = "meter_missing"
