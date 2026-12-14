"""Service subentry flows: create (CFG-02) and reconfigure (CFG-03 to CFG-05).

Create asks for the master data only (F-18): name, category and, for gas,
`gas_unit`. Reconfigure is a menu: rename the service, and add, edit or
delete tax periods, conversion periods (gas in m³), contracts, price periods,
price notices, bonuses and advance payments of a contract (CFG-06, CFG-07),
and bind or clear a meter (CFG-06).
Every change is validated on the whole service (DAT-12) and shown
in a confirmation step with the deadlines it adds, changes and removes, then
written through the one write path `api.writes` (ARC-12). A rename or
a meter changes the subentry and ends the flow with `async_update_and_abort`;
the hub's update listener reloads it.
"""

from __future__ import annotations

import copy
from collections.abc import Callable, Mapping
from dataclasses import dataclass, field
from decimal import Decimal
from typing import TYPE_CHECKING, Any

import probatio
from homeassistant.config_entries import (
    ConfigEntryState,
    ConfigSubentryFlow,
    SubentryFlowResult,
)
from homeassistant.helpers.selector import StatisticSelector

from .api.writes import async_write_service
from .const import CONF_SERVICE_ID
from .core.billing import is_advance_active
from .core.categories import UNIT_KWH, meter_unit, policy
from .core.constants import (
    ADVANCE_INTERVALS,
    BASIS_PER_MONTH,
    BASIS_PER_UNIT,
    CATEGORIES,
    CATEGORY_GAS,
    COMPONENT_KINDS,
    DEADLINE_KINDS,
    DEFAULT_ADVANCE_INTERVAL,
    DEFAULT_BILLING_MONTHS,
    DEFAULT_PRESET,
    FIXED_BASES,
    GAS_UNIT_M3,
    GAS_UNITS,
    GUARANTEE_TYPES,
    KIND_OTHER_FIXED,
    KIND_UNIT_PRICE,
    NOTICE_KINDS,
    PRESET_NONE,
    PRESETS,
    RENEWALS,
    SERVICES,
    TAX_PREFILL_DE,
    UNIT_MONTHS,
)
from .core.deadlines.evaluation import evaluate_service
from .core.errors import (
    ERR_INVALID_VALUE,
    ERR_NO_TAX_PERIOD,
    ERR_REQUIRED,
    EntryError,
    Problem,
    ValidationError,
)
from .core.model.entities import (
    Advance,
    Bonus,
    Component,
    Contract,
    ConversionPeriod,
    PriceNotice,
    PricePeriod,
    Service,
    TaxPeriod,
)
from .core.model.keys import new_id, next_contract_key
from .core.model.validation import check_service
from .core.money import entered_decimal, gross_of, gross_to_net, show, show_decimal
from .core.pricing import tax_rate_on
from .flow_forms import (
    BASE,
    NONE_TEXT,
    Labels,
    amount,
    boolean,
    bullet_list,
    choice,
    component_line,
    day,
    deadline_changes,
    drop_none,
    duration_from,
    duration_values,
    form_errors,
    iso,
    labelled,
    lead_days,
    opt_date,
    opt_int,
    opt_text,
    req_date,
    text,
    unit_choice,
    whole,
)
from .infra.recorder.meter import (
    CONF_METER,
    async_first_meter_day,
    async_meter_problem,
)
from .infra.runtime.runtime import async_meter_changed

if TYPE_CHECKING:
    from .infra.runtime.runtime import HouseholdRuntime

# A change applied to a service and the store content (for the contract key);
# returns the path of the changed item, or None for a deletion.
type Apply = Callable[[Service, dict[str, Any]], str | None]

CONTRACT_FIELDS = (
    "supplier",
    "tariff",
    "start",
    "end",
    "renewal",
    "minimum_term",
    "first_term_end",
    "notice_period",
    "notice_period_unit",
    "renewal_months",
    "renewal_notice",
    "renewal_notice_unit",
    "billing_first_end",
    "billing_months",
    "source_ref",
)
CONTRACT_MORE_FIELDS = (
    "guarantee_type",
    "guarantee_until",
    "special_preset",
    "special_window",
    "special_window_unit",
    *(f"lead_{kind}" for kind in DEADLINE_KINDS),
)
PERIOD_FIELDS = ("valid_from", "valid_to", "source_ref")
COMPONENT_FIELDS = ("kind", "amount", "basis", "taxed", "amounts_include_tax", "label")
NOTICE_FIELDS = (
    "received",
    "effective",
    "kind",
    "special_cancellation",
    "period_id",
    "source_ref",
)
BONUS_FIELDS = ("label", "amount", "expected", "received", "source_ref")
ADVANCE_FIELDS = ("valid_from", "amount", "interval_months", "in_arrears", "source_ref")
SPECIAL_DEFAULT = "default"
SPECIAL_YES = "yes"
SPECIAL_NO = "no"


@dataclass(slots=True)
class Pending:
    """A change waiting for confirmation."""

    apply: Apply
    details: list[str] = field(default_factory=list)


