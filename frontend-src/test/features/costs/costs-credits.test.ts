/**
 * Credits in the Costs tab (F-104): "Fixed costs" holds the positive fixed
 * components; the negative ones (a grid-fee reduction, a refund) show apart
 * as "of which credits", while totals, chart and CSV totals stay as they
 * were. Synthetic data only.
 */

import "../../helpers/dom.ts";

import assert from "node:assert/strict";
import { test } from "node:test";

import "../../../src/features/costs/costs-view.ts";
import { costsCsv } from "../../../src/features/costs/costs-csv.ts";
import { chartMonths, type CostsResult, normalizeCosts } from "../../../src/features/costs/costs.ts";
import { button, mount, settle, shadow, text } from "../../helpers/dom.ts";
import { FakeHass } from "../../helpers/fake-hass.ts";
import { translator } from "../../helpers/texts.ts";
import { currentYear, month, months, service } from "../../fixtures/costs.ts";

/** A past year: electricity with 14.00 fixed and 7.00 credits a month, gas without credits. */
function pastWithCredits(): CostsResult {
  const credited = months((m) => month(m, { fixed: 14, credits: 7, total: 37, total_after_bonuses: 37, expected_total: 37, expected_total_after_bonuses: 37 }));
  const electricity = service("e1", "Electricity", "electricity", credited, { meter: true });
  electricity.total = { ...electricity.total, credits: 84, previous: { ...electricity.total!.previous, credits: 0 } };
  return {
    year: 2025,
    today: "2026-12-14",
    currency: "EUR",
    current: false,
    first_year: 2024,
    services: [electricity, service("g1", "Gas", "gas", months((m) => month(m)), { meter: true })],
  };
}

/** The current year with credits so far (11 × 2.00 + 1.00) and in the projected rest (1.50). */
function currentWithCredits(): CostsResult {
  const result = currentYear();
  const item = result.services![0];
  item.months = item.months!.map((m, index) =>
    index < 11
      ? { ...m, fixed: 12, credits: 2, total: 40, total_after_bonuses: 40, expected_total: 40, expected_total_after_bonuses: 40 }
      : { ...m, fixed: 6, credits: 1, projected: { ...m.projected, fixed: 6.5, credits: 1.5 } },
  );
  item.total = {
    ...item.total,
    fixed: 138,
    credits: 23,
    projected: { ...item.total!.projected, fixed: 6.5, credits: 1.5 },
  };
  return result;
}

test("credits are read apart; the totals stay net (F-104)", () => {
  const view = normalizeCosts(pastWithCredits());
  const electricity = view.services.find((s) => s.id === "e1")!;
  assert.equal(electricity.year.fixed, 168);
  assert.equal(electricity.year.credits, 84);
  assert.equal(electricity.year.total, 12 * 37);
  assert.equal(electricity.months[0].figures.fixed, 14);
  assert.equal(electricity.months[0].figures.credits, 7);
  // The subtotal sums the positive fixed costs and the credits apart.
  const energy = view.blocks[0];
  assert.equal(energy.year.fixed, 168 + 120);
  assert.equal(energy.year.credits, 84);
  assert.equal(energy.year.total, 12 * 37 + 12 * 40);
  assert.equal(view.net.year.credits, 84);

  const current = normalizeCosts(currentWithCredits()).services[0];
  assert.equal(current.soFar?.credits, 23);
  assert.equal(current.year.credits, 24.5);
  assert.equal(current.year.fixed, 144.5);
  assert.equal(current.months[11].figures.credits, 2.5);
});

test("a total is derived net of credits when the command sends none", () => {
  const result = pastWithCredits();
  const first = result.services![0].months![0];
  delete first.total;
  delete first.total_after_bonuses;
  assert.equal(normalizeCosts(result).services[0].months[0].actual.total, 14 - 7 + 30);
});

