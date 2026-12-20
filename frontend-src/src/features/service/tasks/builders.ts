/**
 * The task forms' candidates (CFG-37): each builds the whole service from the
 * stored data and the form's input, so one IFC-17 call saves the task. Pure
 * functions; the elements in this folder render the forms.
 *
 * Spec: CFG-34, CFG-37, D-161, D-168, D-170, D-171.
 */

import { basesFor } from "../../../core/domain.ts";
import { addDays, addMonths } from "../../../core/dates.ts";
import { compareDec, displayDec } from "../../../core/decimal.ts";
import { centsOf, CENT_DECIMALS_MAX, eurosOf, inCents, isFixedKind, moneyText } from "../../../core/price-units.ts";
import type { Advance, Bill, Component, Contract, Duration, Notice, PricePeriod, ServiceData } from "../../../core/types.ts";
import { componentAmounts, contractInForce, lastDay, rateOn } from "../../../draft/contract-rules.ts";
import { clone, putItem } from "../../../draft/draft.ts";
import { advanceInForce, scheduleDay, takeAdvance } from "../../billing/billing.ts";
import { parseAmountField } from "../../../forms/parse.ts";
import { periodOn } from "../price-lines.ts";

/** One price component of a task form: its structure and the amount as typed on the letter. */
export interface AmountRow {
  kind: string;
  basis: string;
  taxed: boolean;
  label: string | null;
  /** As typed, in the user's decimal sign: ct for kWh prices, else the currency (CFG-34). */
  text: string;
  /** The component of today's period the row was prefilled from. */
  old?: Component;
  /** The old amount as on the letter, prefilled into `text`. */
  oldText?: string;
}

/** A row problem: `required`, `invalid_value` or `too_many_decimals`. */
export interface RowProblem {
  index: number;
  code: string;
}

/** The energy categories, with the guarantee type "eingeschränkt" by default (CFG-11). */
const ENERGY = new Set(["electricity", "gas", "heat"]);

/** The categories whose first contract gets a base fee per month (D-171). */
const ENERGY_AND_WATER = new Set(["electricity", "gas", "heat", "water"]);

/** The default components of a category's first contract, amounts empty (D-171). */
export function defaultRows(category: string): AmountRow[] {
  const row = (kind: string, basis: string): AmountRow => ({ kind, basis, taxed: true, label: null, text: "" });
  if (ENERGY_AND_WATER.has(category)) return [row("unit_price", "per_unit"), row("base_fee", "per_month")];
  if (category === "electricity_feed_in") return [row("unit_price", "per_unit")];
  if (category === "insurance") return [row("base_fee", "per_year")];
  return [row("base_fee", "per_month")];
}

/** A row of a new component of `kind` (added under "Mehr"). */
export function newRow(kind: string): AmountRow {
  return { kind, basis: basesFor(kind)[0], taxed: true, label: null, text: "" };
}

/**
 * A gross euro amount as typed on the letter (CFG-34): ct for kWh prices
 * with their stored places, a fixed component with 2 places.
 */
export function letterText(euros: string | null, category: string, kind: string, decimalSign: string): string {
  if (euros === null) return "";
  if (isFixedKind(kind)) return moneyText(euros).replace(".", decimalSign);
  const shown = inCents(category, kind) ? centsOf(euros) : euros;
  return shown === null ? "" : displayDec(shown).replace(".", decimalSign);
}

/** The rows of a period, prefilled with its gross amounts as on the letter; empty amounts with `empty`. */
export function rowsOf(period: PricePeriod, category: string, rate: string | null, decimalSign: string, empty = false): AmountRow[] {
  return period.components.map((component) => {
    const oldText = letterText(componentAmounts(component, rate).gross, category, component.kind, decimalSign);
    return {
      kind: component.kind,
      basis: component.basis,
      taxed: component.taxed !== false,
      label: component.label ?? null,
      text: empty ? "" : oldText,
      old: component,
      oldText,
    };
  });
}

/** The euro amount a row's text stands for, or a problem (CFG-34: ct ÷ 100, at most 4 places typed). */
export function rowEuros(row: AmountRow, category: string): { euros: string | null; problem: string | null } {
  if (row.text.trim() === "") return { euros: null, problem: "required" };
  const parsed = parseAmountField(row.text);
  if (parsed.problem === "invalid_value" || parsed.value === null) return { euros: null, problem: "invalid_value" };
  if (inCents(category, row.kind)) {
    const places = parsed.value.includes(".") ? parsed.value.length - parsed.value.indexOf(".") - 1 : 0;
    if (places > CENT_DECIMALS_MAX) return { euros: null, problem: "too_many_decimals" };
    return { euros: eurosOf(parsed.value), problem: null };
  }
  if (parsed.problem) return { euros: null, problem: parsed.problem };
  return { euros: parsed.value, problem: null };
}

