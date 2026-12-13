"""Advance payments and billing periods (DAT-15, DAT-16, release 0.3).

Pure Python without Home Assistant imports. The instalments of a contract's
advance payment schedule and its billing periods are derived from the stored
data with the month arithmetic of CAL-06; nothing is stored here. The
"contract end" is the known last day (`end`, else E₁ for renewal `none`).
"""

from __future__ import annotations

from collections.abc import Iterator
from dataclasses import dataclass
from datetime import date, timedelta
from decimal import Decimal
from typing import TYPE_CHECKING

from .calculator import add_months, contract_last_day, days_in_month, is_month_end

if TYPE_CHECKING:
    from .model import Advance, Contract

ONE_DAY = timedelta(days=1)
# Safety bound of the derivations (100 years of monthly entries); dates are
# limited to 2000 to 2099 (DAT-12), so valid data never reaches it.
MAX_STEPS = 1300


# --- Advance payments (DAT-15) --------------------------------------------------------


@dataclass(frozen=True, slots=True)
class Instalment:
    """One instalment of an advance payment schedule (DAT-15).

    `amount` is gross as paid (received for feed-in); `advance_id` and
    `interval_months` are those of the schedule entry it comes from.
    """

    due: date
    amount: Decimal
    advance_id: str
    interval_months: int


def is_advance_active(contract: Contract, advance: Advance) -> bool:
    """Whether an entry starts on or before the contract end (DAT-15).

    An entry after the end is kept but inactive: it has no instalments.
    """
    last = contract_last_day(contract)
    return last is None or advance.valid_from <= last


def sorted_advances(contract: Contract) -> list[Advance]:
    """The advance payment entries ordered by `valid_from`."""
    return sorted(contract.advances, key=lambda advance: advance.valid_from)


def advance_on(contract: Contract, day: date) -> Advance | None:
    """The schedule entry in force on `day`, or None.

    The entry with the latest `valid_from` on or before `day`; None before
    the first entry and after the contract end.
    """
    last = contract_last_day(contract)
    if day < contract.start or (last is not None and day > last):
        return None
    result = None
    for advance in sorted_advances(contract):
        if advance.valid_from > day:
            break
        result = advance
    return result


def instalments(contract: Contract, first: date, last: date) -> list[Instalment]:
    """The instalments of a contract due from `first` to `last` (inclusive).

    Each entry has instalments on `valid_from` and every `interval_months`
    months after it, each computed from `valid_from` (CAL-06, so 31 January
    monthly gives 28 or 29 February and 31 March), until the day before the
    next entry's `valid_from` or the contract end, whichever comes first.
    Ordered by `due`.
    """
    contract_last = contract_last_day(contract)
    entries = sorted_advances(contract)
    result: list[Instalment] = []
    for index, advance in enumerate(entries):
        stop = last
        if contract_last is not None:
            stop = min(stop, contract_last)
        if index + 1 < len(entries):
            stop = min(stop, entries[index + 1].valid_from - ONE_DAY)
        for due in _every(advance.valid_from, advance.interval_months):
            if due > stop:
                break
            if due >= first:
                result.append(
                    Instalment(
                        due, advance.amount, advance.advance_id, advance.interval_months
                    )
                )
    return result


def _every(start: date, months: int) -> Iterator[date]:
    """`start`, `start` + n, `start` + 2n … months, each from `start`."""
    for step in range(MAX_STEPS):
        yield add_months(start, step * months)


# --- Billing periods (DAT-16) ---------------------------------------------------------


@dataclass(frozen=True, slots=True)
class BillingPeriod:
    """One billing period of a contract (DAT-16), both days inclusive.

    `number` counts from 1 at the contract start. `end` is the contract end
    for the last period of a contract that has one.
    """

    number: int
    start: date
    end: date

    def contains(self, day: date) -> bool:
        """Whether `day` lies in the period."""
        return self.start <= day <= self.end


def billing_period_end(contract: Contract, k: int) -> date:
    """The nominal end of the k-th billing period (k ≥ 1), before the
    contract end cuts it.

    With `billing_first_end` F: E₁ = F and Eₖ = F + (k − 1) × `billing_months`
    months, each from F; a month-end F gives month ends (as term ends do,
    CAL-06). Without it: Eₖ = start + k × `billing_months` months − 1 day,
    so with the default of 12 months a period ends every 12 months after the
    contract start, minus one day.
    """
    if k < 1:
        raise ValueError("k starts at 1")
    months = contract.billing_months
    first = contract.billing_first_end
    if first is None:
        return add_months(contract.start, k * months) - ONE_DAY
    result = add_months(first, (k - 1) * months)
    if is_month_end(first):
        result = result.replace(day=days_in_month(result))
    return result


def iter_billing_periods(contract: Contract) -> Iterator[BillingPeriod]:
    """The billing periods of a contract from its start, in order.

    The last one ends at the contract end; an open-ended contract has
    endless periods, so the caller stops.
    """
    contract_last = contract_last_day(contract)
    start = contract.start
    for k in range(1, MAX_STEPS + 1):
        end = billing_period_end(contract, k)
        if contract_last is not None and end >= contract_last:
            yield BillingPeriod(k, start, contract_last)
            return
        if end < start:
            # Only for invalid data (`billing_first_end` before the start).
            return
        yield BillingPeriod(k, start, end)
        start = end + ONE_DAY


def billing_periods(
    contract: Contract, until: date | None = None
) -> list[BillingPeriod]:
    """The billing periods of a contract that start on or before `until`.

    Without `until` all periods up to the contract end; an open-ended
    contract then raises `ValueError`.
    """
    if until is None and contract_last_day(contract) is None:
        raise ValueError("an open-ended contract needs `until`")
    result: list[BillingPeriod] = []
    for period in iter_billing_periods(contract):
        if until is not None and period.start > until:
            break
        result.append(period)
    return result


def billing_period_on(contract: Contract, day: date) -> BillingPeriod | None:
    """The billing period containing `day`, or None outside the contract."""
    if day < contract.start:
        return None
    for period in iter_billing_periods(contract):
        if period.start > day:
            return None
        if day <= period.end:
            return period
    return None
