import assert from "node:assert/strict";
import { test } from "node:test";

import { costsCsv, CSV_COLUMNS, csvFileName } from "../../../src/features/costs/costs-csv.ts";
import { currentYear, pastYear } from "../../fixtures/costs.ts";

test("CSV: one row per service and month with coverage and kind, file name by year (CFG-15)", () => {
  const result = pastYear();
  const csv = costsCsv(result, "en");
  assert.ok(csv.endsWith("\r\n"));
  const lines = csv.trimEnd().split("\r\n");
  assert.equal(lines[0], CSV_COLUMNS.join(","));
  assert.equal(lines.length, 1 + 5 * 12);
  const header = lines[0].split(",");
  const row = (service: string, month: string) =>
    lines
      .slice(1)
      .map((line) => line.split(","))
      .find((cells) => cells[header.indexOf("service")] === service && cells[header.indexOf("month")] === month);
  const march = row("Electricity", "2025-03");
  assert.ok(march);
  const cell = (cells: string[], column: string) => cells[header.indexOf(column)];
  assert.equal(cell(march, "kind"), "actual");
  assert.equal(cell(march, "complete"), "no");
  assert.equal(cell(march, "days_without_price"), "12");
  assert.equal(cell(march, "consumption_costs"), "18");
  assert.equal(cell(march, "total"), "28");
  assert.equal(cell(march, "previous_total"), "35");
  assert.equal(cell(march, "expected_total"), "");
  assert.equal(cell(march, "projection"), "");
  assert.equal(cell(march, "group"), "energy_water");
  assert.equal(cell(march, "currency"), "EUR");
  const internet = row("Internet", "2025-01");
  assert.ok(internet);
  assert.equal(cell(internet, "consumption_costs"), "");
  assert.equal(cell(internet, "unit"), "");
  // Sorted by service name, then month.
  assert.ok(lines[1].includes("Electricity") && lines[1].includes("2025-01"));
  assert.equal(csvFileName(2025), "household-costs-2025.csv");
});

test("CSV in a decimal-comma locale, with quoting and no formulas", () => {
  const result = currentYear();
  result.services![0].name = 'Power "Basic", =1+1';
  result.services![0].months![0].fixed = 10.125;
  const csv = costsCsv(result, "de");
  const lines = csv.trimEnd().split("\r\n");
  assert.equal(lines[0], CSV_COLUMNS.join(";"));
  assert.ok(lines[1].includes(';"Power ""Basic"", =1+1";'));
  assert.ok(lines[1].includes(";10,125;"));
  const header = lines[0].split(";");
  const december = lines[12].split(";");
  assert.equal(december[header.indexOf("kind")], "mixed");
  assert.equal(december[header.indexOf("total")], "20");
  assert.equal(december[header.indexOf("projected_consumption_costs")], "18");
  assert.equal(december[header.indexOf("projection")], "previous_year");
  assert.equal(december[header.indexOf("expected_total")], "43");
  const formula = currentYear();
  formula.services![0].name = "=HYPERLINK(1)";
  assert.ok(costsCsv(formula, "en").includes(",'=HYPERLINK(1),"));
});

test("CSV: every formula start of OWASP is guarded, also minus, tab and carriage return (U-31)", () => {
  const field = (name: string): string => {
    const result = currentYear();
    result.services![0].name = name;
    return costsCsv(result, "en").split("\r\n")[1].split(",")[3];
  };
  assert.equal(field("-2+3"), "'-2+3");
  assert.equal(field("+1"), "'+1");
  assert.equal(field("@SUM(1)"), "'@SUM(1)");
  assert.equal(field("\tcmd"), "'\tcmd");
  assert.equal(costsCsv((() => {
    const result = currentYear();
    result.services![0].name = "\r=1";
    return result;
  })(), "en").includes(`,"'\r=1",`), true);
  assert.equal(field("Power - Basic"), "Power - Basic");
});
