"""Store of the hub (T-STO-01, T-STO-02: STO-01, STO-02, STO-04).

The deadlines and statistic of a service do not exist yet; the tests check
that the places clearing them are called with what they need.
"""

from __future__ import annotations

from collections.abc import Generator
from copy import deepcopy
from types import MappingProxyType
from typing import Any
from unittest.mock import AsyncMock, patch

import pytest
from homeassistant.config_entries import ConfigEntryState, ConfigSubentry
from homeassistant.core import HomeAssistant
from pytest_homeassistant.common import MockConfigEntry

from custom_components.household_contracts.const import (
    CONF_CURRENCY,
    CONF_SERVICE_ID,
    DOMAIN,
    STORAGE_KEY,
    STORAGE_MINOR_VERSION,
    STORAGE_VERSION,
    SUBENTRY_TYPE_SERVICE,
    TITLE,
)
from custom_components.household_contracts.runtime import HouseholdRuntime
from custom_components.household_contracts.store import HouseholdStore

from .conftest import CURRENCY, setup_hub

pytestmark = pytest.mark.usefixtures("recorder_mock")


def service_id(number: int) -> str:
    """A synthetic service ID."""
    return f"00000000-0000-4000-8000-{number:012d}"


def service_subentry(number: int, name: str = "Synthetic service") -> ConfigSubentry:
    """A service subentry with the master data of DAT-02."""
    return ConfigSubentry(
        data=MappingProxyType(
            {
                CONF_SERVICE_ID: service_id(number),
                "name": name,
                "category": "electricity",
            }
        ),
        subentry_type=SUBENTRY_TYPE_SERVICE,
        title=name,
        unique_id=service_id(number),
    )


async def setup_hub_with(
    hass: HomeAssistant, *subentries: ConfigSubentry
) -> MockConfigEntry:
    """Set up a hub that already has these subentries."""
    entry = MockConfigEntry(
        domain=DOMAIN,
        title=TITLE,
        data={CONF_CURRENCY: CURRENCY},
        subentries_data=[subentry.as_dict() for subentry in subentries],
    )
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    return entry


def stored_file(data: dict[str, Any], version: int, minor: int) -> dict[str, Any]:
    """The content of the store file."""
    return {
        "version": version,
        "minor_version": minor,
        "key": STORAGE_KEY,
        "data": data,
    }


def record(number: int) -> dict[str, Any]:
    """A synthetic store record of a service, with a key unknown to 1.1."""
    return {"contracts": [], "added_later": number}


@pytest.fixture
def cleanup() -> Generator[tuple[AsyncMock, AsyncMock, AsyncMock]]:
    """Watch what clears deadlines and statistics."""
    with (
        patch.object(
            HouseholdRuntime, "_async_remove_deadlines", autospec=True
        ) as deadlines,
        patch.object(
            HouseholdRuntime, "_async_clear_statistic", autospec=True
        ) as statistic,
        patch(
            "custom_components.household_contracts.async_clear_all_statistics"
        ) as all_statistics,
    ):
        yield deadlines, statistic, all_statistics


