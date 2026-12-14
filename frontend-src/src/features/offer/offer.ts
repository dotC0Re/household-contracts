/**
 * The offer comparison without DOM: the form of an offer and its conversion
 * into the input of IFC-20, the placing of findings, the adapter of the
 * IFC-20 answer (the only place that reads it), the result's marks, the
 * geometry of the saving chart, and taking the offer into the draft as the
 * follow-up contract. Nothing here is stored.
 *
 * Spec: CFG-17, CFG-18, DAT-17, F-52, SEC-10.
 */

import { currentIndex } from "../../draft/contract-rules.ts";
import { addDays, addMonths } from "../../core/dates.ts";
import { clone, type ItemRef, putItem } from "../../draft/draft.ts";
import {
  basesFor,
  componentKindsFor,
  hasUnitPrices,
  LABEL_MAX,
  MONEY_TOLERANCE,
  MONTHS_MAX,
} from "../../core/domain.ts";
import type { LocalProblem } from "../../forms/field-specs.ts";
import type { ComponentRow } from "../../forms/component-entry.ts";
import { parseAmountField, parseDateField, parseIntegerField, parseTextField } from "../../forms/parse.ts";
import type { Contract, Finding, ServiceData } from "../../core/types.ts";
import { errorTexts } from "../../core/api.ts";
import { count, num, obj, type Raw, str } from "../../core/read.ts";
import {
  CHART_WIDTH,
  type LinePoint,
  niceStep,
  PLOT_BOTTOM,
  PLOT_LEFT,
  PLOT_TOP,
  STEP_TOLERANCE,
} from "../../ui/chart.ts";

/** Categories an offer can be compared for (DAT-17). */
export const OFFER_CATEGORIES = ["electricity", "gas", "heat", "internet", "mobile", "insurance", "other"];
/** PAR-17 `offer_horizon_months`. */
export const OFFER_HORIZON_MONTHS = 36;
/** PAR-18 `offer_months_max`. */
export const OFFER_MONTHS_MAX = 60;
/** PAR-19 `offer_bonuses_max`. */
export const OFFER_BONUSES_MAX = 10;

/** Command errors with their own text in the offer view, `offer.error.<code>` (CFG-17). */
export const OFFER_ERRORS = ["offer_not_possible", "meter_unreadable", "scale_not_possible", "calculation_failed", "unknown_service"];
export const OFFER_ERROR_TEXTS = errorTexts("offer.error", OFFER_ERRORS);

export const BASIS_SOURCES = ["previous_year", "average", "typed", "fixed_only", "unavailable"] as const;

/** Whether the comparison can be opened for a category. */
export function canCompare(category: string | undefined): boolean {
  return Boolean(category && OFFER_CATEGORIES.includes(category));
}

/** The unit of a service's consumption (DAT-13): kWh, or the gas meter's unit. */
export function serviceUnit(category: string, gasUnit?: string | null): string | null {
  if (category === "gas") return gasUnit || "kWh";
  return category === "electricity" || category === "heat" ? "kWh" : null;
}

// ---------------------------------------------------------------- form

/** A component row of the offer form: the row model shared with the item form (U-08). */
export type ComponentEntry = ComponentRow;

export interface BonusEntry {
  label: string;
  amount: string;
  after_months: string;
}

export interface DurationEntry {
  number: string;
  unit: string;
}

/** The text values of the offer form. */
export interface OfferForm {
  supplier: string;
  tariff: string;
  start: string;
  components: ComponentEntry[];
  minimum_term: string;
  notice_period: DurationEntry;
  renewal: string;
  renewal_notice: DurationEntry;
  renewal_months: string;
  guarantee_type: string;
  guarantee_months: string;
  bonuses: BonusEntry[];
  /** Q of CAL-19, in the service unit; empty for the meter's consumption. */
  consumption: string;
}

/** A new component row of a kind, entered gross (CFG-11), with its editor expanded (CFG-27). */
export function componentEntry(kind: string): ComponentEntry {
  return { kind, basis: kind === "base_fee" ? "per_month" : basesFor(kind)[0], taxed: true, label: "", mode: "gross", text: "", open: true };
}