class ServiceSubentryFlow(ConfigSubentryFlow):
    """Create and reconfigure a service (a subentry of type `service`)."""

    def __init__(self) -> None:
        """Start without a chosen item."""
        self._name: str | None = None
        self._category: str | None = None
        self._pending: Pending | None = None
        self._labels: Labels | None = None
        # Item being edited: tax or conversion `valid_from`, or an ID.
        self._target: str | None = None
        self._contract_id: str | None = None
        self._contract_values: dict[str, Any] = {}
        self._new_id: str = new_id()
        self._period: PricePeriod | None = None
        self._component: int | None = None
        self._meter: str | None = None

    # --- Create (CFG-02) --------------------------------------------------------------

    async def async_step_user(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Name and category of a new service."""
        errors: dict[str, str] = {}
        if user_input is not None:
            name = opt_text(user_input, "name") or ""
            category = user_input["category"]
            problems = _master_problems(name, category, None)
            errors = form_errors(
                [p for p in problems if p.field != "gas_unit"],
                None,
                ("name", "category"),
            )
            if not errors:
                self._name, self._category = name, category
                if category == CATEGORY_GAS:
                    return await self.async_step_gas_unit()
                return self._create(None)
        schema = probatio.Schema(
            {
                probatio.Required("name"): text(),
                probatio.Required("category"): choice(CATEGORIES, "category"),
            }
        )
        return self.async_show_form(
            step_id="user",
            data_schema=self.add_suggested_values_to_schema(schema, user_input),
            errors=errors,
        )

    async def async_step_gas_unit(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """What the gas meter counts: kWh or m³."""
        if user_input is not None and "gas_unit" in user_input:
            return self._create(user_input["gas_unit"])
        schema = probatio.Schema(
            {
                probatio.Required("gas_unit"): labelled(
                    (unit, unit) for unit in GAS_UNITS
                )
            }
        )
        return self.async_show_form(step_id="gas_unit", data_schema=schema)

    def _create(self, gas_unit: str | None) -> SubentryFlowResult:
        """Create the subentry with the master data only (DAT-02, F-18)."""
        assert self._name is not None and self._category is not None
        service_id = new_id()
        data: dict[str, Any] = {
            CONF_SERVICE_ID: service_id,
            "name": self._name,
            "category": self._category,
        }
        if gas_unit is not None:
            data["gas_unit"] = gas_unit
        return self.async_create_entry(
            title=self._name, data=data, unique_id=service_id
        )

    # --- Reconfigure menu (CFG-03) ----------------------------------------------------

    async def async_step_reconfigure(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """The menu of a service."""
        if self._runtime() is None:
            return self.async_abort(reason="hub_not_loaded")
        service = self._current()
        options = ["rename", "tax_periods"]
        if service.category == CATEGORY_GAS and service.gas_unit == GAS_UNIT_M3:
            options.append("conversion_periods")
        options.append("contracts")
        if service.contracts:
            options += ["price_periods", "notices", "bonuses", "advances"]
        if policy(service.category).meter:
            options.append("meter")
        options.append("finish")
        return self.async_show_menu(
            step_id="reconfigure",
            menu_options=options,
            description_placeholders={"service": service.name},
        )

    async def async_step_finish(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Leave the menu; every confirmed change is already saved."""
        return self.async_abort(reason="finished")

    async def async_step_rename(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Rename the service: the subentry title and its `name`."""
        subentry = self._get_reconfigure_subentry()
        errors: dict[str, str] = {}
        if user_input is not None:
            name = opt_text(user_input, "name") or ""
            data = subentry.data
            problems = _master_problems(name, data["category"], data.get("gas_unit"))
            errors = form_errors(problems, None, ("name",))
            if not errors:
                return self.async_update_and_abort(
                    self._get_entry(),
                    subentry,
                    title=name,
                    data_updates={"name": name},
                )
        schema = probatio.Schema({probatio.Required("name"): text()})
        return self.async_show_form(
            step_id="rename",
            data_schema=self.add_suggested_values_to_schema(
                schema, user_input or {"name": subentry.title}
            ),
            errors=errors,
        )

    # --- Meter (DAT-13, CFG-06) -------------------------------------------------------

    async def async_step_meter(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Choose the meter statistic, or no meter."""
        subentry = self._get_reconfigure_subentry()
        unit = meter_unit(subentry.data["category"], subentry.data.get("gas_unit"))
        if unit is None:
            return self.async_abort(reason="finished")
        errors: dict[str, str] = {}
        if user_input is not None:
            if user_input.get("no_meter"):
                return await self._save_meter(None)
            statistic_id = str(user_input.get(CONF_METER) or "").strip()
            problem = (
                await async_meter_problem(self.hass, statistic_id, unit[0])
                if statistic_id
                else ERR_REQUIRED
            )
            if problem is None:
                self._meter = statistic_id
                return await self.async_step_meter_confirm()
            errors[CONF_METER] = problem
        schema = probatio.Schema(
            {
                probatio.Optional(CONF_METER): StatisticSelector(),
                probatio.Optional("no_meter", default=False): boolean(),
            }
        )
        current = subentry.data.get(CONF_METER)
        suggested = user_input or ({CONF_METER: current} if current else {})
        return self.async_show_form(
            step_id="meter",
            data_schema=self.add_suggested_values_to_schema(schema, suggested),
            errors=errors,
            description_placeholders={"service": subentry.title, "unit": unit[1]},
        )

    async def async_step_meter_confirm(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Show the first date with meter data; confirm the binding."""
        assert self._meter is not None
        if user_input is not None:
            return await self._save_meter(self._meter)
        first = await async_first_meter_day(self.hass, self._meter)
        return self.async_show_form(
            step_id="meter_confirm",
            data_schema=probatio.Schema({}),
            description_placeholders={
                "first": NONE_TEXT if first is None else first.isoformat()
            },
        )

    async def _save_meter(self, statistic_id: str | None) -> SubentryFlowResult:
        """Store the meter in the subentry; the hub reloads (DAT-13).

        A change clears the consumption cost statistic, so that it is written
        in full from the new meter (ENE-08) or stays cleared (ENE-10).
        """
        subentry = self._get_reconfigure_subentry()
        data = {k: v for k, v in subentry.data.items() if k != CONF_METER}
        if statistic_id is not None:
            data[CONF_METER] = statistic_id
        if data == dict(subentry.data):
            return self.async_abort(reason="finished")
        await async_meter_changed(
            self.hass, self._runtime(), subentry.data[CONF_SERVICE_ID]
        )
        return self.async_update_and_abort(self._get_entry(), subentry, data=data)

    # --- Tax periods (DAT-04) ---------------------------------------------------------

    async def async_step_tax_periods(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Add, edit or delete a tax period."""
        service = self._current()
        return self._collection_menu(
            "tax_periods", "tax_period", bool(service.tax_periods)
        )

    async def async_step_tax_period_add(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """A new tax period; the first one is pre-filled (DAT-03)."""
        self._target = None
        return await self.async_step_tax_period()

    async def async_step_tax_period_edit(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Choose the tax period to edit."""
        if user_input is not None:
            self._target = user_input["item"]
            return await self.async_step_tax_period()
        return self._select("tax_period_edit", self._tax_options())

    async def async_step_tax_period_delete(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Choose the tax period to delete."""
        if user_input is not None:
            target = user_input["item"]

            def apply(service: Service, data: dict[str, Any]) -> str | None:
                service.tax_periods = [
                    p for p in service.tax_periods if p.valid_from.isoformat() != target
                ]
                return None

            return await self._propose(Pending(apply))
        return self._select("tax_period_delete", self._tax_options())

    def _tax_options(self) -> list[tuple[str, str]]:
        periods = sorted(self._current().tax_periods, key=lambda p: p.valid_from)
        return [
            (
                p.valid_from.isoformat(),
                f"{p.valid_from.isoformat()}: {show_decimal(p.rate)} %",
            )
            for p in periods
        ]

    async def async_step_tax_period(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Valid-from date and rate of a tax period."""
        service = self._current()
        target = self._target
        errors: dict[str, str] = {}
        if user_input is not None:
            try:
                values = {
                    "valid_from": req_date(user_input, "valid_from"),
                    "rate": entered_decimal(user_input["rate"], "rate"),
                    "source_ref": opt_text(user_input, "source_ref"),
                }
            except EntryError as err:
                errors = {err.field: err.code}
            else:

                def apply(service: Service, data: dict[str, Any]) -> str | None:
                    period = TaxPeriod(**values)
                    for index, old in enumerate(service.tax_periods):
                        if old.valid_from.isoformat() == target:
                            period.extra = old.extra
                            service.tax_periods[index] = period
                            return f"tax_periods[{index}]"
                    service.tax_periods.append(period)
                    return f"tax_periods[{len(service.tax_periods) - 1}]"

                errors = self._check(apply, ("valid_from", "rate", "source_ref"))
                if not errors:
                    return await self._propose(Pending(apply))
        suggested: dict[str, Any] = {}
        old = next(
            (p for p in service.tax_periods if p.valid_from.isoformat() == target),
            None,
        )
        if old is not None:
            suggested = {
                "valid_from": iso(old.valid_from),
                "rate": float(old.rate),
                "source_ref": old.source_ref,
            }
        elif not service.tax_periods and self.hass.config.country == "DE":
            suggested = {"rate": float(TAX_PREFILL_DE[service.category])}
        schema = probatio.Schema(
            {
                probatio.Required("valid_from"): day(),
                probatio.Required("rate"): amount(),
                probatio.Optional("source_ref"): text(),
            }
        )
        return self.async_show_form(
            step_id="tax_period",
            data_schema=self.add_suggested_values_to_schema(
                schema, user_input or drop_none(suggested)
            ),
            errors=errors,
        )

    # --- Conversion periods (DAT-05) --------------------------------------------------

    async def async_step_conversion_periods(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Add, edit or delete a conversion period (gas in m³)."""
        service = self._current()
        return self._collection_menu(
            "conversion_periods", "conversion_period", bool(service.conversion_periods)
        )

    async def async_step_conversion_period_add(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """A new conversion period."""
        self._target = None
        return await self.async_step_conversion_period()

    async def async_step_conversion_period_edit(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Choose the conversion period to edit."""
        if user_input is not None:
            self._target = user_input["item"]
            return await self.async_step_conversion_period()
        return self._select("conversion_period_edit", self._conversion_options())

    async def async_step_conversion_period_delete(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Choose the conversion period to delete."""
        if user_input is not None:
            target = user_input["item"]

            def apply(service: Service, data: dict[str, Any]) -> str | None:
                service.conversion_periods = [
                    p
                    for p in service.conversion_periods
                    if p.valid_from.isoformat() != target
                ]
                return None

            return await self._propose(Pending(apply))
        return self._select("conversion_period_delete", self._conversion_options())

    def _conversion_options(self) -> list[tuple[str, str]]:
        periods = sorted(self._current().conversion_periods, key=lambda p: p.valid_from)
        return [
            (
                p.valid_from.isoformat(),
                f"{p.valid_from.isoformat()}: "
                f"{show_decimal(p.calorific_value)} × {show_decimal(p.z_number)}",
            )
            for p in periods
        ]

    async def async_step_conversion_period(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Valid-from date, calorific value and z-number."""
        service = self._current()
        target = self._target
        fields = ("valid_from", "calorific_value", "z_number", "source_ref")
        errors: dict[str, str] = {}
        if user_input is not None:
            try:
                values = {
                    "valid_from": req_date(user_input, "valid_from"),
                    "calorific_value": entered_decimal(
                        user_input["calorific_value"], "calorific_value"
                    ),
                    "z_number": entered_decimal(user_input["z_number"], "z_number"),
                    "source_ref": opt_text(user_input, "source_ref"),
                }
            except EntryError as err:
                errors = {err.field: err.code}
            else:

                def apply(service: Service, data: dict[str, Any]) -> str | None:
                    period = ConversionPeriod(**values)
                    for index, old in enumerate(service.conversion_periods):
                        if old.valid_from.isoformat() == target:
                            period.extra = old.extra
                            service.conversion_periods[index] = period
                            return f"conversion_periods[{index}]"
                    service.conversion_periods.append(period)
                    return f"conversion_periods[{len(service.conversion_periods) - 1}]"

                errors = self._check(apply, fields)
                if not errors:
                    return await self._propose(Pending(apply))
        suggested: dict[str, Any] = {}
        old = next(
            (
                p
                for p in service.conversion_periods
                if p.valid_from.isoformat() == target
            ),
            None,
        )
        if old is not None:
            suggested = {
                "valid_from": iso(old.valid_from),
                "calorific_value": float(old.calorific_value),
                "z_number": float(old.z_number),
                "source_ref": old.source_ref,
            }
        schema = probatio.Schema(
            {
                probatio.Required("valid_from"): day(),
                probatio.Required("calorific_value"): amount(),
                probatio.Required("z_number"): amount(),
                probatio.Optional("source_ref"): text(),
            }
        )
        return self.async_show_form(
            step_id="conversion_period",
            data_schema=self.add_suggested_values_to_schema(
                schema, user_input or drop_none(suggested)
            ),
            errors=errors,
        )

    # --- Contracts (DAT-06, DAT-07) ---------------------------------------------------

    async def async_step_contracts(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Add, edit or delete a contract."""
        return self._collection_menu(
            "contracts", "contract", bool(self._current().contracts)
        )

    async def async_step_contract_add(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """A new contract."""
        self._target = None
        self._new_id = new_id()
        self._contract_values = {}
        return await self.async_step_contract()

    async def async_step_contract_edit(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Choose the contract to edit."""
        if user_input is not None:
            self._target = user_input["item"]
            contract = self._current().contract(self._target)
            if contract is None:
                return self.async_abort(reason="item_gone")
            self._contract_values = _contract_values(contract)
            return await self.async_step_contract()
        return self._select("contract_edit", await self._contract_options())

    async def async_step_contract_delete(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Choose the contract to delete, with its periods and notices."""
        if user_input is not None:
            target = user_input["item"]

            def apply(service: Service, data: dict[str, Any]) -> str | None:
                service.contracts = [
                    c for c in service.contracts if c.contract_id != target
                ]
                return None

            return await self._propose(Pending(apply))
        return self._select("contract_delete", await self._contract_options())

    async def async_step_contract(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Supplier, dates, term and renewal of a contract."""
        errors: dict[str, str] = {}
        if user_input is not None:
            kept = {
                k: v
                for k, v in self._contract_values.items()
                if k not in CONTRACT_FIELDS
            }
            values = {**kept, **user_input}
            try:
                apply = self._contract_apply(values)
            except EntryError as err:
                errors = {err.field: err.code}
            else:
                self._contract_values = values
                errors = self._check(apply, CONTRACT_FIELDS, only_fields=True)
                if not errors:
                    return await self.async_step_contract_more()
        return self._show_contract(user_input, errors)

    async def async_step_contract_more(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Price guarantee, special cancellation and lead days of a contract."""
        errors: dict[str, str] = {}
        if user_input is not None:
            values = {
                **{
                    k: v
                    for k, v in self._contract_values.items()
                    if k not in CONTRACT_MORE_FIELDS
                },
                **user_input,
            }
            self._contract_values = values
            try:
                apply = self._contract_apply(values)
            except EntryError as err:
                errors = {err.field: err.code}
            else:
                errors = self._check(apply, CONTRACT_FIELDS + CONTRACT_MORE_FIELDS)
                if any(key in CONTRACT_FIELDS for key in errors):
                    return self._show_contract(
                        None, {k: v for k, v in errors.items() if k in CONTRACT_FIELDS}
                    )
                if not errors:
                    return await self._propose(
                        Pending(apply, await self._inactive_details(apply))
                    )
        category = self._current().category
        labels = await self._get_labels()
        preset = DEFAULT_PRESET.get(category, PRESET_NONE)
        schema = probatio.Schema(
            {
                probatio.Optional("guarantee_type"): choice(
                    GUARANTEE_TYPES, "guarantee_type"
                ),
                probatio.Optional("guarantee_until"): day(),
                probatio.Optional("special_preset"): choice(PRESETS, "special_preset"),
                probatio.Optional("special_window"): whole(1, 1200),
                probatio.Optional("special_window_unit", default=UNIT_MONTHS): (
                    unit_choice()
                ),
                **{
                    probatio.Optional(f"lead_{kind}"): lead_days()
                    for kind in DEADLINE_KINDS
                },
            }
        )
        return self.async_show_form(
            step_id="contract_more",
            data_schema=self.add_suggested_values_to_schema(
                schema, user_input or self._contract_values
            ),
            errors=errors,
            description_placeholders={
                "default_preset": labels.get("special_preset", preset)
            },
        )

    def _show_contract(
        self, user_input: dict[str, Any] | None, errors: dict[str, str]
    ) -> SubentryFlowResult:
        """The first contract step."""
        return self.async_show_form(
            step_id="contract",
            data_schema=self.add_suggested_values_to_schema(
                _contract_schema(), user_input or self._contract_values
            ),
            errors=errors,
        )

    def _contract_apply(self, values: Mapping[str, Any]) -> Apply:
        """The change of a contract from the values of both steps."""
        supplier = opt_text(values, "supplier") or ""
        fields: dict[str, Any] = {
            "supplier": supplier,
            "tariff": opt_text(values, "tariff"),
            "start": req_date(values, "start"),
            "end": opt_date(values, "end"),
            "renewal": values.get("renewal"),
            "minimum_term": opt_int(values, "minimum_term"),
            "first_term_end": opt_date(values, "first_term_end"),
            "notice_period": duration_from(values, "notice_period"),
            "renewal_months": opt_int(values, "renewal_months"),
            "renewal_notice": duration_from(values, "renewal_notice"),
            "source_ref": opt_text(values, "source_ref"),
            "guarantee_type": values.get("guarantee_type") or None,
            "guarantee_until": opt_date(values, "guarantee_until"),
            "special_preset": values.get("special_preset") or None,
            "special_window": duration_from(values, "special_window"),
            "billing_first_end": opt_date(values, "billing_first_end"),
            "billing_months": opt_int(values, "billing_months")
            or DEFAULT_BILLING_MONTHS,
            "lead_days": {
                kind: int(values[f"lead_{kind}"])
                for kind in DEADLINE_KINDS
                if values.get(f"lead_{kind}") is not None
            },
        }
        target = self._target
        contract_id = self._new_id

        def apply(service: Service, data: dict[str, Any]) -> str | None:
            for index, contract in enumerate(service.contracts):
                if contract.contract_id == target:
                    for name, value in fields.items():
                        setattr(contract, name, copy.deepcopy(value))
                    return f"contracts[{index}]"
            contract = Contract(
                contract_id=contract_id,
                contract_key=next_contract_key(data, service.category),
                supplier=supplier,
                start=fields["start"],
                renewal=fields["renewal"],
            )
            for name, value in fields.items():
                setattr(contract, name, copy.deepcopy(value))
            service.contracts.append(contract)
            return f"contracts[{len(service.contracts) - 1}]"

        return apply

    async def _inactive_details(self, apply: Apply) -> list[str]:
        """Price periods and advance payments that are inactive after the
        change (DAT-08, DAT-15)."""
        service, _, path = self._attempt(apply)
        if path is None:
            return []
        contract = _item(service, path)
        assert isinstance(contract, Contract)
        labels = await self._get_labels()
        last = contract.last_day
        inactive = labels.get("flow_label", "inactive")
        return [
            f"{_period_label(period)}: {inactive}"
            for period in sorted(contract.price_periods, key=lambda p: p.valid_from)
            if last is not None and period.valid_from > last
        ] + [
            f"{_advance_label(advance, labels)}: {inactive}"
            for advance in sorted(contract.advances, key=lambda a: a.valid_from)
            if not is_advance_active(contract, advance)
        ]

    async def _contract_options(self) -> list[tuple[str, str]]:
        return [
            (contract.contract_id, _contract_label(contract))
            for contract in self._current().sorted_contracts()
        ]

    # --- Choosing the contract of price periods and notices ---------------------------

    async def async_step_price_periods(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Choose the contract whose price periods to change."""
        return await self._choose_contract(
            "price_periods", user_input, self.async_step_price_period_menu
        )

    async def async_step_notices(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Choose the contract whose price notices to change."""
        return await self._choose_contract(
            "notices", user_input, self.async_step_notice_menu
        )

    async def async_step_bonuses(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Choose the contract whose bonuses to change."""
        return await self._choose_contract(
            "bonuses", user_input, self.async_step_bonus_menu
        )

    async def async_step_advances(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Choose the contract whose advance payments to change."""
        return await self._choose_contract(
            "advances", user_input, self.async_step_advance_menu
        )

    async def _choose_contract(
        self,
        step_id: str,
        user_input: dict[str, Any] | None,
        then: Callable[[], Any],
    ) -> SubentryFlowResult:
        options = await self._contract_options()
        if user_input is not None:
            self._contract_id = user_input["contract"]
            return await then()
        if len(options) == 1:
            self._contract_id = options[0][0]
            return await then()
        schema = probatio.Schema({probatio.Required("contract"): labelled(options)})
        return self.async_show_form(step_id=step_id, data_schema=schema)

    def _chosen_contract(self) -> Contract | None:
        assert self._contract_id is not None
        return self._current().contract(self._contract_id)

    # --- Price periods (DAT-08, DAT-09, CFG-04) ---------------------------------------

    async def async_step_price_period_menu(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Add, edit or delete a price period of the chosen contract."""
        contract = self._chosen_contract()
        if contract is None:
            return self.async_abort(reason="item_gone")
        return self._collection_menu(
            "price_period_menu",
            "price_period",
            bool(contract.price_periods),
            {"contract": _contract_label(contract)},
        )

    async def async_step_price_period_add(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """A new price period."""
        self._period = None
        return await self.async_step_price_period()

    async def async_step_price_period_edit(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Choose the price period to edit."""
        contract = self._chosen_contract()
        if contract is None:
            return self.async_abort(reason="item_gone")
        if user_input is not None:
            period = contract.period(user_input["item"])
            if period is None:
                return self.async_abort(reason="item_gone")
            self._period = copy.deepcopy(period)
            return await self.async_step_price_period()
        return self._select("price_period_edit", await self._period_options(contract))

    async def async_step_price_period_delete(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Choose the price period to delete."""
        contract = self._chosen_contract()
        if contract is None:
            return self.async_abort(reason="item_gone")
        if user_input is not None:
            target = user_input["item"]
            contract_id = contract.contract_id

            def apply(service: Service, data: dict[str, Any]) -> str | None:
                chosen = service.contract(contract_id)
                if chosen is not None:
                    chosen.price_periods = [
                        p for p in chosen.price_periods if p.period_id != target
                    ]
                return None

            return await self._propose(Pending(apply))
        return self._select("price_period_delete", await self._period_options(contract))

    async def _period_options(self, contract: Contract) -> list[tuple[str, str]]:
        labels = await self._get_labels()
        inactive = labels.get("flow_label", "inactive")
        last = contract.last_day
        options = []
        for period in sorted(contract.price_periods, key=lambda p: p.valid_from):
            label = _period_label(period)
            if last is not None and period.valid_from > last:
                label = f"{label} ({inactive})"
            options.append((period.period_id, label))
        return options

    async def async_step_price_period(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Dates of a price period; its components follow."""
        errors: dict[str, str] = {}
        if user_input is not None:
            try:
                valid_from = req_date(user_input, "valid_from")
                valid_to = opt_date(user_input, "valid_to")
            except EntryError as err:
                errors = {err.field: err.code}
            else:
                period = self._period or PricePeriod(
                    period_id=new_id(), valid_from=valid_from
                )
                period.valid_from = valid_from
                period.valid_to = valid_to
                period.source_ref = opt_text(user_input, "source_ref")
                errors = self._check(
                    self._period_apply(period), PERIOD_FIELDS, only_fields=True
                )
                if not errors:
                    self._period = period
                    return await self.async_step_components()
        return self._show_period(user_input, errors)

    def _show_period(
        self, user_input: dict[str, Any] | None, errors: dict[str, str]
    ) -> SubentryFlowResult:
        period = self._period
        suggested = (
            {}
            if period is None
            else drop_none(
                {
                    "valid_from": iso(period.valid_from),
                    "valid_to": iso(period.valid_to),
                    "source_ref": period.source_ref,
                }
            )
        )
        schema = probatio.Schema(
            {
                probatio.Required("valid_from"): day(),
                probatio.Optional("valid_to"): day(),
                probatio.Optional("source_ref"): text(),
            }
        )
        return self.async_show_form(
            step_id="price_period",
            data_schema=self.add_suggested_values_to_schema(
                schema, user_input or suggested
            ),
            errors=errors,
        )

    def _period_apply(self, period: PricePeriod) -> Apply:
        """Put a copy of the working period into the chosen contract."""
        contract_id = self._contract_id
        work = copy.deepcopy(period)

        def apply(service: Service, data: dict[str, Any]) -> str | None:
            contract = service.contract(contract_id or "")
            if contract is None:
                raise _Gone
            ci = service.contracts.index(contract)
            item = copy.deepcopy(work)
            for index, old in enumerate(contract.price_periods):
                if old.period_id == item.period_id:
                    contract.price_periods[index] = item
                    return f"contracts[{ci}].price_periods[{index}]"
            contract.price_periods.append(item)
            return f"contracts[{ci}].price_periods[{len(contract.price_periods) - 1}]"

        return apply

    async def async_step_components(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """The components of the working price period."""
        assert self._period is not None
        options = ["component_add"]
        if self._period.components:
            options += ["component_edit", "component_delete"]
        options.append("price_period_save")
        return self.async_show_menu(
            step_id="components",
            menu_options=options,
            description_placeholders={
                "period": _period_label(self._period),
                "components": bullet_list(await self._component_lines(self._period)),
            },
        )

    async def _component_lines(self, period: PricePeriod) -> list[str]:
        labels = await self._get_labels()
        service = self._current()
        rate = _rate_for(service, period)
        unit = _unit_text(service)
        return [component_line(labels, rate, c, unit) for c in period.components]

    async def async_step_component_add(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """A new component."""
        self._component = None
        return await self.async_step_component()

    async def async_step_component_edit(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Choose the component to edit."""
        if user_input is not None:
            self._component = int(user_input["item"])
            return await self.async_step_component()
        return self._select("component_edit", await self._component_options())

    async def async_step_component_delete(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Choose the component to remove from the working period."""
        assert self._period is not None
        if user_input is not None:
            del self._period.components[int(user_input["item"])]
            return await self.async_step_components()
        return self._select("component_delete", await self._component_options())

    async def _component_options(self) -> list[tuple[str, str]]:
        assert self._period is not None
        lines = await self._component_lines(self._period)
        return [(str(index), line) for index, line in enumerate(lines)]

    async def async_step_component(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Kind, amount and basis of a component (DAT-09, CFG-04)."""
        assert self._period is not None
        period = self._period
        service = self._current()
        rate = _rate_for(service, period)
        old = None if self._component is None else period.components[self._component]
        suggested = _component_values(old, rate)
        errors: dict[str, str] = {}
        if user_input is not None:
            try:
                component = _component_from(user_input, old, suggested, rate)
            except EntryError as err:
                errors = {err.field: err.code}
            else:
                work = copy.deepcopy(period)
                if self._component is None:
                    work.components.append(component)
                    index = len(work.components) - 1
                else:
                    index = self._component
                    work.components[index] = component
                apply = self._period_apply(work)
                _, problems, path = self._attempt(apply)
                assert path is not None
                errors = form_errors(
                    problems,
                    f"{path}.components[{index}]",
                    COMPONENT_FIELDS,
                    only_fields=True,
                )
                if not errors:
                    self._period = work
                    return await self.async_step_components()
        kinds = [
            kind
            for kind in COMPONENT_KINDS
            if kind != KIND_UNIT_PRICE or service.has_unit_prices
        ]
        schema = probatio.Schema(
            {
                probatio.Required("kind"): choice(kinds, "component_kind"),
                probatio.Required("amount"): amount(),
                probatio.Required("basis", default=BASIS_PER_MONTH): choice(
                    FIXED_BASES, "basis"
                ),
                probatio.Required("taxed", default=True): boolean(),
                probatio.Required("amounts_include_tax", default=True): boolean(),
                probatio.Optional("label"): text(),
            }
        )
        return self.async_show_form(
            step_id="component",
            data_schema=self.add_suggested_values_to_schema(
                schema, user_input or suggested
            ),
            errors=errors,
            description_placeholders={
                "rate": "–" if rate is None else f"{show_decimal(rate)} %",
                "valid_from": period.valid_from.isoformat(),
            },
        )

    async def async_step_price_period_save(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Validate the working period as a whole and confirm it."""
        assert self._period is not None
        apply = self._period_apply(self._period)
        _, problems, path = self._attempt(apply)
        if problems:
            return self._show_period(None, form_errors(problems, path, PERIOD_FIELDS))
        details = await self._component_lines(self._period)
        return await self._propose(Pending(apply, details))

    # --- Price notices (DAT-10) -------------------------------------------------------

    async def async_step_notice_menu(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Add, edit or delete a price notice of the chosen contract."""
        contract = self._chosen_contract()
        if contract is None:
            return self.async_abort(reason="item_gone")
        return self._collection_menu(
            "notice_menu",
            "notice",
            bool(contract.notices),
            {"contract": _contract_label(contract)},
        )

    async def async_step_notice_add(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """A new price notice."""
        self._target = None
        self._new_id = new_id()
        return await self.async_step_notice()

    async def async_step_notice_edit(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Choose the price notice to edit."""
        contract = self._chosen_contract()
        if contract is None:
            return self.async_abort(reason="item_gone")
        if user_input is not None:
            self._target = user_input["item"]
            return await self.async_step_notice()
        return self._select("notice_edit", await self._notice_options(contract))

    async def async_step_notice_delete(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Choose the price notice to delete."""
        contract = self._chosen_contract()
        if contract is None:
            return self.async_abort(reason="item_gone")
        if user_input is not None:
            target = user_input["item"]
            contract_id = contract.contract_id

            def apply(service: Service, data: dict[str, Any]) -> str | None:
                chosen = service.contract(contract_id)
                if chosen is not None:
                    chosen.notices = [
                        n for n in chosen.notices if n.notice_id != target
                    ]
                return None

            return await self._propose(Pending(apply))
        return self._select("notice_delete", await self._notice_options(contract))

    async def _notice_options(self, contract: Contract) -> list[tuple[str, str]]:
        labels = await self._get_labels()
        notices = sorted(contract.notices, key=lambda n: (n.effective, n.received))
        return [
            (
                notice.notice_id,
                f"{notice.effective.isoformat()} "
                f"{labels.get('notice_kind', notice.kind)} "
                f"({labels.get('flow_label', 'received')} "
                f"{notice.received.isoformat()})",
            )
            for notice in notices
        ]

    async def async_step_notice(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Dates, kind and special cancellation of a price notice."""
        contract = self._chosen_contract()
        if contract is None:
            return self.async_abort(reason="item_gone")
        target = self._target
        old = None if target is None else contract.notice(target)
        errors: dict[str, str] = {}
        if user_input is not None:
            try:
                values = {
                    "received": req_date(user_input, "received"),
                    "effective": req_date(user_input, "effective"),
                    "kind": user_input["kind"],
                    "special_cancellation": {
                        SPECIAL_YES: True,
                        SPECIAL_NO: False,
                    }.get(user_input.get("special_cancellation", SPECIAL_DEFAULT)),
                    "period_id": user_input.get("period_id") or None,
                    "source_ref": opt_text(user_input, "source_ref"),
                }
            except EntryError as err:
                errors = {err.field: err.code}
            else:
                apply = self._notice_apply(values)
                errors = self._check(apply, NOTICE_FIELDS)
                if not errors:
                    return await self._propose(Pending(apply))
        suggested: dict[str, Any] = {}
        if old is not None:
            suggested = drop_none(
                {
                    "received": iso(old.received),
                    "effective": iso(old.effective),
                    "kind": old.kind,
                    "special_cancellation": {True: SPECIAL_YES, False: SPECIAL_NO}.get(
                        old.special_cancellation, SPECIAL_DEFAULT
                    ),
                    "period_id": old.period_id,
                    "source_ref": old.source_ref,
                }
            )
        periods = await self._period_options(contract)
        fields: dict[Any, Any] = {
            probatio.Required("received"): day(),
            probatio.Required("effective"): day(),
            probatio.Required("kind"): choice(NOTICE_KINDS, "notice_kind"),
            probatio.Required("special_cancellation", default=SPECIAL_DEFAULT): choice(
                (SPECIAL_DEFAULT, SPECIAL_YES, SPECIAL_NO), "special_cancellation"
            ),
        }
        if periods:
            fields[probatio.Optional("period_id")] = labelled(periods)
        fields[probatio.Optional("source_ref")] = text()
        return self.async_show_form(
            step_id="notice",
            data_schema=self.add_suggested_values_to_schema(
                probatio.Schema(fields), user_input or suggested
            ),
            errors=errors,
        )

    def _notice_apply(self, values: Mapping[str, Any]) -> Apply:
        contract_id = self._contract_id
        target = self._target
        notice_id = self._new_id

        def apply(service: Service, data: dict[str, Any]) -> str | None:
            contract = service.contract(contract_id or "")
            if contract is None:
                raise _Gone
            ci = service.contracts.index(contract)
            for index, notice in enumerate(contract.notices):
                if notice.notice_id == target:
                    for name, value in values.items():
                        setattr(notice, name, value)
                    return f"contracts[{ci}].notices[{index}]"
            contract.notices.append(PriceNotice(notice_id=notice_id, **values))
            return f"contracts[{ci}].notices[{len(contract.notices) - 1}]"

        return apply

    # --- Bonuses (DAT-14, CFG-06) -----------------------------------------------------

    async def async_step_bonus_menu(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Add, edit or delete a bonus of the chosen contract."""
        contract = self._chosen_contract()
        if contract is None:
            return self.async_abort(reason="item_gone")
        return self._collection_menu(
            "bonus_menu",
            "bonus",
            bool(contract.bonuses),
            {"contract": _contract_label(contract)},
        )

    async def async_step_bonus_add(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """A new bonus."""
        self._target = None
        self._new_id = new_id()
        return await self.async_step_bonus()

    async def async_step_bonus_edit(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Choose the bonus to edit."""
        contract = self._chosen_contract()
        if contract is None:
            return self.async_abort(reason="item_gone")
        if user_input is not None:
            self._target = user_input["item"]
            return await self.async_step_bonus()
        return self._select("bonus_edit", await self._bonus_options(contract))

    async def async_step_bonus_delete(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Choose the bonus to delete; its bonus check goes with it."""
        contract = self._chosen_contract()
        if contract is None:
            return self.async_abort(reason="item_gone")
        if user_input is not None:
            target = user_input["item"]
            contract_id = contract.contract_id

            def apply(service: Service, data: dict[str, Any]) -> str | None:
                chosen = service.contract(contract_id)
                if chosen is not None:
                    chosen.bonuses = [b for b in chosen.bonuses if b.bonus_id != target]
                return None

            return await self._propose(Pending(apply))
        return self._select("bonus_delete", await self._bonus_options(contract))

    async def _bonus_options(self, contract: Contract) -> list[tuple[str, str]]:
        """ "<expected> <label>: <amount>", with the date received if set."""
        labels = await self._get_labels()
        bonuses = sorted(contract.bonuses, key=lambda b: (b.expected, b.label))
        options = []
        for bonus in bonuses:
            line = f"{bonus.expected.isoformat()} {bonus.label}: "
            line += show_decimal(bonus.amount)
            if bonus.received is not None:
                received = labels.get("flow_label", "received")
                line += f" ({received} {bonus.received.isoformat()})"
            options.append((bonus.bonus_id, line))
        return options

    async def async_step_bonus(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Label, amount as paid, expected and received date of a bonus."""
        contract = self._chosen_contract()
        if contract is None:
            return self.async_abort(reason="item_gone")
        target = self._target
        old = None if target is None else contract.bonus(target)
        errors: dict[str, str] = {}
        if user_input is not None:
            try:
                # As paid: no tax conversion (CFG-06).
                values = {
                    "label": opt_text(user_input, "label") or "",
                    "amount": entered_decimal(user_input["amount"], "amount"),
                    "expected": req_date(user_input, "expected"),
                    "received": opt_date(user_input, "received"),
                    "source_ref": opt_text(user_input, "source_ref"),
                }
            except EntryError as err:
                errors = {err.field: err.code}
            else:
                apply = self._bonus_apply(values)
                errors = self._check(apply, BONUS_FIELDS)
                if not errors:
                    return await self._propose(Pending(apply))
        suggested: dict[str, Any] = {}
        if old is not None:
            suggested = drop_none(
                {
                    "label": old.label,
                    "amount": float(old.amount),
                    "expected": iso(old.expected),
                    "received": iso(old.received),
                    "source_ref": old.source_ref,
                }
            )
        schema = probatio.Schema(
            {
                probatio.Required("label"): text(),
                probatio.Required("amount"): amount(),
                probatio.Required("expected"): day(),
                probatio.Optional("received"): day(),
                probatio.Optional("source_ref"): text(),
            }
        )
        return self.async_show_form(
            step_id="bonus",
            data_schema=self.add_suggested_values_to_schema(
                schema, user_input or suggested
            ),
            errors=errors,
            description_placeholders={"contract": _contract_label(contract)},
        )

    def _bonus_apply(self, values: Mapping[str, Any]) -> Apply:
        contract_id = self._contract_id
        target = self._target
        bonus_id = self._new_id

        def apply(service: Service, data: dict[str, Any]) -> str | None:
            contract = service.contract(contract_id or "")
            if contract is None:
                raise _Gone
            ci = service.contracts.index(contract)
            for index, bonus in enumerate(contract.bonuses):
                if bonus.bonus_id == target:
                    for name, value in values.items():
                        setattr(bonus, name, value)
                    return f"contracts[{ci}].bonuses[{index}]"
            if target is not None:
                raise _Gone
            contract.bonuses.append(Bonus(bonus_id=bonus_id, **values))
            return f"contracts[{ci}].bonuses[{len(contract.bonuses) - 1}]"

        return apply

    # --- Advance payments (DAT-15, CFG-07) --------------------------------------------

    async def async_step_advance_menu(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Add, edit or delete an advance payment of the chosen contract."""
        contract = self._chosen_contract()
        if contract is None:
            return self.async_abort(reason="item_gone")
        return self._collection_menu(
            "advance_menu",
            "advance",
            bool(contract.advances),
            {"contract": _contract_label(contract)},
        )

    async def async_step_advance_add(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """A new advance payment entry."""
        self._target = None
        self._new_id = new_id()
        return await self.async_step_advance()

    async def async_step_advance_edit(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Choose the advance payment entry to edit."""
        contract = self._chosen_contract()
        if contract is None:
            return self.async_abort(reason="item_gone")
        if user_input is not None:
            self._target = user_input["item"]
            return await self.async_step_advance()
        return self._select("advance_edit", await self._advance_options(contract))

    async def async_step_advance_delete(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Choose the advance payment entry to delete."""
        contract = self._chosen_contract()
        if contract is None:
            return self.async_abort(reason="item_gone")
        if user_input is not None:
            target = user_input["item"]
            contract_id = contract.contract_id

            def apply(service: Service, data: dict[str, Any]) -> str | None:
                chosen = service.contract(contract_id)
                if chosen is not None:
                    chosen.advances = [
                        a for a in chosen.advances if a.advance_id != target
                    ]
                return None

            return await self._propose(Pending(apply))
        return self._select("advance_delete", await self._advance_options(contract))

    async def _advance_options(self, contract: Contract) -> list[tuple[str, str]]:
        """ "<valid_from>: <amount> (<interval>)", ordered by date; an entry
        after the contract end is marked inactive."""
        labels = await self._get_labels()
        inactive = labels.get("flow_label", "inactive")
        options = []
        for advance in sorted(contract.advances, key=lambda a: a.valid_from):
            line = _advance_label(advance, labels)
            if not is_advance_active(contract, advance):
                line = f"{line} ({inactive})"
            options.append((advance.advance_id, line))
        return options

    async def async_step_advance(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """First instalment, gross amount and interval of an advance payment,
        and whether it is collected in arrears [F-36]."""
        contract = self._chosen_contract()
        if contract is None:
            return self.async_abort(reason="item_gone")
        target = self._target
        old = None if target is None else contract.advance(target)
        errors: dict[str, str] = {}
        if user_input is not None:
            try:
                # Gross as paid: no tax conversion (DAT-15).
                values = {
                    "valid_from": req_date(user_input, "valid_from"),
                    "amount": entered_decimal(user_input["amount"], "amount"),
                    "interval_months": int(
                        user_input.get("interval_months") or DEFAULT_ADVANCE_INTERVAL
                    ),
                    "in_arrears": bool(user_input.get("in_arrears", False)),
                    "source_ref": opt_text(user_input, "source_ref"),
                }
            except EntryError as err:
                errors = {err.field: err.code}
            else:
                apply = self._advance_apply(values)
                errors = self._check(apply, ADVANCE_FIELDS)
                if not errors:
                    return await self._propose(Pending(apply))
        suggested: dict[str, Any] = {}
        if old is not None:
            suggested = drop_none(
                {
                    "valid_from": iso(old.valid_from),
                    "amount": float(old.amount),
                    "interval_months": str(old.interval_months),
                    "in_arrears": old.in_arrears,
                    "source_ref": old.source_ref,
                }
            )
        schema = probatio.Schema(
            {
                probatio.Required("valid_from"): day(),
                probatio.Required("amount"): amount(),
                probatio.Required(
                    "interval_months", default=str(DEFAULT_ADVANCE_INTERVAL)
                ): choice((str(n) for n in ADVANCE_INTERVALS), "advance_interval"),
                probatio.Optional("in_arrears", default=False): boolean(),
                probatio.Optional("source_ref"): text(),
            }
        )
        return self.async_show_form(
            step_id="advance",
            data_schema=self.add_suggested_values_to_schema(
                schema, user_input or suggested
            ),
            errors=errors,
            description_placeholders={"contract": _contract_label(contract)},
        )

    def _advance_apply(self, values: Mapping[str, Any]) -> Apply:
        contract_id = self._contract_id
        target = self._target
        advance_id = self._new_id

        def apply(service: Service, data: dict[str, Any]) -> str | None:
            contract = service.contract(contract_id or "")
            if contract is None:
                raise _Gone
            ci = service.contracts.index(contract)
            for index, advance in enumerate(contract.advances):
                if advance.advance_id == target:
                    for name, value in values.items():
                        setattr(advance, name, value)
                    return f"contracts[{ci}].advances[{index}]"
            if target is not None:
                raise _Gone
            contract.advances.append(Advance(advance_id=advance_id, **values))
            return f"contracts[{ci}].advances[{len(contract.advances) - 1}]"

        return apply

    # --- Confirmation and writing -----------------------------------------------------

    async def _propose(self, pending: Pending) -> SubentryFlowResult:
        """Show the confirmation of a change."""
        self._pending = pending
        return await self.async_step_confirm()

    async def async_step_confirm(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Show the deadlines a change adds, changes and removes; save it."""
        pending = self._pending
        if pending is None:
            return await self.async_step_reconfigure()
        runtime = self._runtime()
        if runtime is None:
            return self.async_abort(reason="hub_not_loaded")
        try:
            before = self._current()
            after, problems, _ = self._attempt(pending.apply)
        except _Gone:
            return self.async_abort(reason="item_gone")
        errors: dict[str, str] = {}
        if problems:
            errors = form_errors(problems, None, (), only_fields=False)
        elif user_input is not None:
            try:
                await self._write(pending.apply)
            except _Gone:
                return self.async_abort(reason="item_gone")
            except ValidationError as err:
                # Changed elsewhere since the check above.
                errors = form_errors(err.problems, None, (), only_fields=False)
            else:
                self._pending = None
                return await self.async_step_reconfigure()
        today = runtime.today()
        lead = runtime.deadline_defaults
        changes = deadline_changes(
            await self._get_labels(),
            evaluate_service(before, today, lead).listed,
            evaluate_service(after, today, lead).listed,
        )
        return self.async_show_form(
            step_id="confirm",
            data_schema=probatio.Schema({}),
            errors=errors,
            description_placeholders={
                "details": bullet_list(pending.details),
                "added": bullet_list(changes.added),
                "changed": bullet_list(changes.changed),
                "removed": bullet_list(changes.removed),
            },
        )

    async def _write(self, apply: Apply) -> None:
        """Apply the change through the write path (ARC-12, STO-01).

        The change is applied again to the record as it is under the write
        lock, so the contract key is allocated only now. Raises `_Gone` and
        `ValidationError`; nothing is stored then.
        """
        runtime = self._runtime()
        assert runtime is not None

        def change(service: Service, data: dict[str, Any]) -> tuple[Service, None]:
            apply(service, data)
            return service, None

        await async_write_service(runtime, self._service_id(), change)

    # --- Helpers ----------------------------------------------------------------------

    def _runtime(self) -> HouseholdRuntime | None:
        """The runtime of the loaded hub, or None."""
        entry = self._get_entry()
        if entry.state is not ConfigEntryState.LOADED:
            return None
        return entry.runtime_data

    def _service_id(self) -> str:
        """The ID of the service being reconfigured."""
        return self._get_reconfigure_subentry().data[CONF_SERVICE_ID]

    def _current(self) -> Service:
        """The service as stored now: subentry data and store record."""
        subentry = self._get_reconfigure_subentry()
        runtime = self._runtime()
        record = None
        if runtime is not None:
            record = runtime.data.get(SERVICES, {}).get(subentry.data[CONF_SERVICE_ID])
        return Service.from_parts(subentry.data, copy.deepcopy(record))

    def _attempt(self, apply: Apply) -> tuple[Service, list[Problem], str | None]:
        """Apply a change to a copy and validate the whole service (DAT-12)."""
        runtime = self._runtime()
        data = copy.deepcopy(runtime.data) if runtime is not None else {}
        service = self._current()
        path = apply(service, data)
        return service, check_service(service), path

    def _check(
        self, apply: Apply, fields: tuple[str, ...], *, only_fields: bool = False
    ) -> dict[str, str]:
        """Form errors of a change; empty if the service stays valid."""
        try:
            _, problems, path = self._attempt(apply)
        except _Gone:
            return {BASE: "item_gone"}
        return form_errors(problems, path, fields, only_fields=only_fields)

    async def _get_labels(self) -> Labels:
        if self._labels is None:
            self._labels = await Labels.async_load(self.hass)
        return self._labels

    def _collection_menu(
        self,
        step_id: str,
        item: str,
        has_items: bool,
        placeholders: Mapping[str, str] | None = None,
    ) -> SubentryFlowResult:
        """Menu with add, edit and delete of a collection, and back."""
        options = [f"{item}_add"]
        if has_items:
            options += [f"{item}_edit", f"{item}_delete"]
        options.append("reconfigure")
        return self.async_show_menu(
            step_id=step_id,
            menu_options=options,
            description_placeholders=dict(placeholders or {}),
        )

    def _select(
        self, step_id: str, options: list[tuple[str, str]]
    ) -> SubentryFlowResult:
        """Form choosing one item of a collection."""
        if not options:
            return self.async_abort(reason="item_gone")
        schema = probatio.Schema({probatio.Required("item"): labelled(options)})
        return self.async_show_form(step_id=step_id, data_schema=schema)


class _Gone(Exception):
    """The edited item no longer exists in the store."""


# --- Module helpers -------------------------------------------------------------------


def _master_problems(name: str, category: str, gas_unit: str | None) -> list[Problem]:
    """Problems of the master data (DAT-02)."""
    service = Service(service_id="new", name=name, category=category, gas_unit=gas_unit)
    return [p for p in check_service(service) if "[" not in p.path]


def _item(service: Service, path: str) -> Any:
    """The item at a problem path such as `contracts[1]`."""
    current: Any = service
    for part in path.split("."):
        name, _, index = part.partition("[")
        current = getattr(current, name)
        if index:
            current = current[int(index.rstrip("]"))]
    return current


def _contract_label(contract: Contract) -> str:
    """ "<key>: <supplier tariff>, <start> – <last day>" (CFG-03)."""
    last = contract.last_day
    span = f"{contract.start.isoformat()} – {last.isoformat() if last else '…'}"
    return f"{contract.contract_key}: {contract.label}, {span}"


def _advance_label(advance: Advance, labels: Labels) -> str:
    """ "<valid_from>: <amount> (<interval>)" of an advance payment entry,
    "(<interval>, in arrears)" for an entry collected in arrears [F-36]."""
    interval = labels.get("advance_interval", str(advance.interval_months))
    if advance.in_arrears:
        interval = f"{interval}, {labels.get('flow_label', 'in_arrears')}"
    return (
        f"{advance.valid_from.isoformat()}: {show_decimal(advance.amount)} ({interval})"
    )


def _period_label(period: PricePeriod) -> str:
    """ "<valid_from> – <valid_to>" of a price period."""
    to = period.valid_to.isoformat() if period.valid_to else "…"
    return f"{period.valid_from.isoformat()} – {to}"


def _contract_schema() -> probatio.Schema:
    """Supplier, dates, term and renewal (first contract step)."""
    return probatio.Schema(
        {
            probatio.Required("supplier"): text(),
            probatio.Optional("tariff"): text(),
            probatio.Required("start"): day(),
            probatio.Optional("end"): day(),
            probatio.Required("renewal"): choice(RENEWALS, "renewal"),
            probatio.Optional("minimum_term"): whole(1, 1200),
            probatio.Optional("first_term_end"): day(),
            probatio.Optional("notice_period"): whole(0, 1200),
            probatio.Optional("notice_period_unit", default=UNIT_MONTHS): unit_choice(),
            probatio.Optional("renewal_months"): whole(1, 1200),
            probatio.Optional("renewal_notice"): whole(0, 1200),
            probatio.Optional(
                "renewal_notice_unit", default=UNIT_MONTHS
            ): unit_choice(),
            probatio.Optional("billing_first_end"): day(),
            probatio.Optional("billing_months", default=DEFAULT_BILLING_MONTHS): whole(
                1, 12
            ),
            probatio.Optional("source_ref"): text(),
        }
    )


def _contract_values(contract: Contract) -> dict[str, Any]:
    """Form values of both contract steps."""
    values: dict[str, Any] = {
        "supplier": contract.supplier,
        "tariff": contract.tariff,
        "start": iso(contract.start),
        "end": iso(contract.end),
        "renewal": contract.renewal,
        "minimum_term": contract.minimum_term,
        "first_term_end": iso(contract.first_term_end),
        "renewal_months": contract.renewal_months,
        "billing_first_end": iso(contract.billing_first_end),
        "billing_months": contract.billing_months,
        "source_ref": contract.source_ref,
        "guarantee_type": contract.guarantee_type,
        "guarantee_until": iso(contract.guarantee_until),
        "special_preset": contract.special_preset,
        **duration_values("notice_period", contract.notice_period),
        **duration_values("renewal_notice", contract.renewal_notice),
        **duration_values("special_window", contract.special_window),
        **{f"lead_{kind}": days for kind, days in contract.lead_days.items()},
    }
    return drop_none(values)


def _rate_for(service: Service, period: PricePeriod) -> Decimal | None:
    """Tax rate on the first day of the period (CFG-04)."""
    return tax_rate_on(service, period.valid_from)


def _unit_text(service: Service) -> str:
    """Unit of a unit price as entered: per kWh, per m³ for water."""
    return f"/{policy(service.category).unit or UNIT_KWH}"


def _component_values(old: Component | None, rate: Any) -> dict[str, Any]:
    """Suggested form values: the gross amount when taxed and a rate exists."""
    if old is None:
        return {}
    values: dict[str, Any] = {
        "kind": old.kind,
        "basis": old.basis if old.basis != BASIS_PER_UNIT else BASIS_PER_MONTH,
        "taxed": old.taxed,
    }
    if old.label:
        values["label"] = old.label
    shown = None
    if old.taxed and rate is not None:
        try:
            shown = show(gross_of(old.net, True, rate))
        except ArithmeticError:
            # A stored amount beyond what can be shown (B-03): offer the net.
            shown = None
    if shown is not None:
        values["amount"] = float(shown)
        values["amounts_include_tax"] = True
    else:
        values["amount"] = float(old.net)
        values["amounts_include_tax"] = False
    return values


def _component_from(
    values: Mapping[str, Any],
    old: Component | None,
    suggested: Mapping[str, Any],
    rate: Any,
) -> Component:
    """A component from the form (CFG-04).

    A gross entry of a taxed component is converted to net with the rate on
    the period's first day. An unchanged amount of an edited component keeps
    the stored net, so editing other fields never shifts it by rounding.
    """
    kind = values["kind"]
    taxed = bool(values.get("taxed", True))
    include_tax = bool(values.get("amounts_include_tax", True))
    entered = entered_decimal(values["amount"], "amount")
    basis = BASIS_PER_UNIT if kind == KIND_UNIT_PRICE else values.get("basis")
    if not basis:
        raise EntryError("basis", ERR_REQUIRED)
    label = opt_text(values, "label") if kind == KIND_OTHER_FIXED else None
    unchanged = (
        old is not None
        and old.taxed == taxed
        and suggested.get("amount") == values["amount"]
        and suggested.get("amounts_include_tax") == include_tax
    )
    if unchanged:
        assert old is not None
        net = old.net
    elif taxed and include_tax:
        if rate is None:
            raise EntryError("amount", ERR_NO_TAX_PERIOD)
        try:
            net = gross_to_net(entered, rate)
        except ArithmeticError:
            raise EntryError("amount", ERR_INVALID_VALUE) from None
    else:
        net = entered
    component = Component(kind=kind, net=net, basis=basis, taxed=taxed, label=label)
    if old is not None:
        component.extra = old.extra
    return component
