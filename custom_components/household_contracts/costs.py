"""Annual cost change of a price notice (CAL-10) and costs for a date range (CAL-11).

Pure Python without Home Assistant imports. Amounts are exact `Fraction`s
(CAL-01); `cost_report` converts them to floats only for the response of
`compute_costs` (IFC-10). Consumption per day comes from `consumption.py`.
"""

from __future__ import annotations

from collections.abc import Mapping
from dataclasses import dataclass, field
from datetime import date, timedelta
from decimal import Decimal
from fractions import Fraction
from typing import TYPE_CHECKING, Any, Final

from .calculator import (
    ONE_DAY,
    CalculationError,
    active_period,
    component_day_net,
    contract_last_day,
    contract_on,
    conversion_factor_on,
    gross,
    sorted_contracts,
    tax_rate_on,
)
from .domain_const import GAS_UNIT_M3, KIND_UNIT_PRICE

if TYPE_CHECKING:
    from .consumption import DayConsumption
    from .model import Bonus, Contract, PriceNotice, PricePeriod, Service

# PAR-12: the longest range of `compute_costs`, in days between start and end.
COST_RANGE_MAX: Final = 3660
# CAL-10: the consumption window and the year of the fixed part, in days.
YEAR_DAYS: Final = 365


# --- CAL-10 ---------------------------------------------------------------------------


def consumption_window(today: date) -> tuple[date, date]:
    """The 365 local days ending yesterday (CAL-10)."""
    return today - timedelta(days=YEAR_DAYS), today - ONE_DAY


def notice_periods(
    contract: Contract, notice: PriceNotice
) -> tuple[PricePeriod, PricePeriod] | None:
    """The old and the new period of a notice, or None (CAL-10).

    The new period is active on `effective` and starts then; the old one is
    active the day before. Both belong to the notice's contract.
    """
    new = active_period(contract, notice.effective)
    if new is None or new.valid_from != notice.effective:
        return None
    old = active_period(contract, notice.effective - ONE_DAY)
    if old is None:
        return None
    return old, new


def _taxed(net: Fraction, taxed: bool, rate: Decimal | None) -> Fraction:
    if not taxed:
        return net
    if rate is None:
        raise CalculationError("taxed component on a day without a tax period")
    return gross(net, rate)


def period_unit_gross(
    period: PricePeriod, rate: Decimal | None, factor: Fraction | None
) -> Fraction:
    """Gross unit price of a period with a given tax rate and gas factor."""
    total = sum(
        (
            _taxed(Fraction(c.net), c.taxed, rate)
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
            _taxed(component_day_net(c, day), c.taxed, rate)
            for c in period.components
            if c.kind != KIND_UNIT_PRICE
        ),
        Fraction(0),
    )


def annual_cost_change(
    service: Service,
    contract: Contract,
    notice: PriceNotice,
    consumption: Fraction | None,
) -> Fraction | None:
    """Δ of CAL-10, or None if it is not available.

    Δ = (new − old gross unit price) × C + (new − old daily fixed costs) × 365.
    Both sides use the tax rate and gas factor in force on `effective`, and
    the fixed costs of both are prorated on `effective`, so only the prices
    count. `consumption` is C; a category with unit prices needs it.
    """
    periods = notice_periods(contract, notice)
    if periods is None:
        return None
    old, new = periods
    day = notice.effective
    rate = tax_rate_on(service, day)
    try:
        fixed = period_daily_fixed(new, day, rate) - period_daily_fixed(old, day, rate)
        change = fixed * YEAR_DAYS
        if not service.has_unit_prices:
            return change
        if consumption is None:
            return None
        factor = None
        if service.gas_unit == GAS_UNIT_M3:
            factor = conversion_factor_on(service, day)
            if factor is None:
                return None
        unit = period_unit_gross(new, rate, factor) - period_unit_gross(
            old, rate, factor
        )
    except CalculationError:
        return None
    return change + unit * consumption


# --- CAL-11 ---------------------------------------------------------------------------


@dataclass(slots=True)
class _Totals:
    """The figures of a range or a contract segment, exact."""

    days: int = 0
    days_without_contract: int = 0
    days_without_price: int = 0
    days_without_meter: int = 0
    consumption: Fraction = Fraction(0)
    consumption_net: Fraction = Fraction(0)
    consumption_gross: Fraction = Fraction(0)
    fixed: dict[str, list[Fraction]] = field(default_factory=dict)
    tax: dict[Decimal, list[Fraction]] = field(default_factory=dict)

    def add_tax(self, rate: Decimal, net: Fraction, tax: Fraction) -> None:
        entry = self.tax.setdefault(rate, [Fraction(0), Fraction(0)])
        entry[0] += net
        entry[1] += tax

    def add_fixed(self, kind: str, net: Fraction, gross_amount: Fraction) -> None:
        entry = self.fixed.setdefault(kind, [Fraction(0), Fraction(0)])
        entry[0] += net
        entry[1] += gross_amount


