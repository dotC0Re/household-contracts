"""Contract terms and the price periods in force.

A contract's term ends, its last day and the period that prices a day are
derived here and nowhere else; deadlines, costs and the offer comparison all
read them through these functions.

Spec: CAL-04, CAL-06, DAT-08.
"""

from __future__ import annotations

from dataclasses import dataclass
from datetime import date
from typing import TYPE_CHECKING

from .constants import (
    DEFAULT_RENEWAL_NOTICE,
    RENEWAL_FIXED,
    RENEWAL_INDEFINITE,
    RENEWAL_NONE,
    RENEWALS,
)
from .dates import (
    ONE_DAY,
    DurationLike,
    add_duration,
    add_months,
    days_in_month,
    is_month_end,
    last_notice_day,
)
from .errors import CalculationError

if TYPE_CHECKING:
    from .model.entities import Contract, PricePeriod, Service


# --- Contract terms (CAL-06, DLN-01, IFC-01) ------------------------------------------


def has_term(contract: Contract) -> bool:
    """Whether `minimum_term` or `first_term_end` is given (M of DLN-01)."""
    return contract.minimum_term is not None or contract.first_term_end is not None


def term_end(contract: Contract, k: int) -> date | None:
    """The k-th term end Eₖ (k ≥ 1), or None without a term.

    Each Eₖ is computed from its base, so clamping never drifts. Beyond E₁
    only `fixed` renewal has term ends.
    """
    if k < 1:
        raise ValueError("k starts at 1")
    _check_renewal(contract)
    if k > 1 and (contract.renewal != RENEWAL_FIXED or not contract.renewal_months):
        return None
    extra = (k - 1) * (contract.renewal_months or 0)
    if contract.minimum_term is not None:
        return add_months(contract.start, contract.minimum_term + extra) - ONE_DAY
    first = contract.first_term_end
    if first is None:
        return None
    result = add_months(first, extra)
    if is_month_end(first):
        result = result.replace(day=days_in_month(result))
    return result


def _check_renewal(contract: Contract) -> None:
    """Raise `CalculationError` for a renewal this release does not know.

    Stored data is not validated on reading, so a value written by a newer
    release reaches the computation; treating it as one of the known values
    would give wrong deadlines without a trace.

    Spec: ARC-02, STO-02.
    """
    if contract.renewal not in RENEWALS:
        raise CalculationError(f"unknown renewal {contract.renewal!r}")


def contract_last_day(contract: Contract) -> date | None:
    """Known last day of a contract: `end`, else E₁ for renewal `none`."""
    if contract.end is not None:
        return contract.end
    _check_renewal(contract)
    if contract.renewal == RENEWAL_NONE:
        return term_end(contract, 1)
    return None


def renewal_notice(contract: Contract) -> DurationLike:
    """`renewal_notice`, default 1 month. Spec: DAT-06."""
    if contract.renewal_notice is not None:
        return contract.renewal_notice
    return _Duration(*DEFAULT_RENEWAL_NOTICE)


@dataclass(frozen=True, slots=True)
class _Duration:
    number: int
    unit: str


def next_possible_end(contract: Contract, today: date) -> date | None:
    """Earliest last day a cancellation given today can reach.

    `end` if set; otherwise the next Eₖ whose `cancel_by` date is not past;
    otherwise, for `indefinite`, the later of E₁ and today + `renewal_notice`.
    For renewal `none` without `end` the contract ends at E₁ by itself.

    Spec: IFC-01.
    """
    if contract.end is not None:
        return contract.end
    if contract.renewal == RENEWAL_NONE:
        return term_end(contract, 1)
    if has_term(contract) and contract.notice_period is not None:
        k = 1
        while True:
            end = term_end(contract, k)
            if end is None:
                break
            if last_notice_day(end, contract.notice_period) >= today:
                return end
            k += 1
    if contract.renewal == RENEWAL_INDEFINITE:
        by_notice = add_duration(today, renewal_notice(contract))
        first = term_end(contract, 1) if has_term(contract) else None
        return by_notice if first is None else max(first, by_notice)
    return None


# --- Contracts and periods in force (CAL-04, DAT-08) ----------------------------------


@dataclass(frozen=True, slots=True)
class PeriodSpan:
    """The days a price period counts for within its contract.

    `last` is None while both the period and the contract are open. An
    inactive period starts after the contract's known last day.

    Spec: DAT-08.
    """

    period: PricePeriod
    first: date
    last: date | None
    active: bool

    def covers(self, day: date) -> bool:
        """Whether the period is active on `day`."""
        return (
            self.active
            and self.first <= day
            and (self.last is None or day <= self.last)
        )


def sorted_contracts(service: Service) -> list[Contract]:
    """Contracts of a service ordered by `start`."""
    return sorted(service.contracts, key=lambda contract: contract.start)


def contract_on(service: Service, day: date) -> Contract | None:
    """The contract in force on `day`, or None in a gap."""
    for contract in service.contracts:
        last = contract_last_day(contract)
        if contract.start <= day and (last is None or day <= last):
            return contract
    return None


def period_spans(contract: Contract) -> list[PeriodSpan]:
    """Spans of all price periods of a contract, ordered by `valid_from`.

    An open `valid_to` runs until the day before the next period or the
    contract's last day; every span is cut at the contract's last day.
    """
    last_day = contract_last_day(contract)
    periods = sorted(contract.price_periods, key=lambda period: period.valid_from)
    spans: list[PeriodSpan] = []
    for index, period in enumerate(periods):
        last = period.valid_to
        if last is None and index + 1 < len(periods):
            last = periods[index + 1].valid_from - ONE_DAY
        if last_day is not None:
            last = last_day if last is None else min(last, last_day)
        active = last_day is None or period.valid_from <= last_day
        spans.append(PeriodSpan(period, period.valid_from, last, active))
    return spans


def active_period(contract: Contract, day: date) -> PricePeriod | None:
    """The active price period of a contract covering `day`, or None."""
    for span in period_spans(contract):
        if span.covers(day):
            return span.period
    return None


def is_period_active(contract: Contract, period: PricePeriod) -> bool:
    """Whether a period counts at all: it does not start after the contract end."""
    last_day = contract_last_day(contract)
    return last_day is None or period.valid_from <= last_day