/** The empty form: a unit price and a monthly base fee where the category has unit prices. */
export function emptyOfferForm(category: string): OfferForm {
  const kinds = componentKindsFor(category);
  return {
    supplier: "",
    tariff: "",
    start: "",
    components: (kinds.includes("unit_price") ? ["unit_price", "base_fee"] : ["base_fee"]).map(componentEntry),
    minimum_term: "",
    // DAT-17: default `indefinite` with a notice period of 1 month.
    notice_period: { number: "1", unit: "months" },
    renewal: "indefinite",
    renewal_notice: { number: "1", unit: "months" },
    renewal_months: "",
    guarantee_type: "",
    guarantee_months: "",
    bonuses: [],
    consumption: "",
  };
}

/** The input of IFC-20 made from the form, and the problems the form sees itself. */
export interface OfferInput {
  offer: Record<string, unknown>;
  /** Q, or null for the meter's consumption. */
  consumption: number | null;
  problems: LocalProblem[];
}

function integer(
  text: string,
  field: string,
  min: number,
  max: number,
  problems: LocalProblem[],
): number | null {
  const parsed = parseIntegerField(text, min, max);
  if (!parsed.problem) return parsed.value;
  problems.push({ field, code: parsed.problem });
  return null;
}

function amount(text: string, field: string, problems: LocalProblem[], positive = false): string | null {
  if (text.trim() === "") {
    problems.push({ field, code: "required" });
    return null;
  }
  const parsed = parseAmountField(text, positive ? "positive" : "any");
  if (parsed.problem) problems.push({ field, code: parsed.problem });
  return parsed.value;
}

function label(text: string, field: string, problems: LocalProblem[], required: boolean): string | null {
  const parsed = parseTextField(text, LABEL_MAX);
  if (parsed.problem) problems.push({ field, code: parsed.problem });
  if (required && parsed.value === null) problems.push({ field, code: "required" });
  return parsed.value;
}

function duration(entry: DurationEntry, field: string, problems: LocalProblem[]): { number: number; unit: string } | null {
  const number = integer(entry.number, field, 0, MONTHS_MAX, problems);
  return number === null ? null : { number, unit: entry.unit || "months" };
}

/**
 * The offer of DAT-17 as IFC-20 takes it. Empty optional fields are left
 * out, so the server applies its defaults. A component entered gross is
 * sent as `gross` with `includes_tax` (D-78), the server converts it with
 * the tax rate on `start` as IFC-16 does.
 */
export function offerInput(form: OfferForm, category: string): OfferInput {
  const problems: LocalProblem[] = [];
  const offer: Record<string, unknown> = {};
  offer.supplier = label(form.supplier, "supplier", problems, true);
  const tariff = label(form.tariff, "tariff", problems, false);
  if (tariff) offer.tariff = tariff;
  const start = parseDateField(form.start);
  if (start.problem) problems.push({ field: "start", code: start.problem });
  else if (start.value !== null) offer.start = start.value;
  if (form.components.length === 0) problems.push({ field: "components", code: "required" });
  const kinds = componentKindsFor(category);
  offer.components = form.components.map((row, index) => {
    const prefix = `components[${index}]`;
    if (!kinds.includes(row.kind)) problems.push({ field: prefix, code: "invalid_value" });
    const component: Record<string, unknown> = { kind: row.kind, basis: row.basis, taxed: row.taxed };
    if (row.kind === "other_fixed") {
      const text = label(row.label, `${prefix}.label`, problems, false);
      if (text) component.label = text;
    }
    const value = amount(row.text, `${prefix}.amount`, problems);
    if (value !== null) {
      if (row.mode === "gross" && row.taxed) {
        component.gross = value;
        component.includes_tax = true;
      } else {
        component.net = value;
      }
    }
    return component;
  });
  const term = integer(form.minimum_term, "minimum_term", 0, OFFER_MONTHS_MAX, problems);
  if (term !== null) offer.minimum_term = term;
  const notice = duration(form.notice_period, "notice_period", problems);
  if (notice) offer.notice_period = notice;
  offer.renewal = form.renewal || "indefinite";
  if (offer.renewal === "indefinite") {
    const renewalNotice = duration(form.renewal_notice, "renewal_notice", problems);
    if (renewalNotice) offer.renewal_notice = renewalNotice;
  }
  if (offer.renewal === "fixed") {
    const months = integer(form.renewal_months, "renewal_months", 1, MONTHS_MAX, problems);
    if (months !== null) offer.renewal_months = months;
  }
  if (form.guarantee_type) offer.guarantee_type = form.guarantee_type;
  const guarantee = integer(form.guarantee_months, "guarantee_months", 0, OFFER_MONTHS_MAX, problems);
  if (guarantee !== null) offer.guarantee_months = guarantee;
  if (form.bonuses.length > OFFER_BONUSES_MAX) problems.push({ field: "bonuses", code: "invalid_value" });
  offer.bonuses = form.bonuses.map((bonus, index) => {
    const prefix = `bonuses[${index}]`;
    const entry: Record<string, unknown> = {
      label: label(bonus.label, `${prefix}.label`, problems, true),
      amount: amount(bonus.amount, `${prefix}.amount`, problems, true),
    };
    const after = integer(bonus.after_months, `${prefix}.after_months`, 0, OFFER_MONTHS_MAX, problems);
    if (after === null && bonus.after_months.trim() === "") problems.push({ field: `${prefix}.after_months`, code: "required" });
    entry.after_months = after;
    return entry;
  });
  let consumption: number | null = null;
  if (form.consumption.trim() !== "") {
    const value = amount(form.consumption, "consumption", problems, true);
    if (value !== null && Number(value) > 0) consumption = Number(value);
  }
  return { offer, consumption, problems };
}

