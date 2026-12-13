"""Expected balance of a billing period and recommended advance (CAL-12, CAL-14).

Pure Python without Home Assistant imports. Amounts are exact `Fraction`s
(CAL-01) and floats only in `attributes` and `response`; nothing here logs
them (SEC-07). The billing period and its instalments (DAT-15, DAT-16) and
the meter's daily consumption are passed in.

Signs [F-33]: a positive balance is money for the household. For
consumption, `balance` = advances − (costs so far + projected costs); for
feed-in, `balance` = (revenue so far + projected revenue) − advances.
"""

from __future__ import annotations

import math
from collections.abc import Iterable, Mapping, Sequence
from dataclasses import dataclass
from datetime import date
from fractions import Fraction
from typing import TYPE_CHECKING, Any, Final, Protocol

from .billing import (
    advance_on,
    billing_period_on,
    period_instalments,
    sorted_advances,
)
from .calculator import ONE_DAY, contract_last_day, contract_on, fixed_cost_on
from .domain_const import CATEGORY_ELECTRICITY_FEED_IN, DEFAULT_ADVANCE_INTERVAL
from .forecast import Projection, project, twelve_months_after

if TYPE_CHECKING:
    from .model import Service

# Months in the year a recommended advance covers (CAL-14).
YEAR_MONTHS: Final = 12


class InstalmentLike(Protocol):
    """An instalment of an advance schedule: due date, attributed day and
    gross amount (DAT-15)."""

    @property
    def due(self) -> date: ...

    @property
    def covers(self) -> date: ...

    @property
    def amount(self) -> Any: ...


class MeterDayLike(Protocol):
    """A meter day: consumption and its gross cost (`consumption.py`)."""

    @property
    def consumption(self) -> Fraction: ...

    @property
    def cost(self) -> Fraction: ...


@dataclass(frozen=True, slots=True)
class Month:
    """Costs (or revenue) of one calendar month of the period, gross."""

    month: str
    actual: Fraction
    projected: Fraction


@dataclass(frozen=True, slots=True)
class PeriodInstalment:
    """An instalment of the billing period: real due date, the attributed day
    that assigns it to the period (DAT-15) [F-36] and the gross amount."""

    due: date
    covers: date
    amount: Fraction


@dataclass(frozen=True, slots=True)
class Balance:
    """The expected balance of the billing period containing `as_of`.

    `so_far` and `projected` are costs, or revenue for feed-in.
    `recommended_advance` and `balance_neutral_advance` are whole currency
    units, or None where not available (CAL-14).
    """

    as_of: date
    period_start: date
    period_end: date
    feed_in: bool
    instalments: tuple[PeriodInstalment, ...]
    so_far: Fraction
    projection: Projection
    months: tuple[Month, ...]
    interval_months: int
    recommended_advance: int | None
    balance_neutral_advance: int | None

    @property
    def projected(self) -> Fraction:
        """Projected costs or revenue from `as_of` to the period end."""
        return self.projection.costs

    @property
    def advances(self) -> Fraction:
        """The instalments of the period, including those to come."""
        return sum((i.amount for i in self.instalments), Fraction(0))

    @property
    def advances_due_so_far(self) -> Fraction:
        """The instalments of the period due on or before `as_of`."""
        return sum(
            (i.amount for i in self.instalments if i.due <= self.as_of),
            Fraction(0),
        )

    @property
    def balance(self) -> Fraction:
        """Positive: money for the household [F-33]."""
        total = self.so_far + self.projected
        if self.feed_in:
            return total - self.advances
        return self.advances - total

    def attributes(self) -> dict[str, Any]:
        """The attributes of the entity "Expected balance" (IFC-12)."""
        so_far, projected = (
            ("revenue_so_far", "revenue_projected")
            if self.feed_in
            else ("costs_so_far", "costs_projected")
        )
        return {
            "period_start": self.period_start.isoformat(),
            "period_end": self.period_end.isoformat(),
            "advances": float(self.advances),
            "advances_due_so_far": float(self.advances_due_so_far),
            so_far: float(self.so_far),
            projected: float(self.projected),
            "projection": self.projection.projection,
            "basis_days": dict(self.projection.basis_days),
            "assumed_prices": self.projection.assumed_prices,
            "recommended_advance": self.recommended_advance,
            "balance_neutral_advance": self.balance_neutral_advance,
            "interval_months": self.interval_months,
        }

    def response(self) -> dict[str, Any]:
        """The figures of `forecast_balance` (IFC-13), without envelope."""
        return {
            "date": self.as_of.isoformat(),
            "balance": float(self.balance),
            **self.attributes(),
            "instalments": [
                {
                    "due": i.due.isoformat(),
                    "covers": i.covers.isoformat(),
                    "amount": float(i.amount),
                }
                for i in self.instalments
            ],
            "months": [
                {
                    "month": m.month,
                    "actual": float(m.actual),
                    "projected": float(m.projected),
                    "total": float(m.actual + m.projected),
                }
                for m in self.months
            ],
        }


@dataclass(frozen=True, slots=True)
class BillingInputs:
    """The billing period containing a day, its instalments (assigned by
    their attributed day, DAT-15) and interval."""

    start: date
    end: date
    instalments: tuple[InstalmentLike, ...]
    interval_months: int


