"""Validation of a whole service.

Every check adds a `Problem` with its code and path instead of stopping at
the first one, so that forms and imports show all findings at once.

Spec: DAT-12.
"""

from __future__ import annotations

from collections.abc import Collection
from datetime import date
from decimal import Decimal

from ..constants import (
    ADVANCE_INTERVALS,
    BASIS_PER_UNIT,
    BILL_UNITS,
    BILLING_MONTHS_MAX,
    BILLING_MONTHS_MIN,
    BONUS_EARLY_DAYS_MAX,
    CATEGORIES,
    CATEGORY_GAS,
    COMPONENT_KINDS,
    DATE_MAX,
    DATE_MIN,
    DEADLINE_KINDS,
    DECIMALS_MAX,
    DURATION_UNITS,
    FIXED_BASES,
    GAS_UNIT_M3,
    GAS_UNITS,
    GUARANTEE_TYPES,
    KIND_GRID_REDUCTION,
    KIND_UNIT_PRICE,
    LABEL_MAX,
    LEAD_DAYS_MAX,
    NOTICE_KINDS,
    OUTCOMES,
    PRESET_WINDOW,
    PRESETS,
    RANGE_MAX_DAYS,
    RENEWAL_FIXED,
    RENEWAL_INDEFINITE,
    RENEWAL_NONE,
    RENEWALS,
    SOURCE_REF_MAX,
    STORED_DECIMALS_MAX,
)
from ..errors import (
    ERR_ADVANCE_OUTSIDE_CONTRACT,
    ERR_BASIS_INVALID,
    ERR_BILL_OUTSIDE_CONTRACT,
    ERR_BILL_PERIOD_NOT_CLOSED,
    ERR_BONUS_BEFORE_CONTRACT,
    ERR_COMPONENTS_REQUIRED,
    ERR_CONTRACT_OVERLAP,
    ERR_DATE_OUT_OF_RANGE,
    ERR_DUPLICATE_DATE,
    ERR_DUPLICATE_ID,
    ERR_END_BEFORE_START,
    ERR_GAS_UNIT_NOT_ALLOWED,
    ERR_GAS_UNIT_REQUIRED,
    ERR_GRID_REDUCTION_NOT_NEGATIVE,
    ERR_INVALID_VALUE,
    ERR_NEGATIVE,
    ERR_NO_CONVERSION_PERIOD,
    ERR_NO_TAX_PERIOD,
    ERR_NOT_POSITIVE,
    ERR_NOTICE_PERIOD_REQUIRED,
    ERR_PERIOD_BEFORE_CONTRACT,
    ERR_PERIOD_OVERLAP,
    ERR_RANGE_TOO_LONG,
    ERR_RATE_OUT_OF_RANGE,
    ERR_RECEIVED_TOO_EARLY,
    ERR_RENEWAL_MONTHS_REQUIRED,
    ERR_REQUIRED,
    ERR_SPECIAL_WINDOW_REQUIRED,
    ERR_TERM_CONFLICT,
    ERR_TERM_REQUIRED,
    ERR_TEXT_TOO_LONG,
    ERR_TOO_MANY_DECIMALS,
    ERR_UNIT_PRICE_NOT_ALLOWED,
    Problem,
    ValidationError,
)
from ..money import decimal_places, within_bound
from ..terms import contract_last_day, has_term, period_spans, sorted_contracts
from .entities import (
    Advance,
    Bill,
    Bonus,
    Contract,
    Duration,
    PricePeriod,
    Service,
)

# --- Validation (DAT-12) --------------------------------------------------------------


