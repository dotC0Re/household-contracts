"""Calendar arithmetic of the deadlines and the proration.

Every date rule of the integration goes through these functions, so that the
month clamping of § 188 Abs. 3 BGB is decided in one place.

Spec: CAL-03, CAL-06.
"""

from __future__ import annotations

import calendar
from datetime import date, timedelta
from typing import Protocol

from .constants import UNIT_DAYS, UNIT_MONTHS, UNIT_WEEKS
from .errors import CalculationError

ONE_DAY = timedelta(days=1)


class DurationLike(Protocol):
    """A number with a unit: `days`, `weeks` or `months` (read-only, so a
    frozen dataclass fits as well as the model's `Duration`)."""

    @property
    def number(self) -> int: ...

    @property
    def unit(self) -> str: ...


def days_in_month(day: date) -> int:
    """Number of days of the calendar month of `day`."""
    return calendar.monthrange(day.year, day.month)[1]


def days_in_year(day: date) -> int:
    """Number of days of the calendar year of `day` (365 or 366)."""
    return 366 if calendar.isleap(day.year) else 365


def is_month_end(day: date) -> bool:
    """Whether `day` is the last day of its month."""
    return day.day == days_in_month(day)


def add_months(day: date, months: int) -> date:
    """`day` + `months`, keeping the day of month or clamping to the month end.

    § 188 Abs. 3 BGB: a missing day in a shorter target month becomes its
    last day. `months` may be negative.
    """
    index = day.year * 12 + day.month - 1 + months
    year, month = divmod(index, 12)
    month += 1
    return date(year, month, min(day.day, calendar.monthrange(year, month)[1]))


def add_duration(day: date, duration: DurationLike) -> date:
    """`day` + a duration in days, weeks or months."""
    if duration.unit == UNIT_DAYS:
        return day + timedelta(days=duration.number)
    if duration.unit == UNIT_WEEKS:
        return day + timedelta(weeks=duration.number)
    if duration.unit == UNIT_MONTHS:
        return add_months(day, duration.number)
    raise CalculationError(f"unknown duration unit {duration.unit!r}")


def last_notice_day(end: date, duration: DurationLike) -> date:
    """Latest day R with R + N ≤ `end`.

    Example: 2027-02-28 with 1 month gives 2027-01-31.

    Spec: CAL-06.
    """
    if duration.unit != UNIT_MONTHS:
        days = duration.number * (7 if duration.unit == UNIT_WEEKS else 1)
        if duration.unit not in (UNIT_DAYS, UNIT_WEEKS):
            raise CalculationError(f"unknown duration unit {duration.unit!r}")
        return end - timedelta(days=days)
    # R ↦ R + N months is monotone; start at or below the answer and step up.
    candidate = add_months(end, -duration.number)
    while add_months(candidate, duration.number) > end:
        candidate -= ONE_DAY
    while add_months(candidate + ONE_DAY, duration.number) <= end:
        candidate += ONE_DAY
    return candidate
