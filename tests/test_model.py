"""Data model: mapping round trip, defaults, validation and gaps.

T-DAT-01 and T-DAT-02 (domain part), DAT-03, DAT-07, DAT-10, ARC-05,
STO-02. All data is synthetic. The builders here are shared by the
calculator and deadline tests.
"""

from __future__ import annotations

import itertools
from datetime import date
from decimal import Decimal
from fractions import Fraction
from typing import Any

import pytest

from custom_components.household_contracts import domain_const as c
from custom_components.household_contracts.model import (
    Component,
    Contract,
    ConversionPeriod,
    DataError,
    DeadlineState,
    Duration,
    Gap,
    PriceNotice,
    PricePeriod,
    Problem,
    Service,
    TaxPeriod,
    ValidationError,
    check_service,
    decimal_places,
    find_gaps,
    make_contract_key,
    new_id,
    validate_service,
)

# --- Builders (synthetic data) --------------------------------------------------------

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


# --- Round trip (STO-02, IFC-06 format) -----------------------------------------------

FULL: dict[str, Any] = {
    "service_id": "0000000a-0000-4000-8000-00000000000a",
    "name": "Gas",
    "category": "gas",
    "gas_unit": "m³",
    "future_service_key": {"kept": True},
    "tax_periods": [
        {"valid_from": "2027-01-01", "rate": "19", "source_ref": "T-1", "x": 1}
    ],
    "conversion_periods": [
        {
            "valid_from": "2027-01-01",
            "calorific_value": "11.200",
            "z_number": "0.9500",
            "source_ref": None,
            "y": [1, 2],
        }
    ],
    "contracts": [
        {
            "contract_id": "0000000b-0000-4000-8000-00000000000b",
            "contract_key": "gas_1",
            "supplier": "Supplier B",
            "tariff": "Tariff B",
            "start": "2027-01-01",
            "end": None,
            "minimum_term": 12,
            "first_term_end": None,
            "notice_period": {"number": 1, "unit": "months", "t": "kept"},
            "renewal": "fixed",
            "renewal_notice": None,
            "renewal_months": 12,
            "guarantee_type": "fixed_price",
            "guarantee_until": "2027-12-31",
            "special_preset": None,
            "special_window": None,
            "lead_days": {"cancel_by": 30},
            "outcome": None,
            "source_ref": "R-7",
            "price_periods": [
                {
                    "period_id": "0000000c-0000-4000-8000-00000000000c",
                    "valid_from": "2027-01-01",
                    "valid_to": None,
                    "components": [
                        {
                            "kind": "unit_price",
                            "net": "0.1000",
                            "basis": "per_unit",
                            "taxed": True,
                            "label": None,
                            "z": "kept",
                        },
                        {
                            "kind": "base_fee",
                            "net": "120.00",
                            "basis": "per_year",
                            "taxed": True,
                            "label": None,
                        },
                    ],
                    "source_ref": None,
                    "w": 0,
                }
            ],
            "notices": [
                {
                    "notice_id": "0000000d-0000-4000-8000-00000000000d",
                    "received": "2027-05-02",
                    "effective": "2027-07-01",
                    "kind": "increase",
                    "special_cancellation": None,
                    "period_id": None,
                    "source_ref": None,
                    "v": "kept",
                }
            ],
            "bonuses": [
                {
                    "bonus_id": "0000000e-0000-4000-8000-00000000000e",
                    "label": "Welcome bonus",
                    "amount": "50.00",
                    "expected": "2028-01-15",
                    "received": None,
                    "source_ref": "B-1",
                    "t": "kept",
                }
            ],
            "advances": [
                {
                    "advance_id": "0000000f-0000-4000-8000-00000000000f",
                    "valid_from": "2027-01-15",
                    "amount": "85.00",
                    "interval_months": 1,
                    "in_arrears": True,
                    "source_ref": "A-1",
                    "v": "kept",
                }
            ],
            "billing_first_end": "2027-12-31",
            "billing_months": 12,
            "bills": [
                {
                    "bill_id": "00000010-0000-4000-8000-000000000010",
                    "period_end": "2027-12-31",
                    "billed_from": "2027-01-03",
                    "billed_to": "2027-12-30",
                    "issued": "2028-01-20",
                    "consumption": "9876.5",
                    "consumption_unit": "kWh",
                    "total": "1234.56",
                    "credits": "50",
                    "advances": "1020.00",
                    "balance": "-164.56",
                    "new_advance": "102",
                    "new_advance_from": "2028-02-02",
                    "source_ref": "R-1",
                    "w": "kept",
                }
            ],
            "deadline_states": {
                "gas_1.advance_check.20271231": {
                    "first_listed": "2027-06-01",
                    "due_fired": None,
                    "completed": None,
                    "decision": None,
                    "skipped": False,
                    "changed_contract": False,
                    "previous_end": None,
                    "previous_outcome": None,
                    "set_received": False,
                    "raised": "2027-06-01",
                    "balance_direction": "shortfall",
                },
                "gas_1.cancel_by.1": {
                    "first_listed": "2027-06-01",
                    "due_fired": None,
                    "completed": None,
                    "decision": None,
                    "skipped": False,
                    "changed_contract": False,
                    "previous_end": None,
                    "previous_outcome": None,
                    "set_received": False,
                    "u": 3,
                },
            },
            "future_contract_key": "kept",
        }
    ],
}


