"""Builders of synthetic domain models."""

from __future__ import annotations

import itertools
from datetime import date
from decimal import Decimal
from typing import Any

from custom_components.household_contracts.core import constants as c
from custom_components.household_contracts.core.model.entities import (
    Component,
    Contract,
    ConversionPeriod,
    Duration,
    PriceNotice,
    PricePeriod,
    Service,
    TaxPeriod,
)
from custom_components.household_contracts.core.model.validation import check_service

_ids = itertools.count(1)


def uid() -> str:
    """A UUID-shaped synthetic ID whose first 8 hex digits are unique."""
    n = next(_ids)
    return f"{n:08x}-0000-4000-8000-{n:012x}"


def d(value: str) -> date:
    """Date from ISO text."""
    return date.fromisoformat(value)


def comp(
    kind: str = c.KIND_UNIT_PRICE,
    net: str = "0.25",
    basis: str | None = None,
    *,
    taxed: bool = True,
    label: str | None = None,
) -> Component:
    """A component; the basis defaults to per unit or per year."""
    if basis is None:
        basis = c.BASIS_PER_UNIT if kind == c.KIND_UNIT_PRICE else c.BASIS_PER_YEAR
    return Component(kind=kind, net=Decimal(net), basis=basis, taxed=taxed, label=label)


def period(valid_from: str, *components: Component, valid_to: str | None = None):
    """A price period; one unit price of 0.25 if no component is given."""
    return PricePeriod(
        period_id=uid(),
        valid_from=d(valid_from),
        valid_to=None if valid_to is None else d(valid_to),
        components=list(components) or [comp()],
    )


def notice(
    received: str,
    effective: str,
    kind: str = c.NOTICE_INCREASE,
    special: bool | None = None,
    **kwargs: Any,
) -> PriceNotice:
    """A price notice."""
    return PriceNotice(
        notice_id=uid(),
        received=d(received),
        effective=d(effective),
        kind=kind,
        special_cancellation=special,
        **kwargs,
    )


def months(n: int) -> Duration:
    """A duration in months."""
    return Duration(n, c.UNIT_MONTHS)


def contract(
    key: str = "electricity_1",
    start: str = "2027-01-01",
    *,
    renewal: str = c.RENEWAL_INDEFINITE,
    end: str | None = None,
    periods: list[PricePeriod] | None = None,
    first_term_end: str | None = None,
    guarantee_until: str | None = None,
    **kwargs: Any,
) -> Contract:
    """A contract with one period from its start unless periods are given."""
    return Contract(
        contract_id=uid(),
        contract_key=key,
        supplier="Supplier A",
        start=d(start),
        renewal=renewal,
        end=None if end is None else d(end),
        first_term_end=None if first_term_end is None else d(first_term_end),
        guarantee_until=None if guarantee_until is None else d(guarantee_until),
        price_periods=[period(start)] if periods is None else periods,
        **kwargs,
    )


def service(
    category: str = c.CATEGORY_ELECTRICITY,
    *contracts: Contract,
    taxes: tuple[tuple[str, str], ...] = (("2000-01-01", "19"),),
    gas_unit: str | None = None,
    conversions: tuple[tuple[str, str, str], ...] = (),
    name: str = "Service A",
) -> Service:
    """A service with tax periods and the given contracts."""
    return Service(
        service_id=uid(),
        name=name,
        category=category,
        gas_unit=gas_unit,
        tax_periods=[TaxPeriod(d(f), Decimal(r)) for f, r in taxes],
        conversion_periods=[
            ConversionPeriod(d(f), Decimal(cv), Decimal(z)) for f, cv, z in conversions
        ],
        contracts=list(contracts),
    )


def codes(svc: Service) -> set[tuple[str, str]]:
    """Validation findings as (code, path)."""
    return {(p.code, p.path) for p in check_service(svc)}
