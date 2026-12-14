/**
 * The household cost overview (CFG-14 to CFG-16): the response of
 * `household_contracts/costs` (IFC-19) read into rows for the table, the
 * month view, the chart and the CSV download. Pure functions, no DOM.
 *
 * The response is read only in `normalizeCosts`; every other function works
 * on the view model, so a change of the response shape stays in one place.
 */

/** Category groups in table order (CAL-15); income follows them (CAL-18). */
export const GROUPS = ["energy_water", "telecommunication", "insurance", "other"] as const;
export const INCOME_CATEGORY = "electricity_feed_in";
const ENERGY_WATER = new Set(["electricity", "electricity_feed_in", "gas", "heat", "water"]);
const TELECOMMUNICATION = new Set(["internet", "mobile"]);

export type MonthKind = "actual" | "mixed" | "projected";
/** Which total the table, comparison and chart line use (F-47). */
export type Basis = "before" | "after";

// ---------------------------------------------------------------- response

/** Amounts as the command sends them (IFC-19). */
export interface AmountsJson {
  fixed?: number | null;
  consumption_costs?: number | null;
  consumption?: number | null;
  bonuses?: number | null;
  total?: number | null;
  total_after_bonuses?: number | null;
  complete?: boolean | null;
}

/** The projected part of a month or year (CAL-16). */
export interface ProjectedJson {
  days?: number | null;
  fixed?: number | null;
  consumption_costs?: number | null;
  consumption?: number | null;
  total?: number | null;
  projection?: string | null;
  basis_days?: Record<string, number> | null;
  assumed_prices?: boolean | null;
}

export interface CostMonthJson extends AmountsJson {
  /** `YYYY-MM`. */
  month: string;
  kind?: MonthKind | null;
  days?: number | null;
  days_without_contract?: number | null;
  days_without_price?: number | null;
  days_without_meter?: number | null;
  projected?: ProjectedJson | null;
  expected_total?: number | null;
  expected_total_after_bonuses?: number | null;
  previous?: AmountsJson | null;
}

export interface CostTotalJson extends AmountsJson {
  incomplete_months?: number | null;
  projected?: ProjectedJson | null;
  expected_total?: number | null;
  expected_total_after_bonuses?: number | null;
  bonuses_expected?: number | null;
  previous?: AmountsJson | null;
  /** The same days of the previous year, for the current year (CAL-17). */
  year_to_date?: { previous?: AmountsJson | null } | null;
}

export interface CostServiceJson {
  service_id: string;
  name: string;
  category: string;
  group?: string | null;
  unit?: string | null;
  meter?: boolean | null;
  income?: boolean | null;
  months?: CostMonthJson[];
  /** Actual amounts: the whole past year, or the current year so far. */
  total?: CostTotalJson | null;
  average_unit_price?: number | null;
  incomplete_months?: number | null;
  bonuses_expected?: { bonus_id?: string; label?: string | null; amount?: number | null; expected?: string | null }[] | null;
}

/** A service left out of the overview, and why. */
export interface CostErrorJson {
  service_id: string;
  name: string;
  code: string;
}

export interface CostsResult {
  year: number;
  today: string;
  currency?: string | null;
  current?: boolean;
  first_year?: number | null;
  services?: CostServiceJson[];
  errors?: CostErrorJson[] | null;
}

// ---------------------------------------------------------------- view model

/** Days without a contract, price or meter reading. */
export interface Missing {
  contract: number;
  price: number;
  meter: number;
}

export interface Figures {
  fixed: number | null;
  consumptionCosts: number | null;
  bonuses: number | null;
  /** Fixed + consumption costs (before bonuses). */
  total: number | null;
  /** Costs − bonuses; for income, income + bonuses (CAL-18). */
  totalAfterBonuses: number | null;
  /** Meter total in the service unit; summed only within one service. */
  consumption: number | null;
  complete: boolean;
  missing: Missing;
}

