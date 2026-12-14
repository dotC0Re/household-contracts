"""Constants of the domain core: data model, calculation and deadlines.

Pure Python without Home Assistant imports (chapters 3 to 5 and 11 of the
specification).
"""

from __future__ import annotations

from datetime import date
from fractions import Fraction
from typing import Final

# Categories (DAT-03).
CATEGORY_ELECTRICITY: Final = "electricity"
CATEGORY_ELECTRICITY_FEED_IN: Final = "electricity_feed_in"
CATEGORY_GAS: Final = "gas"
CATEGORY_HEAT: Final = "heat"
CATEGORY_WATER: Final = "water"
CATEGORY_INTERNET: Final = "internet"
CATEGORY_MOBILE: Final = "mobile"
CATEGORY_INSURANCE: Final = "insurance"
CATEGORY_OTHER: Final = "other"
CATEGORIES: Final = (
    CATEGORY_ELECTRICITY,
    CATEGORY_ELECTRICITY_FEED_IN,
    CATEGORY_GAS,
    CATEGORY_HEAT,
    CATEGORY_WATER,
    CATEGORY_INTERNET,
    CATEGORY_MOBILE,
    CATEGORY_INSURANCE,
    CATEGORY_OTHER,
)
# Categories whose contracts may have `unit_price` components.
UNIT_PRICE_CATEGORIES: Final = frozenset(
    {
        CATEGORY_ELECTRICITY,
        CATEGORY_ELECTRICITY_FEED_IN,
        CATEGORY_GAS,
        CATEGORY_HEAT,
        CATEGORY_WATER,
    }
)
# Categories with a price entity in 0.1 (heat has unit prices from 0.2).
PRICE_ENTITY_CATEGORIES: Final = frozenset(
    {
        CATEGORY_ELECTRICITY,
        CATEGORY_ELECTRICITY_FEED_IN,
        CATEGORY_GAS,
        CATEGORY_WATER,
    }
)

# Gas units (DAT-02): what the gas meter counts.
GAS_UNIT_KWH: Final = "kWh"
GAS_UNIT_M3: Final = "m³"
GAS_UNITS: Final = (GAS_UNIT_KWH, GAS_UNIT_M3)

# Units of a duration: notice period, renewal notice, special window (DAT-06).
UNIT_DAYS: Final = "days"
UNIT_WEEKS: Final = "weeks"
UNIT_MONTHS: Final = "months"
DURATION_UNITS: Final = (UNIT_DAYS, UNIT_WEEKS, UNIT_MONTHS)

# Renewal (DAT-06).
RENEWAL_INDEFINITE: Final = "indefinite"
RENEWAL_FIXED: Final = "fixed"
RENEWAL_NONE: Final = "none"
RENEWALS: Final = (RENEWAL_INDEFINITE, RENEWAL_FIXED, RENEWAL_NONE)
# Default renewal notice for `indefinite`: 1 month (DAT-06).
DEFAULT_RENEWAL_NOTICE: Final = (1, UNIT_MONTHS)

# Price guarantee types (glossary).
GUARANTEE_FULL: Final = "full"
GUARANTEE_RESTRICTED: Final = "restricted"
GUARANTEE_ENERGY_ONLY: Final = "energy_only"
GUARANTEE_FIXED_PRICE: Final = "fixed_price"
GUARANTEE_TYPES: Final = (
    GUARANTEE_FULL,
    GUARANTEE_RESTRICTED,
    GUARANTEE_ENERGY_ONLY,
    GUARANTEE_FIXED_PRICE,
)

# Special-cancellation presets (DAT-07).
PRESET_ENERGY_DE: Final = "energy_de"
PRESET_TELECOM_DE: Final = "telecom_de"
PRESET_WINDOW: Final = "window"
PRESET_NONE: Final = "none"
PRESETS: Final = (PRESET_ENERGY_DE, PRESET_TELECOM_DE, PRESET_WINDOW, PRESET_NONE)
# `telecom_de`: receipt + 3 months (§ 57 Abs. 1 S. 2 TKG).
TELECOM_WINDOW_MONTHS: Final = 3

