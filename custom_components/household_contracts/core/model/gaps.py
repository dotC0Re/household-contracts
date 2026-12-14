"""Gaps between contracts and price periods, accepted with a repair issue.

Spec: DAT-12, IFC-07.
"""

from __future__ import annotations

from dataclasses import dataclass
from datetime import date

from ..constants import (
    GAP_CONTRACT,
    GAP_PERIOD,
)
from ..terms import contract_last_day, period_spans, sorted_contracts
from .entities import Service

# --- Gaps accepted with a repair issue (DAT-12, IFC-07) -------------------------------


@dataclass(frozen=True, slots=True)
class Gap:
    """Days without an active price period inside a contract (`period_gap`),
    or between two contracts of a service with a price entity
    (`contract_gap`, `contract_id` of the later contract). `last` is None
    for a trailing gap of an open-ended contract.
    """

    kind: str
    contract_id: str
    first: date
    last: date | None


def find_gaps(service: Service) -> list[Gap]:
    """Gaps of a valid service, ordered by contract start and date."""
    gaps: list[Gap] = []
    contracts = sorted_contracts(service)
    for contract in contracts:
        cursor: date | None = contract.start
        end = contract_last_day(contract)
        for span in period_spans(contract):
            if not span.active or cursor is None:
                continue
            if span.first > cursor:
                gaps.append(
                    Gap(
                        GAP_PERIOD,
                        contract.contract_id,
                        cursor,
                        _day_before(span.first),
                    )
                )
            cursor = None if span.last is None else max(cursor, _day_after(span.last))
        if cursor is not None and (end is None or cursor <= end):
            gaps.append(Gap(GAP_PERIOD, contract.contract_id, cursor, end))
    if service.has_price_entity:
        for before, after in zip(contracts, contracts[1:], strict=False):
            last = contract_last_day(before)
            if last is not None and after.start > _day_after(last):
                gaps.append(
                    Gap(
                        GAP_CONTRACT,
                        after.contract_id,
                        _day_after(last),
                        _day_before(after.start),
                    )
                )
    return gaps


def _day_before(day: date) -> date:
    return date.fromordinal(day.toordinal() - 1)


def _day_after(day: date) -> date:
    return date.fromordinal(day.toordinal() + 1)
