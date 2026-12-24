"""Runtime object of the hub, in `entry.runtime_data` from setup to unload.

It holds the store and its content, knows the service subentries it was set up
with, runs the daily tick (ARC-06) and offers one recomputation entry point
(ARC-02). A change of the store recomputes directly; a change of the
subentries reloads the hub entry.

The recomputation computes the expected balances (CAL-12, IFC-12), then
evaluates the deadlines with the advance checks of those balances (DLN-06,
DLN-11) [D-89], fires their events (IFC-02), updates the fixed-cost
statistics (ENE-04, ENE-05), the consumption cost statistics (ENE-08) and the
repair issues (IFC-07, IFC-11), then calls the entities. An hourly job at minute
15 updates the consumption cost statistics with late meter rows (ENE-08).
Events wait until Home Assistant has started (`async_at_started`), so
automations have armed their triggers.
"""

from __future__ import annotations

import asyncio
import logging
from collections.abc import Mapping
from copy import deepcopy
from dataclasses import dataclass
from datetime import date, datetime
from fractions import Fraction
from typing import Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.const import EVENT_CORE_CONFIG_UPDATE
from homeassistant.core import CALLBACK_TYPE, Event, HomeAssistant, callback
from homeassistant.helpers.event import async_track_time_change
from homeassistant.helpers.start import async_at_started
from homeassistant.helpers.translation import async_get_translations
from homeassistant.util import dt as dt_util

from ...const import (
    CONF_SERVICE_ID,
    DOMAIN,
    SUBENTRY_TYPE_SERVICE,
)
from ...core.balance import (
    Balance,
    BillingInputs,
    WarningSettings,
    billing_inputs,
    expected_balance,
)
from ...core.constants import (
    CATEGORY_OTHER,
    DEADLINE_SPECIAL_CANCEL_BY,
    SERVICES,
)
from ...core.consumption import MeterHour, daily_totals
from ...core.costs import annual_cost_change, consumption_window
from ...core.dates import add_months
from ...core.deadlines.advance_check import evaluate_advance_checks
from ...core.deadlines.calendar_events import (
    LABELS,
    CalendarTexts,
    DeadlineEvent,
    deadline_events,
)
from ...core.deadlines.decisions import offered_decisions
from ...core.deadlines.evaluation import (
    Deadline,
    apply_skips,
    evaluate_service,
)
from ...core.deadlines.records import (
    DeadlineRecord,
    deadline_record,
)
from ...core.errors import DataError, log_failure
from ...core.forecast import basis_window
from ...core.model.entities import Contract, DeadlineState, Service
from ...core.pricing import UnitPrice, unit_price_or_none
from ...core.projection import MonthlyCost, basis_read_window, monthly_cost
from ..recorder import consumption_costs, fixed_costs
from ..recorder.meter import (
    async_daily_consumption,
    async_first_meter_day,
    async_meter_problem,
    async_read_hours,
    calculation_meter,
    price_meter_hours,
    service_meter,
)
from ..recorder.time import first_hour_of
from ..store import (
    HouseholdStore,
    ServiceRecord,
    StoreData,
    reconcile_services,
)
from . import settings
from .cache import DayCache, YearCache
from .events import DeadlineEvents, gone_record, sort_records
from .issues import update_issues

_LOGGER = logging.getLogger(__name__)

type HouseholdConfigEntry = ConfigEntry[HouseholdRuntime]
# Core configuration changes that need a recomputation: midnight moves with the
# time zone, titles follow the language, and the currency issue the currency.
_CONFIG_FIELDS = ("time_zone", "language", "currency")


@dataclass(frozen=True, slots=True)
class ServiceInfo:
    """Master data of a service as its subentry holds it. Spec: DAT-02."""

    service_id: str
    subentry_id: str
    name: str
    data: Mapping[str, Any]


def service_subentries(entry: ConfigEntry) -> dict[str, ServiceInfo]:
    """The service subentries of the hub, by `service_id`, as a snapshot."""
    return {
        subentry.data[CONF_SERVICE_ID]: ServiceInfo(
            service_id=subentry.data[CONF_SERVICE_ID],
            subentry_id=subentry.subentry_id,
            name=subentry.title,
            data=dict(subentry.data),
        )
        for subentry in entry.subentries.values()
        if subentry.subentry_type == SUBENTRY_TYPE_SERVICE
    }