def test_round_trip_keeps_values_and_unknown_keys() -> None:
    """from_dict → to_dict reproduces the mapping, unknown keys included."""
    svc = Service.from_dict(FULL)
    assert svc.to_dict() == FULL
    assert svc.extra == {"future_service_key": {"kept": True}}
    assert svc.contracts[0].price_periods[0].components[0].net == Decimal("0.1000")
    assert svc.conversion_periods[0].factor == Fraction("10.64")
    assert check_service(svc) == []


def test_parts_split_master_data_and_record() -> None:
    """The subentry holds the master data, the store the record (D-18)."""
    svc = Service.from_dict(FULL)
    master = svc.master_dict()
    record = svc.record_dict()
    assert master == {
        "service_id": FULL["service_id"],
        "name": "Gas",
        "category": "gas",
        "gas_unit": "m³",
    }
    assert not set(record) & set(master)
    assert record["future_service_key"] == {"kept": True}
    rebuilt = Service.from_parts({**master, "other_subentry_key": 1}, record)
    assert rebuilt.to_dict() == FULL
    empty = Service.from_parts(master, None)
    assert empty.contracts == [] and empty.tax_periods == []
    assert empty.record_dict() == {
        "tax_periods": [],
        "conversion_periods": [],
        "contracts": [],
    }


def test_minimal_mapping_gets_defaults() -> None:
    """Missing optional keys take their defaults; `taxed` defaults to true."""
    data = {
        "service_id": "s",
        "name": "Internet",
        "category": "internet",
        "contracts": [
            {
                "contract_id": "x",
                "contract_key": "internet_1",
                "supplier": "S",
                "start": "2027-01-01",
                "renewal": "indefinite",
                "price_periods": [
                    {
                        "period_id": "p",
                        "valid_from": "2027-01-01",
                        "components": [
                            {"kind": "base_fee", "net": 30, "basis": "per_month"}
                        ],
                    }
                ],
            }
        ],
    }
    svc = Service.from_dict(data)
    item = svc.contracts[0]
    assert item.price_periods[0].components[0].taxed is True
    assert item.price_periods[0].components[0].net == Decimal(30)
    assert item.lead_days == {} and item.deadline_states == {}
    assert item.notices == [] and item.end is None
    again = Service.from_dict(svc.to_dict())
    assert again.to_dict() == svc.to_dict()


@pytest.mark.parametrize(
    ("change", "path", "code"),
    [
        (lambda m: m.pop("name"), "name", c.ERR_REQUIRED),
        (
            lambda m: m["contracts"][0].pop("start"),
            "contracts[0].start",
            c.ERR_REQUIRED,
        ),
        (
            lambda m: m["contracts"][0].update(start="2027-02-30"),
            "contracts[0].start",
            c.ERR_INVALID_VALUE,
        ),
        (
            lambda m: m["tax_periods"][0].update(rate=19.0),
            "tax_periods[0].rate",
            c.ERR_INVALID_VALUE,
        ),
        (
            lambda m: m["tax_periods"][0].update(rate="abc"),
            "tax_periods[0].rate",
            c.ERR_INVALID_VALUE,
        ),
        (
            lambda m: m["tax_periods"][0].update(rate="NaN"),
            "tax_periods[0].rate",
            c.ERR_INVALID_VALUE,
        ),
        (
            lambda m: m["contracts"][0].update(minimum_term=True),
            "contracts[0].minimum_term",
            c.ERR_INVALID_VALUE,
        ),
        (
            lambda m: m["contracts"][0].update(notice_period={"unit": "days"}),
            "contracts[0].notice_period.number",
            c.ERR_REQUIRED,
        ),
        (
            lambda m: m["contracts"][0].update(lead_days={"cancel_by": "7"}),
            "contracts[0].lead_days.cancel_by",
            c.ERR_INVALID_VALUE,
        ),
        (lambda m: m.update(contracts={}), "contracts", c.ERR_INVALID_VALUE),
        (
            lambda m: m["contracts"][0]["notices"][0].update(special_cancellation=1),
            "contracts[0].notices[0].special_cancellation",
            c.ERR_INVALID_VALUE,
        ),
    ],
)
def test_malformed_mapping_raises_data_error(change, path: str, code: str) -> None:
    """A malformed mapping names the field and the code, never the value."""
    data = _copy(FULL)
    change(data)
    with pytest.raises(DataError) as info:
        Service.from_dict(data)
    assert info.value.problems == [Problem(code, path)]


