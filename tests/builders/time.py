"""Moving the frozen clock forward with the timers Home Assistant fires."""

from __future__ import annotations

from freezegun.api import FrozenDateTimeFactory
from homeassistant.core import HomeAssistant
from pytest_homeassistant.common import async_fire_time_changed


async def advance_to(
    hass: HomeAssistant, freezer: FrozenDateTimeFactory, moment: str
) -> None:
    """Move the clock, run the timers that are due and wait for their jobs.

    Time-triggered jobs run as background tasks, which `async_block_till_done`
    waits for only when asked to.
    """
    freezer.move_to(moment)
    async_fire_time_changed(hass)
    await hass.async_block_till_done(wait_background_tasks=True)
