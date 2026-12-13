"""Actions of the hub (IFC-03, IFC-04, IFC-06, IFC-08).

Registered once in `async_setup`. Invalid input and an unloaded hub give a
translated `ServiceValidationError`; Home Assistant itself rejects a non-admin
user for the admin-only actions with `Unauthorized`.
"""

from __future__ import annotations

from copy import deepcopy
from typing import Any

import probatio
from homeassistant.core import (
    HomeAssistant,
    ServiceCall,
    ServiceResponse,
    SupportsResponse,
    callback,
)
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers.service import async_register_admin_service

from .const import (
    ATTR_DATA,
    ATTR_DECISION,
    ATTR_DRY_RUN,
    ATTR_END,
    ATTR_KEY,
    ATTR_SERVICE,
    DOMAIN,
    INTERFACE_VERSION,
    SERVICE_COMPLETE_DEADLINE,
    SERVICE_EXPORT_HISTORY,
    SERVICE_IMPORT_HISTORY,
    SERVICE_REOPEN_DEADLINE,
)
from .deadlines import (
    DeadlineError,
    complete_deadline,
    deadline_record,
    parse_key,
    reopen_deadline,
)
from .domain_const import DECISIONS, ERR_UNKNOWN_KEY, LABEL_MAX
from .history import (
    apply_import,
    changes,
    export_history,
    gap_findings,
    plan_import,
    preview,
)
from .model import Problem, Service, ValidationError
from .runtime import HouseholdConfigEntry, HouseholdRuntime
from .store import SERVICES

# A deadline key: contract key, kind and suffix (DLN-03).
_KEY = probatio.All(cv.string, probatio.Length(min=1, max=2 * LABEL_MAX))

COMPLETE_SCHEMA = probatio.Schema(
    {
        probatio.Required(ATTR_KEY): _KEY,
        probatio.Required(ATTR_DECISION): probatio.In(DECISIONS),
        probatio.Optional(ATTR_END): cv.date,
    }
)
REOPEN_SCHEMA = probatio.Schema({probatio.Required(ATTR_KEY): _KEY})
IMPORT_SCHEMA = probatio.Schema(
    {
        probatio.Required(ATTR_SERVICE): _KEY,
        probatio.Required(ATTR_DATA): dict,
        probatio.Optional(ATTR_DRY_RUN, default=False): cv.boolean,
    }
)
EXPORT_SCHEMA = probatio.Schema({probatio.Required(ATTR_SERVICE): _KEY})

ERR_HUB_NOT_LOADED = "hub_not_loaded"
ERR_UNKNOWN_SERVICE = "unknown_service"


@callback
def async_setup_services(hass: HomeAssistant) -> None:
    """Register the actions of IFC-03."""
    # Every household member may tick a task (D-09).
    hass.services.async_register(
        DOMAIN,
        SERVICE_COMPLETE_DEADLINE,
        _async_complete_deadline,
        schema=COMPLETE_SCHEMA,
        supports_response=SupportsResponse.OPTIONAL,
    )
    async_register_admin_service(
        hass,
        DOMAIN,
        SERVICE_REOPEN_DEADLINE,
        _async_reopen_deadline,
        schema=REOPEN_SCHEMA,
        supports_response=SupportsResponse.OPTIONAL,
    )
    async_register_admin_service(
        hass,
        DOMAIN,
        SERVICE_IMPORT_HISTORY,
        _async_import_history,
        schema=IMPORT_SCHEMA,
        supports_response=SupportsResponse.OPTIONAL,
    )
    async_register_admin_service(
        hass,
        DOMAIN,
        SERVICE_EXPORT_HISTORY,
        _async_export_history,
        schema=EXPORT_SCHEMA,
        supports_response=SupportsResponse.ONLY,
    )


# --- Helpers --------------------------------------------------------------------------


def _error(code: str, subject: str = "") -> ServiceValidationError:
    """A translated error; `subject` is the key or field path it concerns."""
    return ServiceValidationError(
        translation_domain=DOMAIN,
        translation_key=code,
        translation_placeholders={"key": subject, "field": subject},
    )


def _problem_error(problem: Problem) -> ServiceValidationError:
    """The error of the first validation finding, naming its field (DAT-12)."""
    return _error(problem.code, problem.path)


def _runtime(hass: HomeAssistant) -> HouseholdRuntime:
    """The runtime of the loaded hub."""
    entries: list[HouseholdConfigEntry] = hass.config_entries.async_loaded_entries(
        DOMAIN
    )
    if not entries:
        raise _error(ERR_HUB_NOT_LOADED)
    return entries[0].runtime_data


def _service_of_key(runtime: HouseholdRuntime, key: str) -> Service:
    """The service whose contract the deadline key names."""
    try:
        parsed = parse_key(key)
    except DeadlineError as err:
        raise _error(err.code, key) from err
    found = runtime.find_contract(parsed.contract_key)
    if found is None:
        raise _error(ERR_UNKNOWN_KEY, key)
    return found[0]


