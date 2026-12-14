"""Websocket commands of the panel (T-IFC-12, T-IFC-13, T-IFC-14, T-SEC-06).

IFC-14 to IFC-18, ARC-09, SEC-08, D-52, D-53. All data is synthetic.
"""

from __future__ import annotations

import logging
from copy import deepcopy
from typing import Any

import pytest
from freezegun.api import FrozenDateTimeFactory
from homeassistant.core import HomeAssistant
from pytest_homeassistant.common import MockConfigEntry
from pytest_homeassistant.typing import WebSocketGenerator

from custom_components.household_contracts.const import DOMAIN

from . import test_forecast_interface as forecast
from .household import (
    NOON,
    capture,
    changes,
    contract,
    fee,
    months,
    period,
    record,
    service_id,
    setup_household,
    stored,
    subentry,
    uid,
    unit,
)
from .test_service_flow import Flow, add_tax

pytestmark = pytest.mark.usefixtures("recorder_mock")

COMMANDS = (
    "overview",
    "service",
    "validate",
    "save",
    "subscribe",
    "costs",
    "compare_offer",
)


@pytest.fixture(autouse=True)
async def berlin(
    recorder_mock: Any, hass: HomeAssistant, freezer: FrozenDateTimeFactory
) -> None:
    """Local time zone Europe/Berlin, noon of the synthetic today."""
    await hass.config.async_set_time_zone("Europe/Berlin")
    freezer.move_to(NOON)


def power() -> dict[str, Any]:
    """Electricity: an ended contract and a running one with a notice."""
    return record(
        contract(
            1,
            "electricity_1",
            "2025-01-01",
            period(1, "2025-01-01", unit("0.2500"), fee("10.00")),
            end="2026-12-31",
            outcome="switched",
            deadline_states={
                "electricity_1.term_end": {
                    "completed": "2026-11-01",
                    "decision": "switched",
                },
                "electricity_1.cancel_by.1": {"skipped": True},
            },
        ),
        contract(
            2,
            "electricity_2",
            "2027-01-01",
            period(2, "2027-01-01", unit("0.3000"), fee("12.00")),
            renewal="fixed",
            minimum_term=12,
            renewal_months=12,
            notice_period=months(1),
            guarantee_type="fixed_price",
            guarantee_until="2027-12-31",
        ),
    )


def internet() -> dict[str, Any]:
    """An internet service without any contract."""
    return record()


async def household(hass: HomeAssistant, hass_storage: dict[str, Any]):
    """Power and an internet service without contract."""
    return await setup_household(
        hass,
        hass_storage,
        (subentry(1), power()),
        (subentry(2, "Synthetic internet", "internet"), internet()),
    )


class Client:
    """A websocket client that numbers its commands."""

    def __init__(self, ws: Any) -> None:
        """Wrap the test client."""
        self.ws = ws

    async def call(self, name: str, **data: Any) -> dict[str, Any]:
        """Send a command and return the whole response message."""
        await self.ws.send_json_auto_id({"type": f"{DOMAIN}/{name}", **data})
        return await self.ws.receive_json()

    async def result(self, name: str, **data: Any) -> Any:
        """Send a command and return its result; it must succeed."""
        message = await self.call(name, **data)
        assert message["success"], message
        return message["result"]


@pytest.fixture
async def client(hass: HomeAssistant, hass_ws_client: WebSocketGenerator) -> Client:
    """A client of an administrator."""
    return Client(await hass_ws_client(hass))


# --- T-IFC-12: overview and service read ----------------------------------------------


