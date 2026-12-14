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
from datetime import date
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

from ..const import DOMAIN
from ..core.bills import closed_periods
from ..core.categories import meter_unit, policy
from ..core.constants import (
    BASIS_PER_DAY,
    BASIS_PER_MONTH,
    BASIS_PER_YEAR,
    ID_MAX,
    KIND_UNIT_PRICE,
    STATE_COMPLETED,
    STATE_OPEN,
    STATE_SKIPPED,
)
from ..core.dates import days_in_year
from ..core.deadlines.evaluation import Deadline, evaluate_service
from ..core.deadlines.records import deadline_record, diff_deadlines, key_record
from ..core.errors import (
    ERR_CALCULATION_FAILED,
    ERR_HUB_NOT_LOADED,
    ERR_METER_UNREADABLE,
    ERR_NOT_LOADED,
    ERR_OFFER_NOT_POSSIBLE,
    ERR_SCALE_NOT_POSSIBLE,
    ERR_STALE,
    ERR_UNKNOWN_CONTRACT,
    ERR_UNKNOWN_SERVICE,
    ERR_YEAR_OUT_OF_RANGE,
    DeadlineError,
    Problem,
)
from ..core.history import ImportPlan, changes, gap_findings, size_problem
from ..core.model.entities import Service
from ..core.money import gross_of
from ..core.overview import (
    first_year,
)
from ..core.pricing import tax_rate_on
from ..core.terms import active_period, contract_on, next_possible_end
from ..infra.recorder.meter import service_meter
from ..infra.runtime.runtime import HouseholdConfigEntry, HouseholdRuntime
from .gross_entry import convert_gross, with_gross
from .queries import (
    QueryError,
    async_compare_bill,
    async_compare_offer,
    async_cost_overview,
    async_finding_texts,
    finding_records,
)
from .writes import (
    ImportRejected,
    StaleError,
    async_import,
    import_plan,
    planned_service,
    revision,
)

_LOGGER = logging.getLogger(__name__)

PREFIX = f"{DOMAIN}/"
# Dispatcher signal: the store content may have changed (IFC-18).
SIGNAL_STORE_CHANGED = f"{DOMAIN}_store_changed"

# Translation keys (`exceptions`) of the command errors; `unauthorized` comes
# from Home Assistant.
_ERROR_KEYS = {
    ERR_NOT_LOADED: ERR_HUB_NOT_LOADED,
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
_SERVICE_ID = probatio.All(cv.string, probatio.Length(min=1, max=ID_MAX))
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
    """Tell the subscriptions to compare revisions. Spec: IFC-18."""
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
    """Translation keys of the service's open repair issues. Spec: IFC-07, IFC-11."""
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
                record = key_record(
                    service, key, labels, today, runtime.deadline_defaults
                )
            except DeadlineError:
                continue
            # A key whose basis is gone has no date (D-81).
            record.setdefault("date", None)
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
            "data": with_gross(service),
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
    not shown.

    Spec: CFG-03.
    """
    today = runtime.today()
    lead = runtime.deadline_defaults

    def record(service: Service, deadline: Deadline) -> dict[str, Any]:
        label = labels.get(deadline.kind, deadline.kind)
        return deadline_record(service, deadline, label, today)

    diff = diff_deadlines(
        evaluate_service(current, today, lead).listed,
        evaluate_service(new, today, lead).listed,
    )
    return {
        "added": [record(new, d) for d in diff.added],
        "changed": [
            {
                **record(new, d),
                "previous": {
                    "date": old.date.isoformat(),
                    "remind_on": old.remind_on.isoformat(),
                    "effective": old.effective.isoformat(),
                },
            }
            for old, d in diff.changed
        ],
        "removed": [record(current, d) for d in diff.removed],
    }


def _check(
    runtime: HouseholdRuntime, current: Service, payload: Mapping[str, Any]
) -> tuple[ImportPlan, list[Problem]]:
    """The import plan of a draft and all its findings. Spec: IFC-16."""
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
    plan: ImportPlan,
    findings: list[Problem],
    language: str,
) -> dict[str, Any]:
    """The IFC-16 result of a checked draft."""
    valid = plan.valid and not findings
    result: dict[str, Any] = {
        "valid": valid,
        "findings": finding_records(
            findings, await async_finding_texts(hass, language)
        ),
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
    """The household cost overview of a calendar year. Spec: IFC-19."""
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
    """Compare an offer with the current contract of a service. Spec: IFC-20."""
    found = _service_or_error(hass, connection, msg)
    if found is None:
        return
    runtime, service = found
    if not policy(service.category).offer:
        _LOGGER.debug("Offer for service %s: not possible", service.service_id)
        _send_error(connection, msg["id"], ERR_OFFER_NOT_POSSIBLE, service.category)
        return
    try:
        result = await async_compare_offer(hass, runtime, service, msg)
    except QueryError as err:
        subject = "consumption" if err.code == ERR_SCALE_NOT_POSSIBLE else "offer"
        _send_error(connection, msg["id"], err.code, subject)
        return
    connection.send_result(msg["id"], result)


# --- Bill comparison (IFC-25, CAL-25, CAL-26) -----------------------------------------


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
    """Compare a bill with the integration's own figures. Spec: IFC-25."""
    found = _service_or_error(hass, connection, msg)
    if found is None:
        return
    runtime, service = found
    contract = service.contract(msg["contract_id"])
    if contract is None:
        _LOGGER.debug("Bill for service %s: unknown contract", service.service_id)
        _send_error(connection, msg["id"], ERR_UNKNOWN_CONTRACT, msg["contract_id"])
        return
    try:
        result = await async_compare_bill(hass, runtime, service, contract, msg)
    except QueryError as err:
        _send_error(connection, msg["id"], err.code, "bill")
        return
    connection.send_result(msg["id"], result)
