"""Advance check and the bill check settled by a bill (T-DLN-09, T-DLN-10).

DLN-11, DLN-01/03/05/06/09 additions and D-89 to D-92, domain part: the
expected balance is a stand-in with the fields the evaluation reads, so the
lifecycle is tested apart from the range (T-CAL-18/19). All data is synthetic.
"""

from __future__ import annotations

from dataclasses import dataclass
from datetime import date
from decimal import Decimal
from fractions import Fraction
from typing import Any

import pytest

from custom_components.household_contracts.core import constants as c
from custom_components.household_contracts.core import errors as ec
from custom_components.household_contracts.core.deadlines.actions import (
    complete_deadline,
    reopen_deadline,
)
from custom_components.household_contracts.core.deadlines.advance_check import (
    evaluate_advance_checks,
)
from custom_components.household_contracts.core.deadlines.evaluation import (
    evaluate_service,
    resolve_deadline,
)
from custom_components.household_contracts.core.deadlines.keys import parse_key
from custom_components.household_contracts.core.deadlines.records import deadline_record
from custom_components.household_contracts.core.errors import DeadlineError
from custom_components.household_contracts.core.model.entities import (
    Bill,
    Contract,
    Service,
)

from .builders.advances import advance, bill_key
from .builders.model import contract, d, service
from .builders.model import uid as model_uid

TODAY = d("2027-06-15")
KEY = "electricity_1.advance_check.20271231"
SHORT = c.DIRECTION_SHORTFALL
SURPLUS = c.DIRECTION_SURPLUS


@dataclass
class Stand:
    """What `evaluate_advance_checks` reads of the expected balance."""

    period_end: date = d("2027-12-31")
    warning: str | None = None
    uncertainty: Fraction | None = Fraction(10)
    released: bool = False

    def resolved(self, direction: str) -> bool:
        """The release level of CAL-24 is reached."""
        return self.released


def billed(in_arrears: bool = False, **kwargs: Any) -> tuple[Service, Contract]:
    """Electricity from 2027-01-01, calendar-year billing, 80 a month due on
    the 15th."""
    item = contract(
        advances=[advance("2027-01-15", in_arrears=in_arrears)],
        billing_first_end=d("2027-12-31"),
        **kwargs,
    )
    return service(c.CATEGORY_ELECTRICITY, item), item


def run(svc: Service, today: date, balance: Stand | None, **kwargs: Any):
    """Evaluate and return (listed keys, changed, evaluation)."""
    result = evaluate_advance_checks(svc, today, balance, **kwargs)
    return [x.key for x in result.listed], result.changed, result


# --- T-DLN-09: raised, kept, withdrawn ------------------------------------------------


def test_raised_with_its_dates_and_lead_days() -> None:
    """`date` is the first instalment due after the day raised; `remind_on`
    PAR-23 before it, never before the day raised; overrides apply."""
    svc, item = billed(source_ref="Contract file")
    keys, changed, result = run(svc, TODAY, Stand(warning=SHORT))
    assert (keys, changed) == ([KEY], True)
    (deadline,) = result.listed
    assert deadline.kind == c.DEADLINE_ADVANCE_CHECK
    assert (deadline.date, deadline.effective) == (d("2027-07-15"), d("2027-12-31"))
    # 2027-07-15 − 31 days = 2027-06-14, before the day raised.
    assert deadline.remind_on == TODAY
    assert deadline.balance_direction == SHORT
    assert deadline.source_ref == "Contract file"
    state = item.state(KEY)
    assert state is not None
    assert (state.raised, state.balance_direction) == (TODAY, SHORT)
    assert state.to_dict()["raised"] == "2027-06-15"

    # The same day again: nothing changes; the date stays with the day raised.
    assert run(svc, TODAY, Stand(warning=SHORT))[:2] == ([KEY], False)
    (later,) = run(svc, d("2027-07-20"), Stand(warning=SHORT))[2].listed
    assert later.date == d("2027-07-15")
    assert later.is_overdue(d("2027-07-20"))

    hub = {**c.DEFAULT_LEAD_DAYS, c.DEADLINE_ADVANCE_CHECK: 10}
    (deadline,) = run(svc, TODAY, Stand(warning=SHORT), lead_defaults=hub)[2].listed
    assert deadline.remind_on == d("2027-07-05")
    item.lead_days = {c.DEADLINE_ADVANCE_CHECK: 3}
    (deadline,) = run(svc, TODAY, Stand(warning=SHORT), lead_defaults=hub)[2].listed
    assert deadline.remind_on == d("2027-07-12")


