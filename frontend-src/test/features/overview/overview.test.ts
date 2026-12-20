// The overview list (T-CFG-18, CFG-09): one row per service with its monthly
// cost and one "Next" entry, problems before deadlines (D-172), a total row
// with income subtracted (D-160), headings only for categories of two or more
// services, cards below PAR-27. Synthetic data only.
import "../../helpers/dom.ts";

import assert from "node:assert/strict";
import { test } from "node:test";

import "../../../src/features/overview/overview-view.ts";
import { listRows, nextEntry, totalOf } from "../../../src/features/overview/overview.ts";
import type { OverviewService } from "../../../src/core/types.ts";
import { mount, shadow, text, viewport } from "../../helpers/dom.ts";
import { FakeHass } from "../../helpers/fake-hass.ts";
import { translator } from "../../helpers/texts.ts";

const contract = { contract_key: "x_1", supplier: "Example Energy", tariff: "Fix 24", start: "2025-01-01" };

function cost(amount: number, extra: Record<string, unknown> = {}) {
  return { amount, basis: "previous_year", consumption_per_year: 2700, unit: "kWh", incomplete: false, income: false, ...extra };
}

/** Three services: one with an advance warning and a deadline, one without a contract, one feed-in. */
function services(): OverviewService[] {
  return [
    {
      service_id: "s1",
      name: "Power",
      category: "electricity",
      contract,
      monthly_cost: cost(79.4),
      balance: { balance: -180, warning: "shortfall" },
      next_deadline: { key: "k1", kind: "price_guarantee_end", date: "2027-03-31" },
    },
    { service_id: "s2", name: "Water", category: "water", contract: null, monthly_cost: null },
    {
      service_id: "s3",
      name: "Solar",
      category: "electricity_feed_in",
      contract: { ...contract, supplier: "Grid Buyer", tariff: null },
      monthly_cost: cost(12.2, { income: true }),
      next_deadline: { key: "k3", kind: "bill_check", date: "2027-01-31" },
    },
  ] as OverviewService[];
}

test("the Next entry: problems before deadlines, one entry each (D-172)", () => {
  const base = services()[0];
  assert.equal(nextEntry({ ...base, readable: false, contract: null }).kind, "unreadable");
  assert.equal(nextEntry({ ...base, contract: null }).kind, "no_contract");
  assert.deepEqual(nextEntry({ ...base, gaps: [{ kind: "period_gap", first: "2026-01-01" }] }), { kind: "gaps", count: 1 });
  assert.deepEqual(nextEntry({ ...base, issues: ["period_gap", "calculation_failed"] }), { kind: "issues", count: 1 });
  assert.deepEqual(nextEntry(base), { kind: "warning", direction: "shortfall", amount: 180 });
  assert.equal(nextEntry({ ...base, balance: { balance: 20 } }).kind, "deadline");
  assert.equal(nextEntry({ ...base, balance: null, next_deadline: null }).kind, "none");
});

test("the total subtracts income and needs two services with a cost (CFG-09, D-160)", () => {
  assert.deepEqual(totalOf(services()), { amount: 79.4 - 12.2, without: 1 });
  assert.equal(totalOf(services().slice(0, 2)), null);
});

test("a heading only for a category of two or more services, sorted by category then name", () => {
  const list = [...services(), { service_id: "s4", name: "Attic", category: "electricity", contract } as OverviewService];
  const rows = listRows(list).map((row) => (row.type === "heading" ? `#${row.category}` : row.service.name));
  assert.deepEqual(rows, ["#electricity", "Attic", "Power", "Solar", "Water"]);
});

async function overview(width: number) {
  viewport(width);
  const hass = new FakeHass().answer("overview", { currency: "EUR", entry_id: "e1", services: services() });
  return mount<HTMLElement>("household-contracts-overview", { ws: hass, t: translator("en"), locale: "en" });
}

