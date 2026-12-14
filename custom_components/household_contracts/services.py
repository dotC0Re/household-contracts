"""Actions of the hub (IFC-03, IFC-04, IFC-06, IFC-08, IFC-10, IFC-13).

Registered once in `async_setup`. Invalid input and an unloaded hub give a
translated `ServiceValidationError`; Home Assistant itself rejects a non-admin
user for the admin-only actions with `Unauthorized`.
"""

from __future__ import annotations

from collections.abc import Mapping
from copy import deepcopy
from decimal import Decimal
from fractions import Fraction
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

from .calculator import CalculationError
from .const import (
    ATTR_CONSUMPTION,
    ATTR_DATA,
    ATTR_DATE,
    ATTR_DECISION,
    ATTR_DRY_RUN,
    ATTR_END,
    ATTR_KEY,
    ATTR_SERVICE,
    ATTR_START,
    DOMAIN,
    INTERFACE_VERSION,
    SERVICE_COMPLETE_DEADLINE,
    SERVICE_COMPUTE_COSTS,
    SERVICE_EXPORT_HISTORY,
    SERVICE_FORECAST_BALANCE,
    SERVICE_IMPORT_HISTORY,
    SERVICE_REOPEN_DEADLINE,
)
from .consumption import async_daily_consumption, meter_unit, service_meter
from .costs import COST_RANGE_MAX, cost_report
from .deadlines import (
    DeadlineError,
    complete_deadline,
    deadline_record,
    parse_key,
    reopen_deadline,
)
from .domain_const import (
    DECISIONS,
    ERR_END_BEFORE_START,
    ERR_INVALID_VALUE,
    ERR_UNKNOWN_KEY,
    LABEL_MAX,
)
from .history import (
    ImportPlan,
    apply_import,
    changes,
    export_history,
    gap_findings,
    plan_import,
    preview,
)
from .model import Problem, Service, ValidationError, within_bound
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
COMPUTE_SCHEMA = probatio.Schema(
    {
        probatio.Required(ATTR_SERVICE): _KEY,
        probatio.Required(ATTR_START): cv.date,
        probatio.Required(ATTR_END): cv.date,
        probatio.Optional(ATTR_CONSUMPTION): probatio.All(
            probatio.Coerce(float), probatio.Range(min=0, min_included=False)
        ),
    }
)

FORECAST_SCHEMA = probatio.Schema(
    {
        probatio.Required(ATTR_SERVICE): _KEY,
        probatio.Optional(ATTR_DATE): cv.date,
    }
)

