"""Events of the deadline calendar.

Pure Python without Home Assistant imports. One all-day event per listed
deadline (DLN-02 record) and per completed deadline whose basis still exists;
skipped deadlines and completed ones whose basis is gone are left out. The
texts hold no amounts and no `source_ref`.

Spec: IFC-22, D-79, D-81, SEC-10.
"""

from __future__ import annotations

from collections.abc import Iterable, Mapping
from dataclasses import dataclass
from datetime import date
from typing import Any, Final

from ..constants import STATE_COMPLETED, STATE_OPEN
from ..errors import DeadlineError
from ..model.entities import Service
from .evaluation import resolve_deadline
from .records import deadline_record

# Keys of the texts in the `common` translations (CFG-19).
LABEL_DONE: Final = "calendar_done"
LABEL_EFFECTIVE: Final = "calendar_effective"
LABEL_REMIND_ON: Final = "calendar_remind_on"
LABEL_CONTRACT: Final = "calendar_contract"
LABEL_DECISION: Final = "calendar_decision"
LABEL_COMPLETED: Final = "calendar_completed"
LABELS: Final = (
    LABEL_DONE,
    LABEL_EFFECTIVE,
    LABEL_REMIND_ON,
    LABEL_CONTRACT,
    LABEL_DECISION,
    LABEL_COMPLETED,
)


@dataclass(frozen=True, slots=True)
class CalendarTexts:
    """The translated texts of the events, in the system language.

    `kinds` are the deadline kind labels (`selector.deadline_kind`),
    `decisions` the decision labels (`selector.decision`), `labels` the
    calendar texts of `common`, by the keys of `LABELS`.
    """

    kinds: Mapping[str, str]
    decisions: Mapping[str, str]
    labels: Mapping[str, str]

    def label(self, key: str) -> str:
        return self.labels.get(key, key)


@dataclass(frozen=True, slots=True)
class DeadlineEvent:
    """One all-day event: `start` is the deadline `date`, `uid` its key."""

    uid: str
    start: date
    summary: str
    description: str
    state: str


def _description(
    record: Mapping[str, Any],
    texts: CalendarTexts,
    completion: tuple[date | None, str | None] | None,
) -> str:
    """One line each: kind, takes effect, reminder (listed only), contract,
    and for a completed deadline the decision and the completion date."""
    lines = [
        texts.kinds.get(record["kind"], record["kind"]),
        f"{texts.label(LABEL_EFFECTIVE)}: {record['effective']}",
    ]
    if completion is None:
        lines.append(f"{texts.label(LABEL_REMIND_ON)}: {record['remind_on']}")
    lines.append(f"{texts.label(LABEL_CONTRACT)}: {record['contract']}")
    if completion is not None:
        completed, decision = completion
        if decision is not None:
            name = texts.decisions.get(decision, decision)
            lines.append(f"{texts.label(LABEL_DECISION)}: {name}")
        if completed is not None:
            lines.append(f"{texts.label(LABEL_COMPLETED)}: {completed.isoformat()}")
    return "\n".join(lines)


def deadline_events(
    services: Iterable[Service],
    listed: Iterable[Mapping[str, Any]],
    texts: CalendarTexts,
    lead_defaults: Mapping[str, int] | None,
    today: date,
) -> list[DeadlineEvent]:
    """The events of all deadlines, sorted by start, then `uid`.

    `listed` are the listed DLN-02 records (their titles in the system
    language); completed deadlines are resolved from their basis.

    Spec: IFC-22.
    """
    events: list[DeadlineEvent] = []
    keys: set[str] = set()
    for record in listed:
        keys.add(record["key"])
        events.append(
            DeadlineEvent(
                uid=record["key"],
                start=date.fromisoformat(record["date"]),
                summary=record["title"],
                description=_description(record, texts, None),
                state=STATE_OPEN,
            )
        )
    done = texts.label(LABEL_DONE)
    for service in services:
        for contract in service.contracts:
            for key, state in contract.deadline_states.items():
                if key in keys or not state.is_completed:
                    continue
                try:
                    deadline = resolve_deadline(service, key, lead_defaults)
                except DeadlineError:
                    continue
                if deadline is None:
                    continue  # the basis is gone (D-81)
                label = texts.kinds.get(deadline.kind, deadline.kind)
                record = deadline_record(service, deadline, label, today)
                keys.add(key)
                events.append(
                    DeadlineEvent(
                        uid=key,
                        start=deadline.date,
                        summary=f"{record['title']} – {done}",
                        description=_description(
                            record, texts, (state.completed, state.decision)
                        ),
                        state=STATE_COMPLETED,
                    )
                )
    events.sort(key=lambda event: (event.start, event.uid))
    return events


def current_event(events: Iterable[DeadlineEvent], today: date) -> DeadlineEvent | None:
    """The event in progress today, else the next one. Spec: IFC-21."""
    for event in events:  # sorted by start, then uid
        if event.start >= today:
            return event
    return None
