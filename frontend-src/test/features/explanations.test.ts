// Readable charts and visible explanations (T-CFG-16, CFG-33): charts laid
// out at their real width with text of at least 12 px and fewer month labels
// on a narrow chart, the marks of the Costs tab and the timeline reachable by
// touch and keyboard, the timeline's legend readable, and the expected
// balance in one form on the overview card.
import "../helpers/dom.ts";

import assert from "node:assert/strict";
import { afterEach, test } from "node:test";

import "../../src/features/costs/costs-view.ts";
import "../../src/features/overview/overview-view.ts";
import "../../src/features/service/timeline-view.ts";
import { createDraft } from "../../src/draft/draft.ts";
import { buildTimeline } from "../../src/features/service/timeline.ts";
import { chartStyles } from "../../src/ui/styles/chart.ts";
import { CHART_FONT_PX } from "../../src/ui/chart-width.ts";
import { pastYear } from "../fixtures/costs.ts";
import { electricity } from "../fixtures/service.ts";
import { mount, settle, shadow, text, viewport } from "../helpers/dom.ts";
import { FakeHass } from "../helpers/fake-hass.ts";
import { translator } from "../helpers/texts.ts";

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

test("the timeline's marks are buttons with their text, listed for the selected contract; its legend is readable (CFG-33)", async () => {
  const timeline = buildTimeline(
    createDraft(electricity()),
    [{ key: "electricity_2.cancel_by", kind: "cancel_by", date: "2026-11-15", contract_id: "c2", state: "open" }],
    "2026-12-14",
  );
  const t = translator("en");
  const element = await mount("household-contracts-timeline", { timeline, selected: 1, t, locale: "en" });
  const root = shadow(element);
  const marks = [...root.querySelectorAll<HTMLButtonElement>("button.mark")];
  assert.deepEqual(
    marks.map((m) => m.getAttribute("aria-label")),
    ["End of the price guarantee: Feb 28, 2026", `${t("deadline_kind.cancel_by")}: Nov 15, 2026 (${t("deadline_state.open")})`],
  );
  assert.equal(root.querySelector("[title]") === null, true, "no tooltips");
  marks[1].click();
  await settle(element as never);
  assert.equal(marks[1].getAttribute("aria-pressed"), "true");
  assert.equal(text(root.querySelector(".mark-text")), marks[1].getAttribute("aria-label"));
  (root.querySelector("button.today") as HTMLButtonElement).click();
  await settle(element as never);
  assert.equal(text(root.querySelector(".mark-text")), "Today, Dec 14, 2026");
  (root.querySelector("button.gap") as HTMLButtonElement).click();
  await settle(element as never);
  assert.match(text(root.querySelector(".mark-text")), /^Gap from Feb 1, 2025 to Feb 28, 2025$/);
  const list = root.querySelector("ul.mark-list");
  assert.equal(list?.getAttribute("aria-label"), "Dates of Sample Power Green");
  assert.equal(list?.querySelectorAll("li").length, 2);
  const legend = root.querySelector(".legend");
  assert.equal(legend?.hasAttribute("aria-hidden"), false);
  assert.equal(legend?.getAttribute("aria-label"), "Legend");
  element.remove();
});

test("the overview card shows the expected balance as amount and direction (CFG-33, U-39)", async () => {
  const hass = new FakeHass().answer("overview", {
    currency: "EUR",
    services: [
      {
        service_id: "s1",
        name: "Power",
        category: "electricity",
        balance: { balance: -90, balance_low: -240, balance_high: 60 },
      },
    ],
  });
  const t = translator("en");
  const element = await mount("household-contracts-overview", { ws: hass, t, locale: "en" });
  const card = text(shadow(element).querySelector(".card dl"));
  assert.match(card, /€90\.00 \(Back-payment\)/);
  assert.match(card, /between €240\.00 \(Back-payment\) and €60\.00 \(Refund\)/);
  assert.doesNotMatch(card, /-€|−€/);
  element.remove();
});
