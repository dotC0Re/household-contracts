"""Service subentry flows: create and reconfigure (CFG-02, CFG-03, CFG-06).

Create asks for the master data (name, category and, for gas, `gas_unit`),
then for the tax rate: the tax periods are copied from a service of the
same category, else of the same tax group, else pre-filled per category
(F-102). They are written to the store before the subentry is created, so
the hub's reload finds them. Contracts, prices and everything else are
entered in the panel. Reconfigure is a menu with "Rename" and "Meter" only
(REM-03); both change the subentry and end the flow with
`async_update_and_abort`, and the hub's update listener reloads it.

Spec: CFG-02, CFG-03, CFG-06, DAT-03, F-18, F-89.
"""

from __future__ import annotations

import copy
from collections.abc import Iterable
from dataclasses import dataclass
from datetime import date
from decimal import Decimal
from typing import TYPE_CHECKING, Any, Final

import probatio
from homeassistant.config_entries import (
    ConfigEntryState,
    ConfigSubentryFlow,
    SubentryFlowResult,
)
from homeassistant.helpers.selector import StatisticSelector
from homeassistant.helpers.translation import async_get_translations

from ..const import CONF_SERVICE_ID, DOMAIN
from ..core.categories import meter_unit, policy
from ..core.constants import (
    CATEGORIES,
    CATEGORY_ELECTRICITY,
    CATEGORY_GAS,
    CATEGORY_HEAT,
    CATEGORY_INTERNET,
    CATEGORY_MOBILE,
    GAS_UNITS,
    SERVICES,
    TAX_PREFILL_DE,
)
from ..core.errors import ERR_REQUIRED, EntryError, Problem
from ..core.model.entities import Service, TaxPeriod
from ..core.model.keys import new_id
from ..core.model.validation import check_service
from ..core.money import entered_decimal, show_decimal
from ..core.pricing import latest
from ..infra.recorder.meter import (
    CONF_METER,
    async_first_meter_day,
    async_meter_problem,
)
from ..infra.runtime.runtime import async_meter_changed
from .forms import (
    NONE_TEXT,
    amount,
    boolean,
    choice,
    form_errors,
    labelled,
    opt_text,
    text,
)

if TYPE_CHECKING:
    from ..infra.runtime.runtime import HouseholdRuntime

# Categories with the same statutory tax rate (F-102); a category not listed
# copies only from its own category.
TAX_GROUPS: Final = (
    frozenset({CATEGORY_ELECTRICITY, CATEGORY_INTERNET, CATEGORY_MOBILE}),
    frozenset({CATEGORY_GAS, CATEGORY_HEAT}),
)
# The first day of the pre-filled tax period (DAT-03).
TAX_PREFILL_FROM: Final = date(2000, 1, 1)
# Where the panel is (ARC-07); the step texts link to it.
PANEL_PATH: Final = "/household-contracts"


@dataclass(frozen=True, slots=True)
class TaxProposal:
    """The tax periods a new service gets, and the service they come from.

    `source` is the name of the service copied from, None for the pre-fill.
    """

    periods: tuple[TaxPeriod, ...]
    source: str | None


def tax_group(category: str) -> frozenset[str]:
    """The categories `category` copies tax periods from. Spec: CFG-02."""
    return next((g for g in TAX_GROUPS if category in g), frozenset({category}))


def tax_proposal(
    category: str, services: Iterable[Service], country: str | None
) -> TaxProposal:
    """The tax periods of a new service of `category`.

    In this order: copied from a service of the same category, else from a
    service of the same tax group, else one period from 2000-01-01 with the
    category's pre-fill (country DE; elsewhere 0 %). Among several
    candidates the first by category order, name and ID is taken [D-173].

    Spec: CFG-02, F-99, F-102, DAT-03.
    """
    group = tax_group(category)
    candidates = sorted(
        (s for s in services if s.category in group and s.tax_periods),
        key=lambda s: (
            s.category != category,
            CATEGORIES.index(s.category),
            s.name.casefold(),
            s.service_id,
        ),
    )
    if candidates:
        source = candidates[0]
        periods = sorted(source.tax_periods, key=lambda p: p.valid_from)
        return TaxProposal(
            tuple(TaxPeriod(p.valid_from, p.rate) for p in periods), source.name
        )
    rate = Decimal(TAX_PREFILL_DE[category]) if country == "DE" else Decimal(0)
    return TaxProposal((TaxPeriod(TAX_PREFILL_FROM, rate),), None)


def with_rate_today(
    periods: Iterable[TaxPeriod], rate: Decimal, today: date
) -> list[TaxPeriod]:
    """The periods with today's rate set to `rate` [D-174].

    The period in force today takes the rate; earlier and later periods
    stay. Without one in force today, a period from 2000-01-01 is added.
    """
    result = [copy.copy(p) for p in periods]
    current = latest(result, today)
    if current is None:
        result.insert(0, TaxPeriod(TAX_PREFILL_FROM, rate))
    elif current.rate != rate:
        current.rate = rate
    return result


