"""Store 1.6 without source references and lead days per contract (T-STO-06:
STO-09, REM-02, REM-04, D-165).

All data is synthetic.
"""

from __future__ import annotations

import json
from copy import deepcopy
from typing import Any

import pytest
from homeassistant.core import HomeAssistant
from pytest_homeassistant.common import MockConfigEntry

from custom_components.household_contracts.const import (
    CONF_CURRENCY,
    DOMAIN,
    STORAGE_KEY,
    STORAGE_MINOR_VERSION,
    STORAGE_VERSION,
    TITLE,
)
from custom_components.household_contracts.infra.store import drop_removed_keys

from .builders import household as h
from .builders.store import stored_file

pytestmark = pytest.mark.usefixtures("recorder_mock")

GUARANTEE_UNTIL = "2027-08-11"
REF = "Synthetic reference"


@pytest.fixture(autouse=True)
def local_time(berlin: Any) -> None:
    """Europe/Berlin at noon of the synthetic today, before any hub setup."""


def with_removed_keys() -> dict[str, Any]:
    """A 1.5 file: `source_ref` on every item, `lead_days` on two contracts."""
    item = {"source_ref": REF}
    first = h.contract(
        1,
        "electricity_1",
        "2027-01-01",
        guarantee_type="fixed_price",
        guarantee_until=GUARANTEE_UNTIL,
        lead_days={"price_guarantee_end": 10},
        notices=[
            {
                "notice_id": h.uid(1, 3),
                "received": "2027-05-02",
                "effective": "2027-09-01",
                "kind": "terms",
                **item,
            }
        ],
        bonuses=[
            {
                "bonus_id": h.uid(1, 4),
                "label": "Synthetic bonus",
                "amount": "50.00",
                "expected": "2027-12-01",
                **item,
            }
        ],
        advances=[
            {
                "advance_id": h.uid(1, 5),
                "valid_from": "2027-01-01",
                "amount": "80.00",
                **item,
            }
        ],
        bills=[
            {
                "bill_id": h.uid(1, 6),
                "billed_from": "2027-01-01",
                "billed_to": "2027-05-31",
                "period_end": "2027-05-31",
                "total": "900.00",
                **item,
            }
        ],
        **item,
    )
    first["price_periods"][0].update(item)
    second = h.contract(
        2,
        "electricity_2",
        "2026-01-01",
        h.period(2, "2026-01-01", valid_to="2026-12-31"),
        end="2026-12-31",
        lead_days={"price_guarantee_end": 120},
        **item,
    )
    record = h.record(first, second, conversions=(("2000-01-01", "10", "0.95"),))
    for name in ("tax_periods", "conversion_periods"):
        for entry in record[name]:
            entry.update(item)
    return {"services": {h.service_id(1): record}}


def has_removed_key(value: Any) -> bool:
    """Whether `source_ref` or `lead_days` occurs anywhere in `value`."""
    text = json.dumps(value)
    return '"source_ref"' in text or '"lead_days"' in text


def test_migration_is_idempotent() -> None:
    """Both keys go, every other key stays; a second run changes nothing."""
    content = with_removed_keys()
    assert has_removed_key(content)
    migrated = drop_removed_keys(deepcopy(content))
    assert not has_removed_key(migrated)
    contract = migrated["services"][h.service_id(1)]["contracts"][0]
    assert contract["guarantee_until"] == GUARANTEE_UNTIL
    assert contract["bills"][0]["total"] == "900.00"
    assert drop_removed_keys(deepcopy(migrated)) == migrated


async def setup(
    hass: HomeAssistant, hass_storage: dict[str, Any], options: dict[str, Any]
) -> MockConfigEntry:
    """A hub with these options over the 1.5 file."""
    hass_storage[STORAGE_KEY] = stored_file(with_removed_keys(), 1, 5)
    entry = MockConfigEntry(
        domain=DOMAIN,
        title=TITLE,
        data={CONF_CURRENCY: "EUR"},
        options=options,
        subentries_data=[h.subentry(1).as_dict()],
    )
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    return entry


def remind_on(entry: MockConfigEntry) -> str:
    """The reminder day of the first contract's price guarantee."""
    (deadline,) = [
        r
        for r in entry.runtime_data.service_deadlines(h.service_id(1))
        if r["key"] == "electricity_1.price_guarantee_end"
    ]
    assert "source_ref" not in deadline
    return str(deadline["remind_on"])


@pytest.mark.parametrize(
    ("options", "expected"),
    [({}, "2027-06-16"), ({"lead_price_guarantee_end": 30}, "2027-07-12")],
)
async def test_version_1_5_file_is_migrated(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    options: dict[str, Any],
    expected: str,
) -> None:
    """A 1.5 file loads without both keys and is saved as 1.6; the reminder
    follows the hub options (default 56 days), not the dropped lead days."""
    entry = await setup(hass, hass_storage, options)
    runtime = entry.runtime_data
    assert not has_removed_key(runtime.data)
    assert remind_on(entry) == expected
    models = runtime.models[h.service_id(1)]
    assert models.contracts[0].extra == {}

    await runtime.async_save_and_recompute()
    saved = hass_storage[STORAGE_KEY]
    assert (saved["version"], saved["minor_version"]) == (STORAGE_VERSION, 6)
    assert STORAGE_MINOR_VERSION == 6
    assert not has_removed_key(saved["data"])


async def test_import_of_an_older_export_drops_both_keys(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """An export of 0.9.1 with both keys imports without findings or changes,
    and neither key is stored or exported again."""
    entry = await setup(hass, hass_storage, {})
    exported = await hass.services.async_call(
        DOMAIN,
        "export_history",
        {"service": h.service_id(1)},
        blocking=True,
        return_response=True,
    )
    assert exported is not None
    assert not has_removed_key(exported)

    older = deepcopy(exported)
    for contract in older["contracts"]:
        contract["source_ref"] = REF
        contract["lead_days"] = {"price_guarantee_end": 10}
        for name in ("price_periods", "notices", "bonuses", "advances", "bills"):
            for item in contract.get(name) or []:
                item["source_ref"] = REF
    for name in ("tax_periods", "conversion_periods"):
        for item in older.get(name) or []:
            item["source_ref"] = REF

    async def load(dry_run: bool) -> Any:
        return await hass.services.async_call(
            DOMAIN,
            "import_history",
            {"service": h.service_id(1), "data": deepcopy(older), "dry_run": dry_run},
            blocking=True,
            return_response=True,
        )

    dry = await load(True)
    assert dry["valid"] is True, dry
    assert dry["findings"] == []
    response = await load(False)
    assert response == {"dry_run": False, "changes": []}
    assert not has_removed_key(hass_storage[STORAGE_KEY]["data"])
    assert not has_removed_key(entry.runtime_data.data)
