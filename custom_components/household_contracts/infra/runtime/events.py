"""The deadline events of the runtime.

The records of the last evaluation that fired events are kept in `hass.data`
by config entry, so they survive a reload and a renamed service gives
`updated` instead of `removed` and `added`. Events wait until Home Assistant
has started, so automations have armed their triggers; the `removed` events
of services deleted before that wait with them.

Spec: IFC-02, DLN-05, DLN-06.
"""

from __future__ import annotations

import logging
from collections.abc import Callable, Iterable, Mapping
from datetime import date
from typing import Any, Final

from homeassistant.core import HomeAssistant, callback

from ...const import (
    CHANGE_ADDED,
    CHANGE_COMPLETED,
    CHANGE_DUE,
    CHANGE_REMOVED,
    CHANGE_UPDATED,
    DOMAIN,
    EVENT_DEADLINE,
    INTERFACE_VERSION,
)
from ...core.deadlines.evaluation import Deadline
from ...core.deadlines.keys import masked_keys
from ...core.deadlines.records import (
    UPDATE_FIELDS,
    DeadlineRecord,
    identifying_record,
    key_record,
)
from ...core.errors import DeadlineError
from ...core.model.entities import Service

_LOGGER = logging.getLogger(__name__)

# Fired records by config entry, in `hass.data`.
DATA_FIRED_RECORDS: Final = f"{DOMAIN}_fired_records"


def sort_records(records: list[DeadlineRecord]) -> list[DeadlineRecord]:
    """Deadline records ordered by `date`, then `key`. Spec: IFC-01."""
    return sorted(records, key=lambda record: (record["date"], record["key"]))


def gone_record(
    service: Service,
    key: str,
    labels: Mapping[str, str],
    today: date,
    lead_days: Mapping[str, int],
) -> DeadlineRecord:
    """The record of a key no longer listed, for its last event.

    Computed from its basis if that still exists; otherwise the identifying
    fields only (the basis, such as a notice, was deleted).
    """
    try:
        return key_record(service, key, labels, today, lead_days)
    except DeadlineError:
        return identifying_record(service, key, "")


class DeadlineEvents:
    """The deadline events of one config entry."""

    def __init__(
        self,
        hass: HomeAssistant,
        entry_id: str,
        known_keys: Callable[[], Iterable[str]] = list,
    ) -> None:
        """Take the fired records kept over a reload. `known_keys` gives the
        keys among which the debug log numbers period ends."""
        self.hass = hass
        self._known_keys = known_keys
        self.fired: dict[str, DeadlineRecord] = hass.data.setdefault(
            DATA_FIRED_RECORDS, {}
        ).setdefault(entry_id, {})
        self.started = False
        # `removed` events of deleted services waiting for the start.
        self._pending: list[DeadlineRecord] = []

    @callback
    def start(self) -> None:
        """Home Assistant has started: fire what waited, and from now on."""
        self.started = True
        pending, self._pending = self._pending, []
        for record in pending:
            self.fire(CHANGE_REMOVED, record)

    @callback
    def fire(
        self, change: str, record: DeadlineRecord, decision: str | None = None
    ) -> None:
        """Fire one deadline event; it carries no amounts. Spec: IFC-02."""
        data: dict[str, Any] = {
            "change": change,
            "deadline": record,
            "interface_version": INTERFACE_VERSION,
        }
        if change == CHANGE_COMPLETED:
            data["decision"] = decision
        if _LOGGER.isEnabledFor(logging.DEBUG):
            # The period end of a check key stays out of the log (SEC-07).
            key = record["key"]
            shown = masked_keys([*self._known_keys(), *self.fired, key])[key]
            _LOGGER.debug("Deadline %s: %s", shown, change)
        self.hass.bus.async_fire(EVENT_DEADLINE, data)

    @callback
    def removed(self, records: Mapping[str, DeadlineRecord]) -> None:
        """`removed` events of a deleted service, now or after the start."""
        for key in sorted(records):
            self.fired.pop(key, None)
            if self.started:
                self.fire(CHANGE_REMOVED, records[key])
            else:
                self._pending.append(records[key])

    @callback
    def fire_evaluation(
        self,
        models: Mapping[str, Service],
        skipped: Mapping[str, str],
        listed: Mapping[str, tuple[Service, Deadline]],
        records: Mapping[str, DeadlineRecord],
        labels: Mapping[str, str],
        today: date,
        defaults: Mapping[str, int],
    ) -> set[str]:
        """Fire the events of this evaluation.

        A stored `first_listed` marks a key whose `added` event was fired. A
        key that has one but is no longer listed was completed or removed;
        its `first_listed` is cleared when that event is fired, so a reopened
        or returning key gets `added` again. `skipped` are the services the
        evaluation skipped. Changes the deadline states of `models`; returns
        the changed services.

        Spec: IFC-02, DLN-05, DLN-06.
        """
        changed: set[str] = set()
        ended: set[str] = set()
        kept: dict[str, DeadlineRecord] = {}
        for service_id, service in models.items():
            for contract in service.contracts:
                for key, state in contract.deadline_states.items():
                    if state.first_listed is None or key in listed:
                        continue
                    record = self.fired.get(key) or gone_record(
                        service, key, labels, today, defaults
                    )
                    if state.is_completed:
                        self.fire(CHANGE_COMPLETED, record, state.decision)
                    else:
                        self.fire(CHANGE_REMOVED, record)
                    state.first_listed = None
                    ended.add(key)
                    changed.add(service_id)
        # Keys whose state went with their contract. A skipped service keeps
        # its deadlines as they were: its states are unchanged, so a `removed`
        # now would be followed by no `added` once it can be evaluated again.
        for key, record in self.fired.items():
            if key in listed or key in ended:
                continue
            if record.get("service_id") in skipped:
                kept[key] = record
                continue
            self.fire(CHANGE_REMOVED, record)
        for record in sort_records(list(records.values())):
            key = record["key"]
            service, deadline = listed[key]
            owner = service.contract(deadline.contract_id)
            if owner is None:
                continue
            state = owner.ensure_state(key)
            previous = self.fired.get(key)
            if state.first_listed is None:
                self.fire(CHANGE_ADDED, record)
                state.first_listed = today
                changed.add(service.service_id)
            elif previous is not None and any(
                previous.get(name) != record.get(name) for name in UPDATE_FIELDS
            ):
                self.fire(CHANGE_UPDATED, record)
            if record["due"] and state.due_fired is None:
                self.fire(CHANGE_DUE, record)
                state.due_fired = today
                changed.add(service.service_id)
        self.fired.clear()
        self.fired.update(kept)
        self.fired.update(records)
        return changed
