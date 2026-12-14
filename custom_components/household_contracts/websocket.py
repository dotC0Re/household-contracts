"""Websocket commands of the management panel (ARC-09, IFC-14 to IFC-20, IFC-25).

Registered once in `async_setup`; for administrators only (F-38). They read
through the runtime and write through the import of the one write path
(`api.writes.async_import`, ARC-12), so a change made by the panel has exactly
the effects of the same change made by `import_history`. They are not part of
interface version 1 (D-54). Logs carry IDs, counts and codes only (SEC-08,
SEC-09, SEC-10).
"""

from __future__ import annotations

import logging
from collections.abc import Mapping
from copy import deepcopy
from datetime import date
from decimal import Decimal
from fractions import Fraction
from typing import Any

import probatio
from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers import issue_registry as ir
from homeassistant.helpers.dispatcher import (
    async_dispatcher_connect,
    async_dispatcher_send,
)
from homeassistant.helpers.translation import async_get_translations

from .api.writes import ImportRejected, StaleError, async_import, revision
from .bills import closed_periods, compare_bill, read_range
from .calculator import (
    CalculationError,
    active_period,
    contract_on,
    days_in_year,
    next_possible_end,
    tax_rate_on,
)
from .const import DOMAIN
from .consumption import async_daily_consumption, meter_unit, service_meter
from .deadlines import (
    Deadline,
    DeadlineError,
    deadline_record,
    evaluate_service,
    parse_key,
    resolve_deadline,
)
from .domain_const import (
    BASIS_PER_DAY,
    BASIS_PER_MONTH,
    BASIS_PER_YEAR,
    ERR_INVALID_VALUE,
    ERR_NO_TAX_PERIOD,
    ERR_REQUIRED,
    KIND_UNIT_PRICE,
    LABEL_MAX,
)
from .flow_forms import EntryError, entered_decimal, gross_of, gross_to_net, show
from .history import (
    ImportPlan,
    changes,
    export_history,
    gap_findings,
    size_problem,
)
from .model import (
    Bill,
    Component,
    DataError,
    Problem,
    Service,
    TaxPeriod,
    check_bill,
)
from .offer import (
    ERR_CALCULATION_FAILED,
    ERR_METER_UNREADABLE,
    ERR_OFFER_NOT_POSSIBLE,
    ERR_SCALE_NOT_POSSIBLE,
    OFFER_CATEGORIES,
    ScaleError,
    basis_read_window,
    build_offer,
    compare,
    earliest_start,
    read_consumption,
    read_offer,
)
from .overview import (
    ServiceInput,
    compute_overview,
    first_year,
    overview_record,
    read_end,
    read_start,
)
from .runtime import HouseholdConfigEntry, HouseholdRuntime
from .services import import_plan, planned_service

_LOGGER = logging.getLogger(__name__)

PREFIX = f"{DOMAIN}/"
# Dispatcher signal: the store content may have changed (IFC-18).
SIGNAL_STORE_CHANGED = f"{DOMAIN}_store_changed"

# Error codes of the commands; `unauthorized` comes from Home Assistant.
ERR_NOT_LOADED = "not_loaded"
ERR_STALE = "stale"
ERR_UNKNOWN_SERVICE = "unknown_service"
ERR_UNKNOWN_CONTRACT = "unknown_contract"
ERR_YEAR_OUT_OF_RANGE = "year_out_of_range"
# Translation keys of those errors (`exceptions`).
_ERROR_KEYS = {
    ERR_NOT_LOADED: "hub_not_loaded",
    ERR_STALE: "stale",
    ERR_UNKNOWN_SERVICE: "unknown_service",
    ERR_UNKNOWN_CONTRACT: "unknown_contract",
    ERR_YEAR_OUT_OF_RANGE: "year_out_of_range",
    ERR_OFFER_NOT_POSSIBLE: ERR_OFFER_NOT_POSSIBLE,
    ERR_METER_UNREADABLE: ERR_METER_UNREADABLE,
    ERR_SCALE_NOT_POSSIBLE: ERR_SCALE_NOT_POSSIBLE,
    ERR_CALCULATION_FAILED: ERR_CALCULATION_FAILED,
}
_ERROR_TEXTS = {
    ERR_NOT_LOADED: "The household is not loaded.",
    ERR_STALE: "The service was changed elsewhere; reload it.",
    ERR_UNKNOWN_SERVICE: "No such service.",
    ERR_UNKNOWN_CONTRACT: "No such contract.",
    ERR_YEAR_OUT_OF_RANGE: "No cost overview for this year.",
    ERR_OFFER_NOT_POSSIBLE: "No offer can be compared for this service.",
    ERR_METER_UNREADABLE: "The meter cannot be read.",
    ERR_SCALE_NOT_POSSIBLE: "The consumption cannot be distributed.",
    ERR_CALCULATION_FAILED: "The costs cannot be computed.",
}
# Codes of services left out of the cost overview (IFC-19).
COSTS_UNREADABLE = "unreadable"
COSTS_CALCULATION_FAILED = "calculation_failed"
COSTS_METER_UNREADABLE = "meter_unreadable"