def _copy(value: Any) -> Any:
    if isinstance(value, dict):
        return {k: _copy(v) for k, v in value.items()}
    if isinstance(value, list):
        return [_copy(v) for v in value]
    return value


def test_helpers() -> None:
    """IDs, contract keys, decimal places and problem fields."""
    assert len(new_id()) == 36 and new_id() != new_id()
    assert make_contract_key("gas", 3) == "gas_3"
    assert decimal_places(Decimal("0.2500")) == 2
    assert decimal_places(Decimal("1E+1")) == 0
    assert decimal_places(Decimal("0.1234567")) == 7
    problem = Problem("x", "contracts[0].price_periods[1].components[0].net")
    assert problem.field == "net"
    assert Problem("x", "name").field == "name"


# --- Defaults of DAT-03, DAT-06, DAT-07, DAT-10 ---------------------------------------


@pytest.mark.parametrize(
    ("category", "preset", "unit_prices", "price_entity"),
    [
        (c.CATEGORY_ELECTRICITY, c.PRESET_ENERGY_DE, True, True),
        (c.CATEGORY_ELECTRICITY_FEED_IN, c.PRESET_NONE, True, True),
        (c.CATEGORY_GAS, c.PRESET_ENERGY_DE, True, True),
        (c.CATEGORY_HEAT, c.PRESET_NONE, True, False),
        (c.CATEGORY_WATER, c.PRESET_NONE, True, True),
        (c.CATEGORY_INTERNET, c.PRESET_TELECOM_DE, False, False),
        (c.CATEGORY_MOBILE, c.PRESET_TELECOM_DE, False, False),
        (c.CATEGORY_INSURANCE, c.PRESET_WINDOW, False, False),
        (c.CATEGORY_OTHER, c.PRESET_NONE, False, False),
    ],
)
def test_category_defaults(category, preset, unit_prices, price_entity) -> None:
    """Preset, unit prices and price entity per category (DAT-03)."""
    item = contract(f"{category}_1", periods=[])
    svc = service(category, item)
    assert svc.preset(item) == preset
    assert svc.has_unit_prices is unit_prices
    assert svc.has_price_entity is price_entity
    item.special_preset = c.PRESET_NONE
    assert svc.preset(item) == c.PRESET_NONE


def test_special_window_default_for_insurance() -> None:
    """Insurance defaults to a one-month window; others have none (DAT-03)."""
    item = contract("insurance_1", periods=[])
    assert service(c.CATEGORY_INSURANCE, item).special_window(item) == months(1)
    other = contract("other_1", periods=[], special_preset=c.PRESET_WINDOW)
    assert service(c.CATEGORY_OTHER, other).special_window(other) is None
    other.special_window = Duration(2, c.UNIT_WEEKS)
    assert service(c.CATEGORY_OTHER, other).special_window(other) == Duration(
        2, c.UNIT_WEEKS
    )


@pytest.mark.parametrize(
    ("category", "kind", "explicit", "guarantee", "effective", "expected"),
    [
        (c.CATEGORY_ELECTRICITY, c.NOTICE_INCREASE, None, None, "2027-08-01", True),
        (c.CATEGORY_ELECTRICITY, c.NOTICE_TERMS, None, None, "2027-08-01", True),
        (c.CATEGORY_ELECTRICITY, c.NOTICE_DECREASE, None, None, "2027-08-01", False),
        (c.CATEGORY_ELECTRICITY, c.NOTICE_DECREASE, True, None, "2027-08-01", True),
        (c.CATEGORY_ELECTRICITY, c.NOTICE_INCREASE, False, None, "2027-08-01", False),
        (
            c.CATEGORY_ELECTRICITY_FEED_IN,
            c.NOTICE_INCREASE,
            None,
            None,
            "2027-08-01",
            False,
        ),
        (c.CATEGORY_INTERNET, c.NOTICE_TERMS, None, None, "2027-08-01", True),
        # § 41a Abs. 4 S. 4 EnWG: no right within a fixed-price guarantee.
        (
            c.CATEGORY_ELECTRICITY,
            c.NOTICE_INCREASE,
            None,
            "fixed_price",
            "2027-12-31",
            False,
        ),
        (
            c.CATEGORY_ELECTRICITY,
            c.NOTICE_INCREASE,
            None,
            "fixed_price",
            "2028-01-01",
            True,
        ),
        (
            c.CATEGORY_ELECTRICITY,
            c.NOTICE_TERMS,
            None,
            "fixed_price",
            "2027-12-31",
            True,
        ),
        (c.CATEGORY_ELECTRICITY, c.NOTICE_INCREASE, None, "full", "2027-12-31", True),
    ],
)
def test_special_cancellation_defaults(
    category, kind, explicit, guarantee, effective, expected
) -> None:
    """Default of `special_cancellation` (DAT-10, D-20)."""
    item = contract(
        f"{category}_1",
        guarantee_type=guarantee,
        guarantee_until="2027-12-31" if guarantee else None,
    )
    item_notice = notice("2027-06-10", effective, kind, explicit)
    item.notices.append(item_notice)
    assert service(category, item).special_cancellation(item, item_notice) is expected


