"""Read-only queries that read a meter and compute in the executor.

`compute_costs`, the cost overview, the offer and the bill comparison read
the bound meter, run the calculation in the executor and report a
failure as an error code. They share one rule for the meter
(`calculation_meter`), one set of calculation errors (`CALCULATION_ERRORS`)
and one mapping to codes (`QueryError`), so that an error that fails one
query cannot pass another unnoticed. Calculations receive copies of the
models, because the event loop changes deadline states on the shared ones
while a job runs.

Logs carry IDs, counts and error classes only (SEC-08 to SEC-11).

Spec: B-07, ARC-03, B-22.
"""

from __future__ import annotations

import logging
from collections.abc import Callable, Mapping
from copy import deepcopy
from datetime import date
from decimal import Decimal
from fractions import Fraction
from typing import TYPE_CHECKING, Any

from homeassistant.core import HomeAssistant
from homeassistant.helpers.translation import async_get_translations

from ..const import DOMAIN
from ..core.bills import compare_bill, read_range
from ..core.categories import meter_unit
from ..core.consumption import DayConsumption
from ..core.costs import cost_report
from ..core.errors import (
    CALCULATION_ERRORS,
    ERR_CALCULATION_FAILED,
    ERR_METER_UNREADABLE,
    ERR_SCALE_NOT_POSSIBLE,
    ERR_UNREADABLE,
    DataError,
    Problem,
    ScaleError,
    log_failure,
)
from ..core.model.entities import Bill, Contract, Service
from ..core.model.validation import check_bill
from ..core.offer.compare import basis_read_window, compare
from ..core.offer.input import build_offer, read_consumption, read_offer
from ..core.offer.switch import earliest_start
from ..core.overview import (
    ServiceInput,
    compute_overview,
    first_year,
    overview_record,
    read_end,
    read_start,
)
from ..core.terms import contract_on
from ..infra.recorder.meter import (
    Meter,
    async_daily_consumption,
    calculation_meter,
    service_meter,
)
from .writes import revision

if TYPE_CHECKING:
    from ..infra.runtime.runtime import HouseholdRuntime

_LOGGER = logging.getLogger(__name__)


class QueryError(Exception):
    """A query cannot be answered; `code` is the error code (a translation key)."""

    def __init__(self, code: str) -> None:
        """Keep the code; it is also the message."""
        self.code = code
        super().__init__(code)


# --- The shared steps -----------------------------------------------------------------


def query_meter(runtime: HouseholdRuntime, service: Service) -> Meter | None:
    """The meter a query of `service` reads, by the rule of `calculation_meter`."""
    info = runtime.services.get(service.service_id)
    return calculation_meter(None if info is None else info.data, service)


async def async_meter_days(
    hass: HomeAssistant,
    service: Service,
    meter: Meter,
    first: date,
    last: date,
    what: str,
) -> dict[date, DayConsumption]:
    """The meter's days from `first` through `last` for the query `what`.

    Raises `QueryError(meter_unreadable)` for any failure of the recorder
    and logs its class; cancellation is not an `Exception` and passes.
    """
    try:
        return await async_daily_consumption(hass, service, meter, first, last)
    except Exception as err:
        _LOGGER.warning(
            "No meter read for %s of service %s: %s",
            what,
            service.service_id,
            type(err).__name__,
        )
        raise QueryError(ERR_METER_UNREADABLE) from err


async def async_calculate[T](
    hass: HomeAssistant,
    what: str,
    service_id: str,
    job: Callable[..., T],
    *args: Any,
) -> T:
    """`job(*args)` in the executor; its calculation errors as `QueryError`.

    `ScaleError` becomes `scale_not_possible`, every other calculation
    error `calculation_failed`, logged with its class.
    """
    try:
        return await hass.async_add_executor_job(job, *args)
    except ScaleError as err:
        _LOGGER.debug("No %s for service %s: scale not possible", what, service_id)
        raise QueryError(ERR_SCALE_NOT_POSSIBLE) from err
    except CALCULATION_ERRORS as err:
        log_failure(_LOGGER, what, service_id, err)
        raise QueryError(ERR_CALCULATION_FAILED) from err


async def async_finding_texts(hass: HomeAssistant, language: str) -> dict[str, str]:
    """The `exceptions` messages of the domain by code, in `language`."""
    translations = await async_get_translations(hass, language, "exceptions", {DOMAIN})
    prefix = f"component.{DOMAIN}.exceptions."
    return {
        key.removeprefix(prefix).removesuffix(".message"): text
        for key, text in translations.items()
        if key.startswith(prefix) and key.endswith(".message")
    }


def finding_records(
    problems: list[Problem], texts: Mapping[str, str]
) -> list[dict[str, str]]:
    """Findings with path, code and translated message. Spec: IFC-16."""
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


def unit_of(service: Service) -> str | None:
    """The unit consumption is counted in, None without a meter category."""
    unit = meter_unit(service.category, service.gas_unit)
    return None if unit is None else unit[1]


# --- compute_costs (IFC-10, CAL-11) ---------------------------------------------------


async def async_compute_costs(
    hass: HomeAssistant,
    runtime: HouseholdRuntime,
    service: Service,
    start: date,
    end: date,
    given: Decimal | None,
) -> dict[str, Any]:
    """The costs of `service` from `start` through `end`.

    `given` is a consumption entered for the range, distributed on the
    meter's profile. The caller checked the range and the entry. Raises
    `QueryError`.

    Spec: IFC-10.
    """
    meter = query_meter(runtime, service)
    meter_days = None
    scale = None
    if meter is not None:
        meter_days = await async_meter_days(
            hass, service, meter, start, end, "the costs"
        )
        if given is not None:
            total = sum((d.consumption for d in meter_days.values()), Fraction(0))
            if total <= 0:
                raise QueryError(ERR_SCALE_NOT_POSSIBLE)
            scale = Fraction(given) / total
    return await async_calculate(
        hass,
        "costs",
        service.service_id,
        cost_report,
        deepcopy(service),
        start,
        end,
        meter_days,
        scale,
    )


