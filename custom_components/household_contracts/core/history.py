"""History export and import of a service.

The export is the service's store record with `format_version`, its
`service_id` and `category`, in the field names of chapter 3. The import
replaces the tax periods, conversion periods and contracts (with their price
periods, notices, bonuses, advance payments and bills) of a service as a whole after
full validation: entries with IDs keep them and their deadline
states, entries without get new ones. Pure Python apart from the store
content it reads.

Spec: IFC-06, D-10, DAT-12.
"""

from __future__ import annotations

import json
from collections.abc import Mapping
from copy import deepcopy
from dataclasses import dataclass, field
from datetime import date
from typing import Any

from .constants import (
    IMPORT_MAX_ADVANCES,
    IMPORT_MAX_BILLS,
    IMPORT_MAX_BONUSES,
    IMPORT_MAX_BYTES,
    IMPORT_MAX_COMPONENTS,
    IMPORT_MAX_CONTRACTS,
    IMPORT_MAX_CONVERSION_PERIODS,
    IMPORT_MAX_NOTICES,
    IMPORT_MAX_PRICE_PERIODS,
    IMPORT_MAX_TAX_PERIODS,
)
from .deadlines.evaluation import apply_skips, evaluate_service
from .errors import (
    ERR_CATEGORY_MISMATCH,
    ERR_CONTRACT_KEY_CHANGED,
    ERR_DUPLICATE_ID,
    ERR_FORMAT_VERSION,
    ERR_IMPORT_LIMIT,
    ERR_INVALID_VALUE,
    DataError,
    Problem,
)
from .model.entities import Service
from .model.gaps import find_gaps
from .model.keys import new_id, next_contract_key
from .model.validation import check_service

FORMAT_VERSION = 1
FORMAT_KEY = "format_version"
# Keys of the export that are not part of the store record.
_HEADER_KEYS = (FORMAT_KEY, "service_id", "category", "name", "gas_unit")

CHANGE_ADDED = "added"
CHANGE_CHANGED = "changed"
CHANGE_REMOVED = "removed"


def export_history(service: Service) -> dict[str, Any]:
    """The history of a service as `export_history` returns it."""
    return {
        FORMAT_KEY: FORMAT_VERSION,
        "service_id": service.service_id,
        "category": service.category,
        **service.record_dict(),
    }


@dataclass(slots=True)
class ImportPlan:
    """The checked import of one service.

    `service` is the new model, or None if the data could not be read.
    `findings` are the rejections; `allocate` the indexes of contracts that
    get a new `contract_key` once the import is applied.
    """

    service: Service | None
    findings: list[Problem] = field(default_factory=list)
    allocate: list[int] = field(default_factory=list)

    @property
    def valid(self) -> bool:
        """Whether the import can be applied."""
        return self.service is not None and not self.findings


def _items(value: Any) -> list[Any]:
    return value if isinstance(value, list) else []


def size_problem(payload: Mapping[str, Any]) -> Problem | None:
    """`import_limit` at `data` if `payload` is larger than PAR-07 allows as
    compact UTF-8 JSON, else None. Such a payload is not examined further."""
    text = json.dumps(payload, separators=(",", ":"), ensure_ascii=False, default=str)
    if len(text.encode()) > IMPORT_MAX_BYTES:
        return Problem(ERR_IMPORT_LIMIT, "data")
    return None