def test_notice_short_ids_extend_on_collision() -> None:
    """Short IDs are 8 hex digits; a later colliding notice gets more (ARC-05)."""
    first, second, third = (notice("2027-06-01", "2027-07-01") for _ in range(3))
    first.notice_id = "ABCDEF12-0000-4000-8000-000000000001"
    second.notice_id = "abcdef12-3000-4000-8000-000000000002"
    third.notice_id = "01234567-0000-4000-8000-000000000003"
    item = contract()
    item.notices = [first, second, third]
    assert item.notice_short_ids() == {
        first.notice_id: "abcdef12",
        second.notice_id: "abcdef123",
        third.notice_id: "01234567",
    }


def test_contract_helpers() -> None:
    """Label, lookups, states and the following contract."""
    first = contract("electricity_1", end="2027-06-30")
    second = contract("electricity_2", "2027-07-01", tariff="Basic")
    svc = service(c.CATEGORY_ELECTRICITY, second, first)
    assert first.label == "Supplier A"
    assert second.label == "Supplier A Basic"
    assert svc.sorted_contracts() == [first, second]
    assert svc.following_contract(first) is second
    assert svc.following_contract(second) is None
    assert svc.contract(first.contract_id) is first
    assert svc.contract_by_key("electricity_2") is second
    assert svc.contract_by_key("electricity_9") is None
    assert first.period(first.price_periods[0].period_id) is first.price_periods[0]
    assert first.period("missing") is None
    assert first.state("k") is None
    state = first.ensure_state("k")
    assert first.ensure_state("k") is state and state == DeadlineState()
    assert first.last_day == d("2027-06-30")
    none = contract(renewal=c.RENEWAL_NONE, minimum_term=12)
    assert none.last_day == d("2027-12-31")


# --- Validation: accepted (DAT-12) ----------------------------------------------------


def test_valid_chain_is_accepted() -> None:
    """A chain with a switch day, notices and an inactive period is valid."""
    first = contract(
        "electricity_1",
        end="2027-06-30",
        periods=[
            period("2027-01-01", comp(), comp(c.KIND_BASE_FEE, "120")),
            # Starts after the contract end: kept, inactive (DAT-08, D-19).
            period("2027-08-01"),
        ],
    )
    first.notices.append(notice("2027-05-01", "2027-08-01"))
    second = contract(
        "electricity_2",
        "2027-07-01",
        renewal=c.RENEWAL_FIXED,
        minimum_term=24,
        renewal_months=12,
        notice_period=months(1),
    )
    svc = service(c.CATEGORY_ELECTRICITY, first, second)
    assert check_service(svc) == []
    validate_service(svc)


def test_untaxed_components_need_no_tax_period() -> None:
    """Untaxed components need no tax period (insurance amounts are gross)."""
    item = contract(
        "insurance_1",
        periods=[period("2027-01-01", comp(c.KIND_BASE_FEE, "300", taxed=False))],
    )
    assert check_service(service(c.CATEGORY_INSURANCE, item, taxes=())) == []


def test_contract_with_end_needs_no_term() -> None:
    """Renewal `none` or `fixed` without a term is valid with an `end`."""
    item = contract(renewal=c.RENEWAL_NONE, end="2027-12-31")
    fixed = contract(
        "electricity_2",
        "2028-01-01",
        renewal=c.RENEWAL_FIXED,
        end="2028-12-31",
        renewal_months=12,
        notice_period=months(1),
    )
    assert check_service(service(c.CATEGORY_ELECTRICITY, item, fixed)) == []


# --- Validation: rejected (T-DAT-01) --------------------------------------------------


def _one(svc: Service, code: str, path: str) -> None:
    assert (code, path) in codes(svc), codes(svc)
    with pytest.raises(ValidationError) as info:
        validate_service(svc)
    assert Problem(code, path) in info.value.problems


