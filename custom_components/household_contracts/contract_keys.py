"""Former home of the contract keys, kept until the tests move (step 10).

The keys live in `core.model.keys` (release 0.8.0); this module only
re-exports them and is removed in the step that moves the tests.
"""

from .core.model.keys import CONTRACT_NUMBERS, next_contract_key  # noqa: F401