# Deadline states in the service read (IFC-15).
STATE_OPEN = "open"
STATE_COMPLETED = "completed"
STATE_SKIPPED = "skipped"

_SERVICE_ID = probatio.All(cv.string, probatio.Length(min=1, max=2 * LABEL_MAX))
_REVISION = probatio.All(cv.string, probatio.Length(min=1, max=128))
_LANGUAGE = probatio.All(cv.string, probatio.Length(min=1, max=35))
_YEAR = probatio.All(int, probatio.Range(min=1, max=9999))
_CONSUMPTION = probatio.Any(None, int, float, cv.string)


@callback
def async_setup_websocket(hass: HomeAssistant) -> None:
    """Register the commands of IFC-14 to IFC-20 and IFC-25."""
    for command in (
        ws_overview,
        ws_service,
        ws_validate,
        ws_save,
        ws_subscribe,
        ws_costs,
        ws_compare_offer,
        ws_compare_bill,
    ):
        websocket_api.async_register_command(hass, command)


@callback
def async_store_changed(hass: HomeAssistant) -> None:
    """Tell the subscriptions to compare revisions (IFC-18)."""
    async_dispatcher_send(hass, SIGNAL_STORE_CHANGED)


# --- Helpers --------------------------------------------------------------------------


def _runtime(hass: HomeAssistant) -> HouseholdRuntime | None:
    """The runtime of the loaded hub, or None."""
    entries: list[HouseholdConfigEntry] = hass.config_entries.async_loaded_entries(
        DOMAIN
    )
    return entries[0].runtime_data if entries else None


@callback
def _send_error(
    connection: websocket_api.ActiveConnection,
    msg_id: int,
    code: str,
    subject: str = "",
) -> None:
    """An error with a translation key of the domain."""
    connection.send_error(
        msg_id,
        code,
        _ERROR_TEXTS[code],
        translation_key=_ERROR_KEYS[code],
        translation_domain=DOMAIN,
        translation_placeholders={"key": subject, "field": subject},
    )


def _service_or_error(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: Mapping[str, Any],
) -> tuple[HouseholdRuntime, Service] | None:
    """The runtime and the named service; sends the error and gives None."""
    runtime = _runtime(hass)
    if runtime is None:
        _send_error(connection, msg["id"], ERR_NOT_LOADED)
        return None
    service = runtime.models.get(msg["service_id"])
    if service is None:
        _send_error(connection, msg["id"], ERR_UNKNOWN_SERVICE, msg["service_id"])
        return None
    return runtime, service


def _revisions(runtime: HouseholdRuntime) -> dict[str, str]:
    return {service_id: revision(runtime, service_id) for service_id in runtime.models}


def _iso(value: date | None) -> str | None:
    return None if value is None else value.isoformat()


def _num(value: Fraction | None) -> float | None:
    return None if value is None else float(value)


def _link(runtime: HouseholdRuntime, service_id: str) -> dict[str, Any]:
    """Where the service's subentry is edited (rename, meter, deletion)."""
    info = runtime.services.get(service_id)
    entry_id = runtime.entry.entry_id
    return {
        "entry_id": entry_id,
        "subentry_id": None if info is None else info.subentry_id,
        "url": f"/config/integrations/integration/{DOMAIN}#config_entry={entry_id}",
    }


async def _finding_texts(hass: HomeAssistant, language: str) -> dict[str, str]:
    """The `exceptions` messages of the domain by code, in `language`."""
    translations = await async_get_translations(hass, language, "exceptions", {DOMAIN})
    prefix = f"component.{DOMAIN}.exceptions."
    return {
        key.removeprefix(prefix).removesuffix(".message"): text
        for key, text in translations.items()
        if key.startswith(prefix) and key.endswith(".message")
    }


def _findings(problems: list[Problem], texts: Mapping[str, str]) -> list[dict]:
    """Findings with path, code and translated message (IFC-16)."""
    return [
        {
            "path": problem.path,
            "code": problem.code,
            "message": texts.get(problem.code, problem.code)
            .replace("{field}", problem.path)
            .replace("{key}", problem.path),
        }
        for problem in problems
    ]


# --- Gross entry (CFG-04, D-52) -------------------------------------------------------


def _items(value: Any) -> list[Any]:
    return value if isinstance(value, list) else []


def _rate_on(periods: list[TaxPeriod], day: date) -> Any:
    best = None
    for period in periods:
        if period.valid_from <= day and (
            best is None or period.valid_from > best.valid_from
        ):
            best = period
    return None if best is None else best.rate


