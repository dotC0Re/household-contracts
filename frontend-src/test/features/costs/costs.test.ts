/** T-CFG-06: the cost overview's table data, marks, chart and CSV (synthetic data). */

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

import { linePath, niceStep } from "../../../src/ui/chart.ts";
import {
  chartLayout,
  chartMonths,
  compare,
  groupOf,
  missingText,
  monthNumber,
  normalizeCosts,
  totalOf,
  yearRange,
} from "../../../src/features/costs/costs.ts";
import { KEY_PREFIX, makeTranslator, counted } from "../../../src/core/i18n.ts";
import { formatDelta, formatPercent, formatQuantity, monthNames } from "../../../src/core/format.ts";
import { sourceFiles } from "../../helpers/sources.ts";
import { currentYear, month, pastYear } from "../../fixtures/costs.ts";

const translations = join(import.meta.dirname, "../../../../custom_components/household_contracts/translations");

/** A translator over the panel texts of a language, as Home Assistant's. */
function translator(language: string) {
  const data = JSON.parse(readFileSync(join(translations, `${language}.json`), "utf8"));
  const flat = new Map<string, string>();
  const walk = (tree: Record<string, unknown>, prefix: string) => {
    for (const [key, value] of Object.entries(tree)) {
      if (value && typeof value === "object") walk(value as Record<string, unknown>, `${prefix}${key}.`);
      else flat.set(`${prefix}${key}`, String(value));
    }
  };
  walk(data.config_panel, KEY_PREFIX);
  return makeTranslator((key, values) =>
    (flat.get(key) ?? "").replace(/\{(\w+)\}/g, (_, name: string) => String(values?.[name] ?? `{${name}}`)),
  );
}

const en = translator("en");
const de = translator("de");

test("services are grouped with subtotals and the household total net of income (CFG-14, CAL-18)", () => {
  const view = normalizeCosts(pastYear());
  assert.deepEqual(
    view.blocks.map((b) => [b.key, b.rows.map((r) => r.name)]),
    [
      ["energy_water", ["Electricity", "Gas"]],
      ["telecommunication", ["Internet"]],
      ["insurance", ["Home insurance"]],
    ],
  );
  assert.equal(view.income?.key, "income");
  assert.deepEqual(view.income?.rows.map((r) => r.name), ["Feed-in"]);
  const energy = view.blocks[0];
  // Electricity: 11 × 40 + 28; gas: 12 × 40.
  assert.equal(energy.year.total, 468 + 480);
  assert.equal(energy.year.bonuses, 50);
  assert.equal(energy.year.totalAfterBonuses, 948 - 50);
  assert.equal(energy.year.complete, false);
  assert.equal(view.costs.year.total, 948 + 480 + 144);
  assert.equal(view.income?.year.total, 60);
  assert.equal(view.net.year.total, 1572 - 60);
  assert.equal(view.net.previous?.total, 12 * 35 * 2 + 12 * 35 * 2 - 48);
  assert.equal(view.firstYear, 2023);
  assert.equal(view.current, false);
  assert.equal(groupOf("mobile"), "telecommunication");
  assert.equal(groupOf("heat"), "energy_water");
  assert.equal(groupOf("something_new"), "other");
});

test("income after bonuses adds the bonus, and the net subtracts both (CAL-18)", () => {
  const result = pastYear();
  const feedIn = result.services!.find((s) => s.service_id === "f1")!;
  feedIn.total = { ...feedIn.total!, bonuses: 10, total_after_bonuses: 70 };
  const view = normalizeCosts(result);
  assert.equal(view.income?.year.totalAfterBonuses, 70);
  assert.equal(view.net.year.total, 1572 - 60);
  assert.equal(view.net.year.bonuses, 60);
  assert.equal(view.net.year.totalAfterBonuses, 1572 - 50 - 70);
  assert.equal(monthNumber("2026-03"), 3);
  assert.deepEqual(normalizeCosts({ ...result, errors: [{ service_id: "x", name: "Water", code: "unreadable" }] }).errors.map((e) => e.code), ["unreadable"]);
});

test("consumption and average unit price come with the service row", () => {
  const view = normalizeCosts(pastYear());
  const gas = view.services.find((s) => s.id === "g1");
  assert.equal(gas?.consumption, 1200);
  assert.equal(gas?.averageUnitPrice, 0.4);
  assert.equal(gas?.meter, true);
  const electricity = view.services.find((s) => s.id === "e1");
  assert.equal(electricity?.averageUnitPrice, null);
  assert.equal(electricity?.incompleteMonths, 1);
  assert.equal(formatQuantity(1200, "kWh", "en"), "1,200 kWh");
  assert.equal(formatQuantity(12.345, "m³", "de"), "12,35 m³");
});