def service_model(info: ServiceInfo, record: Mapping[str, Any] | None) -> Service:
    """The domain model of a service: subentry master data and store record.

    The subentry title is the service name. Raises `DataError` if the
    record is malformed.

    Spec: DAT-02.
    """
    return Service.from_parts({**info.data, "name": info.name}, record)


class HouseholdRuntime:
    """State and behaviour of a loaded hub.

    Ownership and concurrency:

    - `data` is the content of the store. Only the write path of the
      application layer (`api.writes`) and the recomputation change it, and
      only while holding `write_lock`, which is never held across anything
      but the change and the save. Nobody else changes it.
    - `models` holds the domain model of every service that could be read and
      evaluated, built by the last recomputation from a copy of `data`;
      `deadlines` the listed deadline records. The models are
      replaced as a whole by each recomputation and changed only by it; every
      other reader treats them as read-only, and executor jobs get copies.
    - The recomputation runs one at a time (`_lock`), computes without the
      write lock and writes back, under it, only the deadline-state fields it
      changed, into the record as it is then. A change saved meanwhile is
      therefore kept; it is followed by a recomputation of its own.

    Spec: ARC-12, DLN-02.
    """

    def __init__(
        self,
        hass: HomeAssistant,
        entry: ConfigEntry,
        store: HouseholdStore,
        data: StoreData,
    ) -> None:
        """Take the loaded store and a snapshot of the service subentries."""
        self.hass = hass
        self.entry = entry
        self.store = store
        self.data = data
        self.services = service_subentries(entry)
        self.models: dict[str, Service] = {}
        self.deadlines: list[DeadlineRecord] = []
        self._listeners: list[CALLBACK_TYPE] = []
        # One recomputation at a time; held across its awaits.
        self._lock = asyncio.Lock()
        # Every change of `data`; held only while a change is applied and
        # saved (ARC-12).
        self.write_lock = asyncio.Lock()
        self._unsub_tick: CALLBACK_TYPE | None = None
        self._unsub_config: CALLBACK_TYPE | None = None
        self._unsub_started: CALLBACK_TYPE | None = None
        # Deadline events, fired once Home Assistant has started (DLN-06).
        self.events = DeadlineEvents(hass, entry.entry_id, self.deadline_keys)
        # Consumption cost statistics (ENE-07, ENE-08).
        self.consumption_costs = consumption_costs.ConsumptionCosts(self)
        # Fixed-cost statistics (ENE-02, ENE-04).
        self.fixed_costs = fixed_costs.FixedCosts(self)
        # Consumption of the CAL-10 window per service, by (meter, today).
        self._annual_consumption: DayCache[tuple[str, date], Fraction | None] = (
            DayCache()
        )
        # Meter hours of the balance per service, by (meter, unit, first
        # day, today): read once a day (ARC-03 amended, B-05).
        self._balance_hours: DayCache[tuple[str, str, date, date], list[MeterHour]] = (
            DayCache()
        )
        # Meter days of the monthly cost per service, by (meter, unit, today):
        # read once a day (CAL-27).
        self._profile_days: DayCache[tuple[str, str, date], dict[date, Fraction]] = (
            DayCache()
        )
        # Monthly cost per service of the last recomputation (CAL-27, IFC-14).
        self.monthly_costs: dict[str, MonthlyCost | None] = {}
        self._unsub_hourly: CALLBACK_TYPE | None = None
        # Expected balance per service of the last recomputation (IFC-12),
        # and the services whose balance could not be computed.
        self.balances: dict[str, Balance | None] = {}
        self.balance_failed: set[str] = set()
        # Bases of past years of the cost overview (IFC-19, PAR-16).
        self.costs_cache = YearCache()
        # Events of the deadline calendar of the last recomputation (IFC-22).
        self.calendar_events: list[DeadlineEvent] = []
        # Services skipped by the last recomputation: stored data that cannot
        # be read or evaluated, with the error class (ARC-02, IFC-07).
        self.unreadable: dict[str, str] = {}
        # Their IDs, set together with `deadlines`, which lacks their
        # deadlines (IFC-28).
        self.unevaluated_services: list[str] = []

    @property
    def lead_days(self) -> dict[str, int]:
        """Default lead days by deadline kind, from the hub options. Spec: DAT-01."""
        return settings.lead_days(self.entry.options)

    @property
    def deadline_defaults(self) -> dict[str, int]:
        """The default lead days and PAR-14. Spec: DLN-05, DLN-09."""
        return settings.deadline_defaults(self.entry.options)

    @property
    def warning_settings(self) -> WarningSettings | None:
        """PAR-20 and PAR-21, None while the advance warning is off. Spec: CAL-24."""
        return settings.warning_settings(self.entry.options)

    @property
    def currency(self) -> str:
        """The household currency stored at setup. Spec: DAT-01."""
        return settings.currency(self.hass, self.entry)

    def today(self) -> date:
        """The local date in the Home Assistant time zone. Spec: ARC-06."""
        return dt_util.now().date()

    def subentries_changed(self) -> bool:
        """Whether the services differ from those of this setup."""
        return service_subentries(self.entry) != self.services

    def service_deadlines(self, service_id: str) -> list[DeadlineRecord]:
        """The listed deadline records of one service, sorted. Spec: IFC-01."""
        return [r for r in self.deadlines if r["service_id"] == service_id]

    def price_today(self, service_id: str) -> UnitPrice | None:
        """The unit price in force today, or None. Spec: CAL-04, CAL-05."""
        service = self.models.get(service_id)
        if service is None or not service.has_price_entity:
            return None
        return unit_price_or_none(service, self.today())

    def deadline_keys(self) -> list[str]:
        """The keys of the listed deadlines and of every stored state: the
        set within which diagnostics and logs number period ends.

        Spec: SEC-07.
        """
        return [
            *(record["key"] for record in self.deadlines),
            *(
                key
                for service in self.models.values()
                for contract in service.contracts
                for key in contract.deadline_states
            ),
        ]

    def find_contract(self, contract_key: str) -> tuple[Service, Contract] | None:
        """The service and contract with this `contract_key`, or None."""
        for service in self.models.values():
            contract = service.contract_by_key(contract_key)
            if contract is not None:
                return service, contract
        return None

    @callback
    def async_add_listener(self, update: CALLBACK_TYPE) -> CALLBACK_TYPE:
        """Call `update` after every recomputation; returns the unsubscribe."""
        self._listeners.append(update)

        @callback
        def remove() -> None:
            self._listeners.remove(update)

        return remove

    async def async_recompute(self) -> None:
        """The single recomputation entry point.

        Runs at setup, after every store change, after a change of the hub
        options or the core configuration, and at the daily tick. Runs one at
        a time, so nothing called from here may await this method again.

        Spec: ARC-02, DLN-06.
        """
        async with self._lock:
            today = self.today()
            labels = await self.async_kind_labels()
            self._build_models()
            before = {sid: _states(service) for sid, service in self.models.items()}
            # The advance checks use the balances of this recomputation
            # (DLN-06, D-89).
            await self._async_update_balances(today)
            await self._async_update_monthly_costs(today)
            changed: set[str] = set()
            listed: dict[str, tuple[Service, Deadline]] = {}
            records: dict[str, DeadlineRecord] = {}
            for service_id, service in list(self.models.items()):
                try:
                    found, found_records, service_changed = self._evaluate(
                        service, today, labels
                    )
                except Exception as err:
                    # One service that cannot be evaluated must not stop the
                    # others (ARC-02); the error class only (SEC-03).
                    _LOGGER.warning(
                        "Service %s cannot be evaluated and is skipped: %s",
                        service_id,
                        type(err).__name__,
                    )
                    self.unreadable[service_id] = type(err).__name__
                    del self.models[service_id]
                    continue
                if service_changed:
                    changed.add(service_id)
                listed.update({d.key: (service, d) for d in found})
                records.update(found_records)
            if self.events.started:
                changed |= self.events.fire_evaluation(
                    self.models,
                    self.unreadable,
                    listed,
                    records,
                    labels,
                    today,
                    self.deadline_defaults,
                )
            decisions = await self.async_decision_labels()
            self.deadlines = sort_records(
                [
                    await self._async_shown_record(
                        service, deadline, records[key], decisions, today
                    )
                    for key, (service, deadline) in listed.items()
                ]
            )
            self.unevaluated_services = sorted(self.unreadable)
            self.calendar_events = deadline_events(
                self.models.values(),
                self.deadlines,
                await self.async_calendar_texts(labels),
                self.deadline_defaults,
                today,
            )
            await self._async_write_states(
                {
                    sid: diff
                    for sid in changed
                    if sid in self.models
                    and (diff := _state_changes(before[sid], _states(self.models[sid])))
                }
            )
            await self._async_update_statistics()
            await self._async_update_consumption_costs()
            update_issues(self, today)
            for update in list(self._listeners):
                update()

    def _evaluate(
        self, service: Service, today: date, labels: Mapping[str, str]
    ) -> tuple[list[Deadline], dict[str, DeadlineRecord], bool]:
        """The listed deadlines and advance checks of one service, their
        records, and whether its deadline states changed.

        Raises whatever the evaluation raises; the caller skips the service.
        """
        evaluation = evaluate_service(service, today, self.deadline_defaults)
        changed = apply_skips(service, evaluation)
        advance = evaluate_advance_checks(
            service,
            today,
            self.balances.get(service.service_id),
            failed=service.service_id in self.balance_failed,
            enabled=settings.advance_warning(self.entry.options),
            lead_defaults=self.deadline_defaults,
        )
        found = [*evaluation.listed, *advance.listed]
        records = {
            deadline.key: deadline_record(
                service, deadline, labels.get(deadline.kind, deadline.kind), today
            )
            for deadline in found
        }
        return found, records, bool(changed) or advance.changed

    # --- Annual cost change (CAL-10, DLN-08) ------------------------------------------

    async def _async_shown_record(
        self,
        service: Service,
        deadline: Deadline,
        record: DeadlineRecord,
        labels: Mapping[str, str],
        today: date,
    ) -> DeadlineRecord:
        """The record as the attribute shows it: with `decisions` and
        `annual_cost_change`.

        Events and the `updated` comparison use the record without them.

        Spec: DLN-08, IFC-27.
        """
        shown = dict(record)
        contract = service.contract(deadline.contract_id)
        if contract is not None:
            shown["decisions"] = offered_decisions(contract, deadline, labels, today)
        change = await self.async_annual_cost_change(service, deadline)
        if change is not None:
            shown["annual_cost_change"] = change
        return shown

    async def async_annual_cost_change(
        self, service: Service, deadline: Deadline
    ) -> float | None:
        """Δ of a `special_cancel_by` deadline, gross per year, or None.

        Spec: CAL-10.
        """
        if deadline.kind != DEADLINE_SPECIAL_CANCEL_BY or deadline.notice_id is None:
            return None
        contract = service.contract(deadline.contract_id)
        notice = None if contract is None else contract.notice(deadline.notice_id)
        if contract is None or notice is None:
            return None
        try:
            consumption = None
            if service.has_unit_prices:
                consumption = await self._async_annual_consumption(service)
            change = annual_cost_change(service, contract, notice, consumption)
        except Exception as err:
            # Δ is then not shown; the deadline itself stays.
            log_failure(_LOGGER, "annual cost change", service.service_id, err)
            return None
        return None if change is None else float(change)

    async def _async_annual_consumption(self, service: Service) -> Fraction | None:
        """Consumption of the 365 local days ending yesterday, or None.

        None without a usable meter or when the meter starts after the first
        day of the window. Read once a day per service.
        """
        info = self.services.get(service.service_id)
        meter = None if info is None else service_meter(info.data)
        if meter is None:
            return None
        today = self.today()
        key = (meter.statistic_id, today)
        held, cached = self._annual_consumption.get(service.service_id, key)
        if held:
            return cached
        first, last = consumption_window(today)
        value = None
        problem = await async_meter_problem(
            self.hass, meter.statistic_id, meter.unit_class
        )
        start = (
            None
            if problem
            else await async_first_meter_day(self.hass, meter.statistic_id)
        )
        if start is not None and start <= first:
            days = await async_daily_consumption(self.hass, service, meter, first, last)
            value = sum((day.consumption for day in days.values()), Fraction(0))
        self._annual_consumption.put(service.service_id, key, value)
        return value

    # --- Expected balance (CAL-12 to CAL-14, IFC-12, IFC-13) -------------------------

    async def async_balance(self, service: Service, day: date) -> Balance | None:
        """The expected balance of the billing period containing `day`.

        None without a contract with billing data on `day`. The meter is read
        once a day, from one year before the period start for the drift,
        the computation runs in the executor; only meter data from
        before `day` is used. Carries the hub's warning settings.
        Raises `CalculationError`.

        Spec: B-05, D-88, D-45, CAL-24.
        """
        inputs = billing_inputs(service, day)
        if inputs is None:
            return None
        info = self.services.get(service.service_id)
        meter = calculation_meter(None if info is None else info.data, service)
        hours = None
        if meter is not None:
            first = min(add_months(inputs.start, -12), basis_window(day)[0])
            key = (meter.statistic_id, meter.unit, first, day)
            held, hours = self._balance_hours.get(service.service_id, key)
            if not held:
                hours = await async_read_hours(
                    self.hass, meter, first_hour_of(first), first_hour_of(day)
                )
                self._balance_hours.put(service.service_id, key, hours)
        # A copy: the loop changes deadline states meanwhile (B-22).
        return await self.hass.async_add_executor_job(
            _balance_job, deepcopy(service), inputs, hours, day, self.warning_settings
        )

    async def _async_update_balances(self, today: date) -> None:
        """Recompute the balance of every service. Spec: IFC-12."""
        balances: dict[str, Balance | None] = {}
        failed: set[str] = set()
        for service_id, service in self.models.items():
            try:
                balances[service_id] = await self.async_balance(service, today)
            except Exception as err:
                log_failure(_LOGGER, "expected balance", service_id, err)
                balances[service_id] = None
                failed.add(service_id)
        self.balances = balances
        self.balance_failed = failed

    # --- Monthly cost (CAL-27, IFC-14) -----------------------------------------------

    async def _async_profile_days(
        self, service: Service, today: date
    ) -> dict[date, Fraction] | None:
        """The meter's consumption per day of the profile window, or None.

        None without a meter the calculation reads; read once a day. A
        recorder failure is logged and gives None, so the cost falls back
        to the fixed costs (`fixed_only`).
        """
        info = self.services.get(service.service_id)
        meter = calculation_meter(None if info is None else info.data, service)
        if meter is None:
            return None
        key = (meter.statistic_id, meter.unit, today)
        held, days = self._profile_days.get(service.service_id, key)
        if held:
            return days
        first, last = basis_read_window(today)
        try:
            found = await async_daily_consumption(
                self.hass, service, meter, first, last
            )
        except Exception as err:
            _LOGGER.warning(
                "No meter read for the monthly cost of service %s: %s",
                service.service_id,
                type(err).__name__,
            )
            return None
        days = {day: value.consumption for day, value in found.items()}
        self._profile_days.put(service.service_id, key, days)
        return days

    async def _async_update_monthly_costs(self, today: date) -> None:
        """Recompute the monthly cost of every service, in the executor.

        A service whose cost cannot be computed gets None, logged with the
        error class (SEC-03).

        Spec: CAL-27, IFC-14.
        """
        costs: dict[str, MonthlyCost | None] = {}
        for service_id, service in self.models.items():
            try:
                meter_days = await self._async_profile_days(service, today)
                # A copy: the loop changes deadline states meanwhile (B-22).
                costs[service_id] = await self.hass.async_add_executor_job(
                    monthly_cost, deepcopy(service), today, meter_days
                )
            except Exception as err:
                log_failure(_LOGGER, "monthly cost", service_id, err)
                costs[service_id] = None
        self.monthly_costs = costs

    async def async_save_and_recompute(self) -> None:
        """Save the store immediately and recompute. Spec: STO-01, ARC-02."""
        async with self.write_lock:
            await self.store.async_save(self.data)
        await self.async_recompute()

    async def _async_write_states(
        self, changes: Mapping[str, Mapping[str, Mapping[str, StateChange]]]
    ) -> None:
        """Write the deadline-state fields this recomputation changed.

        `changes` is by service, contract ID and key. They are applied to the
        record as it is now, which a writer may have changed meanwhile: a
        deleted contract or service is skipped, and only the changed fields
        of a state are set, so a writer's change of the same state keeps its
        other fields. The record is written in the store format, as the
        write path does.

        Spec: ARC-12.
        """
        if not changes:
            return
        async with self.write_lock:
            records: dict[str, ServiceRecord] = self.data.setdefault(SERVICES, {})
            for service_id, contracts in changes.items():
                record = records.get(service_id)
                info = self.services.get(service_id)
                if record is None or info is None:
                    continue
                try:
                    current = service_model(info, deepcopy(record))
                except DataError:
                    continue
                for contract_id, keys in contracts.items():
                    contract = current.contract(contract_id)
                    if contract is None:
                        continue
                    for key, (old, new) in keys.items():
                        _apply_state_change(contract.deadline_states, key, old, new)
                record.update(current.record_dict())
            await self.store.async_save(self.data)

    async def async_reconcile(self) -> None:
        """Match the store with the current service subentries. Spec: STO-04."""
        async with self.write_lock:
            added, removed = reconcile_services(
                self.data, service_subentries(self.entry)
            )
            if not added and not removed:
                return
            await self.store.async_save(self.data)
        for service_id, record in removed.items():
            # Unknown if the subentry was removed while the hub was not loaded.
            service = self.services.get(service_id)
            await self._async_remove_deadlines(record, service, service_id=service_id)
            await self._async_clear_statistic(service_id)

    # --- Models and deadlines ---------------------------------------------------------

    def _build_models(self) -> None:
        """Read every service from its subentry and store record."""
        records: Mapping[str, ServiceRecord] = self.data.get(SERVICES, {})
        models: dict[str, Service] = {}
        self.unreadable = {}
        for service_id, info in self.services.items():
            try:
                # A copy: the models must share nothing with `data`, which
                # writers change while this recomputation awaits (ARC-12).
                models[service_id] = service_model(
                    info, deepcopy(records.get(service_id))
                )
            except DataError as err:
                # Codes and field paths only (SEC-03).
                _LOGGER.warning(
                    "Service %s has malformed stored data and is skipped: %s",
                    service_id,
                    err,
                )
                self.unreadable[service_id] = type(err).__name__
        self.models = models

    async def async_kind_labels(self) -> dict[str, str]:
        """Deadline kind labels in the system language. Spec: DLN-02."""
        return await self._async_option_labels("deadline_kind")

    async def async_decision_labels(self) -> dict[str, str]:
        """Decision labels in the system language, by "<decision>" or, where a
        kind has its own word, "<kind>_<decision>". Spec: IFC-27."""
        return {
            **await self._async_option_labels("decision"),
            **await self._async_option_labels("deadline_decision"),
        }

    async def _async_option_labels(self, selector: str) -> dict[str, str]:
        """The option labels of a selector in the system language."""
        translations = await async_get_translations(
            self.hass, self.hass.config.language, "selector", {DOMAIN}
        )
        prefix = f"component.{DOMAIN}.selector.{selector}.options."
        return {
            key.removeprefix(prefix): text
            for key, text in translations.items()
            if key.startswith(prefix)
        }

    async def async_calendar_texts(self, kinds: Mapping[str, str]) -> CalendarTexts:
        """The texts of the calendar events in the system language. Spec: IFC-22."""
        language = self.hass.config.language
        selector = await async_get_translations(
            self.hass, language, "selector", {DOMAIN}
        )
        common = await async_get_translations(self.hass, language, "common", {DOMAIN})
        decisions = f"component.{DOMAIN}.selector.decision.options."
        texts = f"component.{DOMAIN}.common."
        return CalendarTexts(
            kinds=kinds,
            decisions={
                key.removeprefix(decisions): text
                for key, text in selector.items()
                if key.startswith(decisions)
            },
            labels={
                key: common[texts + key] for key in LABELS if texts + key in common
            },
        )

    async def _async_remove_deadlines(
        self,
        record: ServiceRecord,
        service: ServiceInfo | None,
        *,
        service_id: str | None = None,
    ) -> None:
        """`removed` events of a deleted service.

        `record` is the deleted store record with the deadline states of its
        contracts; `service` is the subentry snapshot, if this runtime had it.
        Without it the records have no service name. Events wait for the start.

        Spec: STO-04, DLN-04.
        """
        if service_id is None and service is not None:
            service_id = service.service_id
        if service_id is None:
            return
        info = service or ServiceInfo(
            service_id,
            "",
            "",
            {CONF_SERVICE_ID: service_id, "category": CATEGORY_OTHER},
        )
        records: dict[str, DeadlineRecord] = {
            key: value
            for key, value in self.events.fired.items()
            if value.get("service_id") == service_id
        }
        try:
            model = service_model(info, record)
        except DataError:
            model = None
        if model is not None:
            labels = await self.async_kind_labels()
            today = self.today()
            for contract in model.contracts:
                for key, state in contract.deadline_states.items():
                    if state.first_listed is not None and key not in records:
                        records[key] = gone_record(
                            model, key, labels, today, self.deadline_defaults
                        )
        self.events.removed(records)

    # --- Statistics (ENE-02 to ENE-06) ------------------------------------------------

    async def _async_update_statistics(self) -> None:
        """Write or rewrite the fixed-cost statistics. Spec: ENE-04, ENE-05."""
        try:
            await self.fixed_costs.async_update()
        except Exception as err:
            # A statistics fault must not stop deadlines and entities; the
            # error class only (SEC-03).
            _LOGGER.error(
                "Updating the fixed-cost statistics failed: %s", type(err).__name__
            )

    async def _async_clear_statistic(self, service_id: str) -> None:
        """Clear the statistics of a removed service. Spec: ENE-06, ENE-10."""
        self.fixed_costs.forget(service_id)
        await fixed_costs.async_clear_statistic(self.hass, service_id)
        self.consumption_costs.forget(service_id)
        await consumption_costs.async_clear_statistic(self.hass, service_id)

    @callback
    def costs_invalidated(self, service_id: str, since: date | None = None) -> None:
        """The meter days of a service from `since` on (all without) were
        read again: the cost overview computes those years anew.

        Spec: IFC-19.
        """
        self.costs_cache.drop(service_id, since)

    async def _async_update_consumption_costs(self) -> None:
        """Write or rewrite the consumption cost statistics. Spec: ENE-08."""
        try:
            await self.consumption_costs.async_update()
        except Exception as err:
            # As for the fixed-cost statistics: the error class only (SEC-06).
            _LOGGER.error(
                "Updating the consumption cost statistics failed: %s",
                type(err).__name__,
            )

    async def _async_hourly(self, now: datetime) -> None:
        """Pick up late meter rows. Spec: ENE-08."""
        try:
            await self.consumption_costs.async_hourly()
        except Exception as err:
            _LOGGER.error(
                "Updating the consumption cost statistics failed: %s",
                type(err).__name__,
            )

    # --- Start, tick and configuration changes ----------------------------------------

    @callback
    def async_start(self) -> None:
        """Start the daily tick, the hourly job and the events.

        `async_stop` ends them.
        """
        self._async_track_tick()
        self._unsub_hourly = async_track_time_change(
            self.hass, self._async_hourly, minute=15, second=0
        )
        self._unsub_config = self.hass.bus.async_listen(
            EVENT_CORE_CONFIG_UPDATE, self._async_core_config_updated
        )
        self._unsub_started = async_at_started(self.hass, self._async_started)

    @callback
    def async_stop(self) -> None:
        """Stop the daily tick and the hourly job."""
        self.consumption_costs.stop()
        if self._unsub_hourly:
            self._unsub_hourly()
            self._unsub_hourly = None
        if self._unsub_tick:
            self._unsub_tick()
            self._unsub_tick = None
        if self._unsub_config:
            self._unsub_config()
            self._unsub_config = None
        if self._unsub_started:
            self._unsub_started()
            self._unsub_started = None

    async def _async_started(self, hass: HomeAssistant) -> None:
        """Home Assistant has started: fire the events from now on. Spec: DLN-06."""
        self._unsub_started = None
        if self._unsub_tick is None:
            return  # unloaded meanwhile
        self.events.start()
        await self.async_recompute()

    @callback
    def _async_track_tick(self) -> None:
        """Track 00:00:00 local time. Spec: ARC-06."""
        self._unsub_tick = async_track_time_change(
            self.hass, self._async_daily_tick, hour=0, minute=0, second=0
        )

    async def _async_daily_tick(self, now: datetime) -> None:
        """A new day has begun."""
        await self.async_recompute()

    async def _async_core_config_updated(self, event: Event) -> None:
        """React to a new time zone, language or currency."""
        if self._unsub_tick is None or not any(
            name in event.data for name in _CONFIG_FIELDS
        ):
            return
        if "time_zone" in event.data:
            # The pending tick was scheduled for midnight of the old time zone.
            self._unsub_tick()
            self._async_track_tick()
            # Rows start at local midnight: rewrite them all (ENE-05). Hours
            # are priced by their local date: rewrite them all too (ENE-08).
            await async_clear_all_statistics(self.hass)
            # Days are local dates: the cost overview's years change too.
            self.costs_cache.drop()
        await self.async_recompute()