@dataclass(frozen=True, slots=True)
class _Day:
    """What one day adds; amounts per tax rate as (rate, net, tax)."""

    contracted: bool
    priced: bool
    metered: bool
    consumption: Fraction
    consumption_net: Fraction
    consumption_gross: Fraction
    fixed: tuple[tuple[str, Fraction, Fraction], ...]
    taxes: tuple[tuple[Decimal, Fraction, Fraction], ...]

    def add_to(self, totals: _Totals) -> None:
        totals.days += 1
        totals.days_without_contract += not self.contracted
        totals.days_without_price += not self.priced
        totals.days_without_meter += not self.metered
        totals.consumption += self.consumption
        totals.consumption_net += self.consumption_net
        totals.consumption_gross += self.consumption_gross
        for kind, net, gross_amount in self.fixed:
            totals.add_fixed(kind, net, gross_amount)
        for rate, net, tax in self.taxes:
            totals.add_tax(rate, net, tax)


_UNTAXED = Decimal(0)


def _group(taxed: bool, rate: Decimal | None) -> Decimal:
    """The tax rate an amount is listed under; untaxed amounts under 0."""
    if not taxed or rate is None:
        return _UNTAXED
    return rate


def _day(
    service: Service,
    day: date,
    meter: DayConsumption | None,
    metered: bool,
    scale: Fraction,
) -> tuple[Contract | None, _Day]:
    """The figures of one day (CAL-11)."""
    contract = contract_on(service, day)
    period = None if contract is None else active_period(contract, day)
    rate = tax_rate_on(service, day)
    consumption = Fraction(0) if meter is None else meter.consumption
    billed = consumption * scale
    taxes: list[tuple[Decimal, Fraction, Fraction]] = []
    fixed: list[tuple[str, Fraction, Fraction]] = []
    units = (
        []
        if period is None
        else [c for c in period.components if c.kind == KIND_UNIT_PRICE]
    )
    priced = bool(units) if service.has_unit_prices else period is not None
    net_total = gross_total = Fraction(0)
    if units:
        factor = Fraction(1)
        if service.gas_unit == GAS_UNIT_M3:
            found = conversion_factor_on(service, day)
            if found is None:
                raise CalculationError("gas in m³ on a day without a conversion period")
            factor = found
        for component in units:
            net = Fraction(component.net) * factor * billed
            amount = _taxed(net, component.taxed, rate)
            net_total += net
            gross_total += amount
            taxes.append((_group(component.taxed, rate), net, amount - net))
    if period is not None:
        for component in period.components:
            if component.kind == KIND_UNIT_PRICE:
                continue
            net = component_day_net(component, day)
            amount = _taxed(net, component.taxed, rate)
            fixed.append((component.kind, net, amount))
            taxes.append((_group(component.taxed, rate), net, amount - net))
    return contract, _Day(
        contracted=contract is not None,
        priced=priced,
        metered=metered,
        consumption=consumption,
        consumption_net=net_total,
        consumption_gross=gross_total,
        fixed=tuple(fixed),
        taxes=tuple(taxes),
    )


def _money(net: Fraction, gross_amount: Fraction) -> dict[str, float]:
    return {"net": float(net), "gross": float(gross_amount)}


def _bonus_lists(
    bonuses: list[Bonus], start: date, end: date
) -> tuple[list[dict[str, Any]], list[dict[str, Any]], Fraction]:
    """Received in the range, pending with `expected` in it, and the received sum."""
    received = [
        b for b in bonuses if b.received is not None and start <= b.received <= end
    ]
    pending = [b for b in bonuses if b.received is None and start <= b.expected <= end]
    received.sort(key=lambda b: (b.received, b.bonus_id))
    pending.sort(key=lambda b: (b.expected, b.bonus_id))
    return (
        [
            {
                "bonus_id": b.bonus_id,
                "label": b.label,
                "amount": float(b.amount),
                "received": str(b.received),
            }
            for b in received
        ],
        [
            {
                "bonus_id": b.bonus_id,
                "label": b.label,
                "amount": float(b.amount),
                "expected": b.expected.isoformat(),
            }
            for b in pending
        ],
        sum((Fraction(b.amount) for b in received), Fraction(0)),
    )