class _Checker:
    """Collects the problems of one service."""

    def __init__(self) -> None:
        self.problems: list[Problem] = []

    def add(self, code: str, path: str) -> None:
        self.problems.append(Problem(code, path))

    def date(self, value: date | None, path: str) -> None:
        if value is not None and not DATE_MIN <= value <= DATE_MAX:
            self.add(ERR_DATE_OUT_OF_RANGE, path)

    def text(
        self, value: str | None, limit: int, path: str, *, required: bool = False
    ) -> None:
        if value is None or not value.strip():
            if required:
                self.add(ERR_REQUIRED, path)
            return
        if len(value) > limit:
            self.add(ERR_TEXT_TOO_LONG, path)

    def decimals(self, value: Decimal, limit: int, path: str) -> None:
        """Decimal places and the bound of PAR-26, which only a writer
        checks: values already in the store are not checked on reading."""
        if not within_bound(value):
            self.add(ERR_INVALID_VALUE, path)
        elif decimal_places(value) > limit:
            self.add(ERR_TOO_MANY_DECIMALS, path)

    def duration(self, value: Duration | None, path: str, minimum: int) -> None:
        if value is None:
            return
        if value.unit not in DURATION_UNITS:
            self.add(ERR_INVALID_VALUE, f"{path}.unit")
        if value.number < minimum:
            self.add(ERR_NOT_POSITIVE, f"{path}.number")

    def choice(self, value: str | None, allowed: Collection[str], path: str) -> None:
        if value is not None and value not in allowed:
            self.add(ERR_INVALID_VALUE, path)


def check_service(service: Service, today: date | None = None) -> list[Problem]:
    """All rejection findings of DAT-12 for a service; empty if valid.

    Field checks run first; the relations between contracts, periods, tax
    and conversion periods are checked only when the fields are valid,
    since they rely on them. With `today`, the bills' dates are also checked
    against it (DAT-18: a bill settles a closed period); a writer passes it,
    while stored data is checked without, since time only closes periods.
    """
    check = _Checker()
    _check_master(check, service)
    _check_dated(check, service)
    for index, contract in enumerate(service.contracts):
        path = f"contracts[{index}]"
        _check_contract(check, service, contract, path)
        seen: set[date] = set()
        for b_index, bill in enumerate(contract.bills):
            bill_path = f"{path}.bills[{b_index}]"
            for problem in check_bill(service, contract, bill, bill_path, today):
                check.problems.append(problem)
            if bill.period_end in seen:
                check.add(ERR_DUPLICATE_DATE, f"{bill_path}.period_end")
            seen.add(bill.period_end)
    _check_ids(check, service)
    if not check.problems:
        _check_relations(check, service)
    return check.problems


def validate_service(service: Service, today: date | None = None) -> None:
    """Raise `ValidationError` with every finding if the service is invalid."""
    problems = check_service(service, today)
    if problems:
        raise ValidationError(problems)


def _check_master(check: _Checker, service: Service) -> None:
    check.text(service.name, LABEL_MAX, "name", required=True)
    if service.category not in CATEGORIES:
        check.add(ERR_INVALID_VALUE, "category")
    if service.category == CATEGORY_GAS:
        if service.gas_unit is None:
            check.add(ERR_GAS_UNIT_REQUIRED, "gas_unit")
        else:
            check.choice(service.gas_unit, GAS_UNITS, "gas_unit")
    elif service.gas_unit is not None:
        check.add(ERR_GAS_UNIT_NOT_ALLOWED, "gas_unit")


def _check_dated(check: _Checker, service: Service) -> None:
    seen: set[date] = set()
    for index, tax in enumerate(service.tax_periods):
        path = f"tax_periods[{index}]"
        check.date(tax.valid_from, f"{path}.valid_from")
        if tax.valid_from in seen:
            check.add(ERR_DUPLICATE_DATE, f"{path}.valid_from")
        seen.add(tax.valid_from)
        if not Decimal(0) <= tax.rate <= Decimal(100):
            check.add(ERR_RATE_OUT_OF_RANGE, f"{path}.rate")
        check.decimals(tax.rate, DECIMALS_MAX, f"{path}.rate")
        check.text(tax.source_ref, SOURCE_REF_MAX, f"{path}.source_ref")
    seen = set()
    for index, conversion in enumerate(service.conversion_periods):
        path = f"conversion_periods[{index}]"
        check.date(conversion.valid_from, f"{path}.valid_from")
        if conversion.valid_from in seen:
            check.add(ERR_DUPLICATE_DATE, f"{path}.valid_from")
        seen.add(conversion.valid_from)
        for name in ("calorific_value", "z_number"):
            value = getattr(conversion, name)
            if value <= 0:
                check.add(ERR_NOT_POSITIVE, f"{path}.{name}")
            check.decimals(value, DECIMALS_MAX, f"{path}.{name}")
        check.text(conversion.source_ref, SOURCE_REF_MAX, f"{path}.source_ref")


