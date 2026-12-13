"""Repair issues (T-IFC-07, T-DAT-02 interface part).

IFC-07, DAT-12. All data is synthetic.
"""

from __future__ import annotations

from typing import Any

import pytest
from freezegun.api import FrozenDateTimeFactory
from homeassistant.core import HomeAssistant
from homeassistant.helpers import issue_registry as ir

from custom_components.household_contracts.const import DOMAIN

from .conftest import CURRENCY
from .household import (
    NOON,
    contract,
    period,
    record,
    service_id,
    setup_household,
    subentry,
    unit,
)

pytestmark = pytest.mark.usefixtures("recorder_mock")


@pytest.fixture(autouse=True)
async def berlin(
    recorder_mock: Any, hass: HomeAssistant, freezer: FrozenDateTimeFactory
) -> None:
    """Local time zone Europe/Berlin, the household currency, synthetic today."""
    await hass.config.async_set_time_zone("Europe/Berlin")
    await hass.config.async_update(currency=CURRENCY)
    freezer.move_to(NOON)


def issues(hass: HomeAssistant) -> dict[str, ir.IssueEntry]:
    """The integration's issues by ID."""
    return {
        issue_id: issue
        for (domain, issue_id), issue in ir.async_get(hass).issues.items()
        if domain == DOMAIN
    }


async def test_currency_changed(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """Raised when Home Assistant's currency differs; removed when back."""
    entry = await setup_household(hass, hass_storage)
    assert issues(hass) == {}

    await hass.config.async_update(currency="JPY")
    await hass.async_block_till_done()
    issue = issues(hass)["currency_changed"]
    assert issue.translation_key == "currency_changed"
    assert issue.translation_placeholders == {"stored": CURRENCY, "current": "JPY"}
    assert issue.config_entry_id == entry.entry_id
    assert not issue.is_fixable

    await hass.config.async_update(currency=CURRENCY)
    await hass.async_block_till_done()
    assert issues(hass) == {}


async def test_no_price_today(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """A service with a price entity and no price today; removed with a contract."""
    entry = await setup_household(
        hass,
        hass_storage,
        (subentry(1), record()),
        (subentry(2, "Synthetic line", "internet"), record()),
    )
    issue_id = f"no_price_{service_id(1)}"
    assert set(issues(hass)) == {issue_id}
    issue = issues(hass)[issue_id]
    assert issue.translation_placeholders == {
        "service": "Synthetic power",
        "date": "2027-06-15",
    }
    sub = next(s for s in entry.subentries.values() if s.unique_id == service_id(1))
    assert issue.config_subentry_id == sub.subentry_id

    runtime = entry.runtime_data
    runtime.data["services"][service_id(1)]["contracts"] = [
        contract(1, "electricity_1", "2027-01-01")
    ]
    await runtime.async_save_and_recompute()
    assert issues(hass) == {}


async def test_gaps(hass: HomeAssistant, hass_storage: dict[str, Any]) -> None:
    """Period and contract gaps raise issues; closing them removes them."""
    rec = record(
        contract(
            1,
            "electricity_1",
            "2027-01-01",
            period(1, "2027-02-01", unit("0.25")),
            end="2027-03-31",
        ),
        contract(2, "electricity_2", "2027-04-03"),
    )
    entry = await setup_household(hass, hass_storage, (subentry(1), rec))
    found = issues(hass)
    assert set(found) == {
        f"period_gap_{service_id(1)}",
        f"contract_gap_{service_id(1)}",
    }
    assert found[f"period_gap_{service_id(1)}"].translation_placeholders == {
        "service": "Synthetic power",
        "gaps": "2027-01-01 – 2027-01-31",
    }
    assert found[f"contract_gap_{service_id(1)}"].translation_placeholders == {
        "service": "Synthetic power",
        "gaps": "2027-04-01 – 2027-04-02",
    }

    runtime = entry.runtime_data
    contracts = runtime.data["services"][service_id(1)]["contracts"]
    contracts[0]["price_periods"][0]["valid_from"] = "2027-01-01"
    contracts[1]["start"] = "2027-04-01"
    contracts[1]["price_periods"][0]["valid_from"] = "2027-04-01"
    await runtime.async_save_and_recompute()
    assert issues(hass) == {}