async def test_first_setup_creates_empty_store(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """The first setup saves an empty store with version and minor version."""
    entry = await setup_hub(hass)
    assert entry.state is ConfigEntryState.LOADED
    assert STORAGE_KEY == DOMAIN
    stored = hass_storage[STORAGE_KEY]
    assert stored["version"] == STORAGE_VERSION == 1
    assert stored["minor_version"] == STORAGE_MINOR_VERSION == 4
    assert stored["data"] == {"services": {}}
    assert entry.runtime_data.data == {"services": {}}


async def test_saved_data_survives_reload(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """A change is saved at once and loaded again after a reload."""
    entry = await setup_hub_with(hass, service_subentry(1))
    runtime = entry.runtime_data
    runtime.data["services"][service_id(1)]["contracts"] = [{"supplier": "Example"}]
    await runtime.async_save_and_recompute()
    expected = {
        "services": {service_id(1): {"contracts": [{"supplier": "Example"}]}},
    }
    assert hass_storage[STORAGE_KEY]["data"] == expected

    assert await hass.config_entries.async_reload(entry.entry_id)
    await hass.async_block_till_done()
    assert entry.state is ConfigEntryState.LOADED
    assert entry.runtime_data.data == expected


async def test_unload_keeps_store(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """Unloading the hub keeps the store."""
    entry = await setup_hub(hass)
    assert await hass.config_entries.async_unload(entry.entry_id)
    assert entry.state is ConfigEntryState.NOT_LOADED
    assert hass_storage[STORAGE_KEY]["data"] == {"services": {}}


async def test_hub_removal_deletes_store(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    cleanup: tuple[AsyncMock, AsyncMock, AsyncMock],
) -> None:
    """Removing the hub deletes the store file and all statistics."""
    entry = await setup_hub(hass)
    assert STORAGE_KEY in hass_storage
    await hass.config_entries.async_remove(entry.entry_id)
    await hass.async_block_till_done()
    assert STORAGE_KEY not in hass_storage
    cleanup[2].assert_awaited_once_with(hass)


async def test_setup_gives_each_service_a_record(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """A subentry without a record gets an empty one at setup."""
    existing = {"services": {service_id(1): record(1)}, "added_later": True}
    hass_storage[STORAGE_KEY] = stored_file(deepcopy(existing), 1, 1)

    await setup_hub_with(hass, service_subentry(1), service_subentry(2))

    assert hass_storage[STORAGE_KEY]["data"] == {
        "services": {service_id(1): record(1), service_id(2): {}},
        "added_later": True,
    }


async def test_added_subentry_gets_empty_record(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """A service added to a loaded hub gets an empty record."""
    entry = await setup_hub(hass)
    hass.config_entries.async_add_subentry(entry, service_subentry(1))
    await hass.async_block_till_done()

    assert hass_storage[STORAGE_KEY]["data"] == {"services": {service_id(1): {}}}
    assert entry.runtime_data.data == {"services": {service_id(1): {}}}


async def test_removed_service_is_deleted(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    cleanup: tuple[AsyncMock, AsyncMock, AsyncMock],
) -> None:
    """Removing a service deletes its record and clears what belongs to it."""
    hass_storage[STORAGE_KEY] = stored_file(
        {"services": {service_id(1): record(1), service_id(2): record(2)}}, 1, 1
    )
    entry = await setup_hub_with(
        hass, service_subentry(1, "First"), service_subentry(2, "Second")
    )
    deadlines, statistic, _ = cleanup
    deadlines.assert_not_awaited()
    removed = next(
        subentry
        for subentry in entry.subentries.values()
        if subentry.unique_id == service_id(1)
    )

    hass.config_entries.async_remove_subentry(entry, removed.subentry_id)
    await hass.async_block_till_done()

    assert hass_storage[STORAGE_KEY]["data"] == {"services": {service_id(2): record(2)}}
    deadlines.assert_awaited_once()
    _, removed_record, service = deadlines.await_args.args
    assert removed_record == record(1)
    # The runtime that knew the service reports its name.
    assert service.name == "First"
    statistic.assert_awaited_once()
    assert statistic.await_args.args[1] == service_id(1)


async def test_service_removed_while_not_loaded(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    cleanup: tuple[AsyncMock, AsyncMock, AsyncMock],
) -> None:
    """A record without a subentry is deleted at the next setup."""
    hass_storage[STORAGE_KEY] = stored_file(
        {"services": {service_id(1): record(1)}}, 1, 1
    )
    await setup_hub(hass)

    assert hass_storage[STORAGE_KEY]["data"] == {"services": {}}
    deadlines, statistic, _ = cleanup
    deadlines.assert_awaited_once()
    assert deadlines.await_args.args[1:] == (record(1), None)
    statistic.assert_awaited_once()


class NewerStore(HouseholdStore):
    """The store of a later release with a higher minor version."""

    def __init__(self, hass: HomeAssistant) -> None:
        """Raise the minor version."""
        super().__init__(hass)
        self.minor_version = STORAGE_MINOR_VERSION + 1

    async def _async_migrate_func(
        self,
        old_major_version: int,
        old_minor_version: int,
        old_data: dict[str, Any],
    ) -> dict[str, Any]:
        """An idempotent step: add a key if it is missing."""
        old_data.setdefault("from_minor_2", "default")
        return old_data


async def test_newer_minor_version_is_kept(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """Downgrade and upgrade again: nothing of the newer data is lost."""
    newer = {
        "services": {service_id(1): record(1)},
        "from_minor_2": "kept",
    }
    hass_storage[STORAGE_KEY] = stored_file(
        deepcopy(newer), STORAGE_VERSION, STORAGE_MINOR_VERSION + 1
    )

    entry = await setup_hub_with(hass, service_subentry(1))

    assert entry.state is ConfigEntryState.LOADED
    assert hass_storage[STORAGE_KEY] == stored_file(
        newer, STORAGE_VERSION, STORAGE_MINOR_VERSION
    )

    # A save by this release keeps the unknown keys.
    await entry.runtime_data.async_save_and_recompute()
    assert hass_storage[STORAGE_KEY]["data"] == newer
    assert await hass.config_entries.async_unload(entry.entry_id)

    # The newer release migrates the file again.
    assert await NewerStore(hass).async_load() == newer
    assert hass_storage[STORAGE_KEY] == stored_file(
        newer, STORAGE_VERSION, STORAGE_MINOR_VERSION + 1
    )


async def test_newer_major_version_fails_setup(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """A higher major version fails setup and the file stays unchanged."""
    newer = stored_file({"other_layout": [1]}, STORAGE_VERSION + 1, 1)
    hass_storage[STORAGE_KEY] = deepcopy(newer)
    entry = MockConfigEntry(domain=DOMAIN, data={CONF_CURRENCY: CURRENCY})
    entry.add_to_hass(hass)

    assert not await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()

    assert entry.state is ConfigEntryState.SETUP_ERROR
    assert entry.error_reason_translation_key == "unsupported_store_version"
    assert hass_storage[STORAGE_KEY] == newer