def _check_contract(
    check: _Checker, service: Service, contract: Contract, path: str
) -> None:
    check.text(contract.supplier, LABEL_MAX, f"{path}.supplier", required=True)
    check.text(contract.tariff, LABEL_MAX, f"{path}.tariff")
    check.text(contract.source_ref, SOURCE_REF_MAX, f"{path}.source_ref")
    for name in ("start", "end", "first_term_end", "guarantee_until"):
        check.date(getattr(contract, name), f"{path}.{name}")
    if contract.end is not None and contract.end < contract.start:
        check.add(ERR_END_BEFORE_START, f"{path}.end")
    _check_renewal(check, contract, path)
    check.choice(contract.guarantee_type, GUARANTEE_TYPES, f"{path}.guarantee_type")
    check.choice(contract.special_preset, PRESETS, f"{path}.special_preset")
    check.duration(contract.special_window, f"{path}.special_window", 1)
    if service.preset(contract) == PRESET_WINDOW and not service.special_window(
        contract
    ):
        check.add(ERR_SPECIAL_WINDOW_REQUIRED, f"{path}.special_window")
    for kind, days in contract.lead_days.items():
        if kind not in DEADLINE_KINDS or not 0 <= days <= LEAD_DAYS_MAX:
            check.add(ERR_INVALID_VALUE, f"{path}.lead_days.{kind}")
    check.choice(contract.outcome, OUTCOMES, f"{path}.outcome")
    for index, period in enumerate(contract.price_periods):
        _check_period(
            check, service, contract, period, f"{path}.price_periods[{index}]"
        )
    for index, notice in enumerate(contract.notices):
        notice_path = f"{path}.notices[{index}]"
        check.date(notice.received, f"{notice_path}.received")
        check.date(notice.effective, f"{notice_path}.effective")
        check.choice(notice.kind, NOTICE_KINDS, f"{notice_path}.kind")
        check.text(notice.source_ref, SOURCE_REF_MAX, f"{notice_path}.source_ref")
    for index, bonus in enumerate(contract.bonuses):
        _check_bonus(check, contract, bonus, f"{path}.bonuses[{index}]")
    _check_billing(check, contract, path)
    seen: set[date] = set()
    for index, advance in enumerate(contract.advances):
        advance_path = f"{path}.advances[{index}]"
        _check_advance(check, contract, advance, advance_path)
        if advance.valid_from in seen:
            check.add(ERR_DUPLICATE_DATE, f"{advance_path}.valid_from")
        seen.add(advance.valid_from)


def _check_billing(check: _Checker, contract: Contract, path: str) -> None:
    """Billing period fields.

    `billing_first_end` may lie after the contract end: the last period ends
    at the contract end anyway, and setting an end must not fail on it.

    Spec: DAT-16.
    """
    check.date(contract.billing_first_end, f"{path}.billing_first_end")
    if (
        contract.billing_first_end is not None
        and contract.billing_first_end < contract.start
    ):
        check.add(ERR_END_BEFORE_START, f"{path}.billing_first_end")
    if not BILLING_MONTHS_MIN <= contract.billing_months <= BILLING_MONTHS_MAX:
        check.add(ERR_INVALID_VALUE, f"{path}.billing_months")


def _check_advance(
    check: _Checker, contract: Contract, advance: Advance, path: str
) -> None:
    """Fields of an advance payment entry.

    `valid_from` on or after the contract start; `in_arrears` a boolean. An
    entry after the contract end is accepted and inactive: it has no
    instalments, so setting an end never fails on it (as D-19 for price
    periods).

    Spec: DAT-15.
    """
    check.date(advance.valid_from, f"{path}.valid_from")
    if advance.valid_from < contract.start:
        check.add(ERR_ADVANCE_OUTSIDE_CONTRACT, f"{path}.valid_from")
    if advance.amount <= 0:
        check.add(ERR_NOT_POSITIVE, f"{path}.amount")
    check.decimals(advance.amount, DECIMALS_MAX, f"{path}.amount")
    if advance.interval_months not in ADVANCE_INTERVALS:
        check.add(ERR_INVALID_VALUE, f"{path}.interval_months")
    if not isinstance(advance.in_arrears, bool):
        check.add(ERR_INVALID_VALUE, f"{path}.in_arrears")
    check.text(advance.source_ref, SOURCE_REF_MAX, f"{path}.source_ref")


