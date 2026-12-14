"""Allocation of `contract_key`s (ARC-05).

A contract key is `<category>_<n>` with a running number per category and
installation, assigned once at creation and never reused: the highest number
handed out per category is kept in the store (`contract_numbers`), so a
deleted contract's key, and with it its deadline keys (DLN-03), never comes
back. Shared by the service flows and `import_history`.
"""

from __future__ import annotations

from collections.abc import Mapping
from typing import Any

from .core.constants import SERVICES
from .model import make_contract_key

# Top-level store key: highest number handed out per category.
CONTRACT_NUMBERS = "contract_numbers"


def _highest_in_records(data: Mapping[str, Any], category: str) -> int:
    """Highest number of `<category>_<n>` keys found in the service records."""
    prefix = f"{category}_"
    highest = 0
    services = data.get(SERVICES)
    if not isinstance(services, Mapping):
        return 0
    for record in services.values():
        contracts = record.get("contracts") if isinstance(record, Mapping) else None
        if not isinstance(contracts, list):
            continue
        for contract in contracts:
            if not isinstance(contract, Mapping):
                continue
            key = contract.get("contract_key")
            if isinstance(key, str) and key.startswith(prefix):
                number = key.removeprefix(prefix)
                if number.isdecimal():
                    highest = max(highest, int(number))
    return highest


def next_contract_key(data: dict[str, Any], category: str) -> str:
    """Hand out the next key of `category` and record it in `data`.

    Changes the store content in place; the caller saves it together with
    the new contract. The number is above every number handed out before and
    above every key in the records, so older data without the counter is safe.
    """
    numbers = data.get(CONTRACT_NUMBERS)
    if not isinstance(numbers, dict):
        numbers = data[CONTRACT_NUMBERS] = {}
    stored = numbers.get(category)
    if isinstance(stored, bool) or not isinstance(stored, int):
        stored = 0
    number = max(stored, _highest_in_records(data, category)) + 1
    numbers[category] = number
    return make_contract_key(category, number)