test("incomplete values name the missing days in English and German (CFG-14, CFG-16)", () => {
  const view = normalizeCosts(pastYear());
  const electricity = view.services.find((s) => s.id === "e1");
  assert.equal(missingText(en, electricity?.year ?? null), "Incomplete: no price on 12 days");
  assert.equal(missingText(de, electricity?.year ?? null), "Unvollständig: kein Preis an 12 Tagen");
  const gas = view.services.find((s) => s.id === "g1");
  assert.equal(missingText(en, gas?.year ?? null), "");
  const one = { ...view.blocks[0].year, missing: { contract: 3, price: 1, meter: 2 } };
  assert.equal(missingText(en, one), "Incomplete: no contract on 3 days, no price on 1 day, no meter reading on 2 days");
  assert.equal(missingText(de, one), "Unvollständig: kein Vertrag an 3 Tagen, kein Preis an 1 Tag, kein Zählerstand an 2 Tagen");
  const months = { ...one, missing: { contract: 0, price: 0, meter: 0 } };
  assert.equal(missingText(en, months, 2), "Incomplete: 2 incomplete months");
  assert.equal(missingText(en, months, 0, true), "Incomplete: no projection possible");
  assert.equal(counted(en, "costs.months.incomplete", 1), "1 incomplete month");
  assert.equal(counted(de, "costs.months.incomplete", 4), "4 unvollständige Monate");
});

test("totals before and after bonuses and the previous-year comparison (F-47, CAL-17)", () => {
  const view = normalizeCosts(pastYear());
  const electricity = view.services.find((s) => s.id === "e1");
  assert.ok(electricity);
  assert.equal(totalOf(electricity.year, "before"), 468);
  assert.equal(totalOf(electricity.year, "after"), 418);
  const before = compare(electricity.year, electricity.previous, "before");
  assert.equal(before.previous, 420);
  assert.equal(before.delta, 48);
  assert.ok(Math.abs((before.percent ?? 0) - 11.428571) < 1e-5);
  assert.equal(before.complete, false);
  const gas = view.services.find((s) => s.id === "g1");
  assert.equal(compare(gas?.year ?? null, gas?.previous ?? null, "after").complete, true);
  const zero = { ...electricity.year, total: 0 };
  assert.equal(compare(electricity.year, zero, "before").percent, null);
  assert.equal(compare(electricity.year, null, "before").delta, null);
  assert.equal(formatPercent(11.428571, "en"), "+11.4%");
  assert.match(formatPercent(-3, "de"), /^[-−]3\s%$/u);
  assert.equal(formatDelta(-12.5, "EUR", "en"), "−€12.50");
  assert.equal(formatDelta(0, "EUR", "en"), "€0.00");
});

test("the current year carries so far, expected by 31 December and expected bonuses apart (CAL-16, CFG-14)", () => {
  const view = normalizeCosts(currentYear());
  assert.equal(view.current, true);
  const electricity = view.services[0];
  assert.equal(electricity.soFar?.total, 460);
  assert.equal(electricity.soFar?.consumption, 1150);
  assert.equal(electricity.soFar?.complete, true);
  assert.equal(electricity.year.total, 483);
  assert.equal(electricity.year.totalAfterBonuses, 483);
  assert.equal(electricity.year.fixed, 120);
  assert.equal(electricity.year.consumptionCosts, 363);
  assert.equal(electricity.year.consumption, 1205);
  const december = electricity.months[11];
  assert.deepEqual([december.actual.total, december.figures.total, december.consumption, december.projection], [20, 43, 105, "previous_year"]);
  assert.equal(electricity.expectedBonuses, 30);
  assert.equal(view.costs.expectedBonuses, 30);
  assert.deepEqual(
    electricity.months.map((m) => m.kind),
    [...Array(11).fill("actual"), "mixed"],
  );
  const soFar = compare(electricity.soFar, electricity.previousSoFar, "before");
  assert.equal(soFar.delta, 56);
  assert.equal(view.net.soFar?.total, 460);
  assert.equal(normalizeCosts(pastYear()).services[0].soFar, null);
  assert.equal(en("costs.expected_year_end"), "expected by 31 December");
  assert.equal(de("costs.expected_amount", { amount: "1,00 €" }), "erwartet 1,00 €");
});

