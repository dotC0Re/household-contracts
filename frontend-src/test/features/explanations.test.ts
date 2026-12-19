// Readable charts and visible explanations (T-CFG-16, CFG-33): charts laid
// out at their real width with text of at least 12 px and fewer month labels
// on a narrow chart, and the marks of the Costs tab reachable by touch and
// keyboard.
import "../helpers/dom.ts";

import assert from "node:assert/strict";
import { afterEach, test } from "node:test";

import "../../src/features/costs/costs-view.ts";
import "../../src/features/overview/overview-view.ts";
import { chartStyles } from "../../src/ui/styles/chart.ts";
import { CHART_FONT_PX } from "../../src/ui/chart-width.ts";
import { pastYear } from "../fixtures/costs.ts";
import { mount, settle, shadow, text, viewport } from "../helpers/dom.ts";
import { FakeHass } from "../helpers/fake-hass.ts";

afterEach(() => viewport(1024, 768));

type WithChart = HTMLElement & { chartWidth: { measured(width: number): void } };

function monthLabels(root: ShadowRoot): string[] {
  return [...root.querySelectorAll("figure.chart > svg g text")].map((node) => text(node));
}

test("the cost chart is laid out at its width with 12 px text and fewer month labels when narrow (T-CFG-16, CFG-33)", async () => {
  const sheet = chartStyles.cssText.replace(/\s+/g, " ");
  assert.match(sheet, new RegExp(`\\.chart text \\{ fill: [^}]*font-size: ${CHART_FONT_PX}px;`));
  assert.equal(CHART_FONT_PX >= 12, true);

  const element = await mount<WithChart>("household-contracts-costs", { ws: new FakeHass().answer("costs", () => pastYear()) });
  const root = shadow(element);
  element.chartWidth.measured(900);
  await settle(element as never);
  assert.equal(root.querySelector("figure.chart > svg")?.getAttribute("viewBox"), "0 0 900 260", "one unit per pixel");
  assert.equal(monthLabels(root).length, 12);
  element.chartWidth.measured(330);
  await settle(element as never);
  assert.equal(root.querySelector("figure.chart > svg")?.getAttribute("viewBox"), "0 0 330 260");
  assert.deepEqual(monthLabels(root), ["Jan", "Apr", "Jul", "Oct"], "quarters on a narrow chart");
  element.remove();
});

test("a mark of the Costs table opens its text by touch or keyboard (CFG-33)", async () => {
  viewport(1280);
  const element = await mount("household-contracts-costs", { ws: new FakeHass().answer("costs", () => pastYear()) });
  const mark = shadow(element).querySelector("details.mark") as HTMLDetailsElement;
  assert.equal(mark !== null, true, "a mark");
  const summary = mark.querySelector("summary");
  assert.match(summary?.getAttribute("aria-label") ?? "", /^costs\.incomplete: /);
  assert.equal(text(mark.querySelector(".mark-note")), summary?.getAttribute("aria-label"));
  assert.equal(mark.open, false);
  element.remove();
});