def test_overlapping_contracts_rejected() -> None:
    """An open contract followed by another, or an explicit overlap."""
    _one(
        service(
            c.CATEGORY_ELECTRICITY,
            contract("electricity_1"),
            contract("electricity_2", "2027-07-01"),
        ),
        c.ERR_CONTRACT_OVERLAP,
        "contracts[1].start",
    )
    _one(
        service(
            c.CATEGORY_ELECTRICITY,
            contract("electricity_2", "2027-06-30"),
            contract("electricity_1", end="2027-06-30"),
        ),
        c.ERR_CONTRACT_OVERLAP,
        "contracts[0].start",
    )
    # Renewal `none` without `end` lasts until E₁.
    _one(
        service(
            c.CATEGORY_ELECTRICITY,
            contract("electricity_1", renewal=c.RENEWAL_NONE, minimum_term=12),
            contract("electricity_2", "2027-12-31"),
        ),
        c.ERR_CONTRACT_OVERLAP,
        "contracts[1].start",
    )


def test_overlapping_periods_rejected() -> None:
    """Two periods from the same day, or a `valid_to` reaching the next."""
    same = contract(periods=[period("2027-01-01"), period("2027-01-01")])
    _one(
        service(c.CATEGORY_ELECTRICITY, same),
        c.ERR_PERIOD_OVERLAP,
        "contracts[0].price_periods[1].valid_from",
    )
    reaching = contract(
        periods=[period("2027-03-01"), period("2027-01-01", valid_to="2027-03-01")]
    )
    _one(
        service(c.CATEGORY_ELECTRICITY, reaching),
        c.ERR_PERIOD_OVERLAP,
        "contracts[0].price_periods[0].valid_from",
    )


def test_period_rules_rejected() -> None:
    """Period before its contract, reversed dates, no components."""
    early = contract(periods=[period("2026-12-31")])
    _one(
        service(c.CATEGORY_ELECTRICITY, early),
        c.ERR_PERIOD_BEFORE_CONTRACT,
        "contracts[0].price_periods[0].valid_from",
    )
    reversed_ = contract(periods=[period("2027-02-01", valid_to="2027-01-31")])
    _one(
        service(c.CATEGORY_ELECTRICITY, reversed_),
        c.ERR_END_BEFORE_START,
        "contracts[0].price_periods[0].valid_to",
    )
    empty = contract(periods=[period("2027-01-01")])
    empty.price_periods[0].components = []
    _one(
        service(c.CATEGORY_ELECTRICITY, empty),
        c.ERR_COMPONENTS_REQUIRED,
        "contracts[0].price_periods[0].components",
    )


def test_taxed_component_without_tax_period_rejected() -> None:
    """A taxed component on an active day before the first tax period."""
    svc = service(c.CATEGORY_ELECTRICITY, contract(), taxes=(("2027-01-02", "19"),))
    _one(svc, c.ERR_NO_TAX_PERIOD, "contracts[0].price_periods[0].valid_from")
    # An inactive period is not checked.
    item = contract(
        end="2027-06-30", periods=[period("2027-01-01"), period("2027-08-01")]
    )
    ok = service(c.CATEGORY_ELECTRICITY, item, taxes=(("2027-01-01", "19"),))
    assert check_service(ok) == []


def test_gas_in_m3_without_conversion_period_rejected() -> None:
    """Gas in m³ with a priced day before the first conversion period."""
    svc = service(
        c.CATEGORY_GAS,
        contract("gas_1"),
        gas_unit=c.GAS_UNIT_M3,
        conversions=(("2027-02-01", "11.2", "0.95"),),
    )
    _one(svc, c.ERR_NO_CONVERSION_PERIOD, "contracts[0].price_periods[0].valid_from")
    kwh = service(c.CATEGORY_GAS, contract("gas_1"), gas_unit=c.GAS_UNIT_KWH)
    assert check_service(kwh) == []
    # A period with fixed components only needs no conversion value.
    fixed = contract(
        "gas_1", periods=[period("2027-01-01", comp(c.KIND_BASE_FEE, "100"))]
    )
    assert check_service(service(c.CATEGORY_GAS, fixed, gas_unit=c.GAS_UNIT_M3)) == []


def test_unit_price_on_category_without_unit_prices_rejected() -> None:
    """`unit_price` only for categories with unit prices (DAT-09)."""
    _one(
        service(c.CATEGORY_INTERNET, contract("internet_1")),
        c.ERR_UNIT_PRICE_NOT_ALLOWED,
        "contracts[0].price_periods[0].components[0].kind",
    )