async def test_overview_with_and_without_contract(
    hass: HomeAssistant, hass_storage: dict[str, Any], client: Client
) -> None:
    """Contract, price and deadlines today; a service without contract."""
    entry = await household(hass, hass_storage)
    result = await client.result("overview")
    assert result["currency"] == "CHF"
    assert result["today"] == "2027-06-15"
    assert result["entry_id"] == entry.entry_id
    power_item, internet_item = result["services"]
    assert power_item["service_id"] == service_id(1)
    assert power_item["name"] == "Synthetic power"
    assert power_item["category"] == "electricity"
    assert power_item["meter"] is False
    assert power_item["readable"] is True
    assert len(power_item["revision"]) == 32
    assert power_item["contract"] == {
        "contract_key": "electricity_2",
        "contract_id": uid(2),
        "supplier": "Supplier A",
        "tariff": None,
        "start": "2027-01-01",
        "end": None,
        "next_possible_end": "2027-12-31",
        "guarantee_type": "fixed_price",
        "guarantee_until": "2027-12-31",
        "outcome": None,
    }
    assert power_item["price"] == {
        "unit": "kWh",
        "gross_per_unit": pytest.approx(0.357),
        "net_per_unit": pytest.approx(0.3),
        "tax_rate": 19.0,
        "valid_from": "2027-01-01",
        "contract_key": "electricity_2",
        "fixed_per_year": pytest.approx(12 * 12 * 1.19),
    }
    listed = entry.runtime_data.service_deadlines(service_id(1))
    assert power_item["open_deadlines"] == len(listed) > 0
    assert power_item["next_deadline"] == listed[0]
    assert power_item["balance"] is None
    assert power_item["gaps"] == []
    assert power_item["link"] == {
        "entry_id": entry.entry_id,
        "subentry_id": entry.runtime_data.services[service_id(1)].subentry_id,
        "url": (
            "/config/integrations/integration/household_contracts"
            f"#config_entry={entry.entry_id}"
        ),
    }

    assert internet_item["category"] == "internet"
    assert internet_item["contract"] is None
    assert internet_item["price"] is None
    assert internet_item["next_deadline"] is None
    assert internet_item["open_deadlines"] == 0


async def test_overview_with_meter_and_balance(
    hass: HomeAssistant, hass_storage: dict[str, Any], client: Client
) -> None:
    """A bound meter and an expected balance (IFC-12); a service without."""
    await forecast.setup(hass, hass_storage)
    result = await client.result("overview")
    power_item, insurance_item = sorted(
        result["services"], key=lambda item: item["category"]
    )
    assert power_item["meter"] is True
    state = hass.states.get(forecast.BALANCE)
    assert power_item["balance"]["balance"] == float(state.state)
    assert power_item["balance"]["period_end"] == "2027-12-31"
    assert insurance_item["category"] == "insurance"
    assert insurance_item["meter"] is False
    assert insurance_item["balance"] is None
    assert insurance_item["price"]["gross_per_unit"] is None
    assert insurance_item["price"]["fixed_per_year"] == 120.0


async def test_service_read(
    hass: HomeAssistant, hass_storage: dict[str, Any], client: Client
) -> None:
    """Export with gross values, revision, all deadlines, tax rates and link."""
    entry = await household(hass, hass_storage)
    result = await client.result("service", service_id=service_id(1))
    assert result["service_id"] == service_id(1)
    assert result["category"] == "electricity"
    assert result["currency"] == "CHF"
    assert result["meter"] is False
    overview = await client.result("overview")
    assert result["revision"] == overview["services"][0]["revision"]
    data = result["data"]
    assert data["format_version"] == 1
    components = data["contracts"][1]["price_periods"][0]["components"]
    assert [(c["net"], c["gross"]) for c in components] == [
        ("0.3000", "0.357"),
        ("12.00", "14.28"),
    ]
    assert result["tax_rates"] == [{"valid_from": "2000-01-01", "rate": "19"}]
    assert result["link"]["entry_id"] == entry.entry_id

    states = {(r["key"], r["state"]) for r in result["deadlines"]}
    assert ("electricity_1.term_end", "completed") in states
    assert ("electricity_1.cancel_by.1", "skipped") in states
    listed = entry.runtime_data.service_deadlines(service_id(1))
    assert {r["key"] for r in listed} == {
        r["key"] for r in result["deadlines"] if r["state"] == "open"
    }
    completed = next(
        r for r in result["deadlines"] if r["key"] == "electricity_1.term_end"
    )
    assert completed["decision"] == "switched"
    assert completed["completed"] == "2026-11-01"


