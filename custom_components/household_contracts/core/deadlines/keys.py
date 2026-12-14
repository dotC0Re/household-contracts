"""Deadline keys: `<contract_key>.<kind>[.<suffix>]`.

A key is stable for as long as its basis exists, so that a task system can
use it as its own ID; it never contains an amount or a name.

Spec: DLN-03.
"""

from __future__ import annotations

from collections.abc import Iterable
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


# --- Keys in diagnostics and logs (SEC-07) --------------------------------------------


def masked_keys(keys: Iterable[str]) -> dict[str, str]:
    """Each key as diagnostics and logs show it.

    The keys of bill and advance checks end with their period end, a date of
    the household's billing that diagnostics must not show; events, entity
    attributes and the calendar keep the key, which the task system needs.
    The date part becomes `p<n>`, numbered per contract by period end among
    the keys given, so `<contract_key>.bill_check_p1`; a bill and an advance
    check of the same period get the same number. Other keys stay as they
    are.

    Spec: SEC-07 amended, F-72.
    """
    given = list(keys)
    ends: dict[str, set[date]] = {}
    periods: dict[str, tuple[ParsedKey, date]] = {}
    for key in given:
        try:
            parsed = parse_key(key)
        except DeadlineError:
            continue
        end = period_end(parsed.suffix or "")
        if parsed.kind in _PERIOD_KINDS and end is not None:
            ends.setdefault(parsed.contract_key, set()).add(end)
            periods[key] = (parsed, end)
    numbers = {
        contract_key: {end: n for n, end in enumerate(sorted(found), start=1)}
        for contract_key, found in ends.items()
    }
    masked: dict[str, str] = {}
    for key in given:
        if key not in periods:
            masked[key] = key
            continue
        parsed, end = periods[key]
        number = numbers[parsed.contract_key][end]
        masked[key] = f"{parsed.contract_key}.{parsed.kind}_p{number}"
    return masked
