"""Error codes and exception classes of the integration.

Every code is a translation key (`exceptions`, and for the flows
`config_subentries.service.error`), so each is defined once here; codes of
the websocket commands that differ from their translation key are mapped in
`api.websocket`. The exception classes carry codes, never values.

Spec: SEC-03.
"""

from __future__ import annotations

import logging
from dataclasses import dataclass
from typing import Final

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

# Import (IFC-06, PAR-07).
ERR_FORMAT_VERSION: Final = "unsupported_format_version"
ERR_CATEGORY_MISMATCH: Final = "category_mismatch"
ERR_CONTRACT_KEY_CHANGED: Final = "contract_key_changed"
ERR_IMPORT_LIMIT: Final = "import_limit"

# Meter binding (DAT-13).
ERR_METER_UNKNOWN: Final = "meter_unknown"
ERR_METER_NO_SUM: Final = "meter_no_sum"
ERR_METER_UNIT_CLASS: Final = "meter_unit_class"

# Offer (DAT-17, IFC-20).
ERR_OFFER_NOT_POSSIBLE: Final = "offer_not_possible"
ERR_OFFER_START: Final = "offer_start_out_of_range"
ERR_OFFER_MONTHS: Final = "offer_months_out_of_range"
ERR_OFFER_BONUSES: Final = "offer_too_many_bonuses"

# Actions and websocket commands (IFC-03, IFC-14 to IFC-25). `not_loaded` is
# the websocket code of the translation key `hub_not_loaded`.
ERR_HUB_NOT_LOADED: Final = "hub_not_loaded"
ERR_NOT_LOADED: Final = "not_loaded"
ERR_UNKNOWN_SERVICE: Final = "unknown_service"
ERR_UNKNOWN_CONTRACT: Final = "unknown_contract"
ERR_STALE: Final = "stale"
ERR_YEAR_OUT_OF_RANGE: Final = "year_out_of_range"
ERR_CONSUMPTION_WITHOUT_METER: Final = "consumption_without_meter"
ERR_SCALE_NOT_POSSIBLE: Final = "scale_not_possible"
ERR_CALCULATION_FAILED: Final = "calculation_failed"
ERR_METER_UNREADABLE: Final = "meter_unreadable"
ERR_NO_BILLING_PERIOD: Final = "no_billing_period"
ERR_DATE_IN_FUTURE: Final = "date_in_future"
# A service left out of the cost overview whose data cannot be read (IFC-19);
# the other codes there are `calculation_failed` and `meter_unreadable`.
ERR_UNREADABLE: Final = "unreadable"


@dataclass(frozen=True, slots=True)
class Problem:
    """One validation finding: an error code and the path of the field.

    `path` uses the chapter 3 field names with list indexes, for example
    `contracts[0].price_periods[1].components[0].net`; `field` is its last
    field name, which the flows map to the form field.
    """

    code: str
    path: str

    @property
    def field(self) -> str:
        """Last field name of the path, without an index."""
        return self.path.rsplit(".", 1)[-1].split("[", 1)[0]


class ValidationError(ValueError):
    """A service failed validation; `problems` lists every finding. Spec: DAT-12."""

    def __init__(self, problems: list[Problem]) -> None:
        """Keep the findings; the message holds codes and paths only."""
        self.problems = problems
        super().__init__(", ".join(f"{p.path}: {p.code}" for p in problems))


class DataError(ValidationError):
    """Stored or imported data cannot be read: one finding."""

    def __init__(self, code: str, path: str) -> None:
        """A single finding."""
        super().__init__([Problem(code, path)])


class CalculationError(ValueError):
    """Stored data does not allow the calculation (validation prevents it)."""


class DeadlineError(ValueError):
    """A deadline action was rejected; `code` is the translation key."""

    def __init__(self, code: str, key: str | None = None) -> None:
        """Keep the code; the message names the code and the key only."""
        self.code = code
        self.key = key
        super().__init__(code if key is None else f"{code}: {key}")


class EntryError(ValueError):
    """An entered value cannot be used; `field` and `code` go to the form."""

    def __init__(self, field: str, code: str) -> None:
        """Keep field and code."""
        self.field = field
        self.code = code
        super().__init__(f"{field}: {code}")


class ScaleError(ValueError):
    """The profile's total is not positive, so Q cannot be distributed."""


# The codes of the domain rules: the model's parsing, the validation of a
# service (DAT-12) and the deadline actions. The service flow has a text for
# each one a form can show; the others are reported by actions, the panel and
# the import only.
DOMAIN_CODES: Final = frozenset(
    {
        ERR_ADVANCE_OUTSIDE_CONTRACT,
        ERR_BASIS_INVALID,
        ERR_BILL_OUTSIDE_CONTRACT,
        ERR_BILL_PERIOD_NOT_CLOSED,
        ERR_BONUS_BEFORE_CONTRACT,
        ERR_COMPONENTS_REQUIRED,
        ERR_CONTRACT_OVERLAP,
        ERR_DATE_OUT_OF_RANGE,
        ERR_DECISION_CONFLICT,
        ERR_DECISION_NOT_ALLOWED,
        ERR_DUPLICATE_DATE,
        ERR_DUPLICATE_ID,
        ERR_END_BEFORE_START,
        ERR_END_NOT_ALLOWED,
        ERR_END_REQUIRED,
        ERR_GAS_UNIT_NOT_ALLOWED,
        ERR_GAS_UNIT_REQUIRED,
        ERR_GRID_REDUCTION_NOT_NEGATIVE,
        ERR_INVALID_VALUE,
        ERR_KEEP_NOT_ALLOWED,
        ERR_NEGATIVE,
        ERR_NO_CONVERSION_PERIOD,
        ERR_NO_TAX_PERIOD,
        ERR_NOT_COMPLETED,
        ERR_NOT_LISTED,
        ERR_NOT_POSITIVE,
        ERR_NOTICE_PERIOD_REQUIRED,
        ERR_PERIOD_BEFORE_CONTRACT,
        ERR_PERIOD_OVERLAP,
        ERR_RANGE_TOO_LONG,
        ERR_RATE_OUT_OF_RANGE,
        ERR_RECEIVED_TOO_EARLY,
        ERR_RENEWAL_MONTHS_REQUIRED,
        ERR_REQUIRED,
        ERR_SPECIAL_WINDOW_REQUIRED,
        ERR_TERM_CONFLICT,
        ERR_TERM_REQUIRED,
        ERR_TEXT_TOO_LONG,
        ERR_TOO_MANY_DECIMALS,
        ERR_UNIT_PRICE_NOT_ALLOWED,
        ERR_UNKNOWN_KEY,
    }
)


# What a calculation on stored data can raise: `CalculationError` where the
# data does not allow it, `ArithmeticError` and `ValueError` for amounts or
# dates beyond what Python computes (B-07). A query reports these as
# `calculation_failed` for the service concerned and goes on.
CALCULATION_ERRORS: Final = (CalculationError, ArithmeticError, ValueError)


def log_failure(
    logger: logging.Logger, what: str, service_id: str, err: BaseException
) -> None:
    """Log that `what` is not available for one service, as a warning.

    Only the error class is logged: the message of an arithmetic or recorder
    error can contain amounts or meter readings, which logs must not show.
    The caller goes on with the other services.

    Spec: SEC-06, SEC-07, ARC-02.
    """
    logger.warning("No %s for service %s: %s", what, service_id, type(err).__name__)
