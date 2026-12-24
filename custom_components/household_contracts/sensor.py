"""Entities of the hub and its services.

The hub device has the open-deadlines entity; every service device has a
contract entity, a next-deadline entity, an expected-balance entity and, for
categories with a price entity, the price entity. All read the
runtime after each recomputation.

Spec: IFC-01, ENE-01, IFC-12, DAT-03.
"""

from __future__ import annotations

from datetime import date
from typing import Any

from homeassistant.components.sensor import (
    SensorDeviceClass,
    SensorEntity,
    SensorStateClass,
)
from homeassistant.const import MATCH_ALL
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.device_registry import DeviceEntryType, DeviceInfo
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback

from .const import (
    DOMAIN,
    INTERFACE_VERSION,
    KEY_CONTRACT,
    KEY_EXPECTED_BALANCE,
    KEY_NEXT_DEADLINE,
    KEY_OPEN_DEADLINES,
    KEY_PRICE,
    OPEN_DEADLINES_ENTITY_ID,
)
from .core.categories import consumption_unit, policy
from .core.constants import GAS_UNIT_KWH
from .core.model.entities import Contract, Duration, Service
from .core.terms import contract_on, next_possible_end
from .infra.runtime.runtime import HouseholdConfigEntry, HouseholdRuntime, ServiceInfo

PARALLEL_UPDATES = 0


async def async_setup_entry(
    hass: HomeAssistant,
    entry: HouseholdConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
) -> None:
    """Add the hub entity and the entities of every service."""
    runtime = entry.runtime_data
    async_add_entities([OpenDeadlinesSensor(runtime)])
    for info in runtime.services.values():
        entities: list[SensorEntity] = [
            ContractSensor(runtime, info),
            NextDeadlineSensor(runtime, info),
            ExpectedBalanceSensor(runtime, info),
        ]
        if policy(info.data.get("category")).price_entity:
            entities.insert(0, PriceSensor(runtime, info))
        async_add_entities(entities, config_subentry_id=info.subentry_id)


def _duration(value: Duration | None) -> dict[str, Any] | None:
    """A duration as an attribute value."""
    return None if value is None else {"number": value.number, "unit": value.unit}


def _iso(value: date | None) -> str | None:
    return None if value is None else value.isoformat()


class HouseholdEntity(SensorEntity):
    """An entity that follows the recomputations of the runtime."""

    _attr_has_entity_name = True
    _attr_should_poll = False

    def __init__(self, runtime: HouseholdRuntime, key: str) -> None:
        """Bind the entity to the runtime; `key` names it. Spec: ARC-05, IFC-01."""
        self.runtime = runtime
        self._attr_translation_key = key

    async def async_added_to_hass(self) -> None:
        """Follow the recomputations."""
        self.async_on_remove(self.runtime.async_add_listener(self._async_updated))

    @callback
    def _async_updated(self) -> None:
        self.async_write_ha_state()


class OpenDeadlinesSensor(HouseholdEntity):
    """Number of listed deadlines with their records. Spec: IFC-01."""

    # The records have no history value and may exceed the recorder's
    # attribute limit (D-12).
    _unrecorded_attributes = frozenset({"deadlines", "unevaluated_services"})

    def __init__(self, runtime: HouseholdRuntime) -> None:
        """Hub entity with the fixed entity ID in every language. Spec: D-16."""
        super().__init__(runtime, KEY_OPEN_DEADLINES)
        entry = runtime.entry
        self.entity_id = OPEN_DEADLINES_ENTITY_ID
        self._attr_unique_id = f"{entry.entry_id}_{KEY_OPEN_DEADLINES}"
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, entry.entry_id)},
            name=entry.title,
            entry_type=DeviceEntryType.SERVICE,
        )

    @property
    def native_value(self) -> int:
        """Number of listed deadlines."""
        return len(self.runtime.deadlines)

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """The records sorted by `date`, then `key`, the services whose
        deadlines are missing from them, and the interface version.

        Spec: IFC-01, IFC-27, IFC-28.
        """
        return {
            "deadlines": self.runtime.deadlines,
            "unevaluated_services": self.runtime.unevaluated_services,
            "interface_version": INTERFACE_VERSION,
        }


class ServiceEntity(HouseholdEntity):
    """An entity of a service device."""

    def __init__(self, runtime: HouseholdRuntime, info: ServiceInfo, key: str) -> None:
        """The service device carries the service name. Spec: IFC-01."""
        super().__init__(runtime, key)
        self.service_id = info.service_id
        self._attr_unique_id = f"{info.service_id}_{key}"
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, info.service_id)},
            name=info.name,
            entry_type=DeviceEntryType.SERVICE,
        )

    @property
    def service(self) -> Service | None:
        """The service model of the last recomputation."""
        return self.runtime.models.get(self.service_id)


