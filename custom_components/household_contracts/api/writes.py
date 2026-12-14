"""The one write path of the store content.

Flows, the panel, `import_history` and the deadline actions change a service
only through `async_write_service`: under the runtime's write lock it reads
the current record, applies the change to a fresh model of it, validates the
service as a whole, writes the record and saves the store; then it
recomputes. None of them changes `runtime.data` or `runtime.models` directly,
so a change made while a recomputation awaits is never lost, and every writer
has exactly the effects of the same change made by import.

Spec: ARC-12, DAT-12, ARC-09.
"""

from __future__ import annotations

import hashlib
import json
from collections.abc import Callable, Mapping
from copy import deepcopy
from datetime import date
from typing import TYPE_CHECKING, Any

from ..core.constants import SERVICES
from ..core.errors import DataError
from ..core.history import ImportPlan, apply_import, changes, plan_import
from ..core.model.entities import Service
from ..core.model.keys import CONTRACT_NUMBERS
from ..core.model.validation import validate_service
from ..infra.store import ServiceRecord, StoreData

if TYPE_CHECKING:
    from ..infra.runtime.runtime import HouseholdRuntime

# A change of one service: it receives a fresh model of the current record
# and a copy of the store content (for the contract key counter), and returns
# the model to store, or None to store nothing, and a result for the caller.
type Change[T] = Callable[[Service, StoreData], tuple[Service | None, T]]


class StaleError(Exception):
    """The service changed since the caller read it. Spec: D-53."""


class ImportRejected(Exception):
    """An import is not valid against the current record; `plan` says why."""

    def __init__(self, plan: ImportPlan) -> None:
        """Keep the plan with its findings."""
        super().__init__("import rejected")
        self.plan = plan


def record_revision(record: Mapping[str, Any] | None) -> str:
    """A stable hash of the stored record of a service.

    The panel sends it back with a save; an older one means the draft was
    made from data that has changed since.

    Spec: D-53.
    """
    text = json.dumps(record, sort_keys=True, separators=(",", ":"), default=str)
    return hashlib.sha256(text.encode()).hexdigest()[:32]


def revision(runtime: HouseholdRuntime, service_id: str) -> str:
    """The revision of a service's stored record. Spec: D-53."""
    return record_revision(runtime.data.get(SERVICES, {}).get(service_id))


async def async_write_service[T](
    runtime: HouseholdRuntime,
    service_id: str,
    change: Change[T],
    *,
    today: date | None = None,
) -> T:
    """Apply `change` to a service, validate, save and recompute.

    The change runs under the write lock on a model of the record as it is
    now, so it cannot be overwritten by, or overwrite, another writer. The
    record is updated, not replaced, so keys unknown to this release survive.
    An unchanged result stores nothing and does not recompute. With
    `today`, the bills are checked against it.

    Raises what `change` raises, `ValidationError` if the changed service is
    invalid, and `DataError` if the stored record cannot be read; nothing is
    stored then.

    Spec: ARC-12, STO-02, DAT-18.
    """
    async with runtime.write_lock:
        work = deepcopy(runtime.data)
        current = runtime_model(runtime, service_id, work)
        if current is None:
            raise DataError("unknown_service", "service")
        new, result = change(current, work)
        if new is None:
            return result
        validate_service(new, today)
        records: dict[str, ServiceRecord] = runtime.data.setdefault(SERVICES, {})
        records.setdefault(service_id, {}).update(new.record_dict())
        if CONTRACT_NUMBERS in work:
            runtime.data[CONTRACT_NUMBERS] = work[CONTRACT_NUMBERS]
        await runtime.store.async_save(runtime.data)
    await runtime.async_recompute()
    return result


def runtime_model(
    runtime: HouseholdRuntime, service_id: str, data: StoreData
) -> Service | None:
    """A fresh model of a service from `data`, or None without a subentry.

    Raises `DataError` if the record cannot be read.
    """
    info = runtime.services.get(service_id)
    if info is None:
        return None
    master = {**info.data, "name": info.name}
    return Service.from_parts(master, deepcopy(data.get(SERVICES, {}).get(service_id)))


def other_services(
    runtime: HouseholdRuntime, service_id: str, data: StoreData
) -> list[Service]:
    """The other readable services of `data`, for the checks across services."""
    others = []
    for other_id in runtime.services:
        if other_id == service_id:
            continue
        try:
            model = runtime_model(runtime, other_id, data)
        except DataError:
            continue
        if model is not None:
            others.append(model)
    return others


def import_plan(
    runtime: HouseholdRuntime, current: Service, data: Mapping[str, Any]
) -> ImportPlan:
    """Check an import of `data` into `current`. Spec: IFC-06, DAT-12."""
    others = [s for s in runtime.models.values() if s is not current]
    return plan_import(current, data, others, runtime.today())


def planned_service(runtime: HouseholdRuntime, plan: ImportPlan) -> Service:
    """The service a valid import would store, with the keys it would hand
    out, without touching the store."""
    return apply_import(plan, deepcopy(runtime.data))


async def async_import(
    runtime: HouseholdRuntime,
    service_id: str,
    payload: Mapping[str, Any],
    *,
    expected_revision: str | None = None,
) -> list[dict[str, Any]]:
    """Replace a service's history with `payload`: the write of
    `import_history` and of the panel's save.

    The import is planned again under the write lock against the current
    record, so the checks hold for what is written. With
    `expected_revision`, the record must still have that revision. An
    unchanged import changes nothing, not even the key counter. Returns the
    changes. Raises `StaleError` and `ImportRejected`.

    Spec: IFC-06, IFC-17, ARC-09.
    """
    today = runtime.today()

    def replace(
        current: Service, data: StoreData
    ) -> tuple[Service | None, list[dict[str, Any]]]:
        record = data.get(SERVICES, {}).get(service_id)
        if expected_revision is not None and (
            record_revision(record) != expected_revision
        ):
            raise StaleError
        plan = plan_import(
            current, payload, other_services(runtime, service_id, data), today
        )
        if not plan.valid or plan.service is None:
            raise ImportRejected(plan)
        if plan.service.record_dict() == current.record_dict():
            return None, []
        new = apply_import(plan, data)
        found = changes(current, new)
        return (new if found else None), found

    return await async_write_service(runtime, service_id, replace, today=today)
