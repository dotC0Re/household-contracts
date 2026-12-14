"""Builders of advance payments and bills."""

from __future__ import annotations

from decimal import Decimal
from typing import Any

from custom_components.household_contracts.core import constants as c
from custom_components.household_contracts.core.model.entities import (
    Advance,
    Contract,
    Service,
)

from . import household as h
from .model import contract, d, service
from .model import uid as model_uid


def advance(
    valid_from: str = "2027-01-15",
    amount: str = "80",
    interval: int = 1,
    **kwargs: Any,
) -> Advance:
    """An advance payment entry."""
    return Advance(
        advance_id=model_uid(),
        valid_from=d(valid_from),
        amount=Decimal(amount),
        interval_months=interval,
        **kwargs,
    )


def with_advances(*advances: Advance, **kwargs: Any) -> tuple[Service, Contract]:
    """An electricity service with one contract from 2027-01-01."""
    item = contract(advances=list(advances), **kwargs)
    return service(c.CATEGORY_ELECTRICITY, item), item


ADVANCE_ID = h.uid(1, 5)


LATER_ID = h.uid(2, 5)


def advance_data() -> dict[str, Any]:
    """Store content with two advance entries, billing data and an unknown key."""
    return {
        "services": {
            h.service_id(1): h.record(
                h.contract(
                    1,
                    "electricity_1",
                    "2027-01-01",
                    advances=[
                        {
                            "advance_id": ADVANCE_ID,
                            "valid_from": "2027-01-15",
                            "amount": "85.00",
                            "interval_months": 1,
                            "source_ref": "Plan 1",
                            "future_advance_key": "kept",
                        },
                        {
                            "advance_id": LATER_ID,
                            "valid_from": "2027-07-15",
                            "amount": "92",
                            "interval_months": 3,
                            "source_ref": None,
                        },
                    ],
                    billing_first_end="2027-12-31",
                    billing_months=12,
                )
            )
        }
    }


def bill_key(end: str, contract_key: str = "electricity_1") -> str:
    """The bill check key of the period ending on `end`."""
    return f"{contract_key}.bill_check.{end.replace('-', '')}"
