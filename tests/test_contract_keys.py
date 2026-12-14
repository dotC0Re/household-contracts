"""Allocation of contract keys (ARC-05; part of T-ARC-02)."""

from __future__ import annotations

from typing import Any

from custom_components.household_contracts.core.model.keys import (
    CONTRACT_NUMBERS,
    next_contract_key,
)


def test_numbers_run_per_category() -> None:
    """Each category counts on its own, across services of the installation."""
    data: dict[str, Any] = {"services": {"a": {}, "b": {}}}
    assert next_contract_key(data, "electricity") == "electricity_1"
    assert next_contract_key(data, "electricity") == "electricity_2"
    assert next_contract_key(data, "gas") == "gas_1"
    assert data[CONTRACT_NUMBERS] == {"electricity": 2, "gas": 1}


def test_deleted_key_is_never_reused() -> None:
    """The counter stays above a key whose contract was deleted."""
    data: dict[str, Any] = {
        "services": {"a": {"contracts": [{"contract_key": "water_1"}]}}
    }
    assert next_contract_key(data, "water") == "water_2"
    data["services"]["a"]["contracts"] = []
    assert next_contract_key(data, "water") == "water_3"


def test_keys_in_records_without_counter() -> None:
    """Older data without the counter continues after its highest key."""
    data: dict[str, Any] = {
        "services": {
            "a": {"contracts": [{"contract_key": "mobile_4"}]},
            "b": {"contracts": [{"contract_key": "mobile_x"}, {}]},
            "c": {},
        }
    }
    assert next_contract_key(data, "mobile") == "mobile_5"
    assert next_contract_key(data, "internet") == "internet_1"
