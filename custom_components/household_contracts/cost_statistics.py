"""Former home of the consumption cost statistic, kept until the tests move.

It lives in `infra.recorder.consumption_costs` (release 0.8.0); this module
only re-exports it and is removed in the step that moves the tests (step 10).
"""

from .infra.recorder.consumption_costs import *  # noqa: F403
