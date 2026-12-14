"""A websocket client of an administrator."""

from __future__ import annotations

from typing import Any

from custom_components.household_contracts.const import DOMAIN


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
