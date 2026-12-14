"""Former home of the data model, kept until the tests move (step 10).

The model lives in the package `core.model` (release 0.8.0); this module
only re-exports it and is removed in the step that moves the tests.
"""

from .core.errors import DataError, Problem, ValidationError  # noqa: F401
from .core.model.entities import *  # noqa: F403
from .core.model.gaps import *  # noqa: F403
from .core.model.keys import *  # noqa: F403
from .core.model.parsing import *  # noqa: F403
from .core.model.validation import *  # noqa: F403
from .core.money import decimal_places, within_bound  # noqa: F401
