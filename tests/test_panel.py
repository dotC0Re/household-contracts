"""Panel registration (T-ARC-05, backend part: ARC-07, F-38).

The CI part (bundle built from `frontend-src/` equals the committed one) is
in the workflow. All data is synthetic.
"""

from __future__ import annotations

import json
from pathlib import Path
from typing import Any

import pytest
from homeassistant.components.frontend import DATA_PANELS
from homeassistant.core import HomeAssistant
from pytest_homeassistant.typing import ClientSessionGenerator, WebSocketGenerator

from custom_components.household_contracts import panel
from custom_components.household_contracts.const import DOMAIN

from .builders.store import setup_hub

pytestmark = pytest.mark.usefixtures("recorder_mock")

MANIFEST = (
    Path(__file__).resolve().parent.parent
    / "custom_components"
    / DOMAIN
    / "manifest.json"
)


def _static_routes(hass: HomeAssistant) -> list[Any]:
    return [
        resource
        for resource in hass.http.app.router.resources()
        if resource.canonical.startswith(panel.STATIC_URL)
    ]


async def test_setup_registers_panel_and_static_path(
    hass: HomeAssistant, hass_client: ClientSessionGenerator
) -> None:
    """The panel as ARC-07 specifies it; the bundle is served."""
    await setup_hub(hass)
    assert hass.data[panel.DATA_STATIC_REGISTERED] is True
    assert _static_routes(hass)

    registered = hass.data[DATA_PANELS][panel.PANEL_URL_PATH]
    version = json.loads(MANIFEST.read_text(encoding="utf-8"))["version"]
    response = registered.to_response()
    assert {
        key: response[key]
        for key in (
            "component_name",
            "icon",
            "title",
            "url_path",
            "require_admin",
            "config_panel_domain",
        )
    } == {
        "component_name": "custom",
        "icon": "mdi:file-document-multiple-outline",
        "title": "Contracts",
        "url_path": "household-contracts",
        "require_admin": True,
        "config_panel_domain": DOMAIN,
    }
    custom = registered.config["_panel_custom"]
    assert custom["name"] == "household-contracts-panel"
    assert custom["module_url"] == (f"/household_contracts_static/panel.js?v={version}")
    assert custom["embed_iframe"] is False

    client = await hass_client()
    response = await client.get("/household_contracts_static/panel.js")
    assert response.status == 200
    assert "household-contracts-panel" in await response.text()


async def test_reload_and_unload(hass: HomeAssistant) -> None:
    """Present after a reload without a second static route; gone after
    unload; back after setting up again."""
    entry = await setup_hub(hass)
    routes = len(_static_routes(hass))
    assert await hass.config_entries.async_reload(entry.entry_id)
    await hass.async_block_till_done()
    assert panel.PANEL_URL_PATH in hass.data[DATA_PANELS]
    assert len(_static_routes(hass)) == routes

    assert await hass.config_entries.async_unload(entry.entry_id)
    await hass.async_block_till_done()
    assert panel.PANEL_URL_PATH not in hass.data[DATA_PANELS]

    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    assert panel.PANEL_URL_PATH in hass.data[DATA_PANELS]
    assert len(_static_routes(hass)) == routes


async def test_unload_without_panel_does_not_warn(
    hass: HomeAssistant, caplog: pytest.LogCaptureFixture
) -> None:
    """Removing an absent panel logs nothing."""
    await setup_hub(hass)
    panel.async_remove_panel(hass)
    panel.async_remove_panel(hass)
    assert "Removing unknown panel" not in caplog.text


async def test_panel_hidden_for_non_admins(
    hass: HomeAssistant,
    hass_ws_client: WebSocketGenerator,
    hass_read_only_access_token: str,
) -> None:
    """The panel list omits the panel for non-admin users (F-38)."""
    await setup_hub(hass)
    admin = await hass_ws_client(hass)
    await admin.send_json_auto_id({"type": "get_panels"})
    assert panel.PANEL_URL_PATH in (await admin.receive_json())["result"]

    user = await hass_ws_client(hass, hass_read_only_access_token)
    await user.send_json_auto_id({"type": "get_panels"})
    assert panel.PANEL_URL_PATH not in (await user.receive_json())["result"]
