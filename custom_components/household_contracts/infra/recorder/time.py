"""Hours, local days and the recorder's queue, shared by reads and writes.

Statistic rows start on full UTC hours, prices change at local midnight.
The fixed-cost statistic, the consumption cost statistic and the
meter reads must agree on where a local day starts among those rows, so the
rule exists only here.

Spec: ARC-06, B-14.
"""

from __future__ import annotations

from datetime import UTC, date, datetime, timedelta
from typing import Final

from homeassistant.components.recorder import get_instance
from homeassistant.components.recorder.tasks import SynchronizeTask
from homeassistant.core import CoreState, HomeAssistant
from homeassistant.util import dt as dt_util

ONE_HOUR: Final = timedelta(hours=1)
# Bounds of a read or a ranged clear of the whole history (the recorder wants
# both bounds).
BEFORE_ALL_ROWS: Final = datetime(1970, 1, 1, tzinfo=UTC)
AFTER_ALL_ROWS: Final = datetime(2200, 1, 1, tzinfo=UTC)


def local_midnight(day: date) -> datetime:
    """Local midnight of `day` in UTC."""
    return dt_util.as_utc(dt_util.start_of_local_day(day))


def first_hour_of(day: date) -> datetime:
    """The first full UTC hour starting on or after local midnight of `day`.

    Meter rows start on full hours, so the rows of `day` start here or later;
    the fixed-cost rows of `day` start here.

    Spec: ENE-02.
    """
    start = local_midnight(day)
    hour = start.replace(minute=0, second=0, microsecond=0)
    return hour if hour == start else hour + ONE_HOUR


def local_date(moment: datetime) -> date:
    """The local date of a moment, in the time zone of Home Assistant."""
    return dt_util.as_local(moment).date()


def current_hour() -> datetime:
    """Start of the current UTC hour: rows before it are complete."""
    return dt_util.utcnow().replace(minute=0, second=0, microsecond=0)


async def async_wait_for_queue(hass: HomeAssistant) -> None:
    """Wait for queued writes, so that a read sees them.

    A task of its own in the queue: `async_block_till_done` returns at once
    while the recorder is still working on the last job it took. Only while
    running: during the start the recorder does not work off its queue yet,
    and nothing has been queued before.
    """
    if hass.state is CoreState.running:
        done = hass.loop.create_future()
        get_instance(hass).queue_task(SynchronizeTask(done))
        await done