# A deadline state before and after a recomputation, as stored mappings; None
# where the state did not exist.
type StateChange = tuple[dict[str, Any] | None, dict[str, Any] | None]


def _states(service: Service) -> dict[str, dict[str, dict[str, Any]]]:
    """The deadline states of a service as stored, by contract ID and key."""
    return {
        contract.contract_id: {
            key: state.to_dict() for key, state in contract.deadline_states.items()
        }
        for contract in service.contracts
    }


def _state_changes(
    old: Mapping[str, Mapping[str, dict[str, Any]]],
    new: Mapping[str, Mapping[str, dict[str, Any]]],
) -> dict[str, dict[str, StateChange]]:
    """The states that differ, by contract ID and key."""
    result: dict[str, dict[str, StateChange]] = {}
    for contract_id in old.keys() | new.keys():
        before = old.get(contract_id, {})
        after = new.get(contract_id, {})
        for key in before.keys() | after.keys():
            if before.get(key) != after.get(key):
                result.setdefault(contract_id, {})[key] = (
                    before.get(key),
                    after.get(key),
                )
    return result


def _apply_state_change(
    states: dict[str, DeadlineState],
    key: str,
    old: dict[str, Any] | None,
    new: dict[str, Any] | None,
) -> None:
    """Set the fields of one state that changed from `old` to `new`."""
    if new is None:
        states.pop(key, None)
        return
    current = states.get(key)
    merged = current.to_dict() if current is not None else {}
    old = old or {}
    for name in old.keys() | new.keys():
        if old.get(name) == new.get(name):
            continue
        if name in new:
            merged[name] = new[name]
        else:
            merged.pop(name, None)
    states[key] = DeadlineState.from_dict(merged)