def test_last_instalment_and_in_arrears() -> None:
    """After the period's last instalment the date is the period end; in
    arrears the instalment paying for December is due in January."""
    svc, _ = billed()
    (deadline,) = run(svc, d("2027-12-20"), Stand(warning=SHORT))[2].listed
    assert deadline.date == d("2027-12-31")
    svc, _ = billed(in_arrears=True)
    (deadline,) = run(svc, d("2027-12-20"), Stand(warning=SHORT))[2].listed
    assert deadline.date == d("2028-01-15")
    assert deadline.effective == d("2027-12-31")


def test_withdrawn_at_the_release_level_and_raised_again() -> None:
    """Kept while the warning holds, withdrawn at the release level (D-90),
    raised again later with a new day."""
    svc, item = billed()
    run(svc, TODAY, Stand(warning=SHORT))
    # No warning any more, but not yet back at the release level: kept.
    assert run(svc, d("2027-06-20"), Stand())[:2] == ([KEY], False)
    keys, changed, _ = run(svc, d("2027-06-21"), Stand(released=True))
    assert (keys, changed) == ([], True)
    state = item.state(KEY)
    assert state is not None
    assert (state.raised, state.balance_direction) == (None, None)
    assert "raised" not in state.to_dict()
    assert "balance_direction" not in state.to_dict()

    keys, changed, result = run(svc, d("2027-08-01"), Stand(warning=SHORT))
    assert (keys, changed) == ([KEY], True)
    assert result.listed[0].date == d("2027-08-15")
    assert item.state(KEY).raised == d("2027-08-01")


def test_direction_change_raises_anew() -> None:
    """A warning in the other direction sets `raised` and the direction."""
    svc, item = billed()
    run(svc, TODAY, Stand(warning=SHORT))
    keys, changed, result = run(svc, d("2027-07-01"), Stand(warning=SURPLUS))
    assert (keys, changed) == ([KEY], True)
    (deadline,) = result.listed
    assert (deadline.balance_direction, deadline.date) == (SURPLUS, d("2027-07-15"))
    assert item.state(KEY).raised == d("2027-07-01")


def test_option_off_unavailable_and_failed() -> None:
    """Off withdraws and raises nothing; no balance withdraws; a failed
    computation or no range keeps the check as it is."""
    svc, item = billed()
    assert run(svc, TODAY, Stand(warning=SHORT), enabled=False)[:2] == ([], False)
    run(svc, TODAY, Stand(warning=SHORT))
    assert run(svc, TODAY, None, failed=True)[:2] == ([KEY], False)
    assert run(svc, TODAY, Stand(uncertainty=None, released=True))[:2] == (
        [KEY],
        False,
    )
    assert run(svc, TODAY, None)[:2] == ([], True)
    run(svc, TODAY, Stand(warning=SHORT))
    assert run(svc, TODAY, Stand(warning=SHORT), enabled=False)[:2] == ([], True)
    assert item.state(KEY).raised is None


def test_past_period_stays_until_its_dates_have_passed() -> None:
    """A check of a period that has ended stays, whatever the balance of the
    new period says, until its `date` and `effective` have passed."""
    svc, _ = billed(in_arrears=True)
    run(svc, d("2027-12-20"), Stand(warning=SHORT))
    new_period = Stand(period_end=d("2028-12-31"), released=True)
    assert run(svc, d("2028-01-15"), new_period)[:2] == ([KEY], False)
    assert run(svc, d("2028-01-16"), new_period)[:2] == ([], True)


def test_a_moved_period_end_withdraws() -> None:
    """The key's billing period is gone after an edit."""
    svc, item = billed()
    run(svc, TODAY, Stand(warning=SHORT))
    item.billing_first_end = d("2027-11-30")
    keys, changed, _ = run(svc, TODAY, Stand(period_end=d("2027-11-30")))
    assert (keys, changed) == ([], True)
    assert resolve_deadline(svc, KEY) is None