# --- Cost overview (IFC-19, CAL-15 to CAL-18) -----------------------------------------


async def async_cost_overview(
    hass: HomeAssistant, runtime: HouseholdRuntime, year: int
) -> dict[str, Any]:
    """The cost overview of `year`; the caller checked the year.

    Each meter is read once, only when a base must be computed or the year
    is current; the computation runs in the executor. The bases of
    past years are cached per service revision. A service that fails
    is listed under `errors` with its code; the others are shown.

    Spec: ARC-03, D-65, D-70.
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

    def failed(service_id: str, name: str, code: str) -> None:
        errors.append({"service_id": service_id, "name": name, "code": code})

    for service_id, info in list(runtime.services.items()):
        service = runtime.models.get(service_id)
        if service is None:
            failed(service_id, info.name, ERR_UNREADABLE)
            continue
        found = revisions[service_id] = revision(runtime, service_id)
        base = None if current else cache.get(year, service_id, found)
        previous = cache.get(year - 1, service_id, found)
        meter = service_meter(info.data)
        meter_days = None
        if meter is not None and (current or base is None or previous is None):
            try:
                meter_days = await async_meter_days(
                    hass,
                    service,
                    meter,
                    read_start(year, today),
                    read_end(year, today),
                    "the cost overview",
                )
            except QueryError as err:
                failed(service_id, service.name, err.code)
                continue
        cached += (base is not None) + (previous is not None)
        units[service_id] = unit_of(service)
        entries.append(
            ServiceInput(
                deepcopy(service), meter is not None, meter_days, base, previous
            )
        )
    outputs = await hass.async_add_executor_job(compute_overview, entries, year, today)
    items = []
    for entry, output in zip(entries, outputs, strict=True):
        service_id = entry.service.service_id
        if output.error is not None:
            _LOGGER.warning(
                "No cost overview for service %s: %s", service_id, output.error
            )
            failed(service_id, entry.service.name, ERR_CALCULATION_FAILED)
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


# --- Offer comparison (IFC-20, CAL-19 to CAL-21, DLN-10) ------------------------------


def offer_unit(service: Service) -> str | None:
    """The unit of consumption and unit prices: kWh, or m³ for gas in m³."""
    if not service.has_unit_prices:
        return None
    return unit_of(service) or "kWh"


async def async_compare_offer(
    hass: HomeAssistant,
    runtime: HouseholdRuntime,
    service: Service,
    msg: Mapping[str, Any],
) -> dict[str, Any]:
    """The IFC-20 result of an offer; raises `QueryError`.

    The offer is checked first; a valid one is compared in the executor
    with one reading of the meter. Nothing is stored or cached.

    Spec: ARC-03.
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
        _LOGGER.debug(
            "Offer for service %s is invalid: %d findings %s",
            service.service_id,
            len(findings),
            sorted({p.code for p in findings}),
        )
        texts = await async_finding_texts(
            hass, msg.get("language") or hass.config.language
        )
        return {
            "valid": False,
            "service_id": service.service_id,
            "findings": finding_records(findings, texts),
        }
    meter = query_meter(runtime, service)
    meter_days = None
    if meter is not None:
        first, last = basis_read_window(today)
        days = await async_meter_days(hass, service, meter, first, last, "an offer")
        meter_days = {day: value.consumption for day, value in days.items()}
    records = runtime.service_deadlines(service.service_id)
    snapshot = deepcopy(service)
    result = await async_calculate(
        hass,
        "offer comparison",
        service.service_id,
        compare,
        snapshot,
        contract_on(snapshot, today),
        offer,
        today,
        meter_days,
        typed,
        records,
    )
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
    }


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
    contract: Contract,
    msg: Mapping[str, Any],
) -> dict[str, Any]:
    """The IFC-25 result of a bill; raises `QueryError`.

    The bill is checked first; a valid one is compared in the
    executor with one reading of the meter for its range. Nothing
    is stored or cached.

    Spec: DAT-18, ARC-03, D-94.
    """
    today = runtime.today()
    bill, findings = read_bill(msg["bill"])
    if bill is not None:
        findings = check_bill(service, contract, bill, "bill", today)
    if bill is None or findings:
        _LOGGER.debug(
            "Bill for service %s, contract %s is invalid: %d findings %s",
            service.service_id,
            contract.contract_id,
            len(findings),
            sorted({p.code for p in findings}),
        )
        texts = await async_finding_texts(
            hass, msg.get("language") or hass.config.language
        )
        return {
            "valid": False,
            "service_id": service.service_id,
            "contract_id": contract.contract_id,
            "findings": finding_records(findings, texts),
        }
    meter = query_meter(runtime, service)
    meter_days = None
    span = read_range(contract, bill)
    if meter is not None and span is not None:
        meter_days = await async_meter_days(
            hass, service, meter, span[0], span[1], "a bill"
        )
    snapshot = deepcopy(service)
    result = await async_calculate(
        hass,
        "bill comparison",
        service.service_id,
        compare_bill,
        snapshot,
        snapshot.contract(contract.contract_id),
        bill,
        meter_days,
    )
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
    }