@pytest.mark.parametrize(
    ("kwargs", "code", "field"),
    [
        (
            {
                "minimum_term": 12,
                "first_term_end": "2027-12-31",
                "notice_period": months(1),
            },
            c.ERR_TERM_CONFLICT,
            "first_term_end",
        ),
        (
            {
                "renewal": c.RENEWAL_FIXED,
                "renewal_months": 12,
                "notice_period": months(1),
            },
            c.ERR_TERM_REQUIRED,
            "minimum_term",
        ),
        ({"renewal": c.RENEWAL_NONE}, c.ERR_TERM_REQUIRED, "minimum_term"),
        (
            {
                "renewal": c.RENEWAL_FIXED,
                "minimum_term": 12,
                "notice_period": months(1),
            },
            c.ERR_RENEWAL_MONTHS_REQUIRED,
            "renewal_months",
        ),
        (
            {
                "renewal": c.RENEWAL_FIXED,
                "minimum_term": 12,
                "renewal_months": 0,
                "notice_period": months(1),
            },
            c.ERR_NOT_POSITIVE,
            "renewal_months",
        ),
        ({"minimum_term": 12}, c.ERR_NOTICE_PERIOD_REQUIRED, "notice_period"),
        (
            {"renewal": c.RENEWAL_FIXED, "minimum_term": 12, "renewal_months": 12},
            c.ERR_NOTICE_PERIOD_REQUIRED,
            "notice_period",
        ),
        (
            {"minimum_term": 0, "notice_period": months(1)},
            c.ERR_NOT_POSITIVE,
            "minimum_term",
        ),
        (
            {"first_term_end": "2026-12-31", "notice_period": months(1)},
            c.ERR_END_BEFORE_START,
            "first_term_end",
        ),
        ({"end": "2026-12-31"}, c.ERR_END_BEFORE_START, "end"),
        ({"renewal": "monthly"}, c.ERR_INVALID_VALUE, "renewal"),
        (
            {"notice_period": Duration(1, "years")},
            c.ERR_INVALID_VALUE,
            "notice_period.unit",
        ),
        (
            {"notice_period": Duration(-1, c.UNIT_DAYS)},
            c.ERR_NOT_POSITIVE,
            "notice_period.number",
        ),
        ({"guarantee_type": "partial"}, c.ERR_INVALID_VALUE, "guarantee_type"),
        ({"special_preset": "energy_at"}, c.ERR_INVALID_VALUE, "special_preset"),
        (
            {"special_preset": c.PRESET_WINDOW},
            c.ERR_SPECIAL_WINDOW_REQUIRED,
            "special_window",
        ),
        (
            {
                "special_preset": c.PRESET_WINDOW,
                "special_window": Duration(0, c.UNIT_DAYS),
            },
            c.ERR_NOT_POSITIVE,
            "special_window.number",
        ),
        (
            {"lead_days": {"cancel_by": c.LEAD_DAYS_MAX + 1}},
            c.ERR_INVALID_VALUE,
            "lead_days.cancel_by",
        ),
        ({"lead_days": {"unknown": 1}}, c.ERR_INVALID_VALUE, "lead_days.unknown"),
        ({"outcome": "kept"}, c.ERR_INVALID_VALUE, "outcome"),
        ({"supplier": ""}, c.ERR_REQUIRED, "supplier"),
        ({"supplier": "x" * 101}, c.ERR_TEXT_TOO_LONG, "supplier"),
        ({"tariff": "x" * 101}, c.ERR_TEXT_TOO_LONG, "tariff"),
        ({"source_ref": "x" * 201}, c.ERR_TEXT_TOO_LONG, "source_ref"),
        ({"guarantee_until": "2100-01-01"}, c.ERR_DATE_OUT_OF_RANGE, "guarantee_until"),
    ],
)
def test_contract_rules_rejected(kwargs: dict[str, Any], code: str, field: str) -> None:
    """Renewal rules (DAT-06, D-25), choices, durations and text limits."""
    kwargs = dict(kwargs)
    supplier = kwargs.pop("supplier", None)
    item = contract(**kwargs)
    if supplier is not None:
        item.supplier = supplier
    _one(service(c.CATEGORY_ELECTRICITY, item), code, f"contracts[0].{field}")


def test_text_limits_at_boundary_accepted() -> None:
    """Exactly PAR-08 and PAR-09 characters are allowed."""
    item = contract(tariff="x" * c.LABEL_MAX, source_ref="y" * c.SOURCE_REF_MAX)
    item.supplier = "z" * c.LABEL_MAX
    svc = service(c.CATEGORY_ELECTRICITY, item, name="n" * c.LABEL_MAX)
    assert check_service(svc) == []


