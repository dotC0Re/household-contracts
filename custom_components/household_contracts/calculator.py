"""Calculation (CAL-01 to CAL-07): dates, prices and fixed costs.

Pure Python without Home Assistant imports. Amounts are stored as
`Decimal` and computed as exact `Fraction`s (CAL-01, D-01); nothing is
rounded here. Callers convert to float only for output.
"""

from __future__ import annotations

import calendar
from collections.abc import Iterator
from dataclasses import dataclass
from datetime import date, timedelta
from decimal import Decimal
from fractions import Fraction
from typing import TYPE_CHECKING, Protocol

from .domain_const import (
    BASIS_PER_DAY,
    BASIS_PER_MONTH,
    BASIS_PER_YEAR,
    DEFAULT_RENEWAL_NOTICE,
    GAS_UNIT_M3,
    KIND_UNIT_PRICE,
    RENEWAL_FIXED,
    RENEWAL_INDEFINITE,
    RENEWAL_NONE,
    RENEWALS,
    UNIT_DAYS,
    UNIT_MONTHS,
    UNIT_WEEKS,
)

if TYPE_CHECKING:
    from .model import Component, Contract, PricePeriod, Service

ONE_DAY = timedelta(days=1)


class CalculationError(ValueError):
    """Stored data does not allow the calculation (validation prevents it)."""


class DurationLike(Protocol):
    """A number with a unit: `days`, `weeks` or `months`."""

    number: int
    unit: str


# --- Date arithmetic (CAL-06) ---------------------------------------------------------


def days_in_month(day: date) -> int:
    """Number of days of the calendar month of `day`."""
    return calendar.monthrange(day.year, day.month)[1]


def days_in_year(day: date) -> int:
    """Number of days of the calendar year of `day` (365 or 366)."""
    return 366 if calendar.isleap(day.year) else 365


def is_month_end(day: date) -> bool:
    """Whether `day` is the last day of its month."""
    return day.day == days_in_month(day)


def add_months(day: date, months: int) -> date:
    """`day` + `months`, keeping the day of month or clamping to the month end.

    § 188 Abs. 3 BGB: a missing day in a shorter target month becomes its
    last day. `months` may be negative.
    """
    index = day.year * 12 + day.month - 1 + months
    year, month = divmod(index, 12)
    month += 1
    return date(year, month, min(day.day, calendar.monthrange(year, month)[1]))


def add_duration(day: date, duration: DurationLike) -> date:
    """`day` + a duration in days, weeks or months."""
    if duration.unit == UNIT_DAYS:
        return day + timedelta(days=duration.number)
    if duration.unit == UNIT_WEEKS:
        return day + timedelta(weeks=duration.number)
    if duration.unit == UNIT_MONTHS:
        return add_months(day, duration.number)
    raise CalculationError(f"unknown duration unit {duration.unit!r}")


def earliest_end(notice_day: date, duration: DurationLike) -> date:
    """Earliest end reached by notice given on `notice_day`: t + N (CAL-06)."""
    return add_duration(notice_day, duration)


def last_notice_day(end: date, duration: DurationLike) -> date:
    """Latest day R with R + N ≤ `end` (CAL-06).

    Example: 2027-02-28 with 1 month gives 2027-01-31.
    """
    if duration.unit != UNIT_MONTHS:
        days = duration.number * (7 if duration.unit == UNIT_WEEKS else 1)
        if duration.unit not in (UNIT_DAYS, UNIT_WEEKS):
            raise CalculationError(f"unknown duration unit {duration.unit!r}")
        return end - timedelta(days=days)
    # R ↦ R + N months is monotone; start at or below the answer and step up.
    candidate = add_months(end, -duration.number)
    while add_months(candidate, duration.number) > end:
        candidate -= ONE_DAY
    while add_months(candidate + ONE_DAY, duration.number) <= end:
        candidate += ONE_DAY
    return candidate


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
    would give wrong deadlines without a trace (ARC-02, STO-02).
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


