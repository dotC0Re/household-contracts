import "../../helpers/dom.ts";

import assert from "node:assert/strict";
import { test } from "node:test";

import "../../../src/features/costs/costs-view.ts";
import { button, enter, mount, settle, shadow } from "../../helpers/dom.ts";
import { commandError, FakeHass } from "../../helpers/fake-hass.ts";

function costs(message: Record<string, unknown>): Record<string, unknown> {
  if (message.year !== 2026) throw commandError("calculation_failed");
  return { year: 2026, today: "2026-12-14", currency: "EUR", current: true, first_year: 2024, services: [] };
}

test("after a failed load of another year, the CSV of the previous year cannot be downloaded (U-27)", async () => {
  const hass = new FakeHass().answer("costs", costs);
  const element = await mount("household-contracts-costs", { ws: hass });
  const root = shadow(element);
  assert.equal(button(root, "costs.download").disabled, false);
  enter(root.querySelector("select"), "2025", "change");
  await settle(element as never);
  assert.equal(hass.calls("costs").at(-1)?.year, 2025);
  assert.equal(root.querySelector("[role=alert]") !== null, true, "an alert");
  assert.equal(button(root, "costs.download").disabled, true);
  enter(root.querySelector("select"), "2026", "change");
  await settle(element as never);
  assert.equal(button(root, "costs.download").disabled, false);
});