# Default preset per category (DAT-03).
DEFAULT_PRESET: Final = {
    CATEGORY_ELECTRICITY: PRESET_ENERGY_DE,
    CATEGORY_ELECTRICITY_FEED_IN: PRESET_NONE,
    CATEGORY_GAS: PRESET_ENERGY_DE,
    CATEGORY_HEAT: PRESET_NONE,
    CATEGORY_WATER: PRESET_NONE,
    CATEGORY_INTERNET: PRESET_TELECOM_DE,
    CATEGORY_MOBILE: PRESET_TELECOM_DE,
    CATEGORY_INSURANCE: PRESET_WINDOW,
    CATEGORY_OTHER: PRESET_NONE,
}
# Default special window per category for the `window` preset (DAT-03).
DEFAULT_SPECIAL_WINDOW: Final = {CATEGORY_INSURANCE: (1, UNIT_MONTHS)}

# Tax pre-fill in percent when the Home Assistant country is DE (DAT-03).
TAX_PREFILL_DE: Final = {
    CATEGORY_ELECTRICITY: "19",
    CATEGORY_ELECTRICITY_FEED_IN: "0",
    CATEGORY_GAS: "19",
    CATEGORY_HEAT: "19",
    CATEGORY_WATER: "7",
    CATEGORY_INTERNET: "19",
    CATEGORY_MOBILE: "19",
    CATEGORY_INSURANCE: "0",
    CATEGORY_OTHER: "0",
}

# Components (DAT-09).
KIND_UNIT_PRICE: Final = "unit_price"
KIND_BASE_FEE: Final = "base_fee"
KIND_METERING: Final = "metering"
KIND_GRID_REDUCTION: Final = "grid_reduction"
KIND_OTHER_FIXED: Final = "other_fixed"
COMPONENT_KINDS: Final = (
    KIND_UNIT_PRICE,
    KIND_BASE_FEE,
    KIND_METERING,
    KIND_GRID_REDUCTION,
    KIND_OTHER_FIXED,
)
BASIS_PER_UNIT: Final = "per_unit"
BASIS_PER_DAY: Final = "per_day"
BASIS_PER_MONTH: Final = "per_month"
BASIS_PER_YEAR: Final = "per_year"
BASES: Final = (BASIS_PER_UNIT, BASIS_PER_DAY, BASIS_PER_MONTH, BASIS_PER_YEAR)
FIXED_BASES: Final = (BASIS_PER_DAY, BASIS_PER_MONTH, BASIS_PER_YEAR)

# Price notices (DAT-10).
NOTICE_INCREASE: Final = "increase"
NOTICE_DECREASE: Final = "decrease"
NOTICE_TERMS: Final = "terms"
NOTICE_KINDS: Final = (NOTICE_INCREASE, NOTICE_DECREASE, NOTICE_TERMS)

# Decisions of `complete_deadline` and contract outcomes (DAT-06, IFC-04).
DECISION_KEEP: Final = "keep"
DECISION_SWITCHED: Final = "switched"
DECISION_CANCELLED: Final = "cancelled"
DECISIONS: Final = (DECISION_KEEP, DECISION_SWITCHED, DECISION_CANCELLED)
OUTCOMES: Final = DECISIONS

# Deadline kinds (DLN-01).
DEADLINE_CANCEL_BY: Final = "cancel_by"
DEADLINE_SPECIAL_CANCEL_BY: Final = "special_cancel_by"
DEADLINE_PRICE_GUARANTEE_END: Final = "price_guarantee_end"
DEADLINE_TERM_END: Final = "term_end"
# Bonus check (DLN-07, release 0.2).
DEADLINE_BONUS_CHECK: Final = "bonus_check"
# Bill check (DLN-09, release 0.3).
DEADLINE_BILL_CHECK: Final = "bill_check"
# Advance check (DLN-11, release 0.7.0).
DEADLINE_ADVANCE_CHECK: Final = "advance_check"
DEADLINE_KINDS: Final = (
    DEADLINE_CANCEL_BY,
    DEADLINE_SPECIAL_CANCEL_BY,
    DEADLINE_PRICE_GUARANTEE_END,
    DEADLINE_TERM_END,
    DEADLINE_BONUS_CHECK,
    DEADLINE_BILL_CHECK,
    DEADLINE_ADVANCE_CHECK,
)

