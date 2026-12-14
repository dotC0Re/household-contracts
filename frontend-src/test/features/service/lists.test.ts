// The lists of the service page and the Costs tab narrow and wide (T-CFG-16,
// CFG-30): cards below PAR-27 and tables above, one overflow menu per entry
// with every former row action, disabled ones with their reason as text.
// happy-dom computes no layout; the tests check the elements each width
// renders, the look stays for the browser check T-CFG-17.
import "../../helpers/dom.ts";

import assert from "node:assert/strict";
import { afterEach, test } from "node:test";

import "../../../src/features/costs/costs-view.ts";
import "../../../src/features/service/service-page.ts";
import type { ServiceData } from "../../../src/core/types.ts";
import { currentYear, pastYear } from "../../fixtures/costs.ts";
import { electricity, serviceAnswer } from "../../fixtures/service.ts";
import { menuItem, mount, settle, shadow, text, viewport } from "../../helpers/dom.ts";
import { FakeHass } from "../../helpers/fake-hass.ts";

afterEach(() => viewport(1024, 768));

/** The sample service with a bill whose new advance is taken and a contract not yet saved. */
function withBill(saved: boolean): ServiceData {
  const data = electricity();
  const contract = data.contracts[1];
  if (!saved) contract.contract_id = undefined as never;
  contract.bills = [
    { period_end: "2026-02-28", total: "950", balance: "-20", new_advance: "80", new_advance_from: "2025-03-15" },
  ];
  return data;
}

async function servicePage(width: number, data: ServiceData = electricity()): Promise<HTMLElement> {
  viewport(width);
  const hass = new FakeHass().answer("service", () => serviceAnswer(data));
  return mount("household-contracts-service", { ws: hass, serviceId: data.service_id });
}

function labels(root: ShadowRoot, menu: string): string[] {
  const element = [...root.querySelectorAll("household-contracts-menu")].find((m) =>
    (m.shadowRoot?.querySelector(".trigger")?.getAttribute("aria-label") ?? "").startsWith(menu),
  );
  return [...(element?.shadowRoot?.querySelectorAll('[role="menuitem"]') ?? [])].map((i) => text(i.querySelector(".item-label")));
}

test("the service page lists are cards below PAR-27 and tables above (T-CFG-16, CFG-30)", async () => {
  for (const [width, narrow] of [
    [375, true],
    [1280, false],
  ] as const) {
    const element = await servicePage(width);
    const root = shadow(element);
    assert.equal(root.querySelectorAll("table").length === 0, narrow, `tables at ${width}`);
    // Price period, notice, bonus, advance of the contract in force; two tax periods.
    assert.equal(root.querySelectorAll("ul.cards > li.list-card").length, narrow ? 6 : 0, `cards at ${width}`);
    // One menu per entry, plus the contract's own.
    assert.equal(root.querySelectorAll("household-contracts-menu").length, 7, `menus at ${width}`);
    if (narrow) {
      const bonus = [...root.querySelectorAll("li.list-card")].find((card) => text(card).startsWith("Welcome"));
      assert.match(text(bonus?.querySelector(".card-primary")), /^Welcome · /);
      assert.match(text(bonus?.querySelector(".card-secondary")), /bonus\.pending/);
      (bonus?.querySelector("button.card-main") as HTMLButtonElement).click();
      await settle(element as never);
      assert.equal(root.querySelector("household-contracts-item-form") !== null, true, "selecting a card opens its form");
    }
    element.remove();
  }
});

test("every former row action is in the entry's menu (T-CFG-16, CFG-30)", async () => {
  const element = await servicePage(1280, withBill(true));
  const root = shadow(element);
  assert.deepEqual(labels(root, "common.actions: kind.price_period"), ["action.edit", "action.copy", "action.delete"]);
  assert.deepEqual(labels(root, "common.actions: kind.bonus"), ["action.edit", "action.delete"]);
  assert.deepEqual(labels(root, "common.actions: kind.bill"), ["action.edit", "billing.action.compare", "billing.action.take", "action.delete"]);
  assert.deepEqual(labels(root, "common.actions: kind.contract"), ["action.follow_up", "action.delete_contract"]);
  menuItem(root, "action.copy").click();
  await settle(element as never);
  assert.equal(root.querySelector("household-contracts-date-dialog") !== null, true, "copy asks for the date");
  element.remove();
});

test("an action that is not possible stays in the menu, disabled with its reason (T-CFG-16, CFG-30)", async () => {
  const element = await servicePage(375, withBill(false));
  const root = shadow(element);
  const compare = menuItem(root, "billing.action.compare");
  assert.equal(compare.getAttribute("aria-disabled"), "true");
  assert.equal(text(compare.querySelector(".reason")), "billing.status.contract_unsaved");
  const take = menuItem(root, "billing.action.take");
  assert.equal(take.getAttribute("aria-disabled"), "true");
  assert.equal(text(take.querySelector(".reason")), "billing.take.taken");
  compare.click();
  await settle(element as never);
  assert.equal(root.querySelector("household-contracts-dialog") === null, true, "a disabled action does nothing");
  element.remove();
});

test("the Costs tab is one card per service with its marks as notes below PAR-27 (T-CFG-16, CFG-30)", async () => {
  viewport(375);
  const hass = new FakeHass().answer("costs", () => pastYear());
  const element = await mount("household-contracts-costs", { ws: hass });
  const root = shadow(element);
  // The chart keeps its table of values for screen readers only.
  assert.equal(root.querySelector('[aria-labelledby="table-title"] table') === null, true, "no year table");
  const cards = [...root.querySelectorAll(".cost-card")];
  const electricityCard = cards.find((card) => text(card.querySelector(".card-primary")) === "Electricity");
  assert.equal(electricityCard !== undefined, true, "a card per service");
  assert.match(text(electricityCard?.querySelector(".figures")), /costs\.column\.total.*costs\.column\.previous \(2024\).*costs\.column\.difference/);
  assert.match(text(electricityCard?.querySelector(".notes")), /^costs\.incomplete: /, "the mark is a visible note");
  assert.equal(root.querySelector("span.mark") === null, true, "no tooltip marks");
  (electricityCard?.querySelector("button.card-main") as HTMLButtonElement).click();
  await settle(element as never);
  const months = root.querySelectorAll("#months li.cost-card");
  assert.equal(months.length, 12, "the months as a list");
  element.remove();

  viewport(1280);
  const wide = await mount("household-contracts-costs", { ws: new FakeHass().answer("costs", () => currentYear()) });
  assert.equal(shadow(wide).querySelector('[aria-labelledby="table-title"] table') !== null, true);
  assert.equal(shadow(wide).querySelector(".cost-card") === null, true);
  wide.remove();
});

test("the timeline fits a narrow width and labels bars with the supplier (CFG-30)", async () => {
  for (const [width, fit, label] of [
    [375, true, "Sample Power"],
    [1280, false, "Sample Power Green"],
  ] as const) {
    const element = await servicePage(width);
    const timeline = shadow(element).querySelector("household-contracts-timeline") as HTMLElement;
    await settle(timeline as never);
    const track = shadow(timeline).querySelector(".track");
    assert.equal(track?.classList.contains("fit"), fit);
    const bars = [...shadow(timeline).querySelectorAll("button.bar")].map((bar) => text(bar));
    assert.equal(bars.includes(label), true, bars.join(" | "));
    element.remove();
  }
});