test("the chart keeps the fixed costs net of credits (F-104)", () => {
  const view = normalizeCosts(pastWithCredits());
  assert.equal(chartMonths(view, "e1")[0].fixed, 7);
  assert.equal(chartMonths(view, null)[0].fixed, 7 + 10);
});

test("the table shows positive fixed costs and a credits line under the service and the subtotal (F-104)", async () => {
  const hass = new FakeHass().answer("costs", () => pastWithCredits());
  const element = await mount("household-contracts-costs", { ws: hass, t: translator("en"), locale: "en" });
  const root = shadow(element);
  const rows = [...root.querySelectorAll("table tbody tr, table tfoot tr")];
  const names = rows.map((row) => text(row.querySelector("th")));
  const at = (name: string) => names.findIndex((found) => found.startsWith(name));
  const electricity = rows[at("Electricity")];
  assert.equal(text(electricity.querySelectorAll("td")[0]), "€168.00");
  assert.ok(electricity.classList.contains("with-credits"));
  const credits = rows[at("Electricity") + 1];
  assert.ok(credits.classList.contains("credits"));
  assert.equal(text(credits.querySelector("th")), "of which credits");
  assert.equal(text(credits.querySelectorAll("td")[0]), "-€84.00");
  assert.equal(credits.querySelectorAll("td").length, 6);
  // Gas has none; the subtotal and the household total carry the electricity's.
  assert.notEqual(names[at("Gas") + 1], "of which credits");
  const subtotal = at("Subtotal Energy and water");
  assert.equal(text(rows[subtotal].querySelectorAll("td")[0]), "€288.00");
  assert.equal(names[subtotal + 1], "of which credits");
  assert.equal(text(rows[subtotal + 1].querySelectorAll("td")[0]), "-€84.00");
  assert.equal(names[at("Household total") + 1], "of which credits");
  // The service total is unchanged.
  assert.equal(text(electricity.querySelectorAll("td")[3]), "€444.00");

  // The months: positive fixed costs with the credits below them.
  button(root, "Electricity").click();
  await settle(element as never);
  const january = root.querySelector("#months tbody tr") as Element;
  assert.equal(text(january.querySelectorAll("td")[0]), "€14.00 of which credits -€7.00");
});

test("the current year shows credits so far and expected by 31 December (F-104)", async () => {
  const hass = new FakeHass().answer("costs", () => currentWithCredits());
  const element = await mount("household-contracts-costs", { ws: hass, t: translator("de"), locale: "de" });
  const root = shadow(element);
  const credits = root.querySelector("table tr.credits") as Element;
  assert.ok(credits);
  assert.equal(text(credits.querySelector("th")), "davon Gutschriften");
  const lines = [...credits.querySelectorAll("td")[0].querySelectorAll(".line")].map((node) => text(node));
  assert.deepEqual(lines, ["-23,00 €", "erwartet ≈ -24,50 €"]);
});

test("without credits no credits line is shown", async () => {
  const hass = new FakeHass().answer("costs", () => currentYear());
  const element = await mount("household-contracts-costs", { ws: hass, t: translator("en"), locale: "en" });
  assert.equal(shadow(element).querySelector("tr.credits"), null);
});

test("CSV: credits columns after the fixed costs, totals unchanged (F-104)", () => {
  const csv = costsCsv(currentWithCredits(), "en");
  const lines = csv.trimEnd().split("\r\n").map((line) => line.split(","));
  const header = lines[0];
  assert.equal(header[header.indexOf("fixed") + 1], "credits");
  assert.equal(header[header.indexOf("projected_fixed") + 1], "projected_credits");
  const cell = (row: string[], column: string) => row[header.indexOf(column)];
  const january = lines[1];
  assert.deepEqual([cell(january, "fixed"), cell(january, "credits"), cell(january, "total")], ["12", "2", "40"]);
  const december = lines[12];
  assert.deepEqual([cell(december, "projected_fixed"), cell(december, "projected_credits")], ["6.5", "1.5"]);
  assert.equal(cell(december, "total"), "20");
  assert.equal(cell(december, "expected_total"), "43");
});