# Parameters (chapter 11).
# PAR-01 to PAR-04: default lead days per deadline kind (DLN-05).
LEAD_CANCEL_BY: Final = 42
LEAD_SPECIAL_CANCEL_BY: Final = 14
LEAD_PRICE_GUARANTEE_END: Final = 56
LEAD_TERM_END: Final = 56
# PAR-11: default lead days of `bonus_check` (DLN-07).
LEAD_BONUS_CHECK: Final = 0
# PAR-13: default lead days of `bill_check` (DLN-09).
LEAD_BILL_CHECK: Final = 0
# PAR-23: default lead days of `advance_check` (DLN-11).
LEAD_ADVANCE_CHECK: Final = 31
DEFAULT_LEAD_DAYS: Final = {
    DEADLINE_CANCEL_BY: LEAD_CANCEL_BY,
    DEADLINE_SPECIAL_CANCEL_BY: LEAD_SPECIAL_CANCEL_BY,
    DEADLINE_PRICE_GUARANTEE_END: LEAD_PRICE_GUARANTEE_END,
    DEADLINE_TERM_END: LEAD_TERM_END,
    DEADLINE_BONUS_CHECK: LEAD_BONUS_CHECK,
    DEADLINE_BILL_CHECK: LEAD_BILL_CHECK,
    DEADLINE_ADVANCE_CHECK: LEAD_ADVANCE_CHECK,
}
# The bill is due 6 weeks after the end of the billing period, 3 weeks with
# monthly billing (§ 40c Abs. 2 EnWG; DLN-09).
BILL_CHECK_WEEKS: Final = 6
BILL_CHECK_WEEKS_MONTHLY: Final = 3
# PAR-14: days after the period end of a bill check for categories without
# unit prices (DLN-09). The key is the hub option's, so the mapping of
# default lead days can carry it to the deadline functions.
BILL_CHECK_DAYS_OTHER_KEY: Final = "bill_check_days_other"
BILL_CHECK_DAYS_OTHER: Final = 42
# Upper bound of a lead-days override, equal to the hub option bound
# `const.MAX_LEAD_DAYS` (not a PAR; implementation choice).
LEAD_DAYS_MAX: Final = 3650
# PAR-07: import limits per service (IFC-06).
IMPORT_MAX_CONTRACTS: Final = 100
IMPORT_MAX_PRICE_PERIODS: Final = 500
IMPORT_MAX_NOTICES: Final = 100
# Import limit of bonuses per service, like notices (IFC-06; not a PAR).
IMPORT_MAX_BONUSES: Final = 100
# Import limit of advance payment entries per service, like bonuses (IFC-06;
# not a PAR).
IMPORT_MAX_ADVANCES: Final = 100
# PAR-07 (0.7.0): bills per service (DAT-18, IFC-06).
IMPORT_MAX_BILLS: Final = 100
# PAR-07 (0.8.0): tax and conversion periods per service, components per
# price period, and the size of an import or panel draft as compact JSON.
IMPORT_MAX_TAX_PERIODS: Final = 100
IMPORT_MAX_CONVERSION_PERIODS: Final = 100
IMPORT_MAX_COMPONENTS: Final = 20
IMPORT_MAX_BYTES: Final = 1024 * 1024
# PAR-26: every entered amount, price, quantity and factor is below 10⁹ in
# absolute value, given as the decimal exponent of that bound.
AMOUNT_MAX_DIGITS: Final = 9
# PAR-08: maximum length of `source_ref`.
SOURCE_REF_MAX: Final = 200
# PAR-09: maximum length of names and labels.
LABEL_MAX: Final = 100
# PAR-10: maximum decimal places of an entered amount (DAT-09, CFG-04).
DECIMALS_MAX: Final = 6
# Stored net amounts converted from a gross entry are rounded half-even to
# 10 decimal places (CFG-04, D-21), so stored amounts may have up to 10.
STORED_DECIMALS_MAX: Final = 10

# PAR-12: the longest range in days between two dates of a cost range, also
# between a bill's `billed_from` and `billed_to` (DAT-18).
BILL_RANGE_MAX: Final = 3660

# Allowed dates (DAT-12).
DATE_MIN: Final = date(2000, 1, 1)
DATE_MAX: Final = date(2099, 12, 31)

# A bonus may be received at most this many days before `expected` (DAT-14).
BONUS_EARLY_DAYS_MAX: Final = 366

# Advance payments (DAT-15, release 0.3): months between two instalments.
ADVANCE_INTERVALS: Final = (1, 2, 3, 6, 12)
DEFAULT_ADVANCE_INTERVAL: Final = 1

# Billing periods (DAT-16, release 0.3): length in months.
BILLING_MONTHS_MIN: Final = 1
BILLING_MONTHS_MAX: Final = 12
DEFAULT_BILLING_MONTHS: Final = 12

# PAR-22: a raised advance warning is resolved when the balance is back
# within this share of the threshold on its side (CAL-24, DLN-11).
ADVANCE_WARNING_RELEASE: Final = Fraction(50, 100)
# PAR-24 and PAR-25: the share of projected consumption costs that makes the
# balance range, per projection source (CAL-22).
RANGE_SHARE_PREVIOUS_YEAR: Final = Fraction(20, 100)
RANGE_SHARE_AVERAGE: Final = Fraction(100, 100)
# The fewest paired days of a consumption drift (CAL-23).
DRIFT_MIN_DAYS: Final = 30