def test_completion_and_reopen() -> None:
    """Only `keep`, without `end`; completed it is not raised again; reopened
    it follows the withdrawal rules."""
    svc, item = billed()
    with pytest.raises(DeadlineError) as err:
        complete_deadline(svc, KEY, c.DECISION_KEEP, today=TODAY)
    assert err.value.code == ec.ERR_NOT_LISTED
    run(svc, TODAY, Stand(warning=SHORT))
    for decision in (c.DECISION_SWITCHED, c.DECISION_CANCELLED):
        with pytest.raises(DeadlineError) as err:
            complete_deadline(svc, KEY, decision, today=TODAY)
        assert err.value.code == ec.ERR_DECISION_NOT_ALLOWED
    with pytest.raises(DeadlineError) as err:
        complete_deadline(svc, KEY, c.DECISION_KEEP, today=TODAY, end=d("2027-12-31"))
    assert err.value.code == ec.ERR_END_NOT_ALLOWED
    assert (item.end, item.outcome) == (None, None)

    done = complete_deadline(svc, KEY, c.DECISION_KEEP, today=TODAY)
    assert (done.deadline.key, done.changed_contract) == (KEY, False)
    assert done.deadline.balance_direction == SHORT
    assert run(svc, d("2027-06-16"), Stand(warning=SHORT))[:2] == ([], False)
    assert complete_deadline(svc, KEY, c.DECISION_KEEP, today=TODAY).repeated

    reopen_deadline(svc, KEY)
    assert run(svc, d("2027-06-16"), Stand(warning=SHORT))[0] == [KEY]
    assert item.state(KEY).raised == TODAY
    complete_deadline(svc, KEY, c.DECISION_KEEP, today=TODAY)
    reopen_deadline(svc, KEY)
    assert run(svc, d("2027-06-16"), Stand(released=True))[:2] == ([], True)


def test_record_keys_and_previews() -> None:
    """The record carries the direction; keys have the period end; previews
    (DLN-01 evaluation) never list an advance check."""
    svc, _ = billed()
    (deadline,) = run(svc, TODAY, Stand(warning=SHORT))[2].listed
    record = deadline_record(svc, deadline, "Check the advance", TODAY)
    assert record["kind"] == "advance_check"
    assert record["balance_direction"] == "shortfall"
    assert (record["date"], record["effective"]) == ("2027-07-15", "2027-12-31")
    assert not {"amount", "balance", "warning_threshold"} & set(record)
    assert c.DEADLINE_ADVANCE_CHECK not in {
        x.kind for x in evaluate_service(svc, TODAY).listed
    }
    parsed = parse_key(KEY)
    assert (parsed.kind, parsed.suffix) == (c.DEADLINE_ADVANCE_CHECK, "20271231")
    for bad in ("electricity_1.advance_check", "electricity_1.advance_check.2027"):
        with pytest.raises(DeadlineError):
            parse_key(bad)
    resolved = resolve_deadline(svc, KEY)
    assert resolved is not None and resolved.date == d("2027-07-15")
    assert resolve_deadline(svc, "electricity_1.advance_check.20261231") is None


# --- T-DLN-10: a matched bill settles its period's bill check (D-92) ------------------


def bill(end: str) -> Bill:
    """A bill of the period ending on `end`."""
    return Bill(bill_id=model_uid(), period_end=d(end), total=Decimal("900"))


def test_a_bill_settles_the_bill_check() -> None:
    """Listed checks of billed periods go; an unmatched bill changes nothing;
    completed and skipped states stay; deleting the bill lists it again."""
    svc, item = billed()
    item.start = d("2025-03-01")
    item.advances = [advance("2025-03-15")]
    item.billing_first_end = d("2025-12-31")
    today = d("2028-01-10")
    first = evaluate_service(svc, today)
    assert [x.key for x in first.listed] == [
        bill_key("2027-12-31"),
        bill_key("2028-12-31"),
    ]
    assert [x.key for x in first.skip] == [
        bill_key("2025-12-31"),
        bill_key("2026-12-31"),
    ]
    for skipped in first.skip:
        item.ensure_state(skipped.key).skipped = True
    for listed in first.listed:
        item.ensure_state(listed.key).first_listed = today

    item.bills = [bill("2027-11-30")]
    assert [x.key for x in evaluate_service(svc, today).listed] == [
        bill_key("2027-12-31"),
        bill_key("2028-12-31"),
    ]
    item.bills = [bill("2027-12-31"), bill("2026-12-31")]
    evaluation = evaluate_service(svc, today)
    assert [x.key for x in evaluation.listed] == [bill_key("2028-12-31")]
    assert evaluation.skip == []
    assert item.state(bill_key("2026-12-31")).skipped
    item.bills = []
    assert [x.key for x in evaluate_service(svc, today).listed] == [
        bill_key("2027-12-31"),
        bill_key("2028-12-31"),
    ]