def cancel_by_date(contract: Contract, k: int) -> date | None:
    """Last day to give `notice_period` before Eₖ (DLN-01), or None."""
    end = term_end(contract, k)
    if end is None or contract.notice_period is None:
        return None
    return last_notice_day(end, contract.notice_period)


def renewal_notice(contract: Contract) -> DurationLike:
    """`renewal_notice`, default 1 month (DAT-06)."""
    if contract.renewal_notice is not None:
        return contract.renewal_notice
    return _Duration(*DEFAULT_RENEWAL_NOTICE)


@dataclass(frozen=True, slots=True)
class _Duration:
    number: int
    unit: str


def next_possible_end(contract: Contract, today: date) -> date | None:
    """Earliest last day a cancellation given today can reach (IFC-01).

    `end` if set; otherwise the next Eₖ whose `cancel_by` date is not past;
    otherwise, for `indefinite`, the later of E₁ and today + `renewal_notice`.
    For renewal `none` without `end` the contract ends at E₁ by itself.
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
    """The days a price period counts for within its contract (DAT-08).

    `last` is None while both the period and the contract are open. An
    inactive period starts after the contract's known last day.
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


# --- Tax, conversion and gross amounts (CAL-02, CAL-05, DAT-04, DAT-05) ---------------


def tax_rate_on(service: Service, day: date) -> Decimal | None:
    """Tax rate in percent with the latest `valid_from` on or before `day`."""
    best = None
    for period in service.tax_periods:
        if period.valid_from <= day and (
            best is None or period.valid_from > best.valid_from
        ):
            best = period
    return None if best is None else best.rate


def conversion_factor_on(service: Service, day: date) -> Fraction | None:
    """Gas factor calorific value × z-number on `day`, not rounded (DAT-05)."""
    best = None
    for period in service.conversion_periods:
        if period.valid_from <= day and (
            best is None or period.valid_from > best.valid_from
        ):
            best = period
    if best is None:
        return None
    return Fraction(best.calorific_value) * Fraction(best.z_number)


def gross(net: Fraction | Decimal, rate: Decimal) -> Fraction:
    """gross = net × (1 + rate/100) (CAL-02)."""
    return Fraction(net) * (1 + Fraction(rate) / 100)


def _gross_component(
    service: Service, component: Component, net: Fraction, day: date
) -> Fraction:
    if not component.taxed:
        return net
    rate = tax_rate_on(service, day)
    if rate is None:
        raise CalculationError("taxed component on a day without a tax period")
    return gross(net, rate)


def component_day_net(component: Component, day: date) -> Fraction:
    """Net amount of a fixed component on `day`, prorated by days (CAL-03)."""
    net = Fraction(component.net)
    if component.basis == BASIS_PER_DAY:
        return net
    if component.basis == BASIS_PER_MONTH:
        return net / days_in_month(day)
    if component.basis == BASIS_PER_YEAR:
        return net / days_in_year(day)
    raise CalculationError(f"component basis {component.basis!r} is not fixed")


def component_gross_on(service: Service, component: Component, day: date) -> Fraction:
    """Gross amount of one component on `day`: per unit, or per day if fixed."""
    if component.kind == KIND_UNIT_PRICE:
        net = Fraction(component.net)
    else:
        net = component_day_net(component, day)
    return _gross_component(service, component, net, day)


# --- Unit price in force (CAL-04, CAL-05) ---------------------------------------------


@dataclass(frozen=True, slots=True)
class UnitPrice:
    """Unit price in force on a day, per unit of the price entity.

    For gas in m³ `gross` and `net` are per m³ (per kWh × `factor`);
    otherwise per kWh or m³ as counted. `tax_rate` is the rate of the day,
    None without a tax period (only possible with untaxed components).
    """

    gross: Fraction
    net: Fraction
    tax_rate: Decimal | None
    factor: Fraction | None
    valid_from: date
    contract_key: str
    contract_id: str
    period_id: str


