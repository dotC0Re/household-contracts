"""The store `.storage/household_contracts` (STO-01, STO-02, STO-04 to STO-08).

The content is a plain mapping with the field names of chapter 3; the service
records are keyed by `service_id`. It is changed in place and never rebuilt,
so keys written by a newer release survive a save. A new service
record is empty: a missing collection in it means an empty one.

Spec: STO-02.
"""

from __future__ import annotations

from collections.abc import Iterable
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
        raised when the file is saved.

        Spec: STO-05, STO-06, STO-07, STO-08.
        """
        if (
            old_major_version != STORAGE_VERSION
            or old_minor_version > STORAGE_MINOR_VERSION
        ):
            raise NotImplementedError
        return old_data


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
