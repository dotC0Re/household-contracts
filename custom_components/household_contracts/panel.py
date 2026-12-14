"""Sidebar panel "Contracts".

The directory `frontend/` is served at `/household_contracts_static/` once
per Home Assistant run: a static route cannot be removed, and registering it
again fails or duplicates it. The panel itself is registered with the hub's
setup and removed when the hub is unloaded.

Spec: ARC-07, CFG-08.
"""

from __future__ import annotations

from pathlib import Path

from homeassistant.components import frontend, panel_custom
from homeassistant.components.http import StaticPathConfig
from homeassistant.core import HomeAssistant, callback
from homeassistant.loader import async_get_integration

from .const import DOMAIN

STATIC_URL = f"/{DOMAIN}_static"
PANEL_URL_PATH = "household-contracts"
PANEL_ELEMENT = "household-contracts-panel"
PANEL_ICON = "mdi:file-document-multiple-outline"
# The registration takes one fixed title for all users; Home Assistant
# translates only the titles of its own panels.
PANEL_TITLE = "Contracts"
# `hass.data` key: the static path is registered in this run.
DATA_STATIC_REGISTERED = f"{DOMAIN}_static_registered"

FRONTEND_DIR = Path(__file__).parent / "frontend"


async def async_register_panel(hass: HomeAssistant) -> None:
    """Serve the bundle (once per run) and register the admin-only panel."""
    if not hass.data.get(DATA_STATIC_REGISTERED):
        # No cache headers: a reinstalled bundle of the same version is
        # picked up at once; the version query busts caches on updates.
        await hass.http.async_register_static_paths(
            [StaticPathConfig(STATIC_URL, str(FRONTEND_DIR), False)]
        )
        hass.data[DATA_STATIC_REGISTERED] = True
    if frontend.async_panel_exists(hass, PANEL_URL_PATH):
        return
    integration = await async_get_integration(hass, DOMAIN)
    await panel_custom.async_register_panel(
        hass,
        frontend_url_path=PANEL_URL_PATH,
        webcomponent_name=PANEL_ELEMENT,
        sidebar_title=PANEL_TITLE,
        sidebar_icon=PANEL_ICON,
        module_url=f"{STATIC_URL}/panel.js?v={integration.version}",
        require_admin=True,
        config_panel_domain=DOMAIN,
    )


@callback
def async_remove_panel(hass: HomeAssistant) -> None:
    """Remove the panel; no warning if it is absent."""
    frontend.async_remove_panel(hass, PANEL_URL_PATH, warn_if_unknown=False)
