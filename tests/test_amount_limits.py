"""Limits of entered amounts and of imports (PAR-26, PAR-07 amended, B-03).

Every amount, price, quantity and factor entered through import, panel,
flows, `compare_offer` and `compare_bill` is below 10⁹ in absolute value; an
import or a panel draft is at most 1 MiB as JSON. Values already in the
store are not checked on reading. All data is synthetic.
"""

from __future__ import annotations

import json
from typing import Any

import pytest
from freezegun.api import FrozenDateTimeFactory
from homeassistant.config_entries import SOURCE_RECONFIGURE
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import ServiceValidationError
from pytest_homeassistant.typing import WebSocketGenerator

from custom_components.household_contracts.const import DOMAIN, SUBENTRY_TYPE_SERVICE

from .household import (
    NOON,
    contract,
    fee,
    period,
    record,
    service_id,
    setup_household,
    stored,
    subentry,
    uid,
    unit,
)

pytestmark = pytest.mark.usefixtures("recorder_mock")

TOO_LARGE = ["1E+80", "1E+999999", "1" * 60, "1000000000", "-1000000000"]
LARGEST = "999999999.999999"
NET = "contracts[0].price_periods[0].components[0].net"
MIB = 1024 * 1024


@pytest.fixture(autouse=True)
async def berlin(
    recorder_mock: Any, hass: HomeAssistant, freezer: FrozenDateTimeFactory
) -> None:
    """Local time zone Europe/Berlin, noon of the synthetic today."""
    await hass.config.async_set_time_zone("Europe/Berlin")
    freezer.move_to(NOON)


def power(net: str = "0.2500") -> dict[str, Any]:
    """Electricity from 2027-01-01 with a unit price and a base fee."""
    return record(
        contract(
            1,
            "electricity_1",
            "2027-01-01",
            period(1, "2027-01-01", unit(net), fee("10.00")),
            billing_first_end="2027-12-31",
        )
    )


async def household(hass: HomeAssistant, hass_storage: dict[str, Any]) -> Any:
    """One electricity service."""
    return await setup_household(hass, hass_storage, (subentry(1), power()))


async def export(hass: HomeAssistant) -> dict[str, Any]:
    """The export of the service."""
    return await hass.services.async_call(
        DOMAIN,
        "export_history",
        {"service": service_id(1)},
        blocking=True,
        return_response=True,
    )


async def dry_run(hass: HomeAssistant, data: dict[str, Any]) -> dict[str, Any]:
    """The dry run of an import."""
    return await hass.services.async_call(
        DOMAIN,
        "import_history",
        {"service": service_id(1), "data": data, "dry_run": True},
        blocking=True,
        return_response=True,
    )


def json_size(data: Any) -> int:
    """Size of the compact JSON of `data` in bytes."""
    text = json.dumps(data, separators=(",", ":"), ensure_ascii=False)
    return len(text.encode())


@pytest.mark.xfail(strict=True, reason="B-03")
@pytest.mark.parametrize("value", TOO_LARGE)
async def test_import_rejects_large_amounts(
    hass: HomeAssistant, hass_storage: dict[str, Any], value: str
) -> None:
    """`invalid_value` at the amount; nothing is saved (PAR-26)."""
    await household(hass, hass_storage)
    data = await export(hass)
    data["contracts"][0]["price_periods"][0]["components"][0]["net"] = value

    assert (await dry_run(hass, data))["findings"] == [
        {"code": "invalid_value", "path": NET}
    ]
    with pytest.raises(ServiceValidationError) as err:
        await hass.services.async_call(
            DOMAIN,
            "import_history",
            {"service": service_id(1), "data": data},
            blocking=True,
            return_response=True,
        )
    assert err.value.translation_key == "invalid_value"
    assert stored(hass_storage)["services"][service_id(1)] == power()