async def test_unknown_service(
    hass: HomeAssistant, hass_storage: dict[str, Any], client: Client
) -> None:
    """An unknown service gives `unknown_service` with its translation key."""
    await household(hass, hass_storage)
    message = await client.call("service", service_id="no-such-service")
    assert message["success"] is False
    assert message["error"]["code"] == "unknown_service"
    assert message["error"]["translation_key"] == "unknown_service"
    assert message["error"]["translation_domain"] == DOMAIN


def _command(name: str) -> dict[str, Any]:
    """The smallest valid input of a command."""
    return {
        "overview": {},
        "service": {"service_id": service_id(1)},
        "validate": {"service_id": service_id(1), "data": {}},
        "save": {"service_id": service_id(1), "data": {}, "revision": "x"},
        "subscribe": {},
        "costs": {"year": 2027},
        "compare_offer": {"service_id": service_id(1), "offer": {}},
    }[name]


async def test_non_admin_is_rejected(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    hass_ws_client: WebSocketGenerator,
    hass_read_only_access_token: str,
) -> None:
    """Every command is for administrators only (F-38, SEC-08)."""
    await household(hass, hass_storage)
    before = deepcopy(stored(hass_storage))
    client = Client(await hass_ws_client(hass, hass_read_only_access_token))
    for name in COMMANDS:
        message = await client.call(name, **_command(name))
        assert message["success"] is False, name
        assert message["error"]["code"] == "unauthorized", name
    assert stored(hass_storage) == before


async def test_not_loaded(
    hass: HomeAssistant, hass_storage: dict[str, Any], client: Client
) -> None:
    """An unloaded hub gives `not_loaded` for every command."""
    entry = await household(hass, hass_storage)
    assert await hass.config_entries.async_unload(entry.entry_id)
    for name in COMMANDS:
        message = await client.call(name, **_command(name))
        assert message["success"] is False, name
        assert message["error"]["code"] == "not_loaded", name
        assert message["error"]["translation_key"] == "hub_not_loaded", name


# --- T-IFC-13: validate and save ------------------------------------------------------


async def read(client: Client, number: int = 1) -> tuple[dict[str, Any], str]:
    """The data and revision of a service."""
    result = await client.result("service", service_id=service_id(number))
    return result["data"], result["revision"]


def without_gross(data: dict[str, Any]) -> dict[str, Any]:
    """The service read without the shown gross values: the export format,
    as `import_history` takes it."""
    data = deepcopy(data)
    for item in data["contracts"]:
        for price in item["price_periods"]:
            for component in price["components"]:
                component.pop("gross", None)
    return data


async def test_validate_reports_findings_with_paths(
    hass: HomeAssistant, hass_storage: dict[str, Any], client: Client
) -> None:
    """Findings carry path, code and the translated message; nothing changes."""
    await household(hass, hass_storage)
    before = deepcopy(stored(hass_storage))
    data, _ = await read(client)
    data["contracts"][1]["price_periods"][0]["valid_from"] = "2026-12-01"
    data["contracts"][1]["supplier"] = ""

    result = await client.result("validate", service_id=service_id(1), data=data)
    assert result["valid"] is False
    paths = {(f["path"], f["code"]) for f in result["findings"]}
    assert ("contracts[1].supplier", "required") in paths
    assert (
        "contracts[1].price_periods[0].valid_from",
        "period_before_contract",
    ) in paths
    message = next(f for f in result["findings"] if f["code"] == "required")
    assert "contracts[1].supplier" in message["message"]
    assert result["changes"] == []
    assert result["deadlines"] == {"added": [], "changed": [], "removed": []}

    german = await client.result(
        "validate", service_id=service_id(1), data=data, language="de"
    )
    assert german["findings"] != result["findings"]
    assert [f["path"] for f in german["findings"]] == [
        f["path"] for f in result["findings"]
    ]
    assert stored(hass_storage) == before