def check_bill(
    service: Service,
    contract: Contract,
    bill: Bill,
    path: str,
    today: date | None = None,
) -> list[Problem]:
    """The field findings of one bill, without the duplicate check.

    `path` is the bill's path, for example `contracts[0].bills[1]` or
    `bill`. Nothing depends on the billing periods: an unmatched bill is
    valid. Dates are checked against `today` only when it is given.

    Spec: DAT-18, D-93.
    """
    check = _Checker()
    check.date(bill.period_end, f"{path}.period_end")
    if bill.period_end < contract.start:
        check.add(ERR_BILL_OUTSIDE_CONTRACT, f"{path}.period_end")
    if today is not None and bill.period_end >= today:
        check.add(ERR_BILL_PERIOD_NOT_CLOSED, f"{path}.period_end")
    for name in ("billed_from", "billed_to", "issued", "new_advance_from"):
        check.date(getattr(bill, name), f"{path}.{name}")
    if (bill.billed_from is None) != (bill.billed_to is None):
        missing = "billed_to" if bill.billed_to is None else "billed_from"
        check.add(ERR_REQUIRED, f"{path}.{missing}")
    if bill.billed_from is not None and bill.billed_to is not None:
        if bill.billed_to < bill.billed_from:
            check.add(ERR_END_BEFORE_START, f"{path}.billed_to")
        elif (bill.billed_to - bill.billed_from).days > RANGE_MAX_DAYS:
            check.add(ERR_RANGE_TOO_LONG, f"{path}.billed_to")
        if today is not None and bill.billed_to >= today:
            check.add(ERR_BILL_PERIOD_NOT_CLOSED, f"{path}.billed_to")
    if bill.consumption is not None:
        if not service.has_unit_prices:
            check.add(ERR_INVALID_VALUE, f"{path}.consumption")
        elif bill.consumption < 0:
            check.add(ERR_NEGATIVE, f"{path}.consumption")
        check.decimals(bill.consumption, DECIMALS_MAX, f"{path}.consumption")
    if bill.consumption_unit is not None and (
        bill.consumption_unit not in BILL_UNITS
        or service.category != CATEGORY_GAS
        or service.gas_unit != GAS_UNIT_M3
    ):
        check.add(ERR_INVALID_VALUE, f"{path}.consumption_unit")
    for name in ("total", "credits", "advances"):
        value = getattr(bill, name)
        if value is None:
            continue
        if value < 0:
            check.add(ERR_NEGATIVE, f"{path}.{name}")
        check.decimals(value, DECIMALS_MAX, f"{path}.{name}")
    if bill.balance is not None:
        check.decimals(bill.balance, DECIMALS_MAX, f"{path}.balance")
    if bill.new_advance is not None:
        if bill.new_advance <= 0:
            check.add(ERR_NOT_POSITIVE, f"{path}.new_advance")
        check.decimals(bill.new_advance, DECIMALS_MAX, f"{path}.new_advance")
    if (bill.new_advance is None) != (bill.new_advance_from is None):
        missing = "new_advance" if bill.new_advance is None else "new_advance_from"
        check.add(ERR_REQUIRED, f"{path}.{missing}")
    if bill.new_advance_from is not None and bill.new_advance_from <= bill.period_end:
        check.add(ERR_END_BEFORE_START, f"{path}.new_advance_from")
    check.text(bill.source_ref, SOURCE_REF_MAX, f"{path}.source_ref")
    return check.problems