# Directions of an advance warning (CAL-24, DLN-11).
DIRECTION_SHORTFALL: Final = "shortfall"
DIRECTION_SURPLUS: Final = "surplus"
DIRECTIONS: Final = (DIRECTION_SHORTFALL, DIRECTION_SURPLUS)

# Unit of a bill's consumption for a gas service in m³ (DAT-18) [F-65].
BILL_UNIT_M3: Final = "m3"
BILL_UNIT_KWH: Final = "kWh"
BILL_UNITS: Final = (BILL_UNIT_M3, BILL_UNIT_KWH)

# Length of a notice or bonus short ID in hex digits before extension (ARC-05).
NOTICE_SHORT_ID_LENGTH: Final = 8

# Validation problem codes (DAT-12); also the translation keys of the
# flow and action errors built on them.
ERR_REQUIRED: Final = "required"
ERR_INVALID_VALUE: Final = "invalid_value"
ERR_DATE_OUT_OF_RANGE: Final = "date_out_of_range"
ERR_TEXT_TOO_LONG: Final = "text_too_long"
ERR_TOO_MANY_DECIMALS: Final = "too_many_decimals"
ERR_DUPLICATE_ID: Final = "duplicate_id"
ERR_DUPLICATE_DATE: Final = "duplicate_date"
ERR_RATE_OUT_OF_RANGE: Final = "rate_out_of_range"
ERR_NOT_POSITIVE: Final = "not_positive"
ERR_END_BEFORE_START: Final = "end_before_start"
ERR_CONTRACT_OVERLAP: Final = "contract_overlap"
ERR_PERIOD_OVERLAP: Final = "period_overlap"
ERR_PERIOD_BEFORE_CONTRACT: Final = "period_before_contract"
ERR_COMPONENTS_REQUIRED: Final = "components_required"
ERR_UNIT_PRICE_NOT_ALLOWED: Final = "unit_price_not_allowed"
ERR_BASIS_INVALID: Final = "basis_invalid"
ERR_GRID_REDUCTION_NOT_NEGATIVE: Final = "grid_reduction_not_negative"
ERR_NO_TAX_PERIOD: Final = "no_tax_period"
ERR_NO_CONVERSION_PERIOD: Final = "no_conversion_period"
ERR_TERM_CONFLICT: Final = "term_conflict"
ERR_TERM_REQUIRED: Final = "term_required"
ERR_RENEWAL_MONTHS_REQUIRED: Final = "renewal_months_required"
ERR_NOTICE_PERIOD_REQUIRED: Final = "notice_period_required"
ERR_SPECIAL_WINDOW_REQUIRED: Final = "special_window_required"
ERR_GAS_UNIT_REQUIRED: Final = "gas_unit_required"
ERR_GAS_UNIT_NOT_ALLOWED: Final = "gas_unit_not_allowed"
ERR_BONUS_BEFORE_CONTRACT: Final = "bonus_before_contract"
ERR_RECEIVED_TOO_EARLY: Final = "received_too_early"
ERR_ADVANCE_OUTSIDE_CONTRACT: Final = "advance_outside_contract"
# Bills (DAT-18, release 0.7.0).
ERR_BILL_OUTSIDE_CONTRACT: Final = "bill_outside_contract"
ERR_BILL_PERIOD_NOT_CLOSED: Final = "bill_period_not_closed"
ERR_NEGATIVE: Final = "negative"
ERR_RANGE_TOO_LONG: Final = "range_too_long"

# Deadline action error codes (IFC-04, IFC-08).
ERR_UNKNOWN_KEY: Final = "unknown_key"
ERR_NOT_LISTED: Final = "not_listed"
ERR_DECISION_CONFLICT: Final = "decision_conflict"
ERR_KEEP_NOT_ALLOWED: Final = "keep_not_allowed"
ERR_END_NOT_ALLOWED: Final = "end_not_allowed"
ERR_END_REQUIRED: Final = "end_required"
ERR_NOT_COMPLETED: Final = "not_completed"
ERR_DECISION_NOT_ALLOWED: Final = "decision_not_allowed"

# Repair kinds for accepted gaps (DAT-12, IFC-07).
GAP_PERIOD: Final = "period_gap"
GAP_CONTRACT: Final = "contract_gap"