def _balance_job(
    service: Service,
    inputs: BillingInputs,
    hours: list[MeterHour] | None,
    day: date,
    settings: WarningSettings | None,
) -> Balance:
    """Price the meter hours and compute the balance, in the executor."""
    meter_days = (
        None if hours is None else daily_totals(price_meter_hours(service, hours))
    )
    return expected_balance(
        service,
        inputs.start,
        inputs.end,
        inputs.instalments,
        inputs.interval_months,
        meter_days,
        day,
        settings,
    )


async def async_clear_all_statistics(hass: HomeAssistant) -> None:
    """Clear all statistics of the integration.

    Runs after the unload when the hub is removed, so it needs no runtime.

    Spec: STO-04, ENE-05.
    """
    await fixed_costs.async_clear_all_statistics(hass)


async def async_meter_changed(
    hass: HomeAssistant, runtime: HouseholdRuntime | None, service_id: str
) -> None:
    """The meter binding of a service changes.

    Its consumption cost statistic is cleared, so that it is written in full
    from the new meter or stays cleared. `runtime` is None
    while the hub is not loaded.

    Spec: B-21, ENE-08, ENE-10.
    """
    if runtime is not None:
        runtime.consumption_costs.forget(service_id)
    await consumption_costs.async_clear_statistic(hass, service_id)
