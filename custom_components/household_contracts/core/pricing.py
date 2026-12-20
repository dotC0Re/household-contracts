"""Prices of a day: tax rate, gas factor, unit price and fixed costs.

The pricing rules of CAL-02 to CAL-05 and CAL-07 live here once. Callers
that price a period with a rate of their own (the annual cost change, the
range costs, the monthly cost) use `period_unit_gross` and
`period_daily_fixed`, so that a new component basis or tax rule is a change
in one module. Amounts are exact `Fraction`s; nothing is rounded.
"""

from __future__ import annotations

from collections.abc import Iterable, Iterator
from dataclasses import dataclass
from datetime import date
from decimal import Decimal
from fractions import Fraction
from typing import TYPE_CHECKING, Protocol

from .constants import (
    BASIS_PER_DAY,
    BASIS_PER_MONTH,
    BASIS_PER_YEAR,
    GAS_UNIT_M3,
    KIND_UNIT_PRICE,
)
from .dates import ONE_DAY, days_in_month, days_in_year
from .errors import CalculationError
from .money import taxed
from .terms import active_period, contract_on, is_period_active, period_spans

if TYPE_CHECKING:
    from .model.entities import Component, PricePeriod, Service


class _Dated(Protocol):
    @property
    def valid_from(self) -> date: ...


class _Rated(_Dated, Protocol):
    @property
    def rate(self) -> Decimal: ...


def latest[T: _Dated](periods: Iterable[T], day: date) -> T | None:
    """The period with the latest `valid_from` on or before `day`, or None."""
    best: T | None = None
    for period in periods:
        if period.valid_from <= day and (
            best is None or period.valid_from > best.valid_from
        ):
            best = period
    return best


# --- Tax and conversion (CAL-02, CAL-05, DAT-04, DAT-05) ------------------------------


def rate_on(periods: Iterable[_Rated], day: date) -> Decimal | None:
    """Tax rate in percent of `day` among `periods`, or None. Spec: DAT-04."""
    best = latest(periods, day)
    return None if best is None else best.rate


def tax_rate_on(service: Service, day: date) -> Decimal | None:
    """The service's tax rate in percent on `day`, or None."""
    return rate_on(service.tax_periods, day)


def conversion_factor_on(service: Service, day: date) -> Fraction | None:
    """Gas factor calorific value × z-number on `day`, not rounded. Spec: DAT-05."""
    best = latest(service.conversion_periods, day)
    if best is None:
        return None
    return Fraction(best.calorific_value) * Fraction(best.z_number)


def gas_factor(service: Service, day: date) -> Fraction | None:
    """The factor from m³ to kWh on `day` for gas in m³, else None.

    Raises `CalculationError` for gas in m³ without a conversion period.

    Spec: CAL-05.
    """
    if service.gas_unit != GAS_UNIT_M3:
        return None
    factor = conversion_factor_on(service, day)
    if factor is None:
        raise CalculationError("gas in m³ on a day without a conversion period")
    return factor


# --- Components and periods (CAL-03, CAL-04, CAL-07) ----------------------------------


def component_day_net(component: Component, day: date) -> Fraction:
    """Net amount of a fixed component on `day`, prorated by days. Spec: CAL-03."""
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
    rate = tax_rate_on(service, day) if component.taxed else None
    return taxed(net, component.taxed, rate)


def has_unit_price(period: PricePeriod) -> bool:
    """Whether a period prices consumption. Spec: CAL-04."""
    return any(c.kind == KIND_UNIT_PRICE for c in period.components)


def period_unit_gross(
    period: PricePeriod, rate: Decimal | None, factor: Fraction | None
) -> Fraction:
    """Gross unit price of a period with a given tax rate and gas factor."""
    total = sum(
        (
            taxed(Fraction(c.net), c.taxed, rate)
            for c in period.components
            if c.kind == KIND_UNIT_PRICE
        ),
        Fraction(0),
    )
    return total if factor is None else total * factor


def period_daily_fixed(
    period: PricePeriod, day: date, rate: Decimal | None
) -> Fraction:
    """Gross fixed costs of a period on `day` with a given tax rate."""
    return sum(
        (
            taxed(component_day_net(c, day), c.taxed, rate)
            for c in period.components
            if c.kind != KIND_UNIT_PRICE
        ),
        Fraction(0),
    )


def period_daily_credits(
    period: PricePeriod, day: date, rate: Decimal | None
) -> Fraction:
    """The negative gross fixed components of a period on `day`, without their
    sign: a grid-fee reduction or a refund ("credits", F-104).

    Part of `period_daily_fixed`, which nets them with the positive ones.
    """
    credits = Fraction(0)
    for component in period.components:
        if component.kind == KIND_UNIT_PRICE:
            continue
        amount = taxed(component_day_net(component, day), component.taxed, rate)
        if amount < 0:
            credits -= amount
    return credits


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
    """Gross unit price in force on `day`, or None.

    None without a contract, without an active period, or with a period
    that has no `unit_price` component. Raises `CalculationError` where the
    stored data does not allow the price (DAT-12 prevents it).

    Spec: CAL-04.
    """
    contract = contract_on(service, day)
    if contract is None:
        return None
    period = active_period(contract, day)
    if period is None or not has_unit_price(period):
        return None
    rate = tax_rate_on(service, day)
    factor = gas_factor(service, day)
    net = sum(
        (Fraction(c.net) for c in period.components if c.kind == KIND_UNIT_PRICE),
        Fraction(0),
    )
    return UnitPrice(
        gross=period_unit_gross(period, rate, factor),
        net=net if factor is None else net * factor,
        tax_rate=rate,
        factor=factor,
        valid_from=period.valid_from,
        contract_key=contract.contract_key,
        contract_id=contract.contract_id,
        period_id=period.period_id,
    )


def unit_price_or_none(service: Service, day: date) -> UnitPrice | None:
    """The unit price of `day`; None without one or where it cannot be computed.

    Validation prevents data that cannot be computed; such a day
    counts as unpriced.

    Spec: DAT-12.
    """
    try:
        return unit_price_on(service, day)
    except CalculationError:
        return None


# --- Fixed costs (CAL-07, ENE-02) -----------------------------------------------------


def fixed_cost_on(service: Service, day: date) -> Fraction:
    """Gross sum of the non-`unit_price` components active on `day`. Spec: CAL-07."""
    contract = contract_on(service, day)
    if contract is None:
        return Fraction(0)
    period = active_period(contract, day)
    if period is None:
        return Fraction(0)
    return period_daily_fixed(period, day, tax_rate_on(service, day))


def fixed_credits_on(service: Service, day: date) -> Fraction:
    """The negative fixed components active on `day`, gross and without their
    sign; part of `fixed_cost_on`. Spec: F-104."""
    contract = contract_on(service, day)
    if contract is None:
        return Fraction(0)
    period = active_period(contract, day)
    if period is None:
        return Fraction(0)
    return period_daily_credits(period, day, tax_rate_on(service, day))


def first_contract_start(service: Service) -> date | None:
    """Start of the earliest contract, where the fixed-cost series begins."""
    return min((c.start for c in service.contracts), default=None)


def has_fixed_components(service: Service) -> bool:
    """Whether any active period has a fixed component. Spec: ENE-02."""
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