class ServiceSubentryFlow(ConfigSubentryFlow):
    """Create and reconfigure a service (a subentry of type `service`)."""

    def __init__(self) -> None:
        """Start without master data."""
        self._name: str | None = None
        self._category: str | None = None
        self._gas_unit: str | None = None
        self._proposal: TaxProposal | None = None
        self._meter: str | None = None

    # --- Create (CFG-02) --------------------------------------------------------------

    async def async_step_user(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Name and category of a new service."""
        if self._runtime() is None:
            return self.async_abort(reason="hub_not_loaded")
        errors: dict[str, str] = {}
        if user_input is not None:
            name = opt_text(user_input, "name") or ""
            category = user_input["category"]
            problems = _master_problems(name, category, None)
            errors = form_errors(
                [p for p in problems if p.field != "gas_unit"], ("name", "category")
            )
            if not errors:
                self._name, self._category = name, category
                if category == CATEGORY_GAS:
                    return await self.async_step_gas_unit()
                return await self.async_step_tax()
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
            description_placeholders={"panel": PANEL_PATH},
        )

    async def async_step_gas_unit(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """What the gas meter counts: kWh or m³."""
        if user_input is not None and "gas_unit" in user_input:
            self._gas_unit = user_input["gas_unit"]
            return await self.async_step_tax()
        schema = probatio.Schema(
            {
                probatio.Required("gas_unit"): labelled(
                    (unit, unit) for unit in GAS_UNITS
                )
            }
        )
        return self.async_show_form(step_id="gas_unit", data_schema=schema)

    async def async_step_tax(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """The tax rate today, copied or pre-filled; it can be changed.

        Spec: CFG-02, F-102.
        """
        runtime = self._runtime()
        if runtime is None:
            return self.async_abort(reason="hub_not_loaded")
        assert self._category is not None
        today = runtime.today()
        if self._proposal is None:
            self._proposal = tax_proposal(
                self._category, runtime.models.values(), self.hass.config.country
            )
        proposal = self._proposal
        current = latest(proposal.periods, today)
        shown = Decimal(0) if current is None else current.rate
        errors: dict[str, str] = {}
        if user_input is not None:
            try:
                rate = entered_decimal(user_input["rate"], "rate")
            except EntryError as err:
                errors = {"rate": err.code}
            else:
                periods = with_rate_today(proposal.periods, rate, today)
                problems = _tax_problems(periods)
                errors = {"rate": problems[0].code} if problems else {}
                if not errors:
                    return await self._create(runtime, periods)
        schema = probatio.Schema({probatio.Required("rate"): amount()})
        return self.async_show_form(
            step_id="tax",
            data_schema=self.add_suggested_values_to_schema(
                schema, user_input or {"rate": float(shown)}
            ),
            errors=errors,
            description_placeholders={
                "rate": show_decimal(shown),
                "source": await self._source_text(proposal),
                "panel": PANEL_PATH,
            },
        )

    async def _source_text(self, proposal: TaxProposal) -> str:
        """Where the proposed rate comes from, in the system language."""
        translations = await async_get_translations(
            self.hass, self.hass.config.language, "common", {DOMAIN}
        )
        prefix = f"component.{DOMAIN}.common."
        if proposal.source is None:
            return translations.get(f"{prefix}tax_source_default", "")
        text = translations.get(f"{prefix}tax_source_copied", "{service}")
        return text.replace("{service}", proposal.source)

    async def _create(
        self, runtime: HouseholdRuntime, periods: list[TaxPeriod]
    ) -> SubentryFlowResult:
        """Store the tax periods, then create the subentry with the master
        data; the hub's reload keeps the record (STO-04).

        Spec: DAT-02, F-18, F-102.
        """
        assert self._name is not None and self._category is not None
        service_id = new_id()
        async with runtime.write_lock:
            records = runtime.data.setdefault(SERVICES, {})
            records[service_id] = {"tax_periods": [p.to_dict() for p in periods]}
            await runtime.store.async_save(runtime.data)
        data: dict[str, Any] = {
            CONF_SERVICE_ID: service_id,
            "name": self._name,
            "category": self._category,
        }
        if self._gas_unit is not None:
            data["gas_unit"] = self._gas_unit
        return self.async_create_entry(
            title=self._name, data=data, unique_id=service_id
        )

    # --- Reconfigure menu (CFG-03) ----------------------------------------------------

    async def async_step_reconfigure(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """The menu of a service: rename and, for meter categories, the meter."""
        if self._runtime() is None:
            return self.async_abort(reason="hub_not_loaded")
        subentry = self._get_reconfigure_subentry()
        options = ["rename"]
        if policy(subentry.data["category"]).meter:
            options.append("meter")
        return self.async_show_menu(
            step_id="reconfigure",
            menu_options=options,
            description_placeholders={
                "service": subentry.title,
                "panel": PANEL_PATH,
            },
        )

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
            errors = form_errors(problems, ("name",))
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
        """Store the meter in the subentry; the hub reloads.

        A change clears the consumption cost statistic, so that it is written
        in full from the new meter or stays cleared.

        Spec: DAT-13, ENE-08, ENE-10.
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

    # --- Helpers ----------------------------------------------------------------------

    def _runtime(self) -> HouseholdRuntime | None:
        """The runtime of the loaded hub, or None."""
        entry = self._get_entry()
        if entry.state is not ConfigEntryState.LOADED:
            return None
        runtime: HouseholdRuntime = entry.runtime_data
        return runtime


def _master_problems(name: str, category: str, gas_unit: str | None) -> list[Problem]:
    """Problems of the master data. Spec: DAT-02."""
    service = Service(service_id="new", name=name, category=category, gas_unit=gas_unit)
    return [p for p in check_service(service) if "[" not in p.path]


def _tax_problems(periods: list[TaxPeriod]) -> list[Problem]:
    """Problems of the tax periods of a new service. Spec: DAT-04."""
    service = Service(
        service_id="new", name="new", category="other", tax_periods=periods
    )
    return [p for p in check_service(service) if p.path.startswith("tax_periods")]