export interface MonthRow {
  month: number;
  kind: MonthKind;
  /** The days before today: as `compute_costs` gives them. */
  actual: Figures;
  /** Actual plus projected (CAL-16); equal to `actual` for an actual month. */
  figures: Figures;
  consumption: number | null;
  /** CAL-13 method of the projected part, null without one. */
  projection: string | null;
  previous: Figures | null;
}

/** The figures of a year: whole year (current year: expected), so far, previous. */
export interface YearFigures {
  year: Figures;
  /** Bonuses expected later in the current year, not added to any total (CAL-16, F-28). */
  expectedBonuses: number;
  soFar: Figures | null;
  previous: Figures | null;
  previousSoFar: Figures | null;
}

export interface ServiceRow extends YearFigures {
  id: string;
  name: string;
  category: string;
  group: string;
  unit: string | null;
  meter: boolean;
  income: boolean;
  consumption: number | null;
  averageUnitPrice: number | null;
  incompleteMonths: number;
  months: MonthRow[];
}

export interface Block extends YearFigures {
  /** A group of GROUPS, or "income". */
  key: string;
  rows: ServiceRow[];
}

export interface CostsView {
  year: number;
  today: string;
  currency: string | undefined;
  current: boolean;
  firstYear: number;
  /** Cost groups in GROUPS order, only those with services. */
  blocks: Block[];
  income: Block | null;
  /** All cost services. */
  costs: YearFigures;
  /** Costs − income (CAL-18). */
  net: YearFigures;
  services: ServiceRow[];
  /** Services the overview could not include. */
  errors: CostErrorJson[];
}

const NO_MISSING: Missing = { contract: 0, price: 0, meter: 0 };