def plan_import(
    current: Service,
    payload: Mapping[str, Any],
    other_services: list[Service],
    today: date | None = None,
) -> ImportPlan:
    """Check an import into `current` without changing anything.

    `other_services` are the other services of the installation: contract IDs
    and keys must stay unique across them. With `today`, bills must
    settle closed periods.

    Spec: ARC-05, DAT-18.
    """
    if (too_large := size_problem(payload)) is not None:
        return ImportPlan(None, [too_large])
    findings: list[Problem] = []
    if payload.get(FORMAT_KEY) != FORMAT_VERSION:
        findings.append(Problem(ERR_FORMAT_VERSION, FORMAT_KEY))
    category = payload.get("category")
    if category is not None and category != current.category:
        findings.append(Problem(ERR_CATEGORY_MISMATCH, "category"))

    record = {k: deepcopy(v) for k, v in payload.items() if k not in _HEADER_KEYS}
    contracts = _items(record.get("contracts"))
    periods = sum(
        len(_items(c.get("price_periods"))) for c in contracts if isinstance(c, dict)
    )
    notices = sum(
        len(_items(c.get("notices"))) for c in contracts if isinstance(c, dict)
    )
    bonuses = sum(
        len(_items(c.get("bonuses"))) for c in contracts if isinstance(c, dict)
    )
    advances = sum(
        len(_items(c.get("advances"))) for c in contracts if isinstance(c, dict)
    )
    bills = sum(len(_items(c.get("bills"))) for c in contracts if isinstance(c, dict))
    components = max(
        (
            len(_items(p.get("components")))
            for c in contracts
            if isinstance(c, dict)
            for p in _items(c.get("price_periods"))
            if isinstance(p, dict)
        ),
        default=0,
    )
    for count, limit, path in (
        (len(_items(record.get("tax_periods"))), IMPORT_MAX_TAX_PERIODS, "tax_periods"),
        (
            len(_items(record.get("conversion_periods"))),
            IMPORT_MAX_CONVERSION_PERIODS,
            "conversion_periods",
        ),
        (len(contracts), IMPORT_MAX_CONTRACTS, "contracts"),
        (periods, IMPORT_MAX_PRICE_PERIODS, "price_periods"),
        (notices, IMPORT_MAX_NOTICES, "notices"),
        (bonuses, IMPORT_MAX_BONUSES, "bonuses"),
        (advances, IMPORT_MAX_ADVANCES, "advances"),
        (bills, IMPORT_MAX_BILLS, "bills"),
        (components, IMPORT_MAX_COMPONENTS, "components"),
    ):
        if count > limit:
            findings.append(Problem(ERR_IMPORT_LIMIT, path))
    if findings and any(p.code == ERR_IMPORT_LIMIT for p in findings):
        # Too large to examine further.
        return ImportPlan(None, findings)

    allocate = _assign_ids(current, contracts, findings)
    try:
        service = Service.from_parts(current.master_dict(), record)
    except DataError as err:
        return ImportPlan(None, [*findings, *err.problems])
    findings.extend(check_service(service, today))
    findings.extend(_unique_across(service, other_services))
    return ImportPlan(service, findings, allocate)


def _assign_ids(
    current: Service, contracts: list[Any], findings: list[Problem]
) -> list[int]:
    """Give new IDs to entries without, keep the states of known contracts.

    A known contract keeps its `contract_key`; a new contract without one
    gets a placeholder that `apply_import` replaces with a new key. Returns
    the indexes of those contracts.
    """
    allocate: list[int] = []
    for index, contract in enumerate(contracts):
        if not isinstance(contract, dict):
            continue
        path = f"contracts[{index}]"
        known = None
        if isinstance(contract.get("contract_id"), str):
            known = current.contract(contract["contract_id"])
        else:
            contract["contract_id"] = new_id()
        if known is not None:
            given = contract.get("contract_key")
            if given is None:
                contract["contract_key"] = known.contract_key
            elif given != known.contract_key:
                findings.append(
                    Problem(ERR_CONTRACT_KEY_CHANGED, f"{path}.contract_key")
                )
            if "deadline_states" not in contract:
                contract["deadline_states"] = {
                    key: state.to_dict() for key, state in known.deadline_states.items()
                }
        elif contract.get("contract_key") is None:
            contract["contract_key"] = f"{current.category}_new{index}"
            allocate.append(index)
        for name, id_key in (
            ("price_periods", "period_id"),
            ("notices", "notice_id"),
            ("bonuses", "bonus_id"),
            ("advances", "advance_id"),
            ("bills", "bill_id"),
        ):
            for item in _items(contract.get(name)):
                if isinstance(item, dict) and item.get(id_key) is None:
                    item[id_key] = new_id()
    return allocate


def _unique_across(service: Service, others: list[Service]) -> list[Problem]:
    """Contract IDs and keys used by another service of the installation."""
    ids = {c.contract_id for other in others for c in other.contracts}
    keys = {c.contract_key for other in others for c in other.contracts}
    problems: list[Problem] = []
    for index, contract in enumerate(service.contracts):
        if contract.contract_id in ids:
            problems.append(
                Problem(ERR_DUPLICATE_ID, f"contracts[{index}].contract_id")
            )
        if contract.contract_key in keys:
            problems.append(
                Problem(ERR_DUPLICATE_ID, f"contracts[{index}].contract_key")
            )
    return problems