class PriceSensor(ServiceEntity):
    """Gross unit price in force today. Spec: IFC-01, ENE-01, CAL-04, CAL-05."""

    _attr_state_class = SensorStateClass.MEASUREMENT
    _attr_suggested_display_precision = 4

    def __init__(self, runtime: HouseholdRuntime, info: ServiceInfo) -> None:
        """Unit `<currency>/<unit>`. Spec: DAT-03."""
        super().__init__(runtime, info, KEY_PRICE)
        unit = consumption_unit(
            info.data.get("category"), info.data.get("gas_unit") or GAS_UNIT_KWH
        )
        self._attr_native_unit_of_measurement = f"{runtime.currency}/{unit}"

    @property
    def native_value(self) -> float | None:
        """Gross price, converted from the exact value. Spec: CAL-01."""
        price = self.runtime.price_today(self.service_id)
        return None if price is None else float(price.gross)

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """`valid_from`, `contract_key`, `net`, `tax_rate`, `factor` (gas in m³)."""
        price = self.runtime.price_today(self.service_id)
        if price is None:
            return {}
        attributes: dict[str, Any] = {
            "valid_from": price.valid_from.isoformat(),
            "contract_key": price.contract_key,
            "net": float(price.net),
            "tax_rate": None if price.tax_rate is None else float(price.tax_rate),
        }
        if price.factor is not None:
            attributes["factor"] = float(price.factor)
        return attributes


class ContractSensor(ServiceEntity):
    """Supplier and tariff of the contract in force today. Spec: IFC-01."""

    def __init__(self, runtime: HouseholdRuntime, info: ServiceInfo) -> None:
        """Contract entity of a service."""
        super().__init__(runtime, info, KEY_CONTRACT)

    def _contract(self) -> Contract | None:
        service = self.service
        return None if service is None else contract_on(service, self.runtime.today())

    @property
    def native_value(self) -> str | None:
        """`supplier` and `tariff`; unknown without a contract today."""
        contract = self._contract()
        return None if contract is None else contract.label

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """The contract's key, dates, notice period, guarantee and outcome."""
        contract = self._contract()
        if contract is None:
            return {}
        return {
            "contract_key": contract.contract_key,
            "start": contract.start.isoformat(),
            "end": _iso(contract.end),
            "next_possible_end": _iso(
                next_possible_end(contract, self.runtime.today())
            ),
            "notice_period": _duration(contract.notice_period),
            "guarantee_type": contract.guarantee_type,
            "guarantee_until": _iso(contract.guarantee_until),
            "outcome": contract.outcome,
        }


class NextDeadlineSensor(ServiceEntity):
    """Date of the service's earliest listed deadline. Spec: IFC-01."""

    _attr_device_class = SensorDeviceClass.DATE

    def __init__(self, runtime: HouseholdRuntime, info: ServiceInfo) -> None:
        """Next-deadline entity of a service."""
        super().__init__(runtime, info, KEY_NEXT_DEADLINE)

    def _next(self) -> dict[str, Any] | None:
        records = self.runtime.service_deadlines(self.service_id)
        return records[0] if records else None

    @property
    def native_value(self) -> date | None:
        """The `date` of the earliest listed deadline."""
        record = self._next()
        return None if record is None else date.fromisoformat(record["date"])

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """`key` and `kind` of that deadline."""
        record = self._next()
        return {} if record is None else {"key": record["key"], "kind": record["kind"]}


class ExpectedBalanceSensor(ServiceEntity):
    """Expected balance of the current billing period.

    Positive is money for the household. Unknown without a contract
    with billing data today. No attribute is recorded, so no daily history
    of amounts builds up.

    Spec: IFC-12, CAL-12, F-33, D-12, SEC-07.
    """

    _attr_device_class = SensorDeviceClass.MONETARY
    _attr_state_class = SensorStateClass.TOTAL
    _attr_suggested_display_precision = 2
    _unrecorded_attributes = frozenset({MATCH_ALL})

    def __init__(self, runtime: HouseholdRuntime, info: ServiceInfo) -> None:
        """In the household currency. Spec: DAT-01."""
        super().__init__(runtime, info, KEY_EXPECTED_BALANCE)
        self._attr_native_unit_of_measurement = runtime.currency

    @property
    def native_value(self) -> float | None:
        """The balance, converted from the exact value. Spec: CAL-01."""
        balance = self.runtime.balances.get(self.service_id)
        return None if balance is None else float(balance.balance)

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """Period, advances, costs, projection and recommendations."""
        balance = self.runtime.balances.get(self.service_id)
        return {} if balance is None else balance.attributes()