async def test_validate_previews_as_import(
    hass: HomeAssistant, hass_storage: dict[str, Any], client: Client
) -> None:
    """Changes and gaps as the dry run of `import_history`; deadline changes."""
    await household(hass, hass_storage)
    data, _ = await read(client)
    data["contracts"][1]["guarantee_until"] = "2027-10-31"
    data["contracts"][1]["notices"] = [
        {
            "received": "2027-06-10",
            "effective": "2027-11-01",
            "kind": "increase",
        }
    ]
    result = await client.result("validate", service_id=service_id(1), data=data)
    assert result["valid"] is True, result["findings"]
    assert result["findings"] == []
    dry_run = await hass.services.async_call(
        DOMAIN,
        "import_history",
        {"service": service_id(1), "data": without_gross(data), "dry_run": True},
        blocking=True,
        return_response=True,
    )
    kinds = {(c["change"], c["type"], c.get("contract_key")) for c in result["changes"]}
    assert kinds == {
        (c["change"], c["type"], c.get("contract_key")) for c in dry_run["changes"]
    }
    assert ("changed", "contract", None) in kinds
    assert ("added", "notice", "electricity_2") in kinds
    assert result["gaps"] == dry_run["gaps"]
    added = {d["key"].split(".")[1] for d in result["deadlines"]["added"]}
    assert "special_cancel_by" in added
    (changed,) = result["deadlines"]["changed"]
    assert changed["key"] == "electricity_2.price_guarantee_end"
    assert changed["date"] == "2027-10-31"
    assert changed["previous"]["date"] == "2027-12-31"
    assert result["deadlines"]["removed"] == []


async def test_gross_entry_is_converted(
    hass: HomeAssistant, hass_storage: dict[str, Any], client: Client
) -> None:
    """A gross entry becomes the net of CFG-04 (D-52); errors name `gross`."""
    entry = await household(hass, hass_storage)
    data, revision = await read(client)
    components = data["contracts"][1]["price_periods"][0]["components"]
    components[1] = {
        "kind": "base_fee",
        "basis": "per_month",
        "gross": 14.99,
        "includes_tax": True,
        "net": "999",
    }
    components.append(
        {
            "kind": "other_fixed",
            "basis": "per_year",
            "label": "Untaxed",
            "taxed": False,
            "gross": "5.5",
            "includes_tax": True,
        }
    )
    result = await client.result(
        "save", service_id=service_id(1), data=data, revision=revision
    )
    assert result["saved"] is True
    saved = entry.runtime_data.data["services"][service_id(1)]
    stored_components = saved["contracts"][1]["price_periods"][0]["components"]
    # 14.99 / 1.19, half-even to 10 places.
    assert stored_components[0]["net"] == "0.3000"
    assert stored_components[1]["net"] == "12.5966386555"
    assert stored_components[2]["net"] == "5.5"
    assert all("gross" not in c and "includes_tax" not in c for c in stored_components)
    data, _ = await read(client)
    shown = data["contracts"][1]["price_periods"][0]["components"]
    assert shown[1]["gross"] == "14.99"

    # Without a tax period on `valid_from`, and with too many decimals.
    data["tax_periods"] = [{"valid_from": "2028-01-01", "rate": "19"}]
    shown[0] = {**shown[0], "gross": "0.40", "includes_tax": True}
    shown[1] = {**shown[1], "gross": "1.1234567", "includes_tax": True}
    data["contracts"][1]["supplier"] = ""
    result = await client.result("validate", service_id=service_id(1), data=data)
    codes = {(f["path"], f["code"]) for f in result["findings"]}
    base = "contracts[1].price_periods[0].components"
    assert (f"{base}[0].gross", "no_tax_period") in codes
    assert (f"{base}[1].gross", "too_many_decimals") in codes
    # The rest of the draft is still checked.
    assert ("contracts[1].supplier", "required") in codes
    assert not any(path.endswith(".net") for path, _ in codes)


