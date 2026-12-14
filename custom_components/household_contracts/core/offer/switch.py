"""When the household can switch to an offer.

The earliest start is the day after the current contract's regular end or,
where a price change opened a special cancellation, the day after that one.

Spec: DLN-10.
"""

from __future__ import annotations

from collections.abc import Iterable, Mapping
from dataclasses import dataclass
from datetime import date
from typing import Any

from ..constants import (
    DEADLINE_SPECIAL_CANCEL_BY,
    RENEWAL_FIXED,
    RENEWAL_INDEFINITE,
    RENEWAL_NONE,
)
from ..dates import ONE_DAY, add_duration, last_notice_day
from ..model.entities import (
    Contract,
)
from ..terms import has_term, renewal_notice, term_end

# --- Switch dates (DLN-10) ------------------------------------------------------------


@dataclass(frozen=True, slots=True)
class _End:
    """An end the current contract can reach and the last day to cancel."""

    end: date | None
    cancel: date | None
    # Ended any day by `renewal_notice` (`indefinite` after E₁ or without M).
    open_ended: bool


def _regular_end(contract: Contract, today: date) -> _End:
    """`next_possible_end` with its last day to cancel. Spec: IFC-01."""
    if contract.end is not None:
        return _End(contract.end, None, False)
    if contract.renewal == RENEWAL_NONE:
        return _End(term_end(contract, 1), None, False)
    if has_term(contract) and contract.notice_period is not None:
        k = 1
        while (end := term_end(contract, k)) is not None:
            cancel = last_notice_day(end, contract.notice_period)
            if cancel >= today:
                return _End(end, cancel, False)
            k += 1
    if contract.renewal == RENEWAL_INDEFINITE:
        notice = renewal_notice(contract)
        end = add_duration(today, notice)
        first = term_end(contract, 1) if has_term(contract) else None
        if first is not None:
            end = max(end, first)
        return _End(end, max(today, last_notice_day(end, notice)), True)
    return _End(None, None, False)


def earliest_start(current: Contract | None, today: date) -> date:
    """The day after the current contract's earliest end, else tomorrow."""
    if current is None:
        return today + ONE_DAY
    end = _regular_end(current, today).end
    return today + ONE_DAY if end is None else end + ONE_DAY


def _end_before(contract: Contract, regular: _End, day: date, today: date) -> _End:
    """The latest end the contract can reach on or before `day`.

    `day` lies after the regular end. An `indefinite` contract can end on
    `day` itself when the renewal notice still reaches it; a `fixed` one at
    its latest term end on or before `day`. Otherwise the regular end.
    """
    if contract.end is not None or regular.end is None:
        return regular
    if contract.renewal == RENEWAL_INDEFINITE:
        notice = renewal_notice(contract)
        cancel = last_notice_day(day, notice)
        if cancel >= today:
            return _End(day, cancel, True)
        return regular
    if contract.renewal == RENEWAL_FIXED and contract.notice_period is not None:
        best = regular
        k = 1
        while (end := term_end(contract, k)) is not None and end <= day:
            cancel = last_notice_day(end, contract.notice_period)
            if cancel >= today and best.end is not None and end >= best.end:
                best = _End(end, cancel, False)
            k += 1
        return best
    return regular


def _special(
    records: Iterable[Mapping[str, Any]], contract: Contract, start: date, today: date
) -> tuple[str, date] | None:
    """An open `special_cancel_by` of the contract reaching an end before S.

    Its end is the day before the later of the notice `effective` and
    tomorrow; an overdue one is no longer open.

    Spec: IFC-04, DAT-07.
    """
    found: list[tuple[date, str]] = []
    for record in records:
        if (
            record.get("kind") != DEADLINE_SPECIAL_CANCEL_BY
            or record.get("contract_key") != contract.contract_key
        ):
            continue
        day = date.fromisoformat(record["date"])
        effective = date.fromisoformat(record["effective"])
        if day < today:
            continue
        if max(effective, today + ONE_DAY) - ONE_DAY < start:
            found.append((day, record["key"]))
    if not found:
        return None
    day, key = min(found)
    return key, day


def switch_dates(
    current: Contract | None,
    offer: Contract,
    start: date,
    today: date,
    records: Iterable[Mapping[str, Any]],
) -> dict[str, Any]:
    """The switch dates of DLN-10 as the response shows them.

    `records` are the listed deadline records of the service.
    All dates are last days for a notice to arrive; no lead days apply.

    Spec: DLN-02.
    """
    first_end = term_end(offer, 1) if has_term(offer) else None
    first_cancel = None
    if first_end is not None and offer.renewal != RENEWAL_NONE:
        first_cancel = (
            None
            if offer.notice_period is None
            else last_notice_day(first_end, offer.notice_period)
        )
    result: dict[str, Any] = {
        "current_end": None,
        "cancelled": False,
        "last_cancel_day": None,
        "earliest_start": (today + ONE_DAY).isoformat(),
        "gap_days": None,
        "overlap_days": None,
        "special_cancellation": None,
        "offer_first_end": None if first_end is None else first_end.isoformat(),
        "offer_first_cancel_by": (
            None if first_cancel is None else first_cancel.isoformat()
        ),
    }
    if current is None:
        return result
    regular = _regular_end(current, today)
    reached = regular
    gap = overlap = 0
    special = None
    if regular.end is not None:
        result["earliest_start"] = (regular.end + ONE_DAY).isoformat()
        if start - ONE_DAY > regular.end:
            reached = _end_before(current, regular, start - ONE_DAY, today)
            gap = (start - (reached.end or regular.end)).days - 1
        elif start <= regular.end:
            special = _special(records, current, start, today)
            if special is None:
                overlap = (regular.end - start).days + 1
    result |= {
        "current_end": None if reached.end is None else reached.end.isoformat(),
        "cancelled": current.end is not None,
        "last_cancel_day": None
        if reached.cancel is None
        else reached.cancel.isoformat(),
        "gap_days": gap,
        "overlap_days": overlap,
        "special_cancellation": (
            None
            if special is None
            else {"key": special[0], "date": special[1].isoformat()}
        ),
    }
    return result