def _check_bonus(check: _Checker, contract: Contract, bonus: Bonus, path: str) -> None:
    """Fields of a bonus; it may lie after the contract end. Spec: DAT-14."""
    check.text(bonus.label, LABEL_MAX, f"{path}.label", required=True)
    if bonus.amount <= 0:
        check.add(ERR_NOT_POSITIVE, f"{path}.amount")
    check.decimals(bonus.amount, DECIMALS_MAX, f"{path}.amount")
    check.date(bonus.expected, f"{path}.expected")
    check.date(bonus.received, f"{path}.received")
    if bonus.expected < contract.start:
        check.add(ERR_BONUS_BEFORE_CONTRACT, f"{path}.expected")
    if (
        bonus.received is not None
        and bonus.expected.toordinal() - bonus.received.toordinal()
        > BONUS_EARLY_DAYS_MAX
    ):
        # Paid early is allowed, a typo of the year is not.
        check.add(ERR_RECEIVED_TOO_EARLY, f"{path}.received")
    check.text(bonus.source_ref, SOURCE_REF_MAX, f"{path}.source_ref")


def _check_renewal(check: _Checker, contract: Contract, path: str) -> None:
    """Term and renewal rules of DAT-06. Spec: D-25."""
    if contract.renewal not in RENEWALS:
        check.add(ERR_INVALID_VALUE, f"{path}.renewal")
        return
    if contract.minimum_term is not None and contract.first_term_end is not None:
        check.add(ERR_TERM_CONFLICT, f"{path}.first_term_end")
    if contract.minimum_term is not None and contract.minimum_term < 1:
        check.add(ERR_NOT_POSITIVE, f"{path}.minimum_term")
    if contract.first_term_end is not None and contract.first_term_end < contract.start:
        check.add(ERR_END_BEFORE_START, f"{path}.first_term_end")
    if (
        contract.renewal in (RENEWAL_FIXED, RENEWAL_NONE)
        and not has_term(contract)
        and contract.end is None
    ):
        check.add(ERR_TERM_REQUIRED, f"{path}.minimum_term")
    if contract.renewal == RENEWAL_FIXED:
        if contract.renewal_months is None:
            check.add(ERR_RENEWAL_MONTHS_REQUIRED, f"{path}.renewal_months")
        elif contract.renewal_months < 1:
            check.add(ERR_NOT_POSITIVE, f"{path}.renewal_months")
    needs_notice = contract.renewal == RENEWAL_FIXED or (
        contract.renewal == RENEWAL_INDEFINITE and has_term(contract)
    )
    if needs_notice and contract.notice_period is None:
        check.add(ERR_NOTICE_PERIOD_REQUIRED, f"{path}.notice_period")
    check.duration(contract.notice_period, f"{path}.notice_period", 0)
    check.duration(contract.renewal_notice, f"{path}.renewal_notice", 0)


def _check_period(
    check: _Checker,
    service: Service,
    contract: Contract,
    period: PricePeriod,
    path: str,
) -> None:
    check.date(period.valid_from, f"{path}.valid_from")
    check.date(period.valid_to, f"{path}.valid_to")
    check.text(period.source_ref, SOURCE_REF_MAX, f"{path}.source_ref")
    if period.valid_from < contract.start:
        check.add(ERR_PERIOD_BEFORE_CONTRACT, f"{path}.valid_from")
    if period.valid_to is not None and period.valid_to < period.valid_from:
        check.add(ERR_END_BEFORE_START, f"{path}.valid_to")
    if not period.components:
        check.add(ERR_COMPONENTS_REQUIRED, f"{path}.components")
    for index, component in enumerate(period.components):
        component_path = f"{path}.components[{index}]"
        if component.kind not in COMPONENT_KINDS:
            check.add(ERR_INVALID_VALUE, f"{component_path}.kind")
            continue
        if component.kind == KIND_UNIT_PRICE:
            if not service.has_unit_prices:
                check.add(ERR_UNIT_PRICE_NOT_ALLOWED, f"{component_path}.kind")
            if component.basis != BASIS_PER_UNIT:
                check.add(ERR_BASIS_INVALID, f"{component_path}.basis")
        elif component.basis not in FIXED_BASES:
            check.add(ERR_BASIS_INVALID, f"{component_path}.basis")
        if component.kind == KIND_GRID_REDUCTION and component.net >= 0:
            check.add(ERR_GRID_REDUCTION_NOT_NEGATIVE, f"{component_path}.net")
        check.decimals(component.net, STORED_DECIMALS_MAX, f"{component_path}.net")
        check.text(component.label, LABEL_MAX, f"{component_path}.label")


