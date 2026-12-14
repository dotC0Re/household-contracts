"""Former home of the meter reads and the consumption pricing (step 10 removes it).

The pure parts live in `core.consumption`, the meter binding and reads in
`infra.recorder.meter` and the hour rules in `infra.recorder.time`
(release 0.8.0, B-14). This module re-exports them for the tests and keeps
the former signature of `price_hours`, which took the local date from Home
Assistant itself.
"""

from __future__ import annotations

from collections.abc import Iterable
from datetime import date

from .core.consumption import *  # noqa: F403
from .core.consumption import MeterHour, PricedHour, UnitPrice
from .core.consumption import price_hours as _price_hours
from .core.model.entities import Service
from .infra.recorder.meter import *  # noqa: F403
from .infra.recorder.time import (  # noqa: F401
    ONE_HOUR,
    current_hour,
    first_hour_of,
    local_date,
    local_midnight,
)


def price_hours(
    service: Service,
    hours: Iterable[MeterHour],
    cache: dict[date, UnitPrice | None] | None = None,
) -> list[PricedHour]:
    """`core.consumption.price_hours` in the time zone of Home Assistant."""
    return _price_hours(service, hours, local_date, cache)