// ---------------------------------------------------------------- findings

/**
 * The form field of a finding path of IFC-20, e.g. `offer.components[1].gross`
 * → `components[1].amount`, `offer.bonuses[0].after_months` →
 * `bonuses[0].after_months`, `offer.notice_period.number` → `notice_period`.
 * Null for a finding of the offer as a whole.
 */
export function offerFieldOf(path: string | undefined): string | null {
  const parts = (path ?? "").split(".").filter(Boolean);
  if (parts[0] === "offer") parts.shift();
  const [first, second] = parts;
  if (!first || first === "offer") return null;
  const list = /^(components|bonuses)\[(\d+)\]$/.exec(first);
  if (list) {
    const prefix = `${list[1]}[${list[2]}]`;
    if (!second) return prefix;
    if (list[1] === "components") return ["net", "gross", "includes_tax", "amount"].includes(second) ? `${prefix}.amount` : prefix;
    return `${prefix}.${second}`;
  }
  return first.replace(/\[\d+\]$/, "");
}

/** Findings by form field (`null` for the offer as a whole). */
export function offerFindings(findings: Finding[]): Map<string | null, Finding[]> {
  const result = new Map<string | null, Finding[]>();
  for (const finding of findings) {
    const field = offerFieldOf(finding.path);
    const list = result.get(field) ?? [];
    list.push(finding);
    result.set(field, list);
  }
  return result;
}

// ---------------------------------------------------------------- response

/** The first-year figures and marks of one side (CAL-20, CAL-21). */
export interface Side {
  fixed: number | null;
  consumptionCosts: number | null;
  total: number | null;
  /** Costs over the term T, before bonuses. */
  termTotal: number | null;
  guaranteeUntil: string | null;
  daysBeyondGuarantee: number;
  daysWithoutPrice: number;
}

export interface CurrentSide extends Side {
  contractKey: string | null;
  supplier: string;
  tariff: string | null;
  assumedPrices: boolean;
  assumedDays: number;
}

export interface OfferBonus {
  label: string;
  amount: number;
  expected: string | null;
}

export interface OfferSide extends Side {
  bonuses: OfferBonus[];
}

export interface MonthPoint {
  month: number;
  first: string | null;
  last: string | null;
  current: number | null;
  offer: number | null;
  bonuses: number;
  /** The cumulative saving from month 1: current − offer + bonuses. */
  cumulative: number | null;
}

export interface MonthRef {
  month: number;
  last: string | null;
}

/** The switch dates of DLN-10. */
export interface SwitchDates {
  currentEnd: string | null;
  lastCancelDay: string | null;
  earliestStart: string | null;
  gapDays: number;
  overlapDays: number;
  specialCancellation: { key: string; date: string | null } | null;
  offerFirstEnd: string | null;
  offerFirstCancelBy: string | null;
  /** Whether the current contract already ends (`end` set or renewal `none`). */
  cancelled: boolean;
}

