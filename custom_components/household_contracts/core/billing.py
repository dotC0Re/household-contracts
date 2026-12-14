"""Advance payments and billing periods (DAT-15, DAT-16, release 0.3), and
which billing period a bill settles (DAT-18, release 0.7.0).

Pure Python without Home Assistant imports. The instalments of a contract's
advance payment schedule and its billing periods are derived from the stored
data with the month arithmetic of CAL-06; nothing is stored here. The
"contract end" is the known last day (`end`, else E₁ for renewal `none`).
"""

from __future__ import annotations

from collections.abc import Iterator
from dataclasses import dataclass
from datetime import date
from decimal import Decimal
from typing import TYPE_CHECKING

from .dates import ONE_DAY, add_months, days_in_month, is_month_end
from .terms import contract_last_day

if TYPE_CHECKING:
    from .model.entities import Advance, Bill, Contract

# Safety bound of the derivations (100 years of monthly entries); dates are
# limited to 2000 to 2099 (DAT-12), so valid data never reaches it.
MAX_STEPS = 1300


# --- Advance payments (DAT-15) --------------------------------------------------------


@dataclass(frozen=True, slots=True)
class Instalment:
    """One instalment of an advance payment schedule.

    `amount` is gross as paid (received for feed-in); `advance_id` and
    `interval_months` are those of the schedule entry it comes from. `covers`
    is the attributed day that assigns it to a billing period: `due` itself,
    or for an entry paid in arrears `due` − `interval_months` months,
    the start of the interval it pays for.

    Spec: DAT-15, CAL-06, F-36.
    """

    due: date
    amount: Decimal
    advance_id: str
    interval_months: int
    covers: date


def attributed_day(advance: Advance, due: date) -> date:
    """The day an instalment due on `due` is attributed to. Spec: DAT-15, F-36."""
    if advance.in_arrears:
        return add_months(due, -advance.interval_months)
    return due


def is_advance_active(contract: Contract, advance: Advance) -> bool:
    """Whether an entry's first instalment lies on or before the contract end,
    by its attributed day.

    An entry after the end is kept but inactive: it has no instalments.

    Spec: DAT-15.
    """
    last = contract_last_day(contract)
    return last is None or attributed_day(advance, advance.valid_from) <= last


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
    The contract end limits an entry paid in arrears by the attributed day
    (`covers`), the next entry by the due date. Ordered by `due`.

    Spec: F-36.
    """
    return _select(contract, first, last, by_covers=False)


def period_instalments(contract: Contract, start: date, end: date) -> list[Instalment]:
    """The instalments of the billing period from `start` to `end`: those
    whose attributed day (`covers`) lies in it.

    For an entry not paid in arrears this is its due date, so these are the
    instalments due in the period. Ordered by `due`.

    Spec: CAL-12, F-36.
    """
    return _select(contract, start, end, by_covers=True)


def _select(
    contract: Contract, first: date, last: date, *, by_covers: bool
) -> list[Instalment]:
    """The instalments whose due date (or attributed day) lies in the range."""
    contract_last = contract_last_day(contract)
    entries = sorted_advances(contract)
    result: list[Instalment] = []
    for index, advance in enumerate(entries):
        following = entries[index + 1].valid_from if index + 1 < len(entries) else None
        for due in _every(advance.valid_from, advance.interval_months):
            covers = attributed_day(advance, due)
            if following is not None and due >= following:
                break
            if contract_last is not None and covers > contract_last:
                break
            key = covers if by_covers else due
            if key > last:
                break
            if key >= first:
                result.append(
                    Instalment(
                        due,
                        advance.amount,
                        advance.advance_id,
                        advance.interval_months,
                        covers,
                    )
                )
    result.sort(key=lambda instalment: instalment.due)
    return result


def _every(start: date, months: int) -> Iterator[date]:
    """`start`, `start` + n, `start` + 2n … months, each from `start`."""
    for step in range(MAX_STEPS):
        yield add_months(start, step * months)


# --- Billing periods (DAT-16) ---------------------------------------------------------


@dataclass(frozen=True, slots=True)
class BillingPeriod:
    """One billing period of a contract, both days inclusive.

    `number` counts from 1 at the contract start. `end` is the contract end
    for the last period of a contract that has one.

    Spec: DAT-16.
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


def period_ending(contract: Contract, end: date) -> BillingPeriod | None:
    """The billing period of a contract with billing data that ends on `end`,
    or None.

    Spec: DLN-09, DAT-18.
    """
    if not contract.has_billing_data:
        return None
    for period in iter_billing_periods(contract):
        if period.end >= end:
            return period if period.end == end else None
    return None


def is_matched(contract: Contract, bill: Bill) -> bool:
    """Whether a bill settles a billing period of its contract.

    A bill is matched when its contract has billing data and one of its
    billing periods ends on the bill's `period_end`; otherwise it is kept as
    unmatched.

    Spec: DAT-18, D-93.
    """
    return period_ending(contract, bill.period_end) is not None
