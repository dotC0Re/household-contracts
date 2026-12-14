"""Bills: their billing periods and the comparison with the integration's own
figures (DAT-18, CAL-25, CAL-26, IFC-15, release 0.7.0).

Pure Python without Home Assistant imports. Amounts are exact `Fraction`s
(CAL-01) and floats only in the result of `compare_bill`; nothing here logs
them (SEC-11). Nothing derived from a bill is stored (D-94).
"""

from __future__ import annotations

from collections.abc import Mapping
from dataclasses import dataclass
from datetime import date
from fractions import Fraction
from typing import Any

from .billing import BillingPeriod, iter_billing_periods, period_ending
from .billing import period_instalments as instalments_of
from .calculator import ONE_DAY, conversion_factor_on
from .consumption import DayConsumption
from .core.constants import (
    BILL_UNIT_KWH,
    CATEGORY_ELECTRICITY_FEED_IN,
)
from .costs import range_costs
from .model import Bill, Contract, Service

# --- Billing periods (IFC-15) ---------------------------------------------------------


def closed_periods(service: Service, today: date) -> list[dict[str, Any]]:
    """The billing periods that ended before `today`, newest first (IFC-15).

    For each contract with billing data: `contract_id`, `start`, `end` and
    `bill_id` (the matched bill, or None).
    """
    result: list[tuple[date, str, dict[str, Any]]] = []
    for contract in service.contracts:
        if not contract.has_billing_data:
            continue
        bills = {bill.period_end: bill.bill_id for bill in contract.bills}
        for period in iter_billing_periods(contract):
            if period.end >= today:
                break
            result.append(
                (
                    period.end,
                    contract.contract_id,
                    {
                        "contract_id": contract.contract_id,
                        "start": period.start.isoformat(),
                        "end": period.end.isoformat(),
                        "bill_id": bills.get(period.end),
                    },
                )
            )
    result.sort(key=lambda item: (item[0], item[1]), reverse=True)
    return [item[2] for item in result]


def bill_range(
    contract: Contract, bill: Bill
) -> tuple[BillingPeriod | None, tuple[date, date] | None]:
    """The matched billing period and the range R of CAL-25.

    R is `billed_from` to `billed_to` when given, else the matched period;
    None for an unmatched bill without billed dates.
    """
    period = period_ending(contract, bill.period_end)
    if bill.billed_from is not None and bill.billed_to is not None:
        return period, (bill.billed_from, bill.billed_to)
    if period is not None:
        return period, (period.start, period.end)
    return None, None


def read_range(contract: Contract, bill: Bill) -> tuple[date, date] | None:
    """The days a comparison reads from the meter, or None."""
    return bill_range(contract, bill)[1]


# --- Own figures (CAL-25) -------------------------------------------------------------


@dataclass(frozen=True, slots=True)
class OwnFigures:
    """The integration's figures of a billed range (CAL-25)."""

    first: date
    last: date
    consumption: Fraction | None
    consumption_kwh: Fraction | None
    costs: Fraction
    costs_at_billed: Fraction | None
    billed_in_unit: Fraction | None
    scale: Fraction | None
    scale_refused: bool
    advances: Fraction | None
    instalments: int | None
    credits: Fraction
    days: int
    days_without_price: int
    days_without_meter: int | None
    feed_in: bool

    def _balance(self, costs: Fraction | None) -> Fraction | None:
        if self.advances is None or costs is None:
            return None
        if self.feed_in:
            return costs - self.advances + self.credits
        return self.advances - costs + self.credits

    @property
    def balance(self) -> Fraction | None:
        """Advances − costs + credits; for feed-in costs − advances + credits
        [D-96]."""
        return self._balance(self.costs)

    @property
    def balance_at_billed(self) -> Fraction | None:
        """The balance with the costs at the billed consumption."""
        return self._balance(self.costs_at_billed)

    @property
    def complete(self) -> bool:
        """No day without price and, with a meter, none without meter data."""
        return self.days_without_price == 0 and not self.days_without_meter