export interface OfferBasis {
  source: string;
  consumption: number | null;
  basisDays: number | null;
  scale: number | null;
}

export interface OfferComparison {
  valid: true;
  today: string | null;
  currency: string | undefined;
  unit: string | null;
  start: string;
  firstYear: { first: string | null; last: string | null };
  termMonths: number;
  horizonMonths: number;
  basis: OfferBasis;
  current: CurrentSide | null;
  offer: OfferSide;
  savingPerYear: number | null;
  bonusesInTerm: number;
  savingOverTerm: number | null;
  breakEven: MonthRef | null;
  advantageEnds: MonthRef | null;
  complete: boolean;
  months: MonthPoint[];
  switchDates: SwitchDates;
  /** The offer as a contract in the export format, for CFG-18. */
  contract: Contract | null;
}

export type CompareOutcome = { valid: false; findings: Finding[] } | OfferComparison;

/** First-year figures, flat on the side or in `first_year`. */
function sideOf(raw: Raw, termTotal: number | null): Side {
  const year = obj(raw.first_year) ?? raw;
  return {
    fixed: num(year.fixed),
    consumptionCosts: num(year.consumption_costs),
    total: num(year.total),
    termTotal: num(raw.term_total) ?? termTotal,
    guaranteeUntil: str(raw.guarantee_until),
    daysBeyondGuarantee: count(raw.days_beyond_guarantee),
    daysWithoutPrice: count(raw.days_without_price),
  };
}

/**
 * The days projected from the average (CAL-13 fallback). IFC-20 gives
 * `basis_days` as counts by source, e.g. `{previous_year: 353, average: 12}`.
 */
function projectedDays(value: unknown): number | null {
  const counts = obj(value);
  return counts ? num(counts.average) : num(value);
}

function monthRef(value: unknown): MonthRef | null {
  if (value === null || value === undefined) return null;
  const direct = num(value);
  if (direct !== null) return { month: direct, last: null };
  const raw = obj(value);
  const month = num(raw?.month);
  return raw && month !== null ? { month, last: str(raw.last) ?? str(raw.date) } : null;
}

function monthOf(value: unknown, index: number): MonthPoint {
  const raw = obj(value) ?? {};
  const bonuses = Array.isArray(raw.bonuses)
    ? (raw.bonuses as unknown[]).reduce<number>((sum, b) => sum + (num(obj(b)?.amount ?? b) ?? 0), 0)
    : count(raw.bonuses);
  return {
    month: num(raw.month) ?? index + 1,
    first: str(raw.first),
    last: str(raw.last),
    current: num(obj(raw.current)?.total ?? raw.current),
    offer: num(obj(raw.offer)?.total ?? raw.offer),
    bonuses,
    cumulative: num(raw.cumulative ?? raw.cumulative_saving),
  };
}

/** The sum of `pick` over months 1 to `term`, or null when one is missing. */
function termSum(months: MonthPoint[], term: number, pick: (m: MonthPoint) => number | null): number | null {
  const within = months.filter((m) => m.month <= term);
  if (within.length < term) return null;
  let sum = 0;
  for (const month of within) {
    const value = pick(month);
    if (value === null) return null;
    sum += value;
  }
  return sum;
}

/**
 * Read the response of IFC-20. Every field the panel shows is read here and
 * nowhere else; a missing value is null ("not available"), never zero.
 */