def test_dates_out_of_range_rejected() -> None:
    """Dates before 2000-01-01 or after 2099-12-31 (DAT-12)."""
    early = service(
        c.CATEGORY_ELECTRICITY,
        contract(start="1999-12-31"),
        taxes=(("1999-12-31", "19"),),
    )
    assert (c.ERR_DATE_OUT_OF_RANGE, "contracts[0].start") in codes(early)
    assert (c.ERR_DATE_OUT_OF_RANGE, "tax_periods[0].valid_from") in codes(early)
    late = contract(periods=[period("2027-01-01", valid_to="2100-01-01")])
    late.notices.append(notice("2027-01-01", "2100-01-01"))
    found = codes(service(c.CATEGORY_ELECTRICITY, late))
    assert (c.ERR_DATE_OUT_OF_RANGE, "contracts[0].price_periods[0].valid_to") in found
    assert (c.ERR_DATE_OUT_OF_RANGE, "contracts[0].notices[0].effective") in found
    boundary = service(
        c.CATEGORY_ELECTRICITY,
        contract(start="2000-01-01", end="2099-12-31"),
    )
    assert check_service(boundary) == []


@pytest.mark.parametrize(
    ("component", "code", "field"),
    [
        (comp(net="0.12345678901"), c.ERR_TOO_MANY_DECIMALS, "net"),
        (comp(c.KIND_GRID_REDUCTION, "10"), c.ERR_GRID_REDUCTION_NOT_NEGATIVE, "net"),
        (comp(c.KIND_GRID_REDUCTION, "0"), c.ERR_GRID_REDUCTION_NOT_NEGATIVE, "net"),
        (comp(basis=c.BASIS_PER_DAY), c.ERR_BASIS_INVALID, "basis"),
        (comp(c.KIND_BASE_FEE, "1", c.BASIS_PER_UNIT), c.ERR_BASIS_INVALID, "basis"),
        (comp("bonus", "1", c.BASIS_PER_DAY), c.ERR_INVALID_VALUE, "kind"),
        (comp(c.KIND_OTHER_FIXED, "1", label="x" * 101), c.ERR_TEXT_TOO_LONG, "label"),
    ],
)
def test_component_rules_rejected(component: Component, code: str, field: str) -> None:
    """Component kinds, bases, signs, decimals and labels (DAT-09)."""
    item = contract(periods=[period("2027-01-01", component)])
    _one(
        service(c.CATEGORY_ELECTRICITY, item),
        code,
        f"contracts[0].price_periods[0].components[0].{field}",
    )


def test_ten_decimal_places_accepted() -> None:
    """A net converted from a gross entry has 10 places (CFG-04, D-21)."""
    item = contract(periods=[period("2027-01-01", comp(net="0.2100840336"))])
    assert check_service(service(c.CATEGORY_ELECTRICITY, item)) == []


@pytest.mark.parametrize(
    ("svc_kwargs", "code", "path"),
    [
        ({"name": ""}, c.ERR_REQUIRED, "name"),
        ({"name": "x" * 101}, c.ERR_TEXT_TOO_LONG, "name"),
        ({"category": "phone"}, c.ERR_INVALID_VALUE, "category"),
        ({"category": c.CATEGORY_GAS}, c.ERR_GAS_UNIT_REQUIRED, "gas_unit"),
        (
            {"category": c.CATEGORY_GAS, "gas_unit": "l"},
            c.ERR_INVALID_VALUE,
            "gas_unit",
        ),
        ({"gas_unit": c.GAS_UNIT_KWH}, c.ERR_GAS_UNIT_NOT_ALLOWED, "gas_unit"),
        (
            {"taxes": (("2027-01-01", "101"),)},
            c.ERR_RATE_OUT_OF_RANGE,
            "tax_periods[0].rate",
        ),
        (
            {"taxes": (("2027-01-01", "-1"),)},
            c.ERR_RATE_OUT_OF_RANGE,
            "tax_periods[0].rate",
        ),
        (
            {"taxes": (("2027-01-01", "19.0000001"),)},
            c.ERR_TOO_MANY_DECIMALS,
            "tax_periods[0].rate",
        ),
        (
            {"taxes": (("2027-01-01", "19"), ("2027-01-01", "7"))},
            c.ERR_DUPLICATE_DATE,
            "tax_periods[1].valid_from",
        ),
        (
            {
                "category": c.CATEGORY_GAS,
                "gas_unit": c.GAS_UNIT_M3,
                "conversions": (("2027-01-01", "0", "0.95"),),
            },
            c.ERR_NOT_POSITIVE,
            "conversion_periods[0].calorific_value",
        ),
        (
            {
                "category": c.CATEGORY_GAS,
                "gas_unit": c.GAS_UNIT_M3,
                "conversions": (
                    ("2027-01-01", "11", "0.95"),
                    ("2027-01-01", "11", "0.9"),
                ),
            },
            c.ERR_DUPLICATE_DATE,
            "conversion_periods[1].valid_from",
        ),
    ],
)
def test_service_rules_rejected(
    svc_kwargs: dict[str, Any], code: str, path: str
) -> None:
    """Master data, tax and conversion periods (DAT-02, DAT-04, DAT-05)."""
    kwargs = dict(svc_kwargs)
    category = kwargs.pop("category", c.CATEGORY_ELECTRICITY)
    name = kwargs.pop("name", "Service A")
    svc = service(category, contract(f"{category}_1"), name=name, **kwargs)
    _one(svc, code, path)