function num(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

function count(value: unknown): number {
  return num(value) ?? 0;
}

/** The group of a category, when the command does not send one. */
export function groupOf(category: string): string {
  if (ENERGY_WATER.has(category)) return "energy_water";
  if (TELECOMMUNICATION.has(category)) return "telecommunication";
  if (category === "insurance") return "insurance";
  return "other";
}

function addNullable(a: number | null, b: number | null, sign = 1): number | null {
  if (a === null && b === null) return null;
  return (a ?? 0) + sign * (b ?? 0);
}

function missingOf(json: Partial<CostMonthJson>): Missing {
  return {
    contract: count(json.days_without_contract),
    price: count(json.days_without_price),
    meter: count(json.days_without_meter),
  };
}

function sumMissing(list: Missing[]): Missing {
  return list.reduce(
    (sum, item) => ({ contract: sum.contract + item.contract, price: sum.price + item.price, meter: sum.meter + item.meter }),
    NO_MISSING,
  );
}

function hasMissing(missing: Missing): boolean {
  return missing.contract + missing.price + missing.meter > 0;
}

/** Amounts read; `complete` from the command, else from the missing days. */
function figures(json: AmountsJson | null | undefined, income: boolean, missing: Missing = NO_MISSING): Figures | null {
  if (!json) return null;
  const fixed = num(json.fixed);
  const consumptionCosts = num(json.consumption_costs);
  const bonuses = num(json.bonuses);
  const total = num(json.total) ?? addNullable(fixed, consumptionCosts);
  const after = num(json.total_after_bonuses) ?? (total === null ? null : total + (income ? 1 : -1) * (bonuses ?? 0));
  return {
    fixed,
    consumptionCosts,
    bonuses,
    total,
    totalAfterBonuses: after,
    consumption: num(json.consumption),
    complete: typeof json.complete === "boolean" ? json.complete : !hasMissing(missing),
    missing,
  };
}

/** Actual plus projected amounts with the command's expected totals (CAL-16). */
function expectedOf(
  actual: Figures,
  projected: ProjectedJson | null | undefined,
  expectedTotal: unknown,
  expectedAfter: unknown,
  complete: boolean,
): Figures {
  const total = num(expectedTotal) ?? addNullable(actual.total, num(projected?.total));
  const delta = total === null || actual.total === null ? 0 : total - actual.total;
  return {
    fixed: addNullable(actual.fixed, num(projected?.fixed)),
    consumptionCosts: addNullable(actual.consumptionCosts, num(projected?.consumption_costs)),
    bonuses: actual.bonuses,
    total,
    totalAfterBonuses: num(expectedAfter) ?? addNullable(actual.totalAfterBonuses, delta),
    consumption: addNullable(actual.consumption, num(projected?.consumption)),
    complete,
    missing: actual.missing,
  };
}

const EMPTY: Figures = {
  fixed: null,
  consumptionCosts: null,
  bonuses: null,
  total: null,
  totalAfterBonuses: null,
  consumption: null,
  complete: true,
  missing: NO_MISSING,
};

/** The sum of figures; complete only when every part is (CAL-15). */
export function sumFigures(list: (Figures | null)[], sign: number[] = []): Figures | null {
  if (list.every((item) => item === null)) return null;
  let result = EMPTY;
  list.forEach((item, index) => {
    const part = item ?? { ...EMPTY, complete: false };
    const s = sign[index] ?? 1;
    result = {
      fixed: addNullable(result.fixed, part.fixed, s),
      consumptionCosts: addNullable(result.consumptionCosts, part.consumptionCosts, s),
      // Bonuses lower costs and raise income: both lower the net (CAL-18).
      bonuses: addNullable(result.bonuses, part.bonuses),
      total: addNullable(result.total, part.total, s),
      totalAfterBonuses: addNullable(result.totalAfterBonuses, part.totalAfterBonuses, s),
      consumption: addNullable(result.consumption, part.consumption, s),
      complete: result.complete && part.complete,
      missing: sumMissing([result.missing, part.missing]),
    };
  });
  return result;
}

function sumYears(parts: YearFigures[], sign: number[] = []): YearFigures {
  return {
    expectedBonuses: parts.reduce((sum, part) => sum + part.expectedBonuses, 0),
    year: sumFigures(parts.map((p) => p.year), sign) ?? EMPTY,
    soFar: sumFigures(parts.map((p) => p.soFar), sign),
    previous: sumFigures(parts.map((p) => p.previous), sign),
    previousSoFar: sumFigures(parts.map((p) => p.previousSoFar), sign),
  };
}

/** The month number of `YYYY-MM` (or of a plain number). */
export function monthNumber(value: string | number): number {
  return typeof value === "number" ? value : Number(String(value).slice(5, 7));
}

function monthRow(json: CostMonthJson, income: boolean): MonthRow {
  const kind: MonthKind = json.kind === "mixed" || json.kind === "projected" ? json.kind : "actual";
  const missing = missingOf(json);
  // The actual days are complete without missing days; `complete` of the
  // month also covers its projection.
  const actual = { ...(figures(json, income, missing) ?? EMPTY), complete: !hasMissing(missing) };
  const complete = typeof json.complete === "boolean" ? json.complete : actual.complete;
  const projected = json.projected ?? null;
  return {
    month: monthNumber(json.month),
    kind,
    actual,
    figures: expectedOf(actual, projected, json.expected_total, json.expected_total_after_bonuses, complete),
    consumption: addNullable(actual.consumption, num(projected?.consumption)),
    projection: projected?.projection ?? null,
    previous: figures(json.previous, income),
  };
}

function serviceRow(json: CostServiceJson, current: boolean): ServiceRow {
  const income = json.income ?? json.category === INCOME_CATEGORY;
  const months = (json.months ?? []).map((m) => monthRow(m, income)).sort((a, b) => a.month - b.month);
  const missing = sumMissing(months.map((m) => m.actual.missing));
  const total = json.total ?? null;
  const actual = figures(total, income, missing) ?? sumFigures(months.map((m) => m.actual)) ?? EMPTY;
  const year = current
    ? expectedOf(actual, total?.projected, total?.expected_total, total?.expected_total_after_bonuses, actual.complete)
    : actual;
  // The part so far is complete when its days are (CAL-15).
  const soFar = current ? { ...actual, complete: months.every((m) => m.kind === "projected" || m.actual.complete) } : null;
  const listed = (json.bonuses_expected ?? []).reduce((sum, bonus) => sum + count(bonus.amount), 0);
  return {
    id: json.service_id,
    name: json.name,
    category: json.category,
    group: income ? "income" : (json.group ?? groupOf(json.category)),
    unit: json.unit ?? null,
    meter: json.meter ?? months.some((m) => m.consumption !== null),
    income,
    year,
    expectedBonuses: current ? (num(total?.bonuses_expected) ?? listed) : 0,
    soFar,
    previous: figures(total?.previous, income),
    previousSoFar: current ? figures(total?.year_to_date?.previous, income) : null,
    consumption: year.consumption,
    averageUnitPrice: num(json.average_unit_price),
    incompleteMonths: num(json.incomplete_months) ?? num(total?.incomplete_months) ?? months.filter((m) => !m.figures.complete).length,
    months,
  };
}

/** Read the command's response into the view model (IFC-19). */
export function normalizeCosts(result: CostsResult): CostsView {
  const current = Boolean(result.current);
  const services = (result.services ?? []).map((json) => serviceRow(json, current));
  const byName = (a: ServiceRow, b: ServiceRow) => a.name.localeCompare(b.name);
  const block = (key: string, rows: ServiceRow[]): Block => ({ key, rows: rows.sort(byName), ...sumYears(rows) });
  const order = (key: string) => {
    const index = (GROUPS as readonly string[]).indexOf(key);
    return index < 0 ? GROUPS.length : index;
  };
  const groups = new Map<string, ServiceRow[]>();
  for (const row of services.filter((s) => !s.income)) {
    groups.set(row.group, [...(groups.get(row.group) ?? []), row]);
  }
  const blocks = [...groups.entries()].sort(([a], [b]) => order(a) - order(b)).map(([key, rows]) => block(key, rows));
  const incomeRows = services.filter((s) => s.income);
  const income = incomeRows.length ? block("income", incomeRows) : null;
  const costs = sumYears(blocks);
  const net = income ? sumYears([costs, income], [1, -1]) : costs;
  return {
    year: result.year,
    today: result.today,
    currency: result.currency ?? undefined,
    current,
    firstYear: Math.min(num(result.first_year) ?? result.year, result.year),
    blocks,
    income,
    costs,
    net,
    services,
    errors: result.errors ?? [],
  };
}

// ---------------------------------------------------------------- comparison

/** The total of the chosen basis. */
export function totalOf(value: Figures | null, basis: Basis): number | null {
  if (!value) return null;
  return basis === "after" ? value.totalAfterBonuses : value.total;
}

export interface Comparison {
  previous: number | null;
  delta: number | null;
  /** None when the previous value is zero (CAL-17). */
  percent: number | null;
  complete: boolean;
}

/** `value` against `previous` (CAL-17). */
export function compare(value: Figures | null, previous: Figures | null, basis: Basis): Comparison {
  const a = totalOf(value, basis);
  const b = totalOf(previous, basis);
  if (a === null || b === null) {
    return { previous: b, delta: null, percent: null, complete: false };
  }
  const delta = a - b;
  return {
    previous: b,
    delta,
    percent: Math.abs(b) < 0.005 ? null : (delta / Math.abs(b)) * 100,
    complete: Boolean(value?.complete && previous?.complete),
  };
}

/** The years of the selector, newest first (CFG-14). */
export function yearRange(firstYear: number, currentYear: number): number[] {
  const years: number[] = [];
  for (let year = currentYear; year >= Math.min(firstYear, currentYear); year -= 1) years.push(year);
  return years;
}

// ---------------------------------------------------------------- marks

type Translate = (key: string, values?: Record<string, string | number>) => string;

/** A text with a count, from `<key>` or, for one, `<key>_one`. */
export function counted(t: Translate, key: string, value: number): string {
  if (value === 1) {
    const dot = key.lastIndexOf(".");
    const one = `${key.slice(0, dot)}_one${key.slice(dot)}`;
    const text = t(one, { count: value });
    if (text !== one) return text;
  }
  return t(key, { count: value });
}

/**
 * The tooltip of an incomplete value: the missing days ("no price on 12
 * days"), else the incomplete months, else a general note (CFG-14).
 */
export function missingText(t: Translate, value: Figures | null, incompleteMonths = 0, noProjection = false): string {
  if (!value || value.complete) return "";
  const parts: string[] = [];
  // CAL-16: a projected month without a projection has no consumption costs.
  if (noProjection) parts.push(t("costs.missing.projection"));
  if (value.missing.contract) parts.push(counted(t, "costs.missing.contract", value.missing.contract));
  if (value.missing.price) parts.push(counted(t, "costs.missing.price", value.missing.price));
  if (value.missing.meter) parts.push(counted(t, "costs.missing.meter", value.missing.meter));
  if (!parts.length && incompleteMonths) parts.push(counted(t, "costs.missing.months", incompleteMonths));
  if (!parts.length) parts.push(t("costs.missing.other"));
  return `${t("costs.incomplete")}: ${parts.join(", ")}`;
}

// ---------------------------------------------------------------- chart

export interface ChartMonth {
  month: number;
  fixed: number;
  consumption: number;
  /** Income, a positive number drawn below the axis (CAL-18). */
  income: number;
  /** The same month of the previous year, on the same basis as the bars. */
  previous: number | null;
  kind: MonthKind;
  complete: boolean;
}

/**
 * The months of the chart (CFG-15) for the household (`serviceId` null) or
 * one service: stacked fixed and consumption costs before bonuses, income
 * below the axis and the previous year's costs as the line (for an income
 * service, its previous income below the axis).
 */
export function chartMonths(view: CostsView, serviceId: string | null): ChartMonth[] {
  const services = serviceId ? view.services.filter((s) => s.id === serviceId) : view.services;
  const result: ChartMonth[] = [];
  for (let month = 1; month <= 12; month += 1) {
    let fixed = 0;
    let consumption = 0;
    let income = 0;
    let previous: number | null = null;
    let previousIncome: number | null = null;
    let kind: MonthKind = "actual";
    let complete = true;
    for (const service of services) {
      const row = service.months.find((m) => m.month === month);
      if (!row) continue;
      if (row.kind === "projected" || (row.kind === "mixed" && kind === "actual")) kind = row.kind;
      complete &&= row.figures.complete;
      if (service.income) income += row.figures.total ?? 0;
      else {
        fixed += row.figures.fixed ?? 0;
        consumption += row.figures.consumptionCosts ?? 0;
      }
      const before = row.previous?.total;
      if (before !== null && before !== undefined) {
        if (service.income) previousIncome = (previousIncome ?? 0) + before;
        else previous = (previous ?? 0) + before;
      }
    }
    // The line compares with the bars: costs, or income alone when only income is shown.
    if (services.every((s) => s.income) && previousIncome !== null) previous = -previousIncome;
    result.push({ month, fixed, consumption, income, previous, kind, complete });
  }
  return result;
}

export interface ChartBar {
  month: number;
  x: number;
  width: number;
  fixed: { y: number; height: number };
  consumption: { y: number; height: number };
  income: { y: number; height: number };
  hatched: boolean;
  /** The share of a mixed month that is projected is not known: hatched partly. */
  mixed: boolean;
}

export interface ChartLayout {
  width: number;
  height: number;
  left: number;
  top: number;
  plotWidth: number;
  plotHeight: number;
  zero: number;
  ticks: { value: number; y: number }[];
  bars: ChartBar[];
  /** Points of the previous-year line; null breaks it. */
  line: ({ x: number; y: number } | null)[];
}

/** A step of 1, 2, 2.5 or 5 × 10^n for about `parts` intervals. */
export function niceStep(range: number, parts = 4): number {
  if (!(range > 0)) return 1;
  const raw = range / parts;
  const power = 10 ** Math.floor(Math.log10(raw));
  const factor = [1, 2, 2.5, 5, 10].find((f) => f * power >= raw) ?? 10;
  return factor * power;
}

/** Positions of the chart in SVG units (CFG-15). */
export function chartLayout(months: ChartMonth[], width = 720, height = 260): ChartLayout {
  const left = 64;
  const top = 12;
  const bottom = 24;
  const plotWidth = width - left - 8;
  const plotHeight = height - top - bottom;
  const high = Math.max(0, ...months.map((m) => Math.max(m.fixed + m.consumption, m.previous ?? 0)));
  const low = Math.min(0, ...months.map((m) => Math.min(-m.income, m.previous ?? 0)));
  const step = niceStep(high - low || 1);
  const max = Math.max(step, Math.ceil(high / step - 1e-9) * step);
  // Below the axis only as far as needed: income is often small.
  const min = low < 0 ? Math.max(Math.floor(low / step + 1e-9) * step, low - step / 4) : 0;
  const scale = plotHeight / (max - min);
  const y = (value: number) => top + (max - value) * scale;
  const ticks: { value: number; y: number }[] = [];
  for (let value = Math.ceil(min / step - 1e-9) * step; value <= max + step / 2; value += step) {
    ticks.push({ value: round(value) || 0, y: round(y(value)) });
  }
  const slot = plotWidth / 12;
  const barWidth = Math.max(4, slot * 0.6);
  const bars = months.map((m, index) => {
    const x = round(left + index * slot + (slot - barWidth) / 2);
    const fixedTop = y(Math.max(0, m.fixed));
    const consumptionTop = y(Math.max(0, m.fixed) + Math.max(0, m.consumption));
    return {
      month: m.month,
      x,
      width: round(barWidth),
      fixed: { y: round(fixedTop), height: round(y(0) - fixedTop) },
      consumption: { y: round(consumptionTop), height: round(fixedTop - consumptionTop) },
      income: { y: round(y(0)), height: round(y(-Math.max(0, m.income)) - y(0)) },
      hatched: m.kind !== "actual",
      mixed: m.kind === "mixed",
    };
  });
  const line = months.map((m, index) =>
    m.previous === null ? null : { x: round(left + index * slot + slot / 2), y: round(y(m.previous)) },
  );
  return { width, height, left, top, plotWidth, plotHeight, zero: round(y(0)), ticks, bars, line };
}

function round(value: number): number {
  return Math.round(value * 100) / 100;
}

/** The SVG path of the previous-year line, broken where a month has none. */
export function linePath(points: ({ x: number; y: number } | null)[]): string {
  let path = "";
  let open = false;
  for (const point of points) {
    if (!point) {
      open = false;
      continue;
    }
    path += `${open ? "L" : "M"}${point.x} ${point.y}`;
    open = true;
  }
  return path;
}

// ---------------------------------------------------------------- CSV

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
  "consumption_costs",
  "consumption",
  "unit",
  "bonuses",
  "total",
  "total_after_bonuses",
  "projected_fixed",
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
 * follow in their own columns. Numbers without grouping; with a decimal
 * comma the fields are separated by semicolons, as spreadsheets in such
 * locales expect. Lines end with CRLF (RFC 4180).
 */
export function costsCsv(result: CostsResult, locale: string): string {
  const decimal = new Intl.NumberFormat(locale).formatToParts(1.5).find((p) => p.type === "decimal")?.value ?? ".";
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
        consumption_costs: view.actual.consumptionCosts,
        consumption: view.actual.consumption,
        unit: service.unit ?? null,
        bonuses: view.actual.bonuses,
        total: view.actual.total,
        total_after_bonuses: view.actual.totalAfterBonuses,
        projected_fixed: num(projected?.fixed),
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