def convert_gross(payload: Mapping[str, Any]) -> tuple[dict[str, Any], list[Problem]]:
    """The draft with every gross entry converted to net (IFC-16, D-52).

    A component with `includes_tax` true takes its amount from `gross`: a
    taxed one is converted with the draft's tax rate on the period's
    `valid_from`, rounded half-even to 10 places, as the flows do (CFG-04);
    an untaxed one keeps it as net. Otherwise `gross` (as the service read
    shows it) is dropped and `net` is used. Returns the converted copy and
    the findings of the conversion.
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
                valid_from = date.fromisoformat(period.get("valid_from"))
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
                    # its findings at `net` are dropped (`_check`).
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
    rate = _rate_on(rates, valid_from)
    if rate is None:
        return ERR_NO_TAX_PERIOD
    try:
        component["net"] = format(gross_to_net(value, rate), "f")
    except ArithmeticError:
        return ERR_INVALID_VALUE
    return None


def _with_gross(service: Service) -> dict[str, Any]:
    """The export of a service with `gross` next to every `net` (IFC-15)."""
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
    are not checked on reading (PAR-26), and the read must not fail (B-03).
    """
    try:
        value = gross_of(component.net, component.taxed, rate)
        return None if value is None else show(value)
    except ArithmeticError:
        return None


# --- Overview (IFC-14) ----------------------------------------------------------------


def _contract_today(service: Service, today: date) -> dict[str, Any] | None:
    contract = contract_on(service, today)
    if contract is None:
        return None
    return {
        "contract_key": contract.contract_key,
        "contract_id": contract.contract_id,
        "supplier": contract.supplier,
        "tariff": contract.tariff,
        "start": contract.start.isoformat(),
        "end": _iso(contract.end),
        "next_possible_end": _iso(next_possible_end(contract, today)),
        "guarantee_type": contract.guarantee_type,
        "guarantee_until": _iso(contract.guarantee_until),
        "outcome": contract.outcome,
    }


def _fixed_per_year(service: Service, today: date) -> Fraction | None:
    """Gross fixed components of the period in force today, per year."""
    contract = contract_on(service, today)
    period = None if contract is None else active_period(contract, today)
    if period is None:
        return None
    rate = tax_rate_on(service, today)
    factor = {
        BASIS_PER_DAY: days_in_year(today),
        BASIS_PER_MONTH: 12,
        BASIS_PER_YEAR: 1,
    }
    total = Fraction(0)
    for component in period.components:
        if component.kind == KIND_UNIT_PRICE:
            continue
        value = gross_of(component.net, component.taxed, rate)
        if value is None or component.basis not in factor:
            return None
        total += value * factor[component.basis]
    return total


def _price_today(runtime: HouseholdRuntime, service: Service) -> dict[str, Any] | None:
    """The price in force today: per unit as the price entity, fixed per year."""
    today = runtime.today()
    fixed = _fixed_per_year(service, today)
    price = runtime.price_today(service.service_id)
    if price is None and fixed is None:
        return None
    unit = meter_unit(service.category, service.gas_unit)
    result: dict[str, Any] = {
        "unit": None if unit is None else unit[1],
        "gross_per_unit": None,
        "net_per_unit": None,
        "tax_rate": None,
        "valid_from": None,
        "contract_key": None,
        "fixed_per_year": _num(fixed),
    }
    if price is not None:
        result.update(
            {
                "gross_per_unit": float(price.gross),
                "net_per_unit": float(price.net),
                "tax_rate": None if price.tax_rate is None else float(price.tax_rate),
                "valid_from": price.valid_from.isoformat(),
                "contract_key": price.contract_key,
            }
        )
        if price.factor is not None:
            result["factor"] = float(price.factor)
    return result


def _issues(hass: HomeAssistant, service_id: str) -> list[str]:
    """Translation keys of the service's open repair issues (IFC-07, IFC-11)."""
    suffix = f"_{service_id}"
    return sorted(
        issue.translation_key or issue.issue_id
        for (domain, issue_id), issue in ir.async_get(hass).issues.items()
        if domain == DOMAIN and issue_id.endswith(suffix) and issue.active
    )


def _overview_item(
    hass: HomeAssistant, runtime: HouseholdRuntime, service_id: str
) -> dict[str, Any]:
    info = runtime.services[service_id]
    service = runtime.models.get(service_id)
    records = runtime.service_deadlines(service_id)
    balance = runtime.balances.get(service_id)
    today = runtime.today()
    return {
        "service_id": service_id,
        "name": info.name,
        "category": info.data.get("category"),
        "gas_unit": info.data.get("gas_unit"),
        "meter": service_meter(info.data) is not None,
        "readable": service is not None,
        "revision": revision(runtime, service_id),
        "contract": None if service is None else _contract_today(service, today),
        "price": None if service is None else _price_today(runtime, service),
        "next_deadline": records[0] if records else None,
        "open_deadlines": len(records),
        "balance": (
            None
            if balance is None
            else {"balance": float(balance.balance), **balance.attributes()}
        ),
        "gaps": [] if service is None else gap_findings(service),
        "issues": _issues(hass, service_id),
        "link": _link(runtime, service_id),
    }