def test_contract_key_with_dot_rejected() -> None:
    """A dot would break the deadline keys built on the contract key."""
    _one(
        service(c.CATEGORY_ELECTRICITY, contract("electricity.1")),
        c.ERR_INVALID_VALUE,
        "contracts[0].contract_key",
    )


def test_duplicate_ids_rejected() -> None:
    """IDs and contract keys are unique within a service (ARC-05)."""
    first = contract("electricity_1", end="2027-06-30")
    second = contract("electricity_1", "2027-07-01")
    second.contract_id = first.contract_id
    second.price_periods[0].period_id = first.price_periods[0].period_id
    item_notice = notice("2027-03-01", "2027-04-01")
    first.notices.append(item_notice)
    second.notices.append(item_notice)
    found = codes(service(c.CATEGORY_ELECTRICITY, first, second))
    assert {
        (c.ERR_DUPLICATE_ID, "contracts[1].contract_id"),
        (c.ERR_DUPLICATE_ID, "contracts[1].contract_key"),
        (c.ERR_DUPLICATE_ID, "contracts[1].price_periods[0].period_id"),
        (c.ERR_DUPLICATE_ID, "contracts[1].notices[0].notice_id"),
    } <= found


def test_all_findings_listed() -> None:
    """Every field finding is listed at once (IFC-06 dry run)."""
    item = contract(end="2026-01-01", source_ref="x" * 201)
    item.supplier = ""
    found = codes(service(c.CATEGORY_ELECTRICITY, item, name=""))
    assert found == {
        (c.ERR_REQUIRED, "name"),
        (c.ERR_REQUIRED, "contracts[0].supplier"),
        (c.ERR_TEXT_TOO_LONG, "contracts[0].source_ref"),
        (c.ERR_END_BEFORE_START, "contracts[0].end"),
    }


# --- Gaps (T-DAT-02) ------------------------------------------------------------------


def test_leading_inner_and_trailing_period_gaps() -> None:
    """Days without an active period inside a contract are gaps."""
    item = contract(
        end="2027-12-31",
        periods=[
            period("2027-02-01", valid_to="2027-05-31"),
            period("2027-07-01", valid_to="2027-11-30"),
        ],
    )
    svc = service(c.CATEGORY_ELECTRICITY, item)
    assert check_service(svc) == []
    assert find_gaps(svc) == [
        Gap(c.GAP_PERIOD, item.contract_id, d("2027-01-01"), d("2027-01-31")),
        Gap(c.GAP_PERIOD, item.contract_id, d("2027-06-01"), d("2027-06-30")),
        Gap(c.GAP_PERIOD, item.contract_id, d("2027-12-01"), d("2027-12-31")),
    ]
    # Closing the gaps removes them.
    item.price_periods = [period("2027-01-01")]
    assert find_gaps(svc) == []


def test_trailing_gap_of_open_contract_and_contract_without_periods() -> None:
    """An open contract whose last period ends; a contract without periods."""
    item = contract(periods=[period("2027-01-01", valid_to="2027-03-31")])
    svc = service(c.CATEGORY_ELECTRICITY, item)
    assert find_gaps(svc) == [
        Gap(c.GAP_PERIOD, item.contract_id, d("2027-04-01"), None)
    ]
    empty = contract(end="2027-01-31", periods=[])
    assert find_gaps(service(c.CATEGORY_ELECTRICITY, empty)) == [
        Gap(c.GAP_PERIOD, empty.contract_id, d("2027-01-01"), d("2027-01-31"))
    ]


def test_gap_between_contracts_only_with_price_entity() -> None:
    """A gap between contracts matters for services with a price entity."""
    first = contract("electricity_1", end="2027-06-30")
    second = contract("electricity_2", "2027-07-15")
    svc = service(c.CATEGORY_ELECTRICITY, first, second)
    assert find_gaps(svc) == [
        Gap(c.GAP_CONTRACT, second.contract_id, d("2027-07-01"), d("2027-07-14"))
    ]
    insurance = service(
        c.CATEGORY_INSURANCE,
        contract(
            "insurance_1",
            end="2027-06-30",
            periods=[period("2027-01-01", comp(c.KIND_BASE_FEE))],
        ),
        contract(
            "insurance_2",
            "2027-07-15",
            periods=[period("2027-07-15", comp(c.KIND_BASE_FEE))],
        ),
    )
    assert find_gaps(insurance) == []
    second.start = d("2027-07-01")
    second.price_periods = [period("2027-07-01")]
    assert find_gaps(svc) == []
