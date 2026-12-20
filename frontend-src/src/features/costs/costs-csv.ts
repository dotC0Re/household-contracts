/**
 * The download of a year's costs as CSV, made in the browser from the IFC-19
 * answer: one row per service and month.
 *
 * Spec: CFG-15.
 */

import { num } from "../../core/read.ts";
import { decimalSign } from "../../core/format.ts";
import { type CostsResult, groupOf, INCOME_CATEGORY, monthNumber, monthRow } from "./costs.ts";

export const CSV_COLUMNS = [
  "year",
  "month",
  "service_id",
  "service",
  "category",
  "group",
  "kind",
  "complete",
  "days",
  "days_without_contract",
  "days_without_price",
  "days_without_meter",
  "fixed",
  "credits",
  "consumption_costs",
  "consumption",
  "unit",
  "bonuses",
  "total",
  "total_after_bonuses",
  "projected_fixed",
  "projected_credits",
  "projected_consumption_costs",
  "projected_consumption",
  "projection",
  "expected_total",
  "expected_total_after_bonuses",
  "previous_total",
  "previous_total_after_bonuses",
  "currency",
] as const;

/** The file name of the download (CFG-15). */
export function csvFileName(year: number): string {
  return `household-costs-${year}.csv`;
}

/**
 * The year's table as CSV (CFG-15): one row per service and month, with the
 * coverage and kind columns. The amount columns hold the actual days, as
 * `compute_costs` gives them; the projected part and the expected totals
 * follow in their own columns. `fixed` holds the positive fixed components
 * and `credits` the negative ones without their sign, so `total` =
 * `fixed` − `credits` + `consumption_costs`, as in the table (F-104). Numbers without grouping; with a decimal
 * comma the fields are separated by semicolons, as spreadsheets in such
 * locales expect. Lines end with CRLF (RFC 4180).
 */
export function costsCsv(result: CostsResult, locale: string): string {
  const decimal = decimalSign(locale);
  const separator = decimal === "," ? ";" : ",";
  const field = (value: unknown): string => {
    if (value === null || value === undefined) return "";
    if (typeof value === "number") return numberText(value).replace(".", decimal);
    const text = String(value);
    // A leading = + - @, tab or carriage return can start a formula in a
    // spreadsheet (OWASP CSV injection); a quote makes it text.
    const safe = /^[=+\-@\t\r]/.test(text) ? `'${text}` : text;
    return /[",;\r\n]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe;
  };
  const lines = [CSV_COLUMNS.join(separator)];
  const services = [...(result.services ?? [])].sort((a, b) => a.name.localeCompare(b.name));
  for (const service of services) {
    const income = service.income ?? service.category === INCOME_CATEGORY;
    const months = [...(service.months ?? [])].sort((a, b) => monthNumber(a.month) - monthNumber(b.month));
    for (const month of months) {
      const view = monthRow(month, income);
      const projected = month.projected ?? null;
      const number = String(view.month).padStart(2, "0");
      const row: Record<(typeof CSV_COLUMNS)[number], unknown> = {
        year: result.year,
        month: `${result.year}-${number}`,
        service_id: service.service_id,
        service: service.name,
        category: service.category,
        group: service.group ?? groupOf(service.category),
        kind: view.kind,
        complete: view.figures.complete ? "yes" : "no",
        days: num(month.days),
        days_without_contract: num(month.days_without_contract),
        days_without_price: num(month.days_without_price),
        days_without_meter: num(month.days_without_meter),
        fixed: view.actual.fixed,
        credits: view.actual.credits,
        consumption_costs: view.actual.consumptionCosts,
        consumption: view.actual.consumption,
        unit: service.unit ?? null,
        bonuses: view.actual.bonuses,
        total: view.actual.total,
        total_after_bonuses: view.actual.totalAfterBonuses,
        projected_fixed: num(projected?.fixed),
        projected_credits: num(projected?.credits),
        projected_consumption_costs: num(projected?.consumption_costs),
        projected_consumption: num(projected?.consumption),
        projection: projected?.projection ?? null,
        expected_total: view.kind === "actual" ? null : view.figures.total,
        expected_total_after_bonuses: view.kind === "actual" ? null : view.figures.totalAfterBonuses,
        previous_total: view.previous?.total ?? null,
        previous_total_after_bonuses: view.previous?.totalAfterBonuses ?? null,
        currency: result.currency ?? null,
      };
      lines.push(CSV_COLUMNS.map((column) => field(row[column])).join(separator));
    }
  }
  return `${lines.join("\r\n")}\r\n`;
}

/** A number without exponent or float noise, at most 6 decimal places. */
function numberText(value: number): string {
  const text = value.toFixed(6).replace(/\.?0+$/, "");
  return text === "-0" ? "0" : text;
}
