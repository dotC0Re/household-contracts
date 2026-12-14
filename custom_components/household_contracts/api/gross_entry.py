"""Gross entry of the panel: drafts with gross amounts, reads with both.

The panel lets a user type the gross amount of a taxed component; the store
keeps the net only. The conversion rounds like the flows do, so the same
entry gives the same stored net in the flow and in the panel.

Spec: CFG-04, D-52.
"""

from __future__ import annotations

from collections.abc import Mapping
from copy import deepcopy
from datetime import date
from decimal import Decimal
from typing import Any

from ..core.errors import (
    ERR_INVALID_VALUE,
    ERR_NO_TAX_PERIOD,
    ERR_REQUIRED,
    DataError,
    EntryError,
    Problem,
)
from ..core.history import export_history
from ..core.model.entities import Component, Service, TaxPeriod
from ..core.money import entered_decimal, gross_of, gross_to_net, show
from ..core.pricing import rate_on, tax_rate_on


def _items(value: Any) -> list[Any]:
    return value if isinstance(value, list) else []


def convert_gross(payload: Mapping[str, Any]) -> tuple[dict[str, Any], list[Problem]]:
    """The draft with every gross entry converted to net.

    A component with `includes_tax` true takes its amount from `gross`: a
    taxed one is converted with the draft's tax rate on the period's
    `valid_from`, rounded half-even to 10 places, as the flows do;
    an untaxed one keeps it as net. Otherwise `gross` (as the service read
    shows it) is dropped and `net` is used. Returns the converted copy and
    the findings of the conversion.

    Spec: IFC-16, D-52, CFG-04.
    """
    data = deepcopy(dict(payload))
    problems: list[Problem] = []
    rates: list[TaxPeriod] = []
    for item in _items(data.get("tax_periods")):
        try:
            rates.append(TaxPeriod.from_dict(item))
        except DataError:
            continue  # the import reports it
    for i, contract in enumerate(_items(data.get("contracts"))):
        if not isinstance(contract, dict):
            continue
        for j, period in enumerate(_items(contract.get("price_periods"))):
            if not isinstance(period, dict):
                continue
            try:
                valid_from = date.fromisoformat(period["valid_from"])
            except TypeError, ValueError:
                valid_from = None  # the import reports it
            for k, component in enumerate(_items(period.get("components"))):
                if not isinstance(component, dict):
                    continue
                path = f"contracts[{i}].price_periods[{j}].components[{k}]"
                entered = component.pop("gross", None)
                if component.pop("includes_tax", False) is not True:
                    continue
                component.pop("net", None)
                problem = _convert(component, entered, valid_from, rates)
                if problem is not None:
                    problems.append(Problem(problem, f"{path}.gross"))
                    # A stand-in, so the rest of the draft is still checked;
                    # its findings at `net` are dropped by the caller.
                    component["net"] = "0"
    return data, problems


def _convert(
    component: dict[str, Any],
    entered: Any,
    valid_from: date | None,
    rates: list[TaxPeriod],
) -> str | None:
    """Set `net` of a gross entry; returns the error code, or None."""
    if entered is None:
        return ERR_REQUIRED
    try:
        value = entered_decimal(entered, "gross")
    except EntryError as err:
        return err.code
    if component.get("taxed", True) is False:
        component["net"] = format(value, "f")
        return None
    if valid_from is None:
        return None
    rate = rate_on(rates, valid_from)
    if rate is None:
        return ERR_NO_TAX_PERIOD
    try:
        component["net"] = format(gross_to_net(value, rate), "f")
    except ArithmeticError:
        return ERR_INVALID_VALUE
    return None


def with_gross(service: Service) -> dict[str, Any]:
    """The export of a service with `gross` next to every `net`. Spec: IFC-15."""
    data = export_history(service)
    for contract, stored in zip(data["contracts"], service.contracts, strict=True):
        for period, stored_period in zip(
            contract["price_periods"], stored.price_periods, strict=True
        ):
            rate = tax_rate_on(service, stored_period.valid_from)
            for component, stored_component in zip(
                period["components"], stored_period.components, strict=True
            ):
                component["gross"] = _gross_text(stored_component, rate)
    return data


def _gross_text(component: Component, rate: Decimal | None) -> str | None:
    """The gross of a stored component as shown, or None without a rate.

    Also None for a stored amount too large to be shown: values in the store
    are not checked on reading, and the read must not fail.

    Spec: PAR-26, B-03.
    """
    try:
        value = gross_of(component.net, component.taxed, rate)
        return None if value is None else show(value)
    except ArithmeticError:
        return None
