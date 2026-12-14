"""Deadline keys (DLN-03): `<contract_key>.<kind>[.<suffix>]`.

A key is stable for as long as its basis exists, so that a task system can
use it as its own ID; it never contains an amount or a name.
"""

from __future__ import annotations

from dataclasses import dataclass
from datetime import date

from ..constants import (
    DEADLINE_ADVANCE_CHECK,
    DEADLINE_BILL_CHECK,
    DEADLINE_BONUS_CHECK,
    DEADLINE_CANCEL_BY,
    DEADLINE_KINDS,
    DEADLINE_SPECIAL_CANCEL_BY,
)
from ..errors import (
    ERR_UNKNOWN_KEY,
    DeadlineError,
)

# Kinds whose key ends with a suffix (DLN-03, DLN-07, DLN-09, DLN-11).
_SUFFIX_KINDS = (
    DEADLINE_CANCEL_BY,
    DEADLINE_SPECIAL_CANCEL_BY,
    DEADLINE_BONUS_CHECK,
    DEADLINE_BILL_CHECK,
    DEADLINE_ADVANCE_CHECK,
)
# Kinds whose key suffix is a period end `YYYYMMDD` (DLN-09, DLN-11).
_PERIOD_KINDS = (DEADLINE_BILL_CHECK, DEADLINE_ADVANCE_CHECK)
# Format of the period end in a bill or advance check key (DLN-09, DLN-11).
PERIOD_END_FORMAT = "%Y%m%d"


# --- Keys (DLN-03) --------------------------------------------------------------------


def deadline_key(contract_key: str, kind: str, suffix: str | int | None = None) -> str:
    """`<contract_key>.<kind>` or `<contract_key>.<kind>.<suffix>`."""
    key = f"{contract_key}.{kind}"
    return key if suffix is None else f"{key}.{suffix}"


@dataclass(frozen=True, slots=True)
class ParsedKey:
    """The parts of a deadline key."""

    contract_key: str
    kind: str
    suffix: str | None


def parse_key(key: str) -> ParsedKey:
    """Split a deadline key; raise `DeadlineError(unknown_key)` if malformed."""
    parts = key.split(".")
    if len(parts) not in (2, 3) or parts[1] not in DEADLINE_KINDS or not parts[0]:
        raise DeadlineError(ERR_UNKNOWN_KEY, key)
    kind = parts[1]
    suffix = parts[2] if len(parts) == 3 else None
    needs_suffix = kind in _SUFFIX_KINDS
    if needs_suffix != (suffix is not None) or suffix == "":
        raise DeadlineError(ERR_UNKNOWN_KEY, key)
    if kind == DEADLINE_CANCEL_BY and not (suffix or "").isdigit():
        raise DeadlineError(ERR_UNKNOWN_KEY, key)
    if kind in _PERIOD_KINDS and period_end(suffix or "") is None:
        raise DeadlineError(ERR_UNKNOWN_KEY, key)
    return ParsedKey(parts[0], kind, suffix)


def period_end(suffix: str) -> date | None:
    """The period end of a bill check key suffix `YYYYMMDD`, or None."""
    if len(suffix) != 8 or not suffix.isdigit():
        return None
    try:
        return date(int(suffix[:4]), int(suffix[4:6]), int(suffix[6:]))
    except ValueError:
        return None