async def test_save_adds_edits_and_deletes_every_item_kind(
    hass: HomeAssistant, hass_storage: dict[str, Any], client: Client
) -> None:
    """Each item kind added, edited and deleted through the panel."""
    entry = await setup_household(
        hass,
        hass_storage,
        (
            subentry(3, "Synthetic gas", "gas", "m³"),
            record(
                contract(3, "gas_1", "2027-01-01"),
                conversions=(("2000-01-01", "11.2", "0.95"),),
            ),
        ),
    )
    sid = service_id(3)

    async def save(data: dict[str, Any], revision: str) -> list[tuple[str, str]]:
        result = await client.result(
            "save", service_id=sid, data=data, revision=revision
        )
        assert result["saved"] is True, result
        assert result["revision"] != revision
        return sorted((c["change"], c["type"]) for c in result["changes"])

    data, revision = await read(client, 3)
    data["tax_periods"].append({"valid_from": "2027-07-01", "rate": "7"})
    data["conversion_periods"].append(
        {"valid_from": "2027-07-01", "calorific_value": "11.4", "z_number": "0.96"}
    )
    gas = data["contracts"][0]
    gas["end"] = "2027-12-31"
    gas["price_periods"].append(
        {"valid_from": "2027-09-01", "components": [unit("0.1100")]}
    )
    gas["notices"] = [
        {"received": "2027-07-01", "effective": "2027-09-01", "kind": "increase"}
    ]
    gas["bonuses"] = [{"label": "Welcome", "amount": "50", "expected": "2027-12-31"}]
    gas["advances"] = [
        {"valid_from": "2027-01-15", "amount": "40", "interval_months": 1}
    ]
    gas["billing_first_end"] = "2027-12-31"
    data["contracts"].append(
        {
            "supplier": "Supplier B",
            "start": "2028-01-01",
            "renewal": "indefinite",
            "price_periods": [
                {"valid_from": "2028-01-01", "components": [unit("0.0900")]}
            ],
        }
    )
    assert await save(data, revision) == [
        ("added", "advance"),
        ("added", "bonus"),
        ("added", "contract"),
        ("added", "conversion_period"),
        ("added", "notice"),
        ("added", "price_period"),
        ("added", "price_period"),
        ("added", "tax_period"),
        ("changed", "contract"),
    ]
    saved = entry.runtime_data.data["services"][sid]
    assert saved["contracts"][1]["contract_key"] == "gas_2"

    data, revision = await read(client, 3)
    data["tax_periods"][1]["rate"] = "7.5"
    data["conversion_periods"][1]["z_number"] = "0.97"
    gas = data["contracts"][0]
    gas["price_periods"][1]["components"][0]["net"] = "0.1200"
    gas["notices"][0]["effective"] = "2027-10-01"
    gas["bonuses"][0]["amount"] = "60"
    gas["advances"][0]["amount"] = "45"
    data["contracts"][1]["tariff"] = "Green"
    assert await save(data, revision) == [
        ("changed", "advance"),
        ("changed", "bonus"),
        ("changed", "contract"),
        ("changed", "conversion_period"),
        ("changed", "notice"),
        ("changed", "price_period"),
        ("changed", "tax_period"),
    ]

    data, revision = await read(client, 3)
    del data["tax_periods"][1]
    del data["conversion_periods"][1]
    gas = data["contracts"][0]
    del gas["price_periods"][1]
    gas["notices"] = []
    gas["bonuses"] = []
    gas["advances"] = []
    del data["contracts"][1]
    assert await save(data, revision) == [
        ("removed", "advance"),
        ("removed", "bonus"),
        ("removed", "contract"),
        ("removed", "conversion_period"),
        ("removed", "notice"),
        ("removed", "price_period"),
        ("removed", "price_period"),
        ("removed", "tax_period"),
    ]


