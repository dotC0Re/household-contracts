"""What each service category allows: one table instead of category checks.

Unit prices, the price entity, a meter and its unit, the offer comparison,
income and the overview group differ per category (DAT-03, DAT-13, DAT-15,
DAT-17, CAL-18). Every module asks this table, so that a new category is
one row here and not a search through the integration (B-12).
"""

from __future__ import annotations

from collections.abc import Mapping
from dataclasses import dataclass
from types import MappingProxyType
from typing import Final

from .constants import (
    CATEGORY_ELECTRICITY,
    CATEGORY_ELECTRICITY_FEED_IN,
    CATEGORY_GAS,
    CATEGORY_HEAT,
    CATEGORY_INSURANCE,
    CATEGORY_INTERNET,
    CATEGORY_MOBILE,
    CATEGORY_OTHER,
    CATEGORY_WATER,
    GAS_UNIT_KWH,
    GAS_UNIT_M3,
)

UNIT_KWH: Final = GAS_UNIT_KWH
UNIT_M3: Final = GAS_UNIT_M3

# Unit classes of the recorder's statistics a meter is read in (DAT-13).
UNIT_CLASS_ENERGY: Final = "energy"
UNIT_CLASS_VOLUME: Final = "volume"

# Category groups of the cost overview (CAL-15), in the order of the response.
GROUP_ENERGY_WATER: Final = "energy_water"
GROUP_TELECOMMUNICATION: Final = "telecommunication"
GROUP_INSURANCE: Final = "insurance"
GROUP_OTHER: Final = "other"
GROUPS: Final = (
    GROUP_ENERGY_WATER,
    GROUP_TELECOMMUNICATION,
    GROUP_INSURANCE,
    GROUP_OTHER,
)


@dataclass(frozen=True, slots=True)
class CategoryPolicy:
    """The rules of one category.

    `unit` is the unit unit prices are entered and a meter is read in; gas
    takes it from the service's `gas_unit` instead (`consumption_unit`).
    """

    unit_prices: bool
    price_entity: bool
    meter: bool
    unit: str | None
    offer: bool
    income: bool
    group: str


_ENERGY = CategoryPolicy(
    unit_prices=True,
    price_entity=True,
    meter=True,
    unit=UNIT_KWH,
    offer=True,
    income=False,
    group=GROUP_ENERGY_WATER,
)


def _flat(group: str) -> CategoryPolicy:
    """A category with fixed amounts only."""
    return CategoryPolicy(
        unit_prices=False,
        price_entity=False,
        meter=False,
        unit=None,
        offer=True,
        income=False,
        group=group,
    )


POLICIES: Final[Mapping[str, CategoryPolicy]] = MappingProxyType(
    {
        CATEGORY_ELECTRICITY: _ENERGY,
        # Feed-in is income and cannot be compared with an offer (DAT-17).
        CATEGORY_ELECTRICITY_FEED_IN: CategoryPolicy(
            unit_prices=True,
            price_entity=True,
            meter=True,
            unit=UNIT_KWH,
            offer=False,
            income=True,
            group=GROUP_ENERGY_WATER,
        ),
        CATEGORY_GAS: _ENERGY,
        # Heat has unit prices but neither a price entity nor a meter yet.
        CATEGORY_HEAT: CategoryPolicy(
            unit_prices=True,
            price_entity=False,
            meter=False,
            unit=UNIT_KWH,
            offer=True,
            income=False,
            group=GROUP_ENERGY_WATER,
        ),
        # Water cannot be switched, so it has no offer comparison (DAT-17).
        CATEGORY_WATER: CategoryPolicy(
            unit_prices=True,
            price_entity=True,
            meter=True,
            unit=UNIT_M3,
            offer=False,
            income=False,
            group=GROUP_ENERGY_WATER,
        ),
        CATEGORY_INTERNET: _flat(GROUP_TELECOMMUNICATION),
        CATEGORY_MOBILE: _flat(GROUP_TELECOMMUNICATION),
        CATEGORY_INSURANCE: _flat(GROUP_INSURANCE),
        CATEGORY_OTHER: _flat(GROUP_OTHER),
    }
)

# A category this release does not know allows nothing beyond fixed amounts.
_UNKNOWN = CategoryPolicy(
    unit_prices=False,
    price_entity=False,
    meter=False,
    unit=None,
    offer=False,
    income=False,
    group=GROUP_OTHER,
)


def policy(category: str | None) -> CategoryPolicy:
    """The rules of `category`; an unknown category allows the least."""
    return POLICIES.get(category or "", _UNKNOWN)


def _with(flag: str) -> frozenset[str]:
    return frozenset(c for c, p in POLICIES.items() if getattr(p, flag))


UNIT_PRICE_CATEGORIES: Final = _with("unit_prices")
PRICE_ENTITY_CATEGORIES: Final = _with("price_entity")
METER_CATEGORIES: Final = _with("meter")
OFFER_CATEGORIES: Final = _with("offer")


def consumption_unit(category: str | None, gas_unit: str | None) -> str | None:
    """The unit consumption is counted in: gas by its `gas_unit`. Spec: DAT-03."""
    if category == CATEGORY_GAS:
        return gas_unit
    return policy(category).unit


def meter_unit(category: str | None, gas_unit: str | None) -> tuple[str, str] | None:
    """Unit class and unit consumption is read in; None if no meter is allowed."""
    if not policy(category).meter:
        return None
    unit = consumption_unit(category, gas_unit)
    if unit == UNIT_KWH:
        return UNIT_CLASS_ENERGY, unit
    if unit == UNIT_M3:
        return UNIT_CLASS_VOLUME, unit
    return None


def is_income(category: str | None) -> bool:
    """Whether the category's amounts are received, not paid. Spec: DAT-15, CAL-18."""
    return policy(category).income


def category_group(category: str | None) -> str:
    """The group of the cost overview a category is listed in."""
    return policy(category).group