/**
 * The components of the rows: gross with `includes_tax` by default, net with
 * `net` (D-170); an unchanged prefilled amount keeps its stored component.
 */
export function componentsOf(rows: AmountRow[], category: string, net = false): { components: Component[]; problems: RowProblem[] } {
  const components: Component[] = [];
  const problems: RowProblem[] = [];
  rows.forEach((row, index) => {
    const base: Component = { kind: row.kind, basis: row.basis, taxed: row.taxed, label: row.kind === "other_fixed" ? row.label : null };
    if (row.old && row.oldText !== undefined && row.text === row.oldText && !net) {
      components.push({ ...clone(row.old), ...base, ...amountOf(row.old) });
      return;
    }
    const { euros, problem } = rowEuros(row, category);
    if (problem || euros === null) {
      problems.push({ index, code: problem ?? "invalid_value" });
      return;
    }
    components.push(net || !row.taxed ? { ...base, net: euros } : { ...base, gross: euros, includes_tax: true });
  });
  return { components, problems };
}

/** The amount fields of a stored component. */
function amountOf(component: Component): Partial<Component> {
  const result: Partial<Component> = {};
  if (component.net !== undefined) result.net = component.net;
  if (component.gross !== undefined) result.gross = component.gross;
  if (component.includes_tax !== undefined) result.includes_tax = component.includes_tax;
  return result;
}

/**
 * The kind of a price change from the direction of its amounts (D-161):
 * `increase` when one rises and none falls, `decrease` the other way, else
 * none (the user chooses).
 */
export function preselectKind(rows: AmountRow[], category: string, rate: string | null): "increase" | "decrease" | "" {
  let up = false;
  let down = false;
  for (const row of rows) {
    // An untouched prefilled amount is no change, though rounded for display (CFG-34).
    if (!row.old || row.text === row.oldText) continue;
    const before = componentAmounts(row.old, rate).gross;
    const { euros } = rowEuros(row, category);
    if (before === null || euros === null) continue;
    const order = compareDec(euros, before);
    if (order === null) continue;
    // A negative component (a reduction) lowers the price when it grows in size.
    const sign = Number(before) < 0 ? -1 : 1;
    if (order * sign > 0) up = true;
    if (order * sign < 0) down = true;
  }
  if (up && !down) return "increase";
  if (down && !up) return "decrease";
  return "";
}

// --- Price change ---------------------------------------------------------------------

export interface PriceChangeInput {
  received: string;
  effective: string;
  kind: string;
  /** "", "yes" or "no": the default of DAT-10, or set (CFG-37 "Mehr"). */
  special: string;
  net: boolean;
  rows: AmountRow[];
  /** A component was added or removed under "Mehr". */
  reshaped: boolean;
}

/** The rows of a price change: today's components with their amounts (CFG-37). */
export function priceChangeRows(data: ServiceData, c: number, today: string, decimalSign: string): AmountRow[] {
  const period = periodOn(data.contracts[c], today);
  if (!period) return defaultRows(data.category);
  return rowsOf(period, data.category, rateOn(data.tax_periods, period.valid_from), decimalSign);
}

/**
 * The service with a new price period from `effective` and its notice,
 * linked by the new period's ID (CFG-37). The previous period ends the day
 * before by DAT-08. "Nur Bedingungen" with unchanged amounts writes the
 * notice alone (D-191).
 */
export function buildPriceChange(data: ServiceData, c: number, input: PriceChangeInput, periodId: string): ServiceData | null {
  const contract = data.contracts[c];
  if (!contract || !input.effective || !input.received || !input.kind) return null;
  const { components, problems } = componentsOf(input.rows, data.category, input.net);
  if (problems.length) return null;
  const unchanged = !input.reshaped && !input.net && input.rows.every((row) => row.old && row.text === row.oldText);
  const notice: Notice = {
    received: input.received,
    effective: input.effective,
    kind: input.kind,
    special_cancellation: input.special === "" ? null : input.special === "yes",
    period_id: null,
  };
  let next = data;
  if (!(input.kind === "terms" && unchanged)) {
    const period: PricePeriod = { period_id: periodId, valid_from: input.effective, valid_to: null, components };
    next = putItem(next, { kind: "price_period", contract: c, index: -1 }, period).data;
    notice.period_id = periodId;
  }
  return putItem(next, { kind: "notice", contract: c, index: -1 }, notice).data;
}

// --- Change advance -------------------------------------------------------------------

export interface AdvanceInput {
  amount: string;
  from: string;
  interval: number;
  inArrears: boolean;
}