ERR_HUB_NOT_LOADED = "hub_not_loaded"
ERR_UNKNOWN_SERVICE = "unknown_service"
ERR_RANGE_TOO_LONG = "range_too_long"
ERR_CONSUMPTION_WITHOUT_METER = "consumption_without_meter"
ERR_SCALE_NOT_POSSIBLE = "scale_not_possible"
ERR_CALCULATION_FAILED = "calculation_failed"
ERR_NO_BILLING_PERIOD = "no_billing_period"
ERR_DATE_IN_FUTURE = "date_in_future"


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
    # Changes nothing, so every household member may use it (D-32).
    hass.services.async_register(
        DOMAIN,
        SERVICE_COMPUTE_COSTS,
        _async_compute_costs,
        schema=COMPUTE_SCHEMA,
        supports_response=SupportsResponse.ONLY,
    )
    # Changes nothing, so every household member may use it (D-32).
    hass.services.async_register(
        DOMAIN,
        SERVICE_FORECAST_BALANCE,
        _async_forecast_balance,
        schema=FORECAST_SCHEMA,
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
            lead_defaults=runtime.deadline_defaults,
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
    record = deadline_record(
        service, completion.deadline, labels.get(kind, kind), today
    )
    # In the response, not in the event (DLN-08).
    change = await runtime.async_annual_cost_change(service, completion.deadline)
    if change is not None:
        record["annual_cost_change"] = change
    return _response(
        call,
        {
            "deadline": record,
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


def import_plan(
    runtime: HouseholdRuntime, current: Service, data: Mapping[str, Any]
) -> ImportPlan:
    """Check an import of `data` into `current` (IFC-06, DAT-12)."""
    others = [s for s in runtime.models.values() if s is not current]
    return plan_import(current, data, others, runtime.today())


def planned_service(runtime: HouseholdRuntime, plan: ImportPlan) -> Service:
    """The service a valid import would store, with the keys it would hand
    out, without touching the store."""
    return apply_import(plan, deepcopy(runtime.data))


async def async_apply_import(
    runtime: HouseholdRuntime, current: Service, plan: ImportPlan
) -> list[dict[str, Any]]:
    """Apply a valid import: one store write, recomputation and events.

    The one write path of `import_history` and of the panel's save (IFC-06,
    IFC-17, ARC-09). Nothing is awaited before the store content changes,
    so a caller's checks made right before still hold. Returns the changes.
    """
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
    return found


async def _async_import_history(call: ServiceCall) -> ServiceResponse:
    """Replace the history of a service as a whole, or check it (`dry_run`)."""
    runtime = _runtime(call.hass)
    current = _service(runtime, call.data[ATTR_SERVICE])
    dry_run: bool = call.data[ATTR_DRY_RUN]
    plan = import_plan(runtime, current, call.data[ATTR_DATA])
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
        new = planned_service(runtime, plan)
        return _response(
            call,
            {
                "dry_run": True,
                "valid": True,
                "findings": [],
                "gaps": gap_findings(new),
                "changes": changes(current, new),
                "deadlines": preview(new, runtime.today(), runtime.deadline_defaults),
            },
        )
    found = await async_apply_import(runtime, current, plan)
    return _response(call, {"dry_run": False, "changes": found})


# --- compute_costs (IFC-10, CAL-11) ---------------------------------------------------


async def _async_compute_costs(call: ServiceCall) -> ServiceResponse:
    """Costs of a service for a date range, to compare with a bill."""
    runtime = _runtime(call.hass)
    service = _service(runtime, call.data[ATTR_SERVICE])
    start = call.data[ATTR_START]
    end = call.data[ATTR_END]
    if end < start:
        raise _error(ERR_END_BEFORE_START, ATTR_END)
    if (end - start).days > COST_RANGE_MAX:
        raise _error(ERR_RANGE_TOO_LONG, ATTR_END)
    info = runtime.services[service.service_id]
    meter = service_meter(info.data)
    given = call.data.get(ATTR_CONSUMPTION)
    if given is not None and not within_bound(Decimal(str(given))):
        raise _error(ERR_INVALID_VALUE, ATTR_CONSUMPTION)
    if given is not None and meter is None:
        raise _error(ERR_CONSUMPTION_WITHOUT_METER, ATTR_CONSUMPTION)
    meter_days = None
    scale = None
    if meter is not None:
        meter_days = await async_daily_consumption(
            call.hass, service, meter, start, end
        )
        if given is not None:
            total = sum((d.consumption for d in meter_days.values()), Fraction(0))
            if total <= 0:
                raise _error(ERR_SCALE_NOT_POSSIBLE, ATTR_CONSUMPTION)
            # The entered number as written, not its binary float.
            scale = Fraction(Decimal(str(given))) / total
    try:
        report = await call.hass.async_add_executor_job(
            cost_report, service, start, end, meter_days, scale
        )
    except CalculationError as err:
        raise _error(ERR_CALCULATION_FAILED, ATTR_SERVICE) from err
    unit = meter_unit(service.category, service.gas_unit)
    return {
        "interface_version": INTERFACE_VERSION,
        "service_id": service.service_id,
        "start": start.isoformat(),
        "end": end.isoformat(),
        "currency": runtime.currency,
        "unit": None if unit is None else unit[1],
        **report,
    }


# --- forecast_balance (IFC-13, CAL-12 to CAL-14) --------------------------------------


async def _async_forecast_balance(call: ServiceCall) -> ServiceResponse:
    """The expected balance of a billing period with its breakdown."""
    runtime = _runtime(call.hass)
    service = _service(runtime, call.data[ATTR_SERVICE])
    today = runtime.today()
    day = call.data.get(ATTR_DATE, today)
    if day > today:
        raise _error(ERR_DATE_IN_FUTURE, ATTR_DATE)
    try:
        balance = await runtime.async_balance(service, day)
    except CalculationError as err:
        raise _error(ERR_CALCULATION_FAILED, ATTR_SERVICE) from err
    if balance is None:
        raise _error(ERR_NO_BILLING_PERIOD, day.isoformat())
    return {
        "interface_version": INTERFACE_VERSION,
        "service_id": service.service_id,
        "currency": runtime.currency,
        **balance.response(),
    }