def _days(first: date, last: date) -> list[date]:
    result = []
    day = first
    while day <= last:
        result.append(day)
        day += ONE_DAY
    return result


def _spread(values: Mapping[date, Fraction]) -> dict[date, DayConsumption]:
    """Day values as meter days, for pricing a consumption without a meter."""
    return {
        day: DayConsumption(day, value, Fraction(0), Fraction(0), 0, None)
        for day, value in values.items()
    }


def own_figures(
    service: Service,
    contract: Contract,
    bill: Bill,
    meter_days: Mapping[date, DayConsumption] | None,
) -> OwnFigures | None:
    """The own figures of a bill (CAL-25), or None without a range R.

    `meter_days` holds the meter's days of R while a meter is bound, else
    None. Raises `CalculationError` where the costs cannot be computed.
    """
    period, span = bill_range(contract, bill)
    if span is None:
        return None
    first, last = span
    if meter_days is not None:
        meter_days = {d: v for d, v in meter_days.items() if first <= d <= last}
    costs = range_costs(service, first, last, meter_days)
    consumption = None if meter_days is None else costs.consumption
    billed = None if bill.consumption is None else Fraction(bill.consumption)
    kwh = bill.consumption_unit == BILL_UNIT_KWH
    costs_at = billed_in_unit = scale = consumption_kwh = None
    refused = False
    if billed is not None:
        days = _days(first, last)
        factors: dict[date, Fraction | None] = (
            {day: conversion_factor_on(service, day) for day in days} if kwh else {}
        )
        if kwh and any(factor is None for factor in factors.values()):
            refused = True
        elif meter_days is not None:
            total = costs.consumption
            if kwh:
                consumption_kwh = sum(
                    (
                        value.consumption * (factors[day] or 0)
                        for day, value in meter_days.items()
                    ),
                    Fraction(0),
                )
                base = consumption_kwh
            else:
                base = total
            if base <= 0:
                refused = True
            else:
                scale = billed / base
                billed_in_unit = total * scale
                costs_at = range_costs(service, first, last, meter_days, scale).total
        else:
            # Without a meter the billed consumption is spread evenly over
            # the days of R and priced day by day [D-95].
            share = billed / len(days)
            spread = {
                day: share / (factors[day] or 1) if kwh else share for day in days
            }
            billed_in_unit = sum(spread.values(), Fraction(0))
            costs_at = range_costs(service, first, last, _spread(spread)).total
    advances = count = None
    if period is not None:
        due = instalments_of(contract, period.start, period.end)
        advances = sum((Fraction(i.amount) for i in due), Fraction(0))
        count = len(due)
    credits = sum(
        (
            Fraction(bonus.amount)
            for other in service.contracts
            for bonus in other.bonuses
            if bonus.received is not None and first <= bonus.received <= last
        ),
        Fraction(0),
    )
    return OwnFigures(
        first=first,
        last=last,
        consumption=consumption,
        consumption_kwh=consumption_kwh,
        costs=costs.total,
        costs_at_billed=costs_at,
        billed_in_unit=billed_in_unit,
        scale=scale,
        scale_refused=refused,
        advances=advances,
        instalments=count,
        credits=credits,
        days=costs.days,
        days_without_price=costs.days_without_price,
        days_without_meter=None if meter_days is None else costs.days_without_meter,
        feed_in=service.category == CATEGORY_ELECTRICITY_FEED_IN,
    )


# --- Deviation (CAL-26) ---------------------------------------------------------------


def _f(value: Fraction | None) -> float | None:
    return None if value is None else float(value)


def _deviation(bill: Fraction | None, own: Fraction | None) -> dict[str, Any] | None:
    """`amount` = bill − own and `percent` = amount ÷ |own| × 100 (CAL-26)."""
    if bill is None or own is None:
        return None
    amount = bill - own
    percent = None if own == 0 else amount / abs(own) * 100
    return {"amount": float(amount), "percent": _f(percent)}