/** The next due day after today with the due day of `schedule`; else today (CFG-37). */
export function nextDueDay(today: string, schedule: Advance | null): string {
  if (!schedule?.valid_from) return today;
  const months = schedule.interval_months ?? 1;
  let day = scheduleDay(today, schedule);
  for (let guard = 0; day <= today && guard < 24; guard += 1) day = scheduleDay(addMonths(day, months), schedule);
  return day;
}

/** The prefill of "Abschlag ändern": from the entry in force today, else monthly (CFG-37). */
export function advanceInput(contract: Contract | undefined, today: string): AdvanceInput {
  const schedule = contract ? advanceInForce(contract, today) : null;
  return {
    amount: "",
    from: nextDueDay(today, schedule),
    interval: schedule?.interval_months ?? 1,
    inArrears: schedule?.in_arrears ?? false,
  };
}

/** The service with one new advance entry (DAT-15). */
export function buildAdvance(data: ServiceData, c: number, input: AdvanceInput): ServiceData | null {
  const amount = parseAmountField(input.amount, "min0");
  if (!data.contracts[c] || !input.from || amount.value === null || amount.problem) return null;
  const advance: Advance = { valid_from: input.from, amount: amount.value, interval_months: input.interval, in_arrears: input.inArrears };
  return putItem(data, { kind: "advance", contract: c, index: -1 }, advance).data;
}

// --- Bill -------------------------------------------------------------------------------

/**
 * The service with the bill, and with its new advance as an advance entry
 * when "Als Abschlag übernehmen" is checked and the entry is not there yet
 * (CFG-22, CFG-37).
 */
export function buildBill(data: ServiceData, c: number, index: number, bill: Bill, take: boolean): ServiceData {
  const next = putItem(data, { kind: "bill", contract: c, index }, bill).data;
  if (!take) return next;
  const taken = takeAdvance(next, c, bill);
  if (taken.state !== "ready" || taken.contract === null || !taken.advance) return next;
  return putItem(next, { kind: "advance", contract: taken.contract, index: -1 }, taken.advance).data;
}

// --- New contract -----------------------------------------------------------------------

export interface NewContractInput {
  /** "Bisheriger Vertrag endet am"; empty without a contract today. */
  predecessorEnd: string;
  supplier: string;
  tariff: string;
  start: string;
  /** "Erstlaufzeit" (CFG-11): months or a date. */
  termMode: "months" | "date";
  term: string;
  notice: { number: string; unit: string };
  guaranteeUntil: string;
  net: boolean;
  rows: AmountRow[];
  advanceAmount: string;
  advanceFrom: string;
  advanceInterval: number;
  /** "Mehr" (CFG-11). */
  renewal: string;
  renewalNotice: { number: string; unit: string };
  renewalMonths: string;
  guaranteeType: string;
  specialPreset: string;
  billingMonths: string;
}

/** Contract fields a new contract copies from its predecessor (CFG-37). */
const COPIED = ["renewal", "renewal_notice", "renewal_months", "special_preset", "special_window", "billing_months"] as const;

function duration(value: { number: string; unit: string }): Duration | null {
  const number = Number(value.number);
  return value.number.trim() && Number.isInteger(number) && number > 0 ? { number, unit: value.unit } : null;
}

function durationInput(value: Duration | null | undefined, fallback: Duration): { number: string; unit: string } {
  const d = value ?? fallback;
  return { number: String(d.number), unit: d.unit };
}

/** The predecessor of "Neuer Vertrag": the contract in force today. */
export function predecessorOf(data: ServiceData, today: string): number | null {
  return contractInForce(data, today);
}

/** The latest contract that started on or before `day`, for kinds and bases without a contract today. */
function latestBefore(data: ServiceData, day: string): Contract | null {
  let best: Contract | null = null;
  for (const contract of data.contracts) {
    if (contract.start <= day && (best === null || contract.start > best.start)) best = contract;
  }
  return best;
}

/**
 * The prefill of "Neuer Vertrag" (CFG-37): the predecessor's end, else its
 * next possible end; the start the day after; notice, components (empty
 * amounts) and advance interval from the predecessor; else the category's
 * defaults (D-171).
 */