async def test_invalid_draft_is_rejected(
    hass: HomeAssistant, hass_storage: dict[str, Any], client: Client
) -> None:
    """An invalid draft is rejected with the findings; nothing changes."""
    await household(hass, hass_storage)
    before = deepcopy(stored(hass_storage))
    data, revision = await read(client)
    data["contracts"][1]["start"] = "2026-06-01"
    result = await client.result(
        "save", service_id=service_id(1), data=data, revision=revision
    )
    assert result["saved"] is False
    assert result["valid"] is False
    assert {f["code"] for f in result["findings"]} == {"contract_overlap"}
    assert stored(hass_storage) == before


async def test_stale_revision_is_rejected(
    hass: HomeAssistant, hass_storage: dict[str, Any], client: Client
) -> None:
    """A change elsewhere makes the draft stale; nothing changes (D-53)."""
    await household(hass, hass_storage)
    data, revision = await read(client)
    other = deepcopy(data)
    other["contracts"][1]["tariff"] = "Changed elsewhere"
    await hass.services.async_call(
        DOMAIN,
        "import_history",
        {"service": service_id(1), "data": other},
        blocking=True,
    )
    before = deepcopy(stored(hass_storage))
    data["contracts"][1]["tariff"] = "From the panel"
    message = await client.call(
        "save", service_id=service_id(1), data=data, revision=revision
    )
    assert message["success"] is False
    assert message["error"]["code"] == "stale"
    assert message["error"]["translation_key"] == "stale"
    assert stored(hass_storage) == before


def _change(data: dict[str, Any]) -> dict[str, Any]:
    """One edit with deadline effects: a notice and a new guarantee end."""
    data = deepcopy(data)
    running = data["contracts"][1]
    running["guarantee_until"] = "2027-09-30"
    running["notices"] = [
        {
            "notice_id": uid(7, 3),
            "received": "2027-06-10",
            "effective": "2027-08-01",
            "kind": "increase",
        }
    ]
    running["price_periods"].append(
        {
            "period_id": uid(7, 2),
            "valid_from": "2027-08-01",
            "components": [unit("0.3300"), fee("12.00")],
        }
    )
    data["contracts"].append(
        {
            "contract_id": uid(8),
            "supplier": "Supplier C",
            "start": "2029-01-01",
            "renewal": "indefinite",
            "price_periods": [
                {
                    "period_id": uid(8, 2),
                    "valid_from": "2029-01-01",
                    "components": [unit("0.2800")],
                }
            ],
        }
    )
    running["end"] = "2028-12-31"
    return data


# Outcome of each way, compared by whichever runs second.
_SAME_CHANGE: dict[str, tuple[Any, ...]] = {}


@pytest.mark.parametrize("via", ["panel", "import"])
async def test_save_equals_import_history(
    hass: HomeAssistant, hass_storage: dict[str, Any], client: Client, via: str
) -> None:
    """The panel's save has exactly the store write and events of the import
    of the same data (ARC-09)."""
    await household(hass, hass_storage)
    data, revision = await read(client)
    data = without_gross(data)
    events = capture(hass)
    if via == "panel":
        result = await client.result(
            "save", service_id=service_id(1), data=_change(data), revision=revision
        )
        assert result["saved"] is True
        found = result["changes"]
    else:
        response = await hass.services.async_call(
            DOMAIN,
            "import_history",
            {"service": service_id(1), "data": _change(data)},
            blocking=True,
            return_response=True,
        )
        found = response["changes"]
    await hass.async_block_till_done()
    outcome = (
        deepcopy(stored(hass_storage)),
        [e.data for e in events],
        found,
    )
    assert changes(events)
    for name, value in _SAME_CHANGE.items():
        if name != via:
            assert outcome == value
    _SAME_CHANGE[via] = outcome


# --- T-IFC-14: subscription -----------------------------------------------------------