export function readOfferComparison(value: unknown): CompareOutcome {
  const raw = obj(value) ?? {};
  if (raw.valid === false) {
    return { valid: false, findings: Array.isArray(raw.findings) ? (raw.findings as Finding[]) : [] };
  }
  const months = Array.isArray(raw.months) ? (raw.months as unknown[]).map(monthOf) : [];
  const termMonths = Math.max(12, num(raw.term_months) ?? 12);
  const basis = obj(raw.basis) ?? {};
  const currentRaw = obj(raw.current);
  const offerRaw = obj(raw.offer) ?? {};
  const switchRaw = obj(raw.switch) ?? {};
  const special = obj(switchRaw.special_cancellation);
  const current: CurrentSide | null = currentRaw
    ? {
        ...sideOf(currentRaw, termSum(months, termMonths, (m) => m.current)),
        contractKey: str(currentRaw.contract_key),
        supplier: str(currentRaw.supplier) ?? "",
        tariff: str(currentRaw.tariff),
        assumedPrices: currentRaw.assumed_prices === true,
        assumedDays: count(currentRaw.assumed_days),
      }
    : null;
  const offer: OfferSide = {
    ...sideOf(offerRaw, termSum(months, termMonths, (m) => m.offer)),
    bonuses: (Array.isArray(offerRaw.bonuses) ? (offerRaw.bonuses as unknown[]) : []).map((b) => {
      const bonus = obj(b) ?? {};
      return { label: str(bonus.label) ?? "", amount: num(bonus.amount) ?? 0, expected: str(bonus.expected) };
    }),
  };
  const firstYear = obj(raw.first_year) ?? {};
  return {
    valid: true,
    today: str(raw.today),
    currency: str(raw.currency) ?? undefined,
    unit: str(raw.unit),
    start: str(raw.start) ?? "",
    firstYear: { first: str(firstYear.first), last: str(firstYear.last) },
    termMonths,
    horizonMonths: num(raw.horizon_months) ?? Math.max(OFFER_HORIZON_MONTHS, termMonths),
    basis: {
      source: str(basis.source) ?? "unavailable",
      consumption: num(basis.consumption),
      basisDays: projectedDays(basis.basis_days),
      scale: num(basis.scale),
    },
    current,
    offer,
    savingPerYear: num(raw.saving_per_year),
    bonusesInTerm: count(raw.bonuses_in_term),
    savingOverTerm: num(raw.saving_over_term),
    breakEven: monthRef(raw.break_even),
    advantageEnds: monthRef(raw.advantage_ends),
    complete: raw.complete !== false,
    months,
    switchDates: {
      currentEnd: str(switchRaw.current_end),
      lastCancelDay: str(switchRaw.last_cancel_day),
      earliestStart: str(switchRaw.earliest_start),
      gapDays: count(switchRaw.gap_days),
      overlapDays: count(switchRaw.overlap_days),
      specialCancellation: special ? { key: str(special.key) ?? "", date: str(special.date) } : null,
      offerFirstEnd: str(switchRaw.offer_first_end),
      offerFirstCancelBy: str(switchRaw.offer_first_cancel_by),
      cancelled: switchRaw.cancelled === true,
    },
    contract: obj(raw.contract) ? (raw.contract as Contract) : null,
  };
}

// ---------------------------------------------------------------- result

/** "better" when the offer is cheaper (plus means money for the household, F-33). */
export function savingTone(value: number | null): "better" | "worse" | "even" | "none" {
  if (value === null) return "none";
  if (value >= MONEY_TOLERANCE) return "better";
  if (value <= -MONEY_TOLERANCE) return "worse";
  return "even";
}

/** Costs over the term with the bonuses deducted, per side (the offer only has bonuses). */
export function termAfterBonuses(view: OfferComparison): { current: number | null; offer: number | null } {
  return {
    current: view.current?.termTotal ?? null,
    offer: view.offer.termTotal === null ? null : view.offer.termTotal - view.bonusesInTerm,
  };
}

/** A mark of the result: a text key with its values; dates are ISO strings. */
export interface OfferMark {
  key: string;
  count?: number;
  date?: string | null;
  level: "warning" | "info";
}

/** The marks of CFG-17: missing current contract, assumed prices, guarantees, incomplete result. */
export function offerMarks(view: OfferComparison, category: string): OfferMark[] {
  const marks: OfferMark[] = [];
  const unitPrices = hasUnitPrices(category);
  if (!view.current) marks.push({ key: "offer.mark.no_current", level: "info" });
  if (!view.complete) {
    let explained = false;
    if (view.current && view.current.daysWithoutPrice > 0) {
      marks.push({ key: "offer.mark.no_price_current", count: view.current.daysWithoutPrice, level: "warning" });
      explained = true;
    }
    if (view.offer.daysWithoutPrice > 0) {
      marks.push({ key: "offer.mark.no_price_offer", count: view.offer.daysWithoutPrice, level: "warning" });
      explained = true;
    }
    if (unitPrices && (view.basis.source === "fixed_only" || view.basis.source === "unavailable")) {
      marks.push({ key: "offer.mark.no_consumption", level: "warning" });
      explained = true;
    }
    if (!explained) marks.push({ key: "offer.mark.incomplete", level: "warning" });
  }
  if (view.current?.assumedPrices) {
    marks.push({ key: "offer.mark.assumed_prices", count: view.current.assumedDays, level: "info" });
  }
  if (unitPrices) {
    for (const [side, figures] of [["current", view.current], ["offer", view.offer]] as const) {
      if (!figures || figures.daysBeyondGuarantee <= 0) continue;
      marks.push({
        key: `offer.mark.${figures.guaranteeUntil ? "beyond_guarantee" : "no_guarantee"}_${side}`,
        count: figures.daysBeyondGuarantee,
        date: figures.guaranteeUntil,
        level: "info",
      });
    }
  }
  return marks;
}