def bill_balance(bill: Bill, feed_in: bool) -> tuple[Fraction | None, bool]:
    """The bill's balance and whether it is derived (CAL-26).

    The stated `balance`; without one `advances` − `total` + `credits` (for
    feed-in `total` − `advances` + `credits`); None without `advances`.
    """
    if bill.balance is not None:
        return Fraction(bill.balance), False
    if bill.advances is None:
        return None, False
    credits = Fraction(bill.credits or 0)
    advances, total = Fraction(bill.advances), Fraction(bill.total)
    if feed_in:
        return total - advances + credits, True
    return advances - total + credits, True


def compare_bill(
    service: Service,
    contract: Contract,
    bill: Bill,
    meter_days: Mapping[date, DayConsumption] | None,
) -> dict[str, Any]:
    """The comparison of IFC-25 without its envelope (CAL-25, CAL-26).

    Raises `CalculationError` where the costs cannot be computed.
    """
    feed_in = service.category == CATEGORY_ELECTRICITY_FEED_IN
    period, span = bill_range(contract, bill)
    own = own_figures(service, contract, bill, meter_days)
    balance, derived = bill_balance(bill, feed_in)
    consumption = None if bill.consumption is None else Fraction(bill.consumption)
    if bill.consumption_unit != BILL_UNIT_KWH:
        billed_in_unit = consumption
    else:
        billed_in_unit = None if own is None else own.billed_in_unit
    total = Fraction(bill.total)
    result: dict[str, Any] = {
        "contract_id": contract.contract_id,
        "period": {
            "start": None if period is None else period.start.isoformat(),
            "end": bill.period_end.isoformat(),
            "matched": period is not None,
        },
        "range": None
        if span is None
        else {
            "first": span[0].isoformat(),
            "last": span[1].isoformat(),
            "billed_dates": bill.has_billed_dates,
        },
        "own": None if own is None else _own(own),
        "bill": {
            "bill_id": bill.bill_id or None,
            "period_end": bill.period_end.isoformat(),
            "billed_from": _iso(bill.billed_from),
            "billed_to": _iso(bill.billed_to),
            "issued": _iso(bill.issued),
            "consumption": _f(consumption),
            "consumption_unit": bill.consumption_unit,
            "consumption_in_unit": _f(billed_in_unit),
            "total": float(total),
            "credits": _f(None if bill.credits is None else Fraction(bill.credits)),
            "advances": _f(None if bill.advances is None else Fraction(bill.advances)),
            "balance": _f(balance),
            "balance_derived": derived,
            "new_advance": _f(
                None if bill.new_advance is None else Fraction(bill.new_advance)
            ),
            "new_advance_from": _iso(bill.new_advance_from),
        },
    }
    costs_at = None if own is None else own.costs_at_billed
    own_balance = None
    if own is not None:
        own_balance = (
            own.balance_at_billed if own.balance_at_billed is not None else own.balance
        )
    result["deviation"] = {
        "consumption": _deviation(
            billed_in_unit, None if own is None else own.consumption
        ),
        "total": _deviation(total, None if own is None else own.costs),
        "advances": _deviation(
            None if bill.advances is None else Fraction(bill.advances),
            None if own is None else own.advances,
        ),
        "balance": _deviation(balance, own_balance),
        "consumption_effect": None
        if own is None or costs_at is None
        else float(costs_at - own.costs),
        "price_effect": None if costs_at is None else float(total - costs_at),
    }
    return result


def _iso(value: date | None) -> str | None:
    return None if value is None else value.isoformat()


def _own(own: OwnFigures) -> dict[str, Any]:
    return {
        "consumption": _f(own.consumption),
        "consumption_kwh": _f(own.consumption_kwh),
        "costs": float(own.costs),
        "costs_at_billed_consumption": _f(own.costs_at_billed),
        "scale": _f(own.scale),
        "scale_refused": own.scale_refused,
        "advances": _f(own.advances),
        "instalments": own.instalments,
        "credits": float(own.credits),
        "balance": _f(own.balance),
        "balance_at_billed_consumption": _f(own.balance_at_billed),
        "days": own.days,
        "days_without_price": own.days_without_price,
        "days_without_meter": own.days_without_meter,
        "complete": own.complete,
    }