async def test_subscription_reports_every_change(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    hass_ws_client: WebSocketGenerator,
) -> None:
    """One message per change, from the panel, a flow and an action."""
    entry: MockConfigEntry = await household(hass, hass_storage)
    ws = await hass_ws_client(hass)
    client = Client(await hass_ws_client(hass))
    await ws.send_json_auto_id({"type": f"{DOMAIN}/subscribe"})
    subscribed = await ws.receive_json()
    assert subscribed["success"] is True
    sub_id = subscribed["id"]

    async def next_event() -> dict[str, Any]:
        message = await ws.receive_json()
        assert message["id"] == sub_id
        assert message["type"] == "event"
        return message["event"]

    # The panel.
    data, revision = await read(client)
    data["contracts"][1]["tariff"] = "Panel"
    saved = await client.result(
        "save", service_id=service_id(1), data=data, revision=revision
    )
    assert await next_event() == {
        "service_id": service_id(1),
        "revision": saved["revision"],
    }

    # A flow of the internet service.
    subentry_id = entry.runtime_data.services[service_id(2)].subentry_id
    flow = await Flow.start(hass, entry, subentry_id)
    await add_tax(flow, "2027-01-01", 19)
    event = await next_event()
    _, new_revision = await read(client, 2)
    assert event == {"service_id": service_id(2), "revision": new_revision}

    # An action.
    data, _ = await read(client)
    data["contracts"][1]["tariff"] = "Action"
    await hass.services.async_call(
        DOMAIN,
        "import_history",
        {"service": service_id(1), "data": data},
        blocking=True,
    )
    event = await next_event()
    _, new_revision = await read(client)
    assert event == {"service_id": service_id(1), "revision": new_revision}

    # Unsubscribed: no more messages.
    await ws.send_json_auto_id({"type": "unsubscribe_events", "subscription": sub_id})
    assert (await ws.receive_json())["success"] is True
    data["contracts"][1]["tariff"] = "After"
    await hass.services.async_call(
        DOMAIN,
        "import_history",
        {"service": service_id(1), "data": data},
        blocking=True,
    )
    await ws.send_json_auto_id({"type": "ping"})
    assert (await ws.receive_json())["type"] == "pong"


# --- T-SEC-06: logs -------------------------------------------------------------------


async def test_commands_log_no_values(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    client: Client,
    caplog: pytest.LogCaptureFixture,
) -> None:
    """With debug on, the commands log IDs, counts and codes only (SEC-08)."""
    caplog.set_level(logging.DEBUG, logger=f"custom_components.{DOMAIN}")
    await household(hass, hass_storage)
    data, revision = await read(client)
    secret_supplier = "Synthetic Secret Supplier"
    data["contracts"][1]["supplier"] = secret_supplier
    data["contracts"][1]["source_ref"] = "REF-SECRET-42"
    components = data["contracts"][1]["price_periods"][0]["components"]
    components[0] = {**components[0], "gross": "0.4711", "includes_tax": True}
    bad = deepcopy(data)
    bad["contracts"][1]["start"] = "2026-06-01"
    caplog.clear()
    await client.result("validate", service_id=service_id(1), data=bad)
    await client.result("save", service_id=service_id(1), data=bad, revision=revision)
    await client.result("validate", service_id=service_id(1), data=data)
    await client.result("save", service_id=service_id(1), data=data, revision=revision)
    await client.call("save", service_id=service_id(1), data=data, revision=revision)
    await client.result("overview")
    await client.result("service", service_id=service_id(1))
    text = "\n".join(
        record.getMessage()
        for record in caplog.records
        if record.name.startswith(f"custom_components.{DOMAIN}")
    )
    assert "findings" in text
    for value in (
        secret_supplier,
        "REF-SECRET-42",
        "0.4711",
        "0.3958",
        "2026-06-01",
        "2027-01-01",
        "Synthetic power",
        "Supplier A",
    ):
        assert value not in text, value