test("one row per service with cost and Next, and a total row (T-CFG-18)", async () => {
  const element = await overview(1280);
  const root = shadow(element);
  const rows = [...root.querySelectorAll<HTMLAnchorElement>("a.row")];
  assert.equal(rows.length, 3);
  assert.equal(root.querySelectorAll(".heading").length, 0, "no heading for single services");
  const [power, solar, water] = rows;
  assert.equal(text(power.querySelector(".cost")), "≈ €79/month");
  assert.equal(text(power.querySelector(".next")), "Back-payment ≈ €180 expected");
  assert.ok(power.querySelector(".next .svg-icon"), "a problem has an icon besides its word");
  assert.equal(power.getAttribute("aria-label"), "Power, ≈ €79/month, next: Back-payment ≈ €180 expected");
  assert.equal(power.getAttribute("href"), "/household-contracts/s1");
  assert.equal(text(solar.querySelector(".cost")), "Income ≈ €12/month");
  assert.match(text(solar.querySelector(".next")), /Jan 31, 2027 Bill due/);
  assert.equal(solar.querySelector(".next .svg-icon"), null, "a deadline is no problem");
  assert.equal(text(water.querySelector(".next")), "No contract – add one");
  assert.equal(text(water.querySelector(".cost")), "–");
  assert.equal(text(root.querySelector(".total")), "Total ≈ €67/month without 1 service");
  assert.equal(root.querySelector(".page")?.classList.contains("narrow"), false);
  assert.match(root.querySelector("a.button")?.getAttribute("href") ?? "", /#config_entry=e1$/);
  // Nothing of the old cards: no intro, price per unit, balance range or badges.
  assert.equal(root.querySelector("dl, .badge"), null);
  element.remove();
});

test("below PAR-27 each service is a card and the total the last one (T-CFG-18)", async () => {
  const element = await overview(375);
  const root = shadow(element);
  assert.equal(root.querySelector(".page")?.classList.contains("narrow"), true);
  assert.equal(root.querySelectorAll("a.row").length, 3);
  const list = root.querySelector(".list") as Element;
  assert.equal(list.lastElementChild?.classList.contains("total"), true);
  element.remove();
  viewport(1280);
});

test("a narrow Next cell wraps a deadline between date and kind, each part with an ellipsis (T-CFG-25)", async () => {
  const element = await overview(600);
  const root = shadow(element);
  const solar = [...root.querySelectorAll("a.row")][1];
  const parts = [...solar.querySelectorAll(".next .next-text.deadline > .next-part")].map((part) => text(part));
  assert.deepEqual(parts, ["Jan 31, 2027", "Bill due"]);
  // A problem stays one text that may shrink to an ellipsis.
  assert.ok(root.querySelector("a.row .next .next-text:not(.deadline)"));
  const styles = (element.constructor as unknown as { elementStyles: { cssText: string }[] }).elementStyles.map((s) => s.cssText).join("");
  // happy-dom lays nothing out: the rules that make the ellipsis and the wrap work.
  assert.match(styles, /\.next\s*\{[^}]*min-width:\s*0/);
  assert.match(styles, /\.next-text\s*\{[^}]*min-width:\s*0/);
  assert.match(styles, /\.next-text\.deadline\s*\{[^}]*flex-wrap:\s*wrap/);
  assert.match(styles, /\.next-part\s*\{[^}]*text-overflow:\s*ellipsis/);
  element.remove();
  viewport(1280);
});

test("fixed costs only shows for a category with unit prices", async () => {
  viewport(1280);
  const only = { ...services()[0], balance: null, monthly_cost: cost(14, { basis: "fixed_only" }) };
  const internet = { service_id: "s5", name: "Net", category: "internet", contract, monthly_cost: cost(30, { basis: "fixed_only", unit: null }) };
  const hass = new FakeHass().answer("overview", { currency: "EUR", services: [only, internet] });
  const element = await mount<HTMLElement>("household-contracts-overview", { ws: hass, t: translator("en"), locale: "en" });
  const costs = [...shadow(element).querySelectorAll("a.row .cost")].map((c) => text(c));
  assert.deepEqual(costs, ["≈ €14/month fixed costs only", "≈ €30/month"]);
  element.remove();
});