export function newContractInput(
  data: ServiceData,
  today: string,
  nextPossibleEnd: string | null,
  decimalSign: string,
): NewContractInput {
  const c = predecessorOf(data, today);
  const predecessor = c !== null ? data.contracts[c] : null;
  const model = predecessor ?? latestBefore(data, today);
  const end = predecessor ? (predecessor.end ?? lastDay(predecessor) ?? nextPossibleEnd ?? "") : "";
  const period = model ? periodOn(model, today) ?? model.price_periods.at(-1) ?? null : null;
  const rate = period ? rateOn(data.tax_periods, period.valid_from) : null;
  const schedule = predecessor ? advanceInForce(predecessor, today) : null;
  const start = end ? addDays(end, 1) : today;
  return {
    predecessorEnd: end,
    supplier: "",
    tariff: "",
    start,
    termMode: "months",
    term: "",
    notice: durationInput(model?.notice_period, { number: 1, unit: "months" }),
    guaranteeUntil: "",
    net: false,
    rows: period ? rowsOf(period, data.category, rate, decimalSign, true) : defaultRows(data.category),
    advanceAmount: "",
    advanceFrom: start,
    advanceInterval: schedule?.interval_months ?? 1,
    renewal: model?.renewal ?? "indefinite",
    renewalNotice: durationInput(model?.renewal_notice, { number: 1, unit: "months" }),
    renewalMonths: model?.renewal_months ? String(model.renewal_months) : "",
    // "eingeschränkt" for energy categories, else unset (CFG-11).
    guaranteeType: model?.guarantee_type ?? (ENERGY.has(data.category) ? "restricted" : ""),
    specialPreset: model?.special_preset ?? "",
    billingMonths: String(model?.billing_months ?? 12),
  };
}

/**
 * The service with the predecessor ended (outcome `switched` unless set,
 * D-168), the new contract with one price period from its start, and its
 * advance when an amount is typed (CFG-37).
 */
export function buildNewContract(data: ServiceData, today: string, input: NewContractInput): ServiceData | null {
  if (!input.supplier.trim() || !input.start) return null;
  const { components, problems } = componentsOf(input.rows, data.category, input.net);
  if (problems.length) return null;
  let next = clone(data);
  const c = predecessorOf(data, today);
  if (c !== null) {
    if (!input.predecessorEnd) return null;
    const predecessor = next.contracts[c];
    predecessor.end = input.predecessorEnd;
    if (!predecessor.outcome) predecessor.outcome = "switched";
  }
  const model = c !== null ? data.contracts[c] : null;
  const contract: Contract = {
    supplier: input.supplier.trim(),
    tariff: input.tariff.trim() || null,
    start: input.start,
    renewal: input.renewal || "indefinite",
    notice_period: duration(input.notice),
    guarantee_until: input.guaranteeUntil || null,
    guarantee_type: input.guaranteeUntil && input.guaranteeType ? input.guaranteeType : null,
    price_periods: [{ valid_from: input.start, valid_to: null, components }],
    notices: [],
    bonuses: [],
    advances: [],
    bills: [],
  };
  for (const field of COPIED) {
    const value = model?.[field];
    if (value !== undefined && value !== null) (contract as Record<string, unknown>)[field] = clone(value);
  }
  if (input.termMode === "date") contract.first_term_end = input.term || null;
  else contract.minimum_term = input.term.trim() ? Number(input.term) : null;
  contract.renewal_notice = input.renewal === "indefinite" ? duration(input.renewalNotice) : null;
  contract.renewal_months = input.renewal === "fixed" && input.renewalMonths.trim() ? Number(input.renewalMonths) : null;
  contract.special_preset = input.specialPreset || null;
  if (input.billingMonths.trim()) contract.billing_months = Number(input.billingMonths);
  const amount = parseAmountField(input.advanceAmount, "min0");
  if (amount.value !== null && !amount.problem) {
    contract.advances.push({
      valid_from: input.advanceFrom || input.start,
      amount: amount.value,
      interval_months: input.advanceInterval,
      in_arrears: false,
    });
  } else if (amount.problem) {
    return null;
  }
  return putItem(next, { kind: "contract", index: -1 }, contract).data;
}

// --- Cancelled and bonus received ------------------------------------------------------

/** "Gekündigt …": the contract ends on `end`; its outcome is `cancelled` unless set (D-168). */
export function buildCancelled(data: ServiceData, c: number, end: string): ServiceData | null {
  if (!data.contracts[c] || !end) return null;
  const next = clone(data);
  next.contracts[c].end = end;
  if (!next.contracts[c].outcome) next.contracts[c].outcome = "cancelled";
  return next;
}

/** The bonus a `bonus_check` stands for: not received, expected on its date; else the first not received. */
export function bonusOf(contract: Contract, date: string | null | undefined): number {
  const open = contract.bonuses.map((bonus, index) => ({ bonus, index })).filter(({ bonus }) => !bonus.received);
  return (open.find(({ bonus }) => bonus.expected === date) ?? open[0])?.index ?? -1;
}

/** "Bonus erhalten": the bonus's `received` (DLN-07). */
export function buildBonusReceived(data: ServiceData, c: number, b: number, received: string): ServiceData | null {
  if (!data.contracts[c]?.bonuses[b] || !received) return null;
  const next = clone(data);
  next.contracts[c].bonuses[b].received = received;
  return next;
}