test("a projected month without a projection is incomplete in the month view", () => {
  const result = currentYear();
  result.services![0].months![11] = month(
    12,
    {
      kind: "projected",
      days: 0,
      fixed: 0,
      consumption_costs: null,
      complete: false,
      projected: { days: 31, fixed: 10, consumption_costs: null, total: 10, projection: "unavailable" },
      expected_total: 10,
      expected_total_after_bonuses: 10,
    },
    2026,
  );
  const view = normalizeCosts(result);
  const december = view.services[0].months[11];
  assert.equal(december.kind, "projected");
  assert.equal(december.figures.complete, false);
  assert.equal(december.figures.consumptionCosts, null);
  assert.equal(december.figures.fixed, 10);
  assert.equal(december.projection, "unavailable");
  assert.equal(missingText(en, december.figures, 0, true), "Incomplete: no projection possible");
});

test("chart data: stacked costs, income below the axis, previous year net of income (CFG-15)", () => {
  const view = normalizeCosts(pastYear());
  const household = chartMonths(view, null);
  assert.equal(household.length, 12);
  assert.deepEqual(household[0], {
    month: 1,
    fixed: 10 + 10 + 40 + 12,
    consumption: 30 + 30,
    income: 5,
    previous: 35 + 35 + 35 + 35,
    kind: "actual",
    complete: true,
  });
  assert.equal(household[2].complete, false);
  const gas = chartMonths(view, "g1");
  assert.deepEqual([gas[0].fixed, gas[0].consumption, gas[0].income, gas[0].previous], [10, 30, 0, 35]);
  const feedIn = chartMonths(view, "f1");
  assert.deepEqual([feedIn[0].fixed, feedIn[0].consumption, feedIn[0].income, feedIn[0].previous], [0, 0, 5, -4]);

  const current = chartMonths(normalizeCosts(currentYear()), null);
  assert.equal(current[11].kind, "mixed");
  assert.equal(current[10].kind, "actual");
});

test("chart layout: bars, zero line, income below it, hatching and a broken line (CFG-15)", () => {
  const data = [
    { month: 1, fixed: 100, consumption: 300, income: 50, previous: 350, kind: "actual" as const, complete: true },
    { month: 2, fixed: 100, consumption: 100, income: 0, previous: null, kind: "mixed" as const, complete: true },
    { month: 3, fixed: 100, consumption: 0, income: 0, previous: 200, kind: "projected" as const, complete: false },
    ...Array.from({ length: 9 }, (_, i) => ({ month: i + 4, fixed: 0, consumption: 0, income: 0, previous: null, kind: "projected" as const, complete: true })),
  ];
  const layout = chartLayout(data, 720, 260);
  assert.deepEqual(
    layout.ticks.map((t) => t.value),
    [0, 200, 400],
  );
  // Below the axis only a quarter step beyond the largest income.
  assert.ok(layout.zero < layout.top + layout.plotHeight);
  assert.deepEqual(chartLayout(data.map((m) => ({ ...m, income: 0 }))).zero, 12 + 260 - 12 - 24);
  const zero = layout.ticks.find((t) => t.value === 0)?.y;
  assert.equal(layout.zero, zero);
  const [jan, feb, mar] = layout.bars;
  // Fixed sits on the axis, consumption on top, three times as high.
  assert.equal(Math.round(jan.fixed.y + jan.fixed.height), Math.round(layout.zero));
  assert.ok(Math.abs(jan.consumption.height - 3 * jan.fixed.height) < 0.05);
  assert.equal(jan.consumption.y + jan.consumption.height, jan.fixed.y);
  assert.equal(jan.income.y, layout.zero);
  assert.ok(Math.abs(jan.income.height - jan.fixed.height / 2) < 0.05);
  assert.deepEqual([jan.hatched, feb.hatched, feb.mixed, mar.hatched], [false, true, true, true]);
  assert.equal(mar.consumption.height, 0);
  assert.ok(jan.x < feb.x && feb.x < mar.x);
  assert.equal(layout.line[1], null);
  const path = linePath(layout.line);
  assert.equal((path.match(/M/g) ?? []).length, 2);
  assert.equal((path.match(/L/g) ?? []).length, 0);
  assert.equal(niceStep(430), 200);
  assert.equal(niceStep(90), 25);
  assert.equal(niceStep(0), 1);
  assert.deepEqual(monthNames("en").slice(0, 3), ["Jan", "Feb", "Mar"]);
  assert.equal(monthNames("de", "long")[2], "März");
});

test("the year selector runs from the earliest contract year to the current year", () => {
  assert.deepEqual(yearRange(2023, 2026), [2026, 2025, 2024, 2023]);
  assert.deepEqual(yearRange(2027, 2026), [2026]);
});

test("hidden text-alternative tables sit in a clipping wrapper, so a narrow page does not widen", () => {
  for (const { file, source } of sourceFiles()) {
    assert.doesNotMatch(source, /<table[^>]*class="[^"]*visually-hidden/, file);
  }
});