@websocket_api.websocket_command({probatio.Required("type"): f"{PREFIX}overview"})
@websocket_api.require_admin
@callback
def ws_overview(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """All services with contract, price, deadlines and balance today."""
    runtime = _runtime(hass)
    if runtime is None:
        _send_error(connection, msg["id"], ERR_NOT_LOADED)
        return
    services = sorted(
        runtime.services,
        key=lambda sid: (
            str(runtime.services[sid].data.get("category")),
            runtime.services[sid].name.casefold(),
            sid,
        ),
    )
    connection.send_result(
        msg["id"],
        {
            "currency": runtime.currency,
            "today": runtime.today().isoformat(),
            "entry_id": runtime.entry.entry_id,
            "services": [_overview_item(hass, runtime, sid) for sid in services],
        },
    )


# --- Service read (IFC-15) ------------------------------------------------------------


def _all_deadlines(
    runtime: HouseholdRuntime, service: Service, labels: Mapping[str, str]
) -> list[dict[str, Any]]:
    """Listed, completed and skipped deadline records of a service."""
    today = runtime.today()
    result = [
        {**record, "state": STATE_OPEN}
        for record in runtime.service_deadlines(service.service_id)
    ]
    shown = {record["key"] for record in result}
    for contract in service.contracts:
        for key, state in contract.deadline_states.items():
            if key in shown or not (state.is_completed or state.skipped):
                continue
            try:
                deadline = resolve_deadline(service, key, runtime.deadline_defaults)
                kind = parse_key(key).kind
            except DeadlineError:
                continue
            if deadline is None:
                record: dict[str, Any] = {
                    "key": key,
                    "kind": kind,
                    "service": service.name,
                    "service_id": service.service_id,
                    "contract": contract.label,
                    "contract_key": contract.contract_key,
                    "contract_id": contract.contract_id,
                    "date": None,
                }
            else:
                record = deadline_record(
                    service, deadline, labels.get(kind, kind), today
                )
            record["state"] = STATE_COMPLETED if state.is_completed else STATE_SKIPPED
            record["completed"] = _iso(state.completed)
            record["decision"] = state.decision
            result.append(record)
    return sorted(result, key=lambda r: (r["date"] is None, r["date"] or "", r["key"]))


@websocket_api.websocket_command(
    {
        probatio.Required("type"): f"{PREFIX}service",
        probatio.Required("service_id"): _SERVICE_ID,
    }
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_service(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """One service in the export format with gross values and deadlines."""
    found = _service_or_error(hass, connection, msg)
    if found is None:
        return
    runtime, service = found
    labels = await runtime.async_kind_labels()
    # Read again after the await: a recomputation may have replaced it.
    service = runtime.models.get(service.service_id, service)
    info = runtime.services[service.service_id]
    connection.send_result(
        msg["id"],
        {
            "service_id": service.service_id,
            "name": service.name,
            "category": service.category,
            "gas_unit": service.gas_unit,
            "meter": service_meter(info.data) is not None,
            "currency": runtime.currency,
            "today": runtime.today().isoformat(),
            "revision": revision(runtime, service.service_id),
            "data": _with_gross(service),
            "deadlines": _all_deadlines(runtime, service, labels),
            "billing_periods": closed_periods(service, runtime.today()),
            "tax_rates": [
                {"valid_from": p.valid_from.isoformat(), "rate": format(p.rate, "f")}
                for p in sorted(service.tax_periods, key=lambda p: p.valid_from)
            ],
            "link": _link(runtime, service.service_id),
        },
    )


# --- Validate and save (IFC-16, IFC-17) -----------------------------------------------


def _deadline_changes(
    runtime: HouseholdRuntime,
    current: Service,
    new: Service,
    labels: Mapping[str, str],
) -> dict[str, list[dict[str, Any]]]:
    """Listed deadlines added, changed and removed; past ones are skipped and
    not shown (CFG-03)."""
    today = runtime.today()
    lead = runtime.deadline_defaults

    def record(service: Service, deadline: Deadline) -> dict[str, Any]:
        label = labels.get(deadline.kind, deadline.kind)
        return deadline_record(service, deadline, label, today)

    before = {d.key: d for d in evaluate_service(current, today, lead).listed}
    after = {d.key: d for d in evaluate_service(new, today, lead).listed}
    changed = []
    for key, deadline in after.items():
        old = before.get(key)
        if old is None:
            continue
        if (old.date, old.remind_on, old.effective) != (
            deadline.date,
            deadline.remind_on,
            deadline.effective,
        ):
            changed.append(
                {
                    **record(new, deadline),
                    "previous": {
                        "date": old.date.isoformat(),
                        "remind_on": old.remind_on.isoformat(),
                        "effective": old.effective.isoformat(),
                    },
                }
            )
    return {
        "added": [record(new, d) for key, d in after.items() if key not in before],
        "changed": changed,
        "removed": [
            record(current, d) for key, d in before.items() if key not in after
        ],
    }


def _check(runtime: HouseholdRuntime, current: Service, payload: Mapping[str, Any]):
    """The import plan of a draft and all its findings (IFC-16)."""
    # The draft as sent is measured, before the gross entries are converted.
    if (too_large := size_problem(payload)) is not None:
        return ImportPlan(None, [too_large]), [too_large]
    data, problems = convert_gross(payload)
    plan = import_plan(runtime, current, data)
    # A component whose gross entry failed has a stand-in net: report the
    # entry only.
    failed = {p.path.removesuffix(".gross") + ".net" for p in problems}
    findings = [*problems, *(p for p in plan.findings if p.path not in failed)]
    return plan, findings


async def _validation(
    hass: HomeAssistant,
    runtime: HouseholdRuntime,
    current: Service,
    plan: Any,
    findings: list[Problem],
    language: str,
) -> dict[str, Any]:
    """The IFC-16 result of a checked draft."""
    valid = plan.valid and not findings
    result: dict[str, Any] = {
        "valid": valid,
        "findings": _findings(findings, await _finding_texts(hass, language)),
        "gaps": [] if plan.service is None else gap_findings(plan.service),
        "changes": [],
        "deadlines": {"added": [], "changed": [], "removed": []},
    }
    if valid:
        new = planned_service(runtime, plan)
        result["gaps"] = gap_findings(new)
        result["changes"] = changes(current, new)
        result["deadlines"] = _deadline_changes(
            runtime, current, new, await runtime.async_kind_labels()
        )
    return result


@websocket_api.websocket_command(
    {
        probatio.Required("type"): f"{PREFIX}validate",
        probatio.Required("service_id"): _SERVICE_ID,
        probatio.Required("data"): dict,
        probatio.Optional("language"): _LANGUAGE,
    }
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_validate(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """The dry run of a draft: findings, gaps, changes and deadlines."""
    found = _service_or_error(hass, connection, msg)
    if found is None:
        return
    runtime, current = found
    plan, findings = _check(runtime, current, msg["data"])
    result = await _validation(
        hass,
        runtime,
        current,
        plan,
        findings,
        msg.get("language") or hass.config.language,
    )
    _LOGGER.debug(
        "Validated a draft of service %s: %d findings %s, %d changes",
        current.service_id,
        len(findings),
        sorted({p.code for p in findings}),
        len(result["changes"]),
    )
    connection.send_result(msg["id"], result)


@websocket_api.websocket_command(
    {
        probatio.Required("type"): f"{PREFIX}save",
        probatio.Required("service_id"): _SERVICE_ID,
        probatio.Required("data"): dict,
        probatio.Required("revision"): _REVISION,
        probatio.Optional("language"): _LANGUAGE,
    }
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_save(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Save a draft through `import_history`, if nothing changed meanwhile."""
    found = _service_or_error(hass, connection, msg)
    if found is None:
        return
    runtime, current = found
    if revision(runtime, current.service_id) != msg["revision"]:
        _LOGGER.debug("Save of service %s rejected: stale", current.service_id)
        _send_error(connection, msg["id"], ERR_STALE, current.service_id)
        return
    plan, findings = _check(runtime, current, msg["data"])
    if findings or not plan.valid:
        _LOGGER.debug(
            "Save of service %s rejected: %d findings %s",
            current.service_id,
            len(findings),
            sorted({p.code for p in findings}),
        )
        result = await _validation(
            hass,
            runtime,
            current,
            plan,
            findings,
            msg.get("language") or hass.config.language,
        )
        connection.send_result(msg["id"], {"saved": False, **result})
        return
    try:
        # The revision is checked again under the write lock (ARC-12).
        found_changes = await async_import(
            runtime,
            current.service_id,
            convert_gross(msg["data"])[0],
            expected_revision=msg["revision"],
        )
    except StaleError:
        _LOGGER.debug("Save of service %s rejected: stale", current.service_id)
        _send_error(connection, msg["id"], ERR_STALE, current.service_id)
        return
    except ImportRejected as err:
        result = await _validation(
            hass,
            runtime,
            current,
            err.plan,
            err.plan.findings,
            msg.get("language") or hass.config.language,
        )
        connection.send_result(msg["id"], {"saved": False, **result})
        return
    _LOGGER.debug(
        "Saved service %s: %d changes", current.service_id, len(found_changes)
    )
    connection.send_result(
        msg["id"],
        {
            "saved": True,
            "revision": revision(runtime, current.service_id),
            "changes": found_changes,
        },
    )


# --- Subscription (IFC-18) ------------------------------------------------------------


@websocket_api.websocket_command({probatio.Required("type"): f"{PREFIX}subscribe"})
@websocket_api.require_admin
@callback
def ws_subscribe(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Send `{service_id, revision}` whenever a service's store data changes."""
    runtime = _runtime(hass)
    if runtime is None:
        _send_error(connection, msg["id"], ERR_NOT_LOADED)
        return
    known = _revisions(runtime)

    @callback
    def changed() -> None:
        nonlocal known
        current = _runtime(hass)
        if current is None:
            return
        now = _revisions(current)
        for service_id in sorted(known.keys() | now.keys()):
            if known.get(service_id) != now.get(service_id):
                connection.send_message(
                    websocket_api.event_message(
                        msg["id"],
                        {"service_id": service_id, "revision": now.get(service_id)},
                    )
                )
        known = now

    connection.subscriptions[msg["id"]] = async_dispatcher_connect(
        hass, SIGNAL_STORE_CHANGED, changed
    )
    connection.send_result(msg["id"])


# --- Cost overview (IFC-19, CAL-15 to CAL-18) -----------------------------------------


async def async_cost_overview(
    hass: HomeAssistant, runtime: HouseholdRuntime, year: int
) -> dict[str, Any]:
    """The cost overview of `year`; the caller checked the year.

    Each meter is read once, only when a base must be computed or the year
    is current; the computation runs in the executor (ARC-03). The bases of
    past years are cached per service revision (D-65).
    """
    today = runtime.today()
    current = year == today.year
    cache = runtime.costs_cache
    generation = cache.generation
    entries: list[ServiceInput] = []
    revisions: dict[str, str] = {}
    errors: list[dict[str, Any]] = []
    units: dict[str, str | None] = {}
    cached = 0
    for service_id, info in list(runtime.services.items()):
        service = runtime.models.get(service_id)
        if service is None:
            errors.append(
                {"service_id": service_id, "name": info.name, "code": COSTS_UNREADABLE}
            )
            continue
        found = revisions[service_id] = revision(runtime, service_id)
        base = None if current else cache.get(year, service_id, found)
        previous = cache.get(year - 1, service_id, found)
        meter = service_meter(info.data)
        meter_days = None
        if meter is not None and (current or base is None or previous is None):
            try:
                meter_days = await async_daily_consumption(
                    hass,
                    service,
                    meter,
                    read_start(year, today),
                    read_end(year, today),
                )
            except Exception as err:
                # One unreadable meter must not fail the overview (D-70); the
                # error class only (SEC-09). Cancellation is not an Exception.
                _LOGGER.warning(
                    "No meter read for the cost overview of service %s: %s",
                    service_id,
                    type(err).__name__,
                )
                errors.append(
                    {
                        "service_id": service_id,
                        "name": service.name,
                        "code": COSTS_METER_UNREADABLE,
                    }
                )
                continue
        cached += (base is not None) + (previous is not None)
        unit = meter_unit(service.category, service.gas_unit)
        units[service_id] = None if unit is None else unit[1]
        entries.append(
            ServiceInput(service, meter is not None, meter_days, base, previous)
        )
    outputs = await hass.async_add_executor_job(compute_overview, entries, year, today)
    items = []
    for entry, output in zip(entries, outputs, strict=True):
        service_id = entry.service.service_id
        if output.error is not None:
            # The error class only (SEC-09).
            _LOGGER.warning(
                "No cost overview for service %s: %s", service_id, output.error
            )
            errors.append(
                {
                    "service_id": service_id,
                    "name": entry.service.name,
                    "code": COSTS_CALCULATION_FAILED,
                }
            )
            continue
        if output.item is not None:
            items.append(output.item)
        if cache.generation != generation:
            continue
        if not current and entry.base is None and output.base is not None:
            cache.put(year, service_id, revisions[service_id], output.base)
        if entry.previous is None and output.previous is not None:
            cache.put(year - 1, service_id, revisions[service_id], output.previous)
    _LOGGER.debug(
        "Cost overview of %d: %d services, %d bases from the cache, %d errors",
        year,
        len(items),
        cached,
        len(errors),
    )
    return {
        "year": year,
        "today": today.isoformat(),
        "currency": runtime.currency,
        "current": current,
        "first_year": first_year(runtime.models.values(), today),
        **overview_record(year, today, items, units),
        "errors": sorted(errors, key=lambda e: (e["name"].casefold(), e["service_id"])),
    }


@websocket_api.websocket_command(
    {
        probatio.Required("type"): f"{PREFIX}costs",
        probatio.Required("year"): _YEAR,
        probatio.Optional("language"): _LANGUAGE,
    }
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_costs(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """The household cost overview of a calendar year (IFC-19)."""
    runtime = _runtime(hass)
    if runtime is None:
        _send_error(connection, msg["id"], ERR_NOT_LOADED)
        return
    year = msg["year"]
    today = runtime.today()
    if not first_year(runtime.models.values(), today) <= year <= today.year:
        _LOGGER.debug("Cost overview of %d rejected: out of range", year)
        _send_error(connection, msg["id"], ERR_YEAR_OUT_OF_RANGE, str(year))
        return
    connection.send_result(msg["id"], await async_cost_overview(hass, runtime, year))


# --- Offer comparison (IFC-20, CAL-19 to CAL-21, DLN-10) ------------------------------


async def async_compare_offer(
    hass: HomeAssistant,
    runtime: HouseholdRuntime,
    service: Service,
    msg: Mapping[str, Any],
) -> tuple[dict[str, Any] | None, str | None]:
    """The IFC-20 result of an offer, or the error code.

    The offer is checked first; a valid one is compared in the executor
    (ARC-03) with one reading of the meter. Nothing is stored or cached.
    """
    today = runtime.today()
    current = contract_on(service, today)
    findings: list[Problem]
    offer = None
    typed, findings = read_consumption(msg.get("consumption"))
    try:
        entry = read_offer(msg["offer"])
        start = entry.start or earliest_start(current, today)
        offer, problems = build_offer(service, entry, start, today)
        findings = [*problems, *findings]
    except DataError as err:
        findings = err.problems
    if offer is None or findings:
        language = msg.get("language") or hass.config.language
        _LOGGER.debug(
            "Offer for service %s is invalid: %d findings %s",
            service.service_id,
            len(findings),
            sorted({p.code for p in findings}),
        )
        texts = await _finding_texts(hass, language)
        return {
            "valid": False,
            "service_id": service.service_id,
            "findings": _findings(findings, texts),
        }, None
    info = runtime.services.get(service.service_id)
    meter = (
        service_meter(info.data)
        if info is not None and service.has_unit_prices
        else None
    )
    meter_days = None
    if meter is not None:
        first, last = basis_read_window(today)
        try:
            days = await async_daily_consumption(hass, service, meter, first, last)
        except Exception as err:
            # The error class only (SEC-10). Cancellation is not an Exception.
            _LOGGER.warning(
                "No meter read for an offer of service %s: %s",
                service.service_id,
                type(err).__name__,
            )
            return None, ERR_METER_UNREADABLE
        meter_days = {day: value.consumption for day, value in days.items()}
    records = runtime.service_deadlines(service.service_id)
    try:
        result = await hass.async_add_executor_job(
            compare, service, current, offer, today, meter_days, typed, records
        )
    except ScaleError:
        _LOGGER.debug("Offer for service %s: scale not possible", service.service_id)
        return None, ERR_SCALE_NOT_POSSIBLE
    except (CalculationError, ArithmeticError, ValueError) as err:
        _LOGGER.warning(
            "No offer comparison for service %s: %s",
            service.service_id,
            type(err).__name__,
        )
        return None, ERR_CALCULATION_FAILED
    _LOGGER.debug(
        "Compared an offer for service %s: %d months, basis %s, complete %s",
        service.service_id,
        result["horizon_months"],
        result["basis"]["source"],
        result["complete"],
    )
    return {
        "valid": True,
        "service_id": service.service_id,
        "today": today.isoformat(),
        "currency": runtime.currency,
        "unit": offer_unit(service),
        **result,
    }, None


def offer_unit(service: Service) -> str | None:
    """The unit of consumption and unit prices: kWh, or m³ for gas in m³."""
    if not service.has_unit_prices:
        return None
    unit = meter_unit(service.category, service.gas_unit)
    return "kWh" if unit is None else unit[1]


@websocket_api.websocket_command(
    {
        probatio.Required("type"): f"{PREFIX}compare_offer",
        probatio.Required("service_id"): _SERVICE_ID,
        probatio.Required("offer"): dict,
        probatio.Optional("consumption"): _CONSUMPTION,
        probatio.Optional("language"): _LANGUAGE,
    }
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_compare_offer(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Compare an offer with the current contract of a service (IFC-20)."""
    found = _service_or_error(hass, connection, msg)
    if found is None:
        return
    runtime, service = found
    if service.category not in OFFER_CATEGORIES:
        _LOGGER.debug("Offer for service %s: not possible", service.service_id)
        _send_error(connection, msg["id"], ERR_OFFER_NOT_POSSIBLE, service.category)
        return
    result, error = await async_compare_offer(hass, runtime, service, msg)
    if error is not None:
        subject = "consumption" if error == ERR_SCALE_NOT_POSSIBLE else "offer"
        _send_error(connection, msg["id"], error, subject)
        return
    connection.send_result(msg["id"], result)


# --- Bill comparison (IFC-25, CAL-25, CAL-26) -----------------------------------------

# Amount fields of a bill that may come as JSON numbers (DAT-18).
_BILL_AMOUNTS = (
    "consumption",
    "total",
    "credits",
    "advances",
    "balance",
    "new_advance",
)


def read_bill(value: Mapping[str, Any]) -> tuple[Bill | None, list[Problem]]:
    """A bill from the panel: amounts as numbers or strings, `bill_id`
    optional. Returns the bill or the findings, with paths `bill.…`."""
    data = dict(value)
    for name in _BILL_AMOUNTS:
        amount = data.get(name)
        if isinstance(amount, float):
            # The number as written, not its binary float.
            data[name] = repr(amount)
    if data.get("bill_id") is None:
        data["bill_id"] = ""
    try:
        return Bill.from_dict(data, "bill"), []
    except DataError as err:
        return None, err.problems


async def async_compare_bill(
    hass: HomeAssistant,
    runtime: HouseholdRuntime,
    service: Service,
    contract: Any,
    msg: Mapping[str, Any],
) -> tuple[dict[str, Any] | None, str | None]:
    """The IFC-25 result of a bill, or the error code.

    The bill is checked first (DAT-18); a valid one is compared in the
    executor (ARC-03) with one reading of the meter for its range. Nothing
    is stored or cached (D-94).
    """
    today = runtime.today()
    bill, findings = read_bill(msg["bill"])
    if bill is not None:
        findings = check_bill(service, contract, bill, "bill", today)
    if bill is None or findings:
        language = msg.get("language") or hass.config.language
        _LOGGER.debug(
            "Bill for service %s, contract %s is invalid: %d findings %s",
            service.service_id,
            contract.contract_id,
            len(findings),
            sorted({p.code for p in findings}),
        )
        texts = await _finding_texts(hass, language)
        return {
            "valid": False,
            "service_id": service.service_id,
            "contract_id": contract.contract_id,
            "findings": _findings(findings, texts),
        }, None
    info = runtime.services.get(service.service_id)
    meter = (
        service_meter(info.data)
        if info is not None and service.has_unit_prices
        else None
    )
    meter_days = None
    span = read_range(contract, bill)
    if meter is not None and span is not None:
        try:
            meter_days = await async_daily_consumption(
                hass, service, meter, span[0], span[1]
            )
        except Exception as err:
            # The error class only (SEC-11). Cancellation is not an Exception.
            _LOGGER.warning(
                "No meter read for a bill of service %s: %s",
                service.service_id,
                type(err).__name__,
            )
            return None, ERR_METER_UNREADABLE
    try:
        result = await hass.async_add_executor_job(
            compare_bill, service, contract, bill, meter_days
        )
    except (CalculationError, ArithmeticError, ValueError) as err:
        _LOGGER.warning(
            "No bill comparison for service %s: %s",
            service.service_id,
            type(err).__name__,
        )
        return None, ERR_CALCULATION_FAILED
    _LOGGER.debug(
        "Compared a bill for service %s, contract %s: matched %s, %d meter days",
        service.service_id,
        contract.contract_id,
        result["period"]["matched"],
        0 if meter_days is None else len(meter_days),
    )
    return {
        "valid": True,
        "service_id": service.service_id,
        "today": today.isoformat(),
        "currency": runtime.currency,
        "unit": offer_unit(service),
        **result,
    }, None


@websocket_api.websocket_command(
    {
        probatio.Required("type"): f"{PREFIX}compare_bill",
        probatio.Required("service_id"): _SERVICE_ID,
        probatio.Required("contract_id"): _SERVICE_ID,
        probatio.Required("bill"): dict,
        probatio.Optional("language"): _LANGUAGE,
    }
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_compare_bill(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Compare a bill with the integration's own figures (IFC-25)."""
    found = _service_or_error(hass, connection, msg)
    if found is None:
        return
    runtime, service = found
    contract = service.contract(msg["contract_id"])
    if contract is None:
        _LOGGER.debug("Bill for service %s: unknown contract", service.service_id)
        _send_error(connection, msg["id"], ERR_UNKNOWN_CONTRACT, msg["contract_id"])
        return
    result, error = await async_compare_bill(hass, runtime, service, contract, msg)
    if error is not None:
        _send_error(connection, msg["id"], error, "bill")
        return
    connection.send_result(msg["id"], result)
