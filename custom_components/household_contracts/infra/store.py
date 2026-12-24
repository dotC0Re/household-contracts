"""The store `.storage/household_contracts` (STO-01, STO-02, STO-04 to STO-10).

The content is a plain mapping with the field names of chapter 3; the service
records are keyed by `service_id`. It is changed in place and never rebuilt,
so keys written by a newer release survive a save. A new service
record is empty: a missing collection in it means an empty one.

Spec: STO-02.
"""

from __future__ import annotations

from collections.abc import Iterable, Iterator
from typing import Any, override

from homeassistant.core import HomeAssistant
from homeassistant.helpers.storage import Store

from ..const import STORAGE_KEY, STORAGE_MINOR_VERSION, STORAGE_VERSION
from ..core.constants import SERVICES

type ServiceRecord = dict[str, Any]
type StoreData = dict[str, Any]


class HouseholdStore(Store[StoreData]):
    """The one store of the hub, part of every Home Assistant backup."""

    def __init__(self, hass: HomeAssistant) -> None:
        """Bind the store to its file and versions."""
        super().__init__(
            hass, STORAGE_VERSION, STORAGE_KEY, minor_version=STORAGE_MINOR_VERSION
        )

    @override
    async def _async_migrate_func(
        self, old_major_version: int, old_minor_version: int, old_data: StoreData
    ) -> StoreData:
        """Migrate an older file, and read a newer minor version as it is.

        Raising `NotImplementedError` for a newer minor version of the same
        major version makes Home Assistant keep the content unchanged. A newer
        major version never gets here: loading it fails. Version 1.1 is the
        first one; steps of later minor versions go here and must be
        idempotent, because a newer file saved by an older release is migrated
        again. 1.1 to 1.2, 1.2 to 1.3, 1.3 to 1.4
        and 1.4 to 1.5 have no step: a missing `bonuses`,
        `advances` or `bills` is empty, a missing `billing_first_end` is
        none, a missing `billing_months` is 12, a missing `in_arrears` is
        false and a missing `raised` is unset, so only the minor version is
        raised when the file is saved. 1.5 to 1.6 deletes the removed keys
        (`drop_removed_keys`); a 1.6 file saved as 1.5 by an older release
        is migrated again. 1.6 to 1.7 has no step: a completion without
        `completed_end` is one an administrator reopens.

        Spec: STO-05, STO-06, STO-07, STO-08, STO-09, STO-10.
        """
        if (
            old_major_version != STORAGE_VERSION
            or old_minor_version > STORAGE_MINOR_VERSION
        ):
            raise NotImplementedError
        if old_minor_version < 6:
            drop_removed_keys(old_data)
        return old_data


# The collections of a service record and of a contract whose items carried
# `source_ref` (DAT-04 to DAT-18).
_SERVICE_ITEMS = ("tax_periods", "conversion_periods")
_CONTRACT_ITEMS = ("price_periods", "notices", "bonuses", "advances", "bills")


def _items(value: object) -> Iterator[dict[str, object]]:
    """The mapping items of a stored list; anything else is left alone."""
    if isinstance(value, list):
        yield from (item for item in value if isinstance(item, dict))


def drop_removed_keys(data: StoreData) -> StoreData:
    """Delete `source_ref` from every item and `lead_days` from every
    contract, in place; idempotent.

    Both were optional and unset means the same as absent, so this is a
    minor change.

    Spec: STO-09, REM-02, REM-04.
    """
    services = data.get(SERVICES)
    if not isinstance(services, dict):
        return data
    for record in services.values():
        if not isinstance(record, dict):
            continue
        for name in _SERVICE_ITEMS:
            for item in _items(record.get(name)):
                item.pop("source_ref", None)
        for contract in _items(record.get("contracts")):
            contract.pop("source_ref", None)
            contract.pop("lead_days", None)
            for name in _CONTRACT_ITEMS:
                for item in _items(contract.get(name)):
                    item.pop("source_ref", None)
    return data


def empty_data() -> StoreData:
    """Content of a new store: no services yet."""
    return {SERVICES: {}}


def reconcile_services(
    data: StoreData, service_ids: Iterable[str]
) -> tuple[list[str], dict[str, ServiceRecord]]:
    """Make the service records match the service subentries.

    Changes `data` in place: every new service gets an empty record, and the
    record of a service without a subentry is taken out. Returns the IDs of the
    added records and the removed records.

    Spec: STO-04.
    """
    wanted = list(service_ids)
    services: dict[str, ServiceRecord] = data.setdefault(SERVICES, {})
    added = [service_id for service_id in wanted if service_id not in services]
    for service_id in added:
        services[service_id] = {}
    removed = {
        service_id: services.pop(service_id)
        for service_id in list(services)
        if service_id not in wanted
    }
    return added, removed