/** The text key of the basis line (CFG-17). */
export function basisKey(view: OfferComparison, category: string): string {
  const source = (BASIS_SOURCES as readonly string[]).includes(view.basis.source) ? view.basis.source : "unavailable";
  if (source === "fixed_only") return hasUnitPrices(category) ? "offer.basis.fixed_only_unit" : "offer.basis.fixed_only";
  return `offer.basis.${source}`;
}

/** One line of the switch dates (DLN-10): a text key and a date or count. */
export interface SwitchLine {
  key: string;
  date?: string | null;
  count?: number;
}

/** The switch dates in the order of CFG-17; lines without a value are left out. */
export function switchLines(view: OfferComparison): SwitchLine[] {
  const dates = view.switchDates;
  const lines: SwitchLine[] = [];
  if (view.current) {
    if (dates.lastCancelDay) lines.push({ key: "offer.switch.last_cancel_day", date: dates.lastCancelDay });
    else lines.push({ key: "offer.switch.already_ends" });
    if (dates.currentEnd) lines.push({ key: "offer.switch.current_end", date: dates.currentEnd });
  } else {
    lines.push({ key: "offer.switch.no_current" });
  }
  if (dates.earliestStart) lines.push({ key: "offer.switch.earliest_start", date: dates.earliestStart });
  lines.push({ key: "offer.switch.start", date: view.start });
  if (dates.gapDays > 0) lines.push({ key: "offer.switch.gap", count: dates.gapDays });
  if (dates.overlapDays > 0) lines.push({ key: "offer.switch.overlap", count: dates.overlapDays });
  if (dates.specialCancellation) {
    lines.push({ key: "offer.switch.special_cancellation", date: dates.specialCancellation.date });
  }
  if (dates.offerFirstCancelBy) lines.push({ key: "offer.switch.offer_first_cancel_by", date: dates.offerFirstCancelBy });
  if (dates.offerFirstEnd) lines.push({ key: "offer.switch.offer_first_end", date: dates.offerFirstEnd });
  if (!dates.offerFirstCancelBy && !dates.offerFirstEnd) lines.push({ key: "offer.switch.offer_no_term" });
  return lines;
}

// ---------------------------------------------------------------- chart

export interface SavingChart {
  width: number;
  height: number;
  left: number;
  top: number;
  plotWidth: number;
  plotHeight: number;
  zero: number;
  ticks: { value: number; y: number }[];
  points: LinePoint[];
  /** Months with a bonus of the offer. */
  bonuses: { x: number; month: number }[];
  /** Months labelled on the x axis: 1 and every sixth month. */
  labels: { x: number; month: number }[];
  /** The break-even month, if any. */
  breakEven: { x: number; month: number } | null;
}

function round(value: number): number {
  return Math.round(value * 10) / 10;
}