def _service(runtime: HouseholdRuntime, value: str) -> Service:
    """The service named by its `service_id` or by the ID of its device."""
    service_id = value
    if value not in runtime.services:
        device = dr.async_get(runtime.hass).async_get(value)
        service_id = (
            next(
                (ident for domain, ident in device.identifiers if domain == DOMAIN),
                "",
            )
            if device
            else ""
        )
    service = runtime.models.get(service_id)
    if service is None:
        raise _error(ERR_UNKNOWN_SERVICE, value)
    return service


def _response(call: ServiceCall, response: dict[str, Any]) -> ServiceResponse:
    return response if call.return_response else None


# --- complete_deadline and reopen_deadline (IFC-04, IFC-08) ---------------------------


async def _async_complete_deadline(call: ServiceCall) -> ServiceResponse:
    """Complete a listed deadline with a decision (IFC-04)."""
    runtime = _runtime(call.hass)
    key: str = call.data[ATTR_KEY]
    service = _service_of_key(runtime, key)
    today = runtime.today()
    try:
        completion = complete_deadline(
            service,
            key,
            call.data[ATTR_DECISION],
            today=today,
            end=call.data.get(ATTR_END),
            lead_defaults=runtime.lead_days,
        )
    except DeadlineError as err:
        raise _error(err.code, key) from err
    except ValidationError as err:
        raise _problem_error(err.problems[0]) from err
    if not completion.repeated:
        runtime.write_back(service)
        await runtime.async_save_and_recompute()
    labels = await runtime.async_kind_labels()
    kind = completion.deadline.kind
    return _response(
        call,
        {
            "deadline": deadline_record(
                service, completion.deadline, labels.get(kind, kind), today
            ),
            "decision": completion.decision,
            "end": None if completion.end is None else completion.end.isoformat(),
            "outcome": completion.outcome,
            "interface_version": INTERFACE_VERSION,
        },
    )


async def _async_reopen_deadline(call: ServiceCall) -> ServiceResponse:
    """Clear the completion of a completed deadline (IFC-08)."""
    runtime = _runtime(call.hass)
    key: str = call.data[ATTR_KEY]
    service = _service_of_key(runtime, key)
    try:
        reopening = reopen_deadline(service, key)
    except DeadlineError as err:
        raise _error(err.code, key) from err
    except ValidationError as err:
        raise _problem_error(err.problems[0]) from err
    runtime.write_back(service)
    await runtime.async_save_and_recompute()
    return _response(
        call,
        {
            "key": reopening.key,
            "restored_contract": reopening.restored_contract,
            "end": None if reopening.end is None else reopening.end.isoformat(),
            "outcome": reopening.outcome,
            "interface_version": INTERFACE_VERSION,
        },
    )


# --- export_history and import_history (IFC-06) ---------------------------------------


async def _async_export_history(call: ServiceCall) -> ServiceResponse:
    """The history of a service in the import format."""
    runtime = _runtime(call.hass)
    return export_history(_service(runtime, call.data[ATTR_SERVICE]))


async def _async_import_history(call: ServiceCall) -> ServiceResponse:
    """Replace the history of a service as a whole, or check it (`dry_run`)."""
    runtime = _runtime(call.hass)
    current = _service(runtime, call.data[ATTR_SERVICE])
    dry_run: bool = call.data[ATTR_DRY_RUN]
    others = [s for s in runtime.models.values() if s is not current]
    plan = plan_import(current, call.data[ATTR_DATA], others)
    findings = [{"code": p.code, "path": p.path} for p in plan.findings]
    if not plan.valid:
        if dry_run:
            return _response(
                call, {"dry_run": True, "valid": False, "findings": findings}
            )
        if plan.findings:
            raise _problem_error(plan.findings[0])
        raise _error(ERR_UNKNOWN_SERVICE, current.service_id)
    if dry_run:
        # Keys a real import would hand out, without touching the store.
        new = apply_import(plan, deepcopy(runtime.data))
        return _response(
            call,
            {
                "dry_run": True,
                "valid": True,
                "findings": [],
                "gaps": gap_findings(new),
                "changes": changes(current, new),
                "deadlines": preview(new, runtime.today(), runtime.lead_days),
            },
        )
    # An unchanged import changes nothing, not even the key counter.
    unchanged = plan.service is not None and (
        plan.service.record_dict() == current.record_dict()
    )
    found = [] if unchanged else changes(current, apply_import(plan, runtime.data))
    if found and plan.service is not None:
        record = runtime.data.setdefault(SERVICES, {}).setdefault(
            current.service_id, {}
        )
        record.update(plan.service.record_dict())
        await runtime.async_save_and_recompute()
    return _response(call, {"dry_run": False, "changes": found})
