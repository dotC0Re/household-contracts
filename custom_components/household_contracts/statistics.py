"""Former home of the fixed-cost statistic, kept until the tests move (step 10).

The writer is `infra.recorder.fixed_costs.FixedCosts`, owned by the runtime
(release 0.8.0); the two functions below keep the old calls of the tests.
"""

from __future__ import annotations

from typing import TYPE_CHECKING

from .infra.recorder.fixed_costs import *  # noqa: F403
from .infra.recorder.fixed_costs import (
    async_clear_statistic as _async_clear_statistic,
)

if TYPE_CHECKING:
    from homeassistant.core import HomeAssistant

    from .infra.runtime.runtime import HouseholdRuntime


async def async_update_statistics(runtime: HouseholdRuntime) -> None:
    """Bring the fixed-cost statistics of `runtime` up to date."""
    await runtime.fixed_costs.async_update()


async def async_clear_statistic(hass: HomeAssistant, service_id: str) -> None:
    """Clear the statistic of a removed service."""
    await _async_clear_statistic(hass, service_id)