def billing_inputs(service: Service, day: date) -> BillingInputs | None:
    """What CAL-12 needs for `day` from DAT-15 and DAT-16, or None.

    None without a contract on `day`, and for a contract without billing
    data: neither an advance payment nor `billing_first_end` (as DLN-09).
    The interval is that of the schedule entry in force on `day`, else of
    the first entry, else the default of 1 month.
    """
    contract = contract_on(service, day)
    if contract is None or not contract.has_billing_data:
        return None
    period = billing_period_on(contract, day)
    if period is None:
        return None
    entry = advance_on(contract, day) or next(iter(sorted_advances(contract)), None)
    return BillingInputs(
        start=period.start,
        end=period.end,
        instalments=tuple(period_instalments(contract, period.start, period.end)),
        interval_months=DEFAULT_ADVANCE_INTERVAL
        if entry is None
        else entry.interval_months,
    )


def is_feed_in(service: Service) -> bool:
    """Whether amounts are received, not paid (DAT-15)."""
    return service.category == CATEGORY_ELECTRICITY_FEED_IN


def whole(amount: Fraction, feed_in: bool) -> int:
    """Rounded to a whole currency unit: up, for feed-in down (CAL-14)."""
    return math.floor(amount) if feed_in else math.ceil(amount)


def instalments_per_year(interval_months: int) -> int:
    """Instalments in 12 months at an interval of 1, 2, 3, 6 or 12 months."""
    return YEAR_MONTHS // interval_months


def actual_day_cost(
    service: Service, day: date, meter_days: Mapping[date, MeterDayLike] | None
) -> Fraction:
    """Gross costs of a past day: fixed (CAL-07) plus metered (CAL-09)."""
    meter = None if meter_days is None else meter_days.get(day)
    return fixed_cost_on(service, day) + (Fraction(0) if meter is None else meter.cost)


def _months(
    actual: Iterable[tuple[date, Fraction]], projected: Projection
) -> tuple[Month, ...]:
    split: dict[str, list[Fraction]] = {}
    for day, cost in actual:
        split.setdefault(f"{day:%Y-%m}", [Fraction(0), Fraction(0)])[0] += cost
    for entry in projected.days:
        split.setdefault(f"{entry.day:%Y-%m}", [Fraction(0), Fraction(0)])[1] += (
            entry.cost
        )
    return tuple(Month(month, a, p) for month, (a, p) in sorted(split.items()))


def _recommended(
    service: Service,
    period_end: date,
    meter_days: Mapping[date, Fraction] | None,
    as_of: date,
    interval_months: int,
    feed_in: bool,
) -> int | None:
    """The projected 12 months after the period ÷ their instalments (CAL-14).

    None if the contract ends with the period: no period follows.
    """
    contract = contract_on(service, period_end)
    last = None if contract is None else contract_last_day(contract)
    if contract is None or (last is not None and last <= period_end):
        return None
    first, end = twelve_months_after(period_end)
    year = project(service, first, end, meter_days, as_of)
    if not year.available:
        return None
    return whole(year.costs / instalments_per_year(interval_months), feed_in)


def _balance_neutral(
    instalments: Sequence[PeriodInstalment],
    balance: Fraction,
    as_of: date,
    feed_in: bool,
) -> int | None:
    """The uniform instalment for the rest of the period that zeroes it.

    The instalments still due after `as_of` plus −balance (for feed-in plus
    balance), spread over them; never below zero. None without such an
    instalment.
    """
    remaining = [i.amount for i in instalments if i.due > as_of]
    if not remaining:
        return None
    change = balance if feed_in else -balance
    value = (sum(remaining, Fraction(0)) + change) / len(remaining)
    return max(0, whole(value, feed_in))


def expected_balance(
    service: Service,
    period_start: date,
    period_end: date,
    instalments: Iterable[InstalmentLike],
    interval_months: int,
    meter_days: Mapping[date, MeterDayLike] | None,
    as_of: date,
) -> Balance:
    """The expected balance of the period from `period_start` to `period_end`.

    `as_of` lies in the period: the days before it are actual (CAL-11 without
    bonuses), the rest projected (CAL-13) with meter data from before it.
    `instalments` are those whose attributed day lies in the period (others
    are ignored; their due date may lie after it) [F-36]; `interval_months` is the
    current interval (CAL-14). `meter_days` holds the days the projection and
    the actual costs need while a meter is bound, else None. Raises
    `CalculationError` where fixed costs cannot be computed.
    """
    if not period_start <= as_of <= period_end:
        raise ValueError("as_of lies outside the billing period")
    feed_in = is_feed_in(service)
    due = tuple(
        sorted(
            (
                PeriodInstalment(i.due, i.covers, Fraction(i.amount))
                for i in instalments
                if period_start <= i.covers <= period_end
            ),
            key=lambda i: (i.due, i.covers),
        )
    )
    actual: list[tuple[date, Fraction]] = []
    day = period_start
    while day < as_of:
        actual.append((day, actual_day_cost(service, day, meter_days)))
        day += ONE_DAY
    consumption = (
        None
        if meter_days is None
        else {d: m.consumption for d, m in meter_days.items()}
    )
    projection = project(service, as_of, period_end, consumption, as_of)
    so_far = sum((cost for _, cost in actual), Fraction(0))
    total = so_far + projection.costs
    advances = sum((i.amount for i in due), Fraction(0))
    balance = total - advances if feed_in else advances - total
    recommended = neutral = None
    if projection.available:
        recommended = _recommended(
            service, period_end, consumption, as_of, interval_months, feed_in
        )
        neutral = _balance_neutral(due, balance, as_of, feed_in)
    return Balance(
        as_of=as_of,
        period_start=period_start,
        period_end=period_end,
        feed_in=feed_in,
        instalments=due,
        so_far=so_far,
        projection=projection,
        months=_months(actual, projection),
        interval_months=interval_months,
        recommended_advance=recommended,
        balance_neutral_advance=neutral,
    )
