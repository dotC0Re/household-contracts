"""The decisions each deadline kind takes.

One table, read by `complete_deadline` to check a call and by the record of
the open-deadlines entity to offer the decisions, so both always agree.

Spec: IFC-04, IFC-27.
"""

from __future__ import annotations

from collections.abc import Mapping
from dataclasses import dataclass
from datetime import date
from typing import Any, Final

from ..constants import (
    DEADLINE_ADVANCE_CHECK,
    DEADLINE_BILL_CHECK,
    DEADLINE_BONUS_CHECK,
    DEADLINE_CANCEL_BY,
    DEADLINE_PRICE_GUARANTEE_END,
    DEADLINE_SPECIAL_CANCEL_BY,
    DEADLINE_TERM_END,
    DECISION_CANCELLED,
    DECISION_KEEP,
    DECISION_SWITCHED,
)
from ..model.entities import Contract
from .evaluation import Deadline, special_cancel_end

# Whether a decision takes the contract's last day `end`.
END_NONE: Final = "none"
END_OPTIONAL: Final = "optional"
END_REQUIRED: Final = "required"


@dataclass(frozen=True, slots=True)
class DecisionRule:
    """A decision a kind takes and whether it takes an `end`."""

    decision: str
    end: str


def _rules(keep: bool, end: str | None) -> tuple[DecisionRule, ...]:
    """`keep`, then `switched` and `cancelled` with the rule for their `end`."""
    rules = [DecisionRule(DECISION_KEEP, END_NONE)] if keep else []
    if end is not None:
        rules += [
            DecisionRule(DECISION_SWITCHED, end),
            DecisionRule(DECISION_CANCELLED, end),
        ]
    return tuple(rules)


# The IFC-04 table, in display order. The checks only take `keep`, which means
# "received", "checked" or "reviewed": there is nothing to switch or cancel. A
# contract that ends cannot be kept.
DECISION_RULES: Final[Mapping[str, tuple[DecisionRule, ...]]] = {
    DEADLINE_CANCEL_BY: _rules(True, END_OPTIONAL),
    DEADLINE_SPECIAL_CANCEL_BY: _rules(True, END_OPTIONAL),
    DEADLINE_PRICE_GUARANTEE_END: _rules(True, END_REQUIRED),
    DEADLINE_TERM_END: _rules(False, END_NONE),
    DEADLINE_BONUS_CHECK: _rules(True, None),
    DEADLINE_BILL_CHECK: _rules(True, None),
    DEADLINE_ADVANCE_CHECK: _rules(True, None),
}


def decision_rule(kind: str, decision: str) -> DecisionRule | None:
    """The rule of a decision, or None if the kind does not take it."""
    return next((r for r in DECISION_RULES[kind] if r.decision == decision), None)


def default_end(contract: Contract, deadline: Deadline, today: date) -> date | None:
    """The contract's last day that a switch or cancellation without `end`
    sets, or None if the kind has no default."""
    if deadline.kind == DEADLINE_CANCEL_BY:
        return deadline.effective
    if deadline.kind == DEADLINE_SPECIAL_CANCEL_BY:
        notice = contract.notice(deadline.notice_id or "")
        assert notice is not None
        return special_cancel_end(notice, today)
    if deadline.kind == DEADLINE_TERM_END:
        return contract.end if contract.end is not None else deadline.date
    return None


def offered_decisions(
    contract: Contract, deadline: Deadline, labels: Mapping[str, str], today: date
) -> list[dict[str, Any]]:
    """The `decisions` of a listed deadline's record, in display order.

    `labels` maps "<kind>_<decision>", or else "<decision>", to the label in
    the system language. `default_end` is given for an optional `end` only.
    """
    offered: list[dict[str, Any]] = []
    for rule in DECISION_RULES[deadline.kind]:
        name = rule.decision
        entry: dict[str, Any] = {
            "decision": name,
            "label": labels.get(f"{deadline.kind}_{name}", labels.get(name, name)),
            "end": rule.end,
        }
        if rule.end == END_OPTIONAL:
            end = default_end(contract, deadline, today)
            assert end is not None
            entry["default_end"] = end.isoformat()
        offered.append(entry)
    return offered
