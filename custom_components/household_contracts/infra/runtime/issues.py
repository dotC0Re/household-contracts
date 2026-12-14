"""The repair issues of the runtime.

Every recomputation raises the issues that hold now inside one refresh of
the issue registry, which deletes the others: an issue disappears with its
cause, without a separate check for each kind.

Spec: IFC-07, IFC-11.
"""

from __future__ import annotations

from collections.abc import Mapping
from datetime import date
from typing import TYPE_CHECKING

from homeassistant.core import callback
from homeassistant.helpers import issue_registry as ir

from ...const import (
    CONF_CURRENCY,
    DOMAIN,
    ISSUE_CURRENCY_CHANGED,
    ISSUE_NO_PRICE,
    ISSUE_SERVICE_NOT_EVALUATED,
)
from ...core.model.gaps import find_gaps
from ...core.pricing import unit_price_or_none

if TYPE_CHECKING:
    from .runtime import HouseholdRuntime


@callback
def update_issues(runtime: HouseholdRuntime, today: date) -> None:
    """Raise the current issues; those whose cause is gone are deleted."""
    hass = runtime.hass
    entry_id = runtime.entry.entry_id
    with ir.async_refresh_issues(hass, DOMAIN, config_entry_id=entry_id):
        stored = runtime.entry.data.get(CONF_CURRENCY)
        current = hass.config.currency
        if stored and stored != current:
            ir.async_create_issue(
                hass,
                DOMAIN,
                ISSUE_CURRENCY_CHANGED,
                config_entry_id=entry_id,
                is_fixable=False,
                severity=ir.IssueSeverity.WARNING,
                translation_key=ISSUE_CURRENCY_CHANGED,
                translation_placeholders={"stored": stored, "current": current},
            )
        runtime.consumption_costs.async_raise_issues()
        for service_id in runtime.unreadable:
            info = runtime.services[service_id]
            service_issue(
                runtime,
                ISSUE_SERVICE_NOT_EVALUATED,
                service_id,
                info.name,
                info.subentry_id,
            )
        for service_id, service in runtime.models.items():
            subentry_id = runtime.services[service_id].subentry_id
            if service.has_price_entity and unit_price_or_none(service, today) is None:
                service_issue(
                    runtime,
                    ISSUE_NO_PRICE,
                    service_id,
                    service.name,
                    subentry_id,
                    {"date": today.isoformat()},
                )
            gaps: dict[str, list[str]] = {}
            for gap in find_gaps(service):
                last = gap.last.isoformat() if gap.last else "…"
                gaps.setdefault(gap.kind, []).append(
                    f"{gap.first.isoformat()} – {last}"
                )
            for kind, spans in gaps.items():
                service_issue(
                    runtime,
                    kind,
                    service_id,
                    service.name,
                    subentry_id,
                    {"gaps": ", ".join(spans)},
                )


@callback
def service_issue(
    runtime: HouseholdRuntime,
    kind: str,
    service_id: str,
    name: str,
    subentry_id: str,
    placeholders: Mapping[str, str] | None = None,
) -> None:
    """Raise an issue of a service, linked to its subentry."""
    ir.async_create_issue(
        runtime.hass,
        DOMAIN,
        f"{kind}_{service_id}",
        config_entry_id=runtime.entry.entry_id,
        config_subentry_id=subentry_id,
        is_fixable=False,
        severity=ir.IssueSeverity.WARNING,
        translation_key=kind,
        translation_placeholders={"service": name, **(placeholders or {})},
    )