def apply_import(plan: ImportPlan, data: dict[str, Any]) -> Service:
    """Give the new contracts their keys (changes the store's key counter).

    Call only for a valid plan, right before saving.
    """
    service = plan.service
    if service is None or plan.findings:
        raise ValueError(ERR_INVALID_VALUE)
    for index in plan.allocate:
        contract = service.contracts[index]
        old = contract.contract_key
        contract.contract_key = next_contract_key(data, service.category)
        contract.deadline_states = {
            contract.contract_key + key.removeprefix(old): state
            for key, state in contract.deadline_states.items()
        }
    return service


def preview(
    service: Service, today: date, lead_days: Mapping[str, int]
) -> dict[str, Any]:
    """Deadlines the import would list and skip, on a copy. Spec: DLN-04."""
    copy = Service.from_parts(service.master_dict(), deepcopy(service.record_dict()))
    evaluation = evaluate_service(copy, today, lead_days)
    return {
        "listed": [deadline.key for deadline in evaluation.listed],
        "skipped": apply_skips(copy, evaluation),
    }


def gap_findings(service: Service) -> list[dict[str, Any]]:
    """Gaps accepted with a repair issue. Spec: DAT-12."""
    return [
        {
            "kind": gap.kind,
            "contract_id": gap.contract_id,
            "first": gap.first.isoformat(),
            "last": gap.last.isoformat() if gap.last else None,
        }
        for gap in find_gaps(service)
    ]


def changes(old: Service, new: Service) -> list[dict[str, Any]]:
    """What the import adds, changes and removes, by entry ID.

    Tax and conversion periods are identified by `valid_from`; contracts by
    `contract_key`; price periods, notices, bonuses, advance payments and
    bills by their IDs, with the key of their contract.
    """
    result: list[dict[str, Any]] = []

    def diff(
        kind: str,
        before: Mapping[str, Any],
        after: Mapping[str, Any],
        extra: Mapping[str, Mapping[str, str]] | None = None,
    ) -> None:
        for ident, value in after.items():
            change = None
            if ident not in before:
                change = CHANGE_ADDED
            elif before[ident] != value:
                change = CHANGE_CHANGED
            if change:
                result.append(
                    {
                        "change": change,
                        "type": kind,
                        "id": ident,
                        **(extra or {}).get(ident, {}),
                    }
                )
        for ident in before:
            if ident not in after:
                result.append(
                    {
                        "change": CHANGE_REMOVED,
                        "type": kind,
                        "id": ident,
                        **(extra or {}).get(ident, {}),
                    }
                )

    def dated(service: Service, name: str) -> dict[str, Any]:
        return {
            item.valid_from.isoformat(): item.to_dict()
            for item in getattr(service, name)
        }

    def own(contract: Any) -> dict[str, Any]:
        data: dict[str, Any] = contract.to_dict()
        for name in ("price_periods", "notices", "bonuses", "advances", "bills"):
            data.pop(name)
        return data

    def children(
        service: Service, name: str, id_key: str
    ) -> tuple[dict[str, Any], dict[str, dict[str, str]]]:
        values: dict[str, Any] = {}
        owners: dict[str, dict[str, str]] = {}
        for contract in service.contracts:
            for item in getattr(contract, name):
                ident = getattr(item, id_key)
                values[ident] = item.to_dict()
                owners[ident] = {"contract_key": contract.contract_key}
        return values, owners

    diff("tax_period", dated(old, "tax_periods"), dated(new, "tax_periods"))
    diff(
        "conversion_period",
        dated(old, "conversion_periods"),
        dated(new, "conversion_periods"),
    )
    diff(
        "contract",
        {c.contract_key: own(c) for c in old.contracts},
        {c.contract_key: own(c) for c in new.contracts},
    )
    for kind, name, id_key in (
        ("price_period", "price_periods", "period_id"),
        ("notice", "notices", "notice_id"),
        ("bonus", "bonuses", "bonus_id"),
        ("advance", "advances", "advance_id"),
        ("bill", "bills", "bill_id"),
    ):
        before, before_owners = children(old, name, id_key)
        after, after_owners = children(new, name, id_key)
        diff(kind, before, after, {**before_owners, **after_owners})
    if new.extra != old.extra:
        result.append(
            {"change": CHANGE_CHANGED, "type": "service", "id": new.service_id}
        )
    return result
