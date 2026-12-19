import "../../helpers/dom.ts";

import assert from "node:assert/strict";
import { test } from "node:test";

import "../../../src/features/costs/costs-view.ts";
import { button, enter, mount, settle, shadow, text } from "../../helpers/dom.ts";
import { translator } from "../../helpers/texts.ts";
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

test("projected values carry a visible ≈ and the word expected, not italics alone (CFG-38)", async () => {
  const { currentYear } = await import("../../fixtures/costs.ts");
  const hass = new FakeHass().answer("costs", () => currentYear());
  const element = await mount("household-contracts-costs", { ws: hass, t: translator("en") });
  const root = shadow(element);
  const expected = [...root.querySelectorAll(".expected")].map((node) => text(node));
  assert.ok(expected.some((line) => /^expected ≈ €/.test(line)), expected.join(" | "));
  // The months of the service: the projected December is marked in every amount.
  button(root, "Electricity").click();
  await settle(element as never);
  const december = [...root.querySelectorAll("#months tbody tr")].at(-1) as Element;
  assert.match(text(december.querySelector("th")), /partly expected/);
  assert.match(text(december.querySelectorAll("td")[0]), /^≈ /);
  const styles = (element.constructor as unknown as { elementStyles: { cssText: string }[] }).elementStyles.map((s) => s.cssText).join("");
  assert.doesNotMatch(styles, /\.expected\s*\{\s*font-style:\s*italic/);
});