def unit_price_on(service: Service, day: date) -> UnitPrice | None:
    """Gross unit price in force on `day`, or None (CAL-04).

    None without a contract, without an active period, or with a period
    that has no `unit_price` component.
    """
    contract = contract_on(service, day)
    if contract is None:
        return None
    period = active_period(contract, day)
    if period is None:
        return None
    components = [c for c in period.components if c.kind == KIND_UNIT_PRICE]
    if not components:
        return None
    net = sum((Fraction(c.net) for c in components), Fraction(0))
    total = sum(
        (_gross_component(service, c, Fraction(c.net), day) for c in components),
        Fraction(0),
    )
    factor = None
    if service.gas_unit == GAS_UNIT_M3:
        factor = conversion_factor_on(service, day)
        if factor is None:
            raise CalculationError("gas in m³ on a day without a conversion period")
        net *= factor
        total *= factor
    return UnitPrice(
        gross=total,
        net=net,
        tax_rate=tax_rate_on(service, day),
        factor=factor,
        valid_from=period.valid_from,
        contract_key=contract.contract_key,
        contract_id=contract.contract_id,
        period_id=period.period_id,
    )


# --- Fixed costs (CAL-07, ENE-02) -----------------------------------------------------


def fixed_cost_on(service: Service, day: date) -> Fraction:
    """Gross sum of the non-`unit_price` components active on `day` (CAL-07)."""
    contract = contract_on(service, day)
    if contract is None:
        return Fraction(0)
    period = active_period(contract, day)
    if period is None:
        return Fraction(0)
    return _period_fixed_cost(service, period, day)


def _period_fixed_cost(service: Service, period: PricePeriod, day: date) -> Fraction:
    total = Fraction(0)
    for component in period.components:
        if component.kind != KIND_UNIT_PRICE:
            total += component_gross_on(service, component, day)
    return total


def first_contract_start(service: Service) -> date | None:
    """Start of the earliest contract, where the fixed-cost series begins."""
    return min((c.start for c in service.contracts), default=None)


def has_fixed_components(service: Service) -> bool:
    """Whether any active period has a fixed component (ENE-02)."""
    return any(
        component.kind != KIND_UNIT_PRICE
        for contract in service.contracts
        for period in contract.price_periods
        if is_period_active(contract, period)
        for component in period.components
    )


@dataclass(frozen=True, slots=True)
class DailyCost:
    """Fixed costs of one day and cumulated from the first contract start."""

    day: date
    cost: Fraction
    cumulative: Fraction


def fixed_cost_series(
    service: Service, through: date, since: date | None = None
) -> Iterator[DailyCost]:
    """One entry per day from the first contract start through `through`.

    `cumulative` always counts from the first contract start; with `since`
    only the days from `since` on are yielded (ENE-04 rewrites). Days
    without a contract or period cost 0.
    """
    first = first_contract_start(service)
    if first is None or through < first:
        return
    costs: dict[date, Fraction] = {}
    for contract in service.contracts:
        for span in period_spans(contract):
            if not span.active:
                continue
            day = max(span.first, first)
            last = through if span.last is None else min(span.last, through)
            fixed = [c for c in span.period.components if c.kind != KIND_UNIT_PRICE]
            while day <= last:
                if fixed:
                    costs[day] = sum(
                        (component_gross_on(service, c, day) for c in fixed),
                        Fraction(0),
                    )
                day += ONE_DAY
    cumulative = Fraction(0)
    day = first
    while day <= through:
        cost = costs.get(day, Fraction(0))
        cumulative += cost
        if since is None or day >= since:
            yield DailyCost(day, cost, cumulative)
        day += ONE_DAY


def cumulative_fixed_costs(service: Service, through: date) -> Fraction:
    """Gross fixed costs from the first contract start through `through`."""
    total = Fraction(0)
    for entry in fixed_cost_series(service, through):
        total = entry.cumulative
    return total