async def test_largest_amount_is_accepted(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """999,999,999.999999 is below the bound."""
    await household(hass, hass_storage)
    data = await export(hass)
    data["contracts"][0]["price_periods"][0]["components"][0]["net"] = LARGEST

    assert (await dry_run(hass, data))["valid"] is True


@pytest.mark.xfail(strict=True, reason="B-03")
@pytest.mark.parametrize(
    ("collection", "count", "path"),
    [
        ("components", 21, "components"),
        ("tax_periods", 101, "tax_periods"),
        ("conversion_periods", 101, "conversion_periods"),
    ],
)
async def test_import_limits_of_collections(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    collection: str,
    count: int,
    path: str,
) -> None:
    """20 components per price period, 100 tax and conversion periods per
    service (PAR-07 amended)."""
    await household(hass, hass_storage)
    data = await export(hass)
    if collection == "components":
        data["contracts"][0]["price_periods"][0]["components"] = [
            fee("1.00") for _ in range(count)
        ]
    elif collection == "tax_periods":
        data["tax_periods"] = [
            {"valid_from": f"{2000 + i // 12}-{i % 12 + 1:02d}-01", "rate": "19"}
            for i in range(count)
        ]
    else:
        data["conversion_periods"] = [
            {
                "valid_from": f"{2000 + i // 12}-{i % 12 + 1:02d}-01",
                "calorific_value": "11",
                "z_number": "0.95",
            }
            for i in range(count)
        ]

    assert (await dry_run(hass, data))["findings"] == [
        {"code": "import_limit", "path": path}
    ]


@pytest.mark.xfail(strict=True, reason="B-03")
async def test_import_of_more_than_one_mib(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """1 MiB + 1 byte as JSON is too large; unknown keys are still kept."""
    await household(hass, hass_storage)
    data = await export(hass)
    data["padding"] = ""
    data["padding"] = "x" * (MIB + 1 - json_size(data))
    assert json_size(data) == MIB + 1

    assert (await dry_run(hass, data))["findings"] == [
        {"code": "import_limit", "path": "data"}
    ]
    data["padding"] = data["padding"][:-1]
    assert (await dry_run(hass, data))["valid"] is True


@pytest.mark.xfail(strict=True, reason="B-03")
async def test_panel_rejects_large_amounts(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    hass_ws_client: WebSocketGenerator,
) -> None:
    """Gross and net entries of a draft; save stores nothing."""
    await household(hass, hass_storage)
    ws = await hass_ws_client(hass)

    async def call(name: str, **data: Any) -> Any:
        await ws.send_json_auto_id({"type": f"{DOMAIN}/{name}", **data})
        message = await ws.receive_json()
        assert message["success"], message
        return message["result"]

    read = await call("service", service_id=service_id(1))
    for value in TOO_LARGE:
        draft = json.loads(json.dumps(read["data"]))
        component = draft["contracts"][0]["price_periods"][0]["components"][0]
        component.update({"gross": value, "includes_tax": True})
        result = await call("validate", service_id=service_id(1), data=draft)
        assert [(f["code"], f["path"]) for f in result["findings"]] == [
            ("invalid_value", NET.removesuffix(".net") + ".gross")
        ], value
        draft = json.loads(json.dumps(read["data"]))
        component = draft["contracts"][0]["price_periods"][0]["components"][0]
        component["net"] = value
        result = await call(
            "save", service_id=service_id(1), data=draft, revision=read["revision"]
        )
        assert result["saved"] is False
        assert [(f["code"], f["path"]) for f in result["findings"]] == [
            ("invalid_value", NET)
        ], value
    assert stored(hass_storage)["services"][service_id(1)] == power()

    draft = json.loads(json.dumps(read["data"]))
    draft["padding"] = ""
    draft["padding"] = "x" * (MIB + 1 - json_size(draft))
    result = await call("validate", service_id=service_id(1), data=draft)
    assert [(f["code"], f["path"]) for f in result["findings"]] == [
        ("import_limit", "data")
    ]


@pytest.mark.xfail(strict=True, reason="B-03")
async def test_stored_large_amount_can_still_be_read(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    hass_ws_client: WebSocketGenerator,
) -> None:
    """A value already in the store is not checked on reading; the panel's
    service read does not fail on it (B-03)."""
    await setup_household(hass, hass_storage, (subentry(1), power("1E+60")))
    ws = await hass_ws_client(hass)
    await ws.send_json_auto_id(
        {"type": f"{DOMAIN}/service", "service_id": service_id(1)}
    )
    message = await ws.receive_json()

    assert message["success"], message
    component = message["result"]["data"]["contracts"][0]["price_periods"][0][
        "components"
    ][0]
    assert (
        component["net"]
        == "1000000000000000000000000000000000000000000000000000000000000"
    )


@pytest.mark.xfail(strict=True, reason="B-03")
async def test_flow_rejects_large_amounts(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """A component amount of 10⁹ or more is `invalid_value` in the flow."""
    entry = await household(hass, hass_storage)
    subentry_id = next(iter(entry.subentries))
    flow = await hass.config_entries.subentries.async_init(
        (entry.entry_id, SUBENTRY_TYPE_SERVICE),
        context={"source": SOURCE_RECONFIGURE, "subentry_id": subentry_id},
    )
    steps: list[dict[str, Any]] = [
        {"next_step_id": "price_periods"},
        {"next_step_id": "price_period_edit"},
        {"item": uid(1, 2)},
        {"valid_from": "2027-01-01"},
        {"next_step_id": "component_add"},
    ]
    for user_input in steps:
        flow = await hass.config_entries.subentries.async_configure(
            flow["flow_id"], user_input
        )
    assert flow["step_id"] == "component", flow
    for value in (1e80, 1e9, -1e9):
        result = await hass.config_entries.subentries.async_configure(
            flow["flow_id"],
            {
                "kind": "base_fee",
                "amount": value,
                "basis": "per_month",
                "taxed": True,
                "amounts_include_tax": True,
            },
        )
        assert result["errors"] == {"amount": "invalid_value"}, value


@pytest.mark.xfail(strict=True, reason="B-03")
async def test_comparisons_reject_large_amounts(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    hass_ws_client: WebSocketGenerator,
) -> None:
    """`compare_offer` and `compare_bill` report `invalid_value`."""
    await household(hass, hass_storage)
    ws = await hass_ws_client(hass)

    async def call(name: str, **data: Any) -> Any:
        await ws.send_json_auto_id({"type": f"{DOMAIN}/{name}", **data})
        message = await ws.receive_json()
        assert message["success"], message
        return message["result"]

    for value in TOO_LARGE:
        offer = {
            "supplier": "Synthetic Offer Power",
            "start": "2027-08-01",
            "components": [
                {"kind": "base_fee", "basis": "per_month", "net": value},
            ],
        }
        result = await call("compare_offer", service_id=service_id(1), offer=offer)
        assert result["valid"] is False
        assert [(f["code"], f["path"]) for f in result["findings"]] == [
            ("invalid_value", "offer.components[0].net")
        ], value
        result = await call(
            "compare_offer",
            service_id=service_id(1),
            offer={**offer, "components": [unit("0.30")]},
            consumption=value,
        )
        assert [(f["code"], f["path"]) for f in result["findings"]] == [
            ("invalid_value", "consumption")
        ], value
        bill = {"period_end": "2026-12-31", "total": value}
        result = await call(
            "compare_bill", service_id=service_id(1), contract_id=uid(1), bill=bill
        )
        assert result["valid"] is False
        assert ("invalid_value", "bill.total") in [
            (f["code"], f["path"]) for f in result["findings"]
        ], value
