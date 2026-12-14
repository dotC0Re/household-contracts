"""Former home of the domain constants, kept until the tests move (step 10).

The constants live in `core.constants` and the error codes in `core.errors`
(release 0.8.0, B-08). This module re-exports the constants and exactly the
error codes it held before, so that tests reading its `ERR_` names see the
same set; it is removed in the step that moves the tests.
"""

from .core.constants import *  # noqa: F403
from .core.errors import (  # noqa: F401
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
)