/** The geometry of the cumulative saving line over the horizon (CFG-17). */
export function savingChart(view: OfferComparison, width = CHART_WIDTH, height = 240): SavingChart {
  const left = PLOT_LEFT;
  const top = PLOT_TOP;
  const bottom = PLOT_BOTTOM;
  const plotWidth = width - left - 12;
  const plotHeight = height - top - bottom;
  const months = view.months;
  const values = months.map((m) => m.cumulative).filter((v): v is number => v !== null);
  const high = Math.max(0, ...values);
  const low = Math.min(0, ...values);
  const step = niceStep(high - low || 1);
  const max = Math.max(high > 0 ? step : 0, Math.ceil(high / step - STEP_TOLERANCE) * step);
  const min = Math.min(low < 0 ? -step : 0, Math.floor(low / step + STEP_TOLERANCE) * step);
  const span = max - min || step;
  const scale = plotHeight / span;
  const y = (value: number) => top + (max - value) * scale;
  const ticks: { value: number; y: number }[] = [];
  for (let value = min; value <= max + step / 2; value += step) ticks.push({ value: round(value) || 0, y: round(y(value)) });
  const slots = Math.max(1, months.length);
  const slot = plotWidth / slots;
  const x = (index: number) => round(left + index * slot + slot / 2);
  const indexOf = (month: number) => months.findIndex((m) => m.month === month);
  const breakIndex = view.breakEven ? indexOf(view.breakEven.month) : -1;
  return {
    width,
    height,
    left,
    top,
    plotWidth,
    plotHeight,
    zero: round(y(0)),
    ticks,
    points: months.map((m, index) => (m.cumulative === null ? null : { x: x(index), y: round(y(m.cumulative)) })),
    bonuses: months.flatMap((m, index) => (m.bonuses > 0 ? [{ x: x(index), month: m.month }] : [])),
    labels: months.flatMap((m, index) => (m.month === 1 || m.month % 6 === 0 ? [{ x: x(index), month: m.month }] : [])),
    breakEven: breakIndex >= 0 ? { x: x(breakIndex), month: months[breakIndex].month } : null,
  };
}

// ---------------------------------------------------------------- follow-up contract (CFG-18)

const ID_KEYS = ["contract_id", "contract_key", "period_id", "bonus_id", "notice_id", "advance_id"];

function withoutIds<T>(value: T): T {
  if (Array.isArray(value)) return value.map(withoutIds) as T;
  const record = obj(value);
  if (!record) return value;
  return Object.fromEntries(
    Object.entries(record).filter(([key]) => !ID_KEYS.includes(key)).map(([key, v]) => [key, withoutIds(v)]),
  ) as T;
}

/** Whether taking the offer first asks for the current contract's `end` (CFG-18). */
export function offerNeedsEnd(draft: ServiceData, contractKey: string | null | undefined): boolean {
  const index = currentIndex(draft, contractKey);
  return index !== null && !draft.contracts[index].end;
}

/** The default `end` asked for: the day before the offer's start. */
export function defaultEnd(start: string): string {
  return addDays(start, -1);
}

/**
 * Add the offer's contract to the draft as the follow-up contract (CFG-18).
 * With `end`, the current contract gets that `end` first, and nothing else
 * (not `outcome`), as the follow-up shortcut of CFG-11 does. Returns the new
 * draft and the reference of the added contract; nothing is stored.
 */
export function applyOffer(
  draft: ServiceData,
  contract: Contract,
  contractKey: string | null | undefined,
  end?: string,
): { data: ServiceData; ref: ItemRef } {
  let next = draft;
  const index = currentIndex(draft, contractKey);
  if (index !== null && end && !draft.contracts[index].end) {
    next = clone(draft);
    next.contracts[index].end = end;
  }
  return putItem(next, { kind: "contract", index: -1 }, withoutIds(clone(contract)));
}

/** The latest start the form allows: today + PAR-18 months (DAT-17). */
export function latestStart(today: string): string {
  return addMonths(today, OFFER_MONTHS_MAX);
}

/** The states of the offer comparison with a status line, `offer.status.<state>`. */
export const OFFER_STATUSES = ["computing", "findings", "incomplete_form", "outdated"] as const;
export type OfferStatus = (typeof OFFER_STATUSES)[number];

/**
 * The status line of the offer comparison, or null when the result speaks for
 * itself. An offer that cannot be sent yet says whether the user has
 * something to fix (own problems) or only to fill in.
 * Spec: CFG-17.
 */
export function offerStatus(state: {
  pending: boolean;
  inputProblems: number;
  ownProblems: number;
  findings: number;
  shown: boolean;
  current: boolean;
}): OfferStatus | null {
  if (state.pending) return "computing";
  if (state.inputProblems > 0) return state.ownProblems > 0 ? "findings" : "incomplete_form";
  if (state.findings > 0) return "findings";
  if (state.shown && !state.current) return "outdated";
  return null;
}