def _check_ids(check: _Checker, service: Service) -> None:
    """IDs and keys are unique within the service; short IDs per contract."""
    seen_contracts: set[str] = set()
    seen_keys: set[str] = set()
    seen_periods: set[str] = set()
    seen_notices: set[str] = set()
    seen_bonuses: set[str] = set()
    seen_advances: set[str] = set()
    seen_bills: set[str] = set()
    for index, contract in enumerate(service.contracts):
        path = f"contracts[{index}]"
        if contract.contract_id in seen_contracts:
            check.add(ERR_DUPLICATE_ID, f"{path}.contract_id")
        seen_contracts.add(contract.contract_id)
        if contract.contract_key in seen_keys:
            check.add(ERR_DUPLICATE_ID, f"{path}.contract_key")
        elif not contract.contract_key or "." in contract.contract_key:
            # The key is the first part of every deadline key (DLN-03).
            check.add(ERR_INVALID_VALUE, f"{path}.contract_key")
        seen_keys.add(contract.contract_key)
        for p_index, period in enumerate(contract.price_periods):
            if period.period_id in seen_periods:
                check.add(
                    ERR_DUPLICATE_ID, f"{path}.price_periods[{p_index}].period_id"
                )
            seen_periods.add(period.period_id)
        for n_index, notice in enumerate(contract.notices):
            if notice.notice_id in seen_notices:
                check.add(ERR_DUPLICATE_ID, f"{path}.notices[{n_index}].notice_id")
            seen_notices.add(notice.notice_id)
        for b_index, bonus in enumerate(contract.bonuses):
            if bonus.bonus_id in seen_bonuses:
                check.add(ERR_DUPLICATE_ID, f"{path}.bonuses[{b_index}].bonus_id")
            seen_bonuses.add(bonus.bonus_id)
        for a_index, advance in enumerate(contract.advances):
            if advance.advance_id in seen_advances:
                check.add(ERR_DUPLICATE_ID, f"{path}.advances[{a_index}].advance_id")
            seen_advances.add(advance.advance_id)
        for b_index, bill in enumerate(contract.bills):
            if bill.bill_id in seen_bills:
                check.add(ERR_DUPLICATE_ID, f"{path}.bills[{b_index}].bill_id")
            seen_bills.add(bill.bill_id)


def _check_relations(check: _Checker, service: Service) -> None:
    """Overlaps and tax and conversion coverage. Spec: DAT-06, DAT-08, DAT-12."""
    index_of = {id(contract): i for i, contract in enumerate(service.contracts)}
    previous: Contract | None = None
    for contract in sorted_contracts(service):
        if previous is not None:
            last = contract_last_day(previous)
            if last is None or contract.start <= last:
                check.add(
                    ERR_CONTRACT_OVERLAP, f"contracts[{index_of[id(contract)]}].start"
                )
        previous = contract
    for contract in service.contracts:
        path = f"contracts[{index_of[id(contract)]}]"
        period_index = {id(p): i for i, p in enumerate(contract.price_periods)}
        spans = period_spans(contract)
        for before, after in zip(spans, spans[1:], strict=False):
            if before.first == after.first or (
                before.period.valid_to is not None
                and before.period.valid_to >= after.first
            ):
                index = period_index[id(after.period)]
                check.add(
                    ERR_PERIOD_OVERLAP, f"{path}.price_periods[{index}].valid_from"
                )
        for span in spans:
            if not span.active:
                continue
            index = period_index[id(span.period)]
            period_path = f"{path}.price_periods[{index}].valid_from"
            components = span.period.components
            if any(c.taxed for c in components) and not any(
                tax.valid_from <= span.first for tax in service.tax_periods
            ):
                check.add(ERR_NO_TAX_PERIOD, period_path)
            if (
                service.category == CATEGORY_GAS
                and service.gas_unit == GAS_UNIT_M3
                and any(c.kind == KIND_UNIT_PRICE for c in components)
                and not any(
                    conv.valid_from <= span.first for conv in service.conversion_periods
                )
            ):
                check.add(ERR_NO_CONVERSION_PERIOD, period_path)
