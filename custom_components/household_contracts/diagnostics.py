"""Diagnostics of the hub.

Diagnostics are attached to public issues, so they hold only IDs (UUIDs,
`contract_key`s, deadline keys), counts, categories, kinds and states: no
amounts, names, labels, references or dates of the user's contracts. The
period end in the key of a bill or advance check is replaced by a running
number. For a
meter they show whether one is bound, its unit class, the row count and the
time of the last write, never the meter's statistic ID.

Spec: SEC-02, SEC-03, D-13, SEC-07 amended, SEC-06.
"""

from __future__ import annotations

from collections.abc import Mapping
from typing import Any

from homeassistant.core import HomeAssistant
from homeassistant.helpers import issue_registry as ir

from .const import DOMAIN, INTERFACE_VERSION, STORAGE_MINOR_VERSION, STORAGE_VERSION
from .core.billing import is_matched
from .core.constants import STATE_COMPLETED, STATE_OPEN
from .core.deadlines.keys import masked_keys
from .core.model.entities import Contract, DeadlineState, Service
from .infra.runtime.runtime import HouseholdConfigEntry, HouseholdRuntime


def _state(state: DeadlineState) -> dict[str, Any]:
    """A deadline state without its dates."""
    if state.is_completed:
        name = "completed"
    elif state.skipped:
        name = "skipped"
    elif state.first_listed is not None:
        name = "listed"
    else:
        name = "new"
    return {
        "state": name,
        "decision": state.decision,
        "due_fired": state.due_fired is not None,
        "changed_contract": state.changed_contract,
        "set_received": state.set_received,
        # An advance check: whether it is raised, not the day (SEC-11).
        "raised": state.raised is not None,
    }


def _contract(
    contract: Contract, masked: Mapping[str, str] | None = None
) -> dict[str, Any]:
    """The contract part; `masked` maps deadline keys to the keys shown,
    by default numbered among this contract's states."""
    if masked is None:
        masked = masked_keys(contract.deadline_states)
    return {
        "contract_id": contract.contract_id,
        "contract_key": contract.contract_key,
        "renewal": contract.renewal,
        "has_end": contract.end is not None,
        "has_term": contract.minimum_term is not None
        or contract.first_term_end is not None,
        "has_notice_period": contract.notice_period is not None,
        "guarantee_type": contract.guarantee_type,
        "special_preset": contract.special_preset,
        "lead_day_overrides": sorted(contract.lead_days),
        "outcome": contract.outcome,
        "price_periods": len(contract.price_periods),
        "components": sorted(
            component.kind
            for period in contract.price_periods
            for component in period.components
        ),
        "notices": sorted(notice.kind for notice in contract.notices),
        # Counts only: no bonus amount, label or date (SEC-06).
        "bonuses": len(contract.bonuses),
        "bonuses_received": sum(b.received is not None for b in contract.bonuses),
        # A count only: no advance amount, date or reference (SEC-07).
        "advances": len(contract.advances),
        # Counts only: no bill figure, date or reference (SEC-11).
        "bills": len(contract.bills),
        "bills_matched": sum(is_matched(contract, bill) for bill in contract.bills),
        "deadline_states": {
            masked.get(key, key): _state(state)
            for key, state in contract.deadline_states.items()
        },
    }


def _service(service: Service, masked: Mapping[str, str]) -> dict[str, Any]:
    return {
        "service_id": service.service_id,
        "category": service.category,
        "gas_unit": service.gas_unit,
        "tax_periods": len(service.tax_periods),
        "conversion_periods": len(service.conversion_periods),
        "contracts": [_contract(c, masked) for c in service.sorted_contracts()],
    }


def _balance(runtime: HouseholdRuntime, service_id: str) -> dict[str, Any]:
    """Whether a balance is available, its projection method, whether it has
    a range and whether a warning is raised: no amount,
    range, threshold or drift.

    Spec: SEC-07, SEC-11.
    """
    balance = runtime.balances.get(service_id)
    return {
        "balance": {
            "available": balance is not None,
            "projection": None if balance is None else balance.projection.projection,
            "range": balance is not None and balance.uncertainty is not None,
            "warning": balance is not None and balance.warning is not None,
        }
    }


def _meter(runtime: HouseholdRuntime, service_id: str) -> dict[str, Any]:
    """The meter part of a service of a meter category. Spec: SEC-06."""
    status = runtime.consumption_costs.status(service_id)
    return {} if status is None else {"meter": status}


async def async_get_config_entry_diagnostics(
    hass: HomeAssistant, entry: HouseholdConfigEntry
) -> dict[str, Any]:
    """IDs, counts, categories, kinds and states of the household."""
    runtime = entry.runtime_data
    # The period end in bill and advance check keys becomes a running number.
    masked = masked_keys(runtime.deadline_keys())
    issues = [
        issue_id
        for (domain, issue_id), issue in ir.async_get(hass).issues.items()
        if domain == DOMAIN and issue.config_entry_id == entry.entry_id
    ]
    return {
        "interface_version": INTERFACE_VERSION,
        "store_version": f"{STORAGE_VERSION}.{STORAGE_MINOR_VERSION}",
        "lead_days": runtime.lead_days,
        "services": [
            {"service_id": service_id, "loaded": service_id in runtime.models}
            | (
                _service(runtime.models[service_id], masked)
                if service_id in runtime.models
                else {}
            )
            | _meter(runtime, service_id)
            | _balance(runtime, service_id)
            for service_id in sorted(runtime.services)
        ],
        "open_deadlines": [
            {
                "key": masked[record["key"]],
                "kind": record["kind"],
                "due": record["due"],
                "overdue": record["overdue"],
            }
            for record in runtime.deadlines
        ],
        # The calendar's events by state, nothing more (SEC-10).
        "calendar_events": {
            state: sum(event.state == state for event in runtime.calendar_events)
            for state in (STATE_OPEN, STATE_COMPLETED)
        },
        "issues": sorted(issues),
    }