def _figures(
    totals: _Totals,
    bonuses: list[Bonus],
    start: date,
    end: date,
    *,
    meter_bound: bool,
) -> dict[str, Any]:
    """The response block of a range or segment (IFC-10)."""
    fixed_net = sum((v[0] for v in totals.fixed.values()), Fraction(0))
    fixed_gross = sum((v[1] for v in totals.fixed.values()), Fraction(0))
    net = totals.consumption_net + fixed_net
    gross_total = totals.consumption_gross + fixed_gross
    received, pending, received_sum = _bonus_lists(bonuses, start, end)
    block: dict[str, Any] = {
        "days": totals.days,
        "days_without_price": totals.days_without_price,
    }
    if meter_bound:
        block["days_without_meter"] = totals.days_without_meter
    block |= {
        "consumption": float(totals.consumption) if meter_bound else None,
        "consumption_costs": _money(totals.consumption_net, totals.consumption_gross)
        if meter_bound
        else None,
        "fixed_costs": {
            kind: _money(*values) for kind, values in sorted(totals.fixed.items())
        },
        "tax": [
            {"rate": float(rate), "net": float(values[0]), "tax": float(values[1])}
            for rate, values in sorted(totals.tax.items())
        ],
        "total": {
            "net": float(net),
            "tax": float(gross_total - net),
            "gross": float(gross_total),
        },
        "bonuses_received": received,
        "bonuses_pending": pending,
        "total_after_bonuses": float(gross_total - received_sum),
    }
    return block


def _accumulate(
    service: Service,
    start: date,
    end: date,
    meter_days: Mapping[date, DayConsumption] | None,
    factor: Fraction,
) -> tuple[_Totals, dict[str, _Totals]]:
    """The figures of the range as a whole and per contract segment (CAL-11)."""
    meter_bound = meter_days is not None
    whole = _Totals()
    segments: dict[str, _Totals] = {}
    day = start
    while day <= end:
        meter = None if meter_days is None else meter_days.get(day)
        contract, figures = _day(
            service, day, meter, meter is not None or not meter_bound, factor
        )
        figures.add_to(whole)
        if contract is not None:
            figures.add_to(segments.setdefault(contract.contract_id, _Totals()))
        day += ONE_DAY
    return whole, segments


@dataclass(frozen=True, slots=True)
class RangeCosts:
    """Gross costs and coverage of a date range, exact (CAL-11, CAL-15).

    The figures `compute_costs` reports for the range: `fixed` is the sum of
    its `fixed_costs`, `consumption_costs` its gross consumption costs (zero
    without a meter). `days_without_meter` counts only while a meter is bound.
    """

    days: int
    days_without_contract: int
    days_without_price: int
    days_without_meter: int
    consumption: Fraction
    consumption_costs: Fraction
    fixed: Fraction

    @property
    def total(self) -> Fraction:
        """Gross total: fixed plus consumption costs."""
        return self.fixed + self.consumption_costs


def range_costs(
    service: Service,
    start: date,
    end: date,
    meter_days: Mapping[date, DayConsumption] | None,
    scale: Fraction | None = None,
) -> RangeCosts:
    """The gross costs of `start` through `end`, day by day as `cost_report`.

    `scale` multiplies each day's consumption for its costs, as in
    `cost_report`; `consumption` stays the meter total. Raises
    `CalculationError` where the data cannot be computed.
    """
    factor = Fraction(1) if scale is None else scale
    totals, _ = _accumulate(service, start, end, meter_days, factor)
    return RangeCosts(
        days=totals.days,
        days_without_contract=totals.days_without_contract,
        days_without_price=totals.days_without_price,
        days_without_meter=totals.days_without_meter,
        consumption=totals.consumption,
        consumption_costs=totals.consumption_gross,
        fixed=sum((v[1] for v in totals.fixed.values()), Fraction(0)),
    )


def cost_report(
    service: Service,
    start: date,
    end: date,
    meter_days: Mapping[date, DayConsumption] | None,
    scale: Fraction | None = None,
) -> dict[str, Any]:
    """The figures of IFC-10 for the range and each contract segment (CAL-11).

    `meter_days` is the consumption per local day while a meter is bound
    (days without meter rows are absent), else None. `scale` multiplies each
    day's consumption for its costs; `consumption` stays the meter total.
    Raises `CalculationError` where the data cannot be computed.
    """
    meter_bound = meter_days is not None
    factor = Fraction(1) if scale is None else scale
    whole, segments = _accumulate(service, start, end, meter_days, factor)
    all_bonuses = [b for c in service.contracts for b in c.bonuses]
    report = _figures(whole, all_bonuses, start, end, meter_bound=meter_bound)
    if scale is not None:
        report["scale"] = float(scale)
    contracts = []
    for contract in sorted_contracts(service):
        totals = segments.get(contract.contract_id)
        if totals is None:
            continue
        last = contract_last_day(contract)
        first_day = max(start, contract.start)
        last_day = end if last is None else min(end, last)
        contracts.append(
            {
                "contract_key": contract.contract_key,
                "from": first_day.isoformat(),
                "to": last_day.isoformat(),
                **_figures(
                    totals, contract.bonuses, start, end, meter_bound=meter_bound
                ),
            }
        )
    report["contracts"] = contracts
    return report
