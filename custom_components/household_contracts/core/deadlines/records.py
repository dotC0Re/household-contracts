"""Deadline records and the comparison of two evaluations.

The record is what events, the calendar, the panel and the action responses
show of a deadline. A key whose basis is gone keeps an identifying record,
so that its last event still names service and contract.

Spec: DLN-02.
"""

from __future__ import annotations

from collections.abc import Iterable, Mapping
from dataclasses import dataclass
from datetime import date
from typing import Any

from ..constants import (
    DEADLINE_ADVANCE_CHECK,
    DEADLINE_BONUS_CHECK,
    DEADLINE_PRICE_GUARANTEE_END,
    DEADLINE_SPECIAL_CANCEL_BY,
)
from ..model.entities import Service
from .evaluation import Deadline, resolve_deadline
from .keys import parse_key

type DeadlineRecord = dict[str, Any]

# Fields of a listed deadline whose change the flows and the panel show as
# "changed" (CFG-03, IFC-16).
CHANGE_FIELDS = ("date", "remind_on", "effective")
# Record fields whose change fires `updated` (IFC-02): the changed fields
# plus what a task shows of the deadline, its title and the direction of an
# advance check.
UPDATE_FIELDS = (*CHANGE_FIELDS, "title", "balance_direction")


def deadline_record(
    service: Service, deadline: Deadline, kind_label: str, today: date
) -> DeadlineRecord:
    """The DLN-02 record of a deadline, dates as `YYYY-MM-DD`.

    `kind_label` is the translated kind label in the system language; the
    title is "<service>: <kind label> (<supplier>)".
    """
    contract = service.contract(deadline.contract_id)
    supplier = contract.supplier if contract is not None else ""
    record: DeadlineRecord = {
        "key": deadline.key,
        "kind": deadline.kind,
        "title": f"{service.name}: {kind_label} ({supplier})",
        "date": deadline.date.isoformat(),
        "remind_on": deadline.remind_on.isoformat(),
        "effective": deadline.effective.isoformat(),
        "service": service.name,
        "service_id": service.service_id,
        "contract": contract.label if contract is not None else "",
        "contract_key": deadline.contract_key,
        "contract_id": deadline.contract_id,
    }
    if deadline.kind == DEADLINE_PRICE_GUARANTEE_END:
        record["guarantee_type"] = deadline.guarantee_type
    if deadline.kind == DEADLINE_SPECIAL_CANCEL_BY:
        record["notice_id"] = deadline.notice_id
    if deadline.kind == DEADLINE_BONUS_CHECK:
        record["bonus_id"] = deadline.bonus_id
    if deadline.kind == DEADLINE_ADVANCE_CHECK:
        # A direction, not an amount (SEC-11).
        record["balance_direction"] = deadline.balance_direction
    if deadline.source_ref:
        record["source_ref"] = deadline.source_ref
    record["due"] = deadline.is_due(today)
    record["overdue"] = deadline.is_overdue(today)
    return record


def identifying_record(service: Service, key: str, kind: str) -> DeadlineRecord:
    """The fields that identify a key whose basis is gone.

    Service and contract are named as long as the contract exists; nothing
    is computed, so nothing can fail.

    Spec: IFC-02.
    """
    contract_key = key.split(".", 1)[0]
    record: DeadlineRecord = {
        "key": key,
        "kind": kind,
        "service": service.name,
        "service_id": service.service_id,
        "contract_key": contract_key,
    }
    contract = service.contract_by_key(contract_key)
    if contract is not None:
        record["contract"] = contract.label
        record["contract_id"] = contract.contract_id
    return record


def key_record(
    service: Service,
    key: str,
    labels: Mapping[str, str],
    today: date,
    lead_days: Mapping[str, int] | None,
) -> DeadlineRecord:
    """The record of a stored key: computed from its basis, or identifying.

    `labels` are the kind labels in the system language. Raises
    `DeadlineError` for a key that cannot be parsed or resolved.
    """
    deadline = resolve_deadline(service, key, lead_days)
    kind = parse_key(key).kind
    if deadline is None:
        return identifying_record(service, key, kind)
    return deadline_record(service, deadline, labels.get(kind, kind), today)


@dataclass(frozen=True, slots=True)
class DeadlineDiff:
    """Deadlines a change adds, changes and removes.

    `changed` pairs each deadline with its previous version.
    """

    added: list[Deadline]
    changed: list[tuple[Deadline, Deadline]]
    removed: list[Deadline]


def _compared(deadline: Deadline) -> tuple[Any, ...]:
    return tuple(getattr(deadline, name) for name in CHANGE_FIELDS)


def diff_deadlines(
    before: Iterable[Deadline], after: Iterable[Deadline]
) -> DeadlineDiff:
    """Compare the deadlines listed before and after a change, by key.

    The order of `after` is kept for added and changed deadlines, that of
    `before` for removed ones.
    """
    old = {deadline.key: deadline for deadline in before}
    new = {deadline.key: deadline for deadline in after}
    return DeadlineDiff(
        added=[d for key, d in new.items() if key not in old],
        changed=[
            (old[key], d)
            for key, d in new.items()
            if key in old and _compared(old[key]) != _compared(d)
        ],
        removed=[d for key, d in old.items() if key not in new],
    )
