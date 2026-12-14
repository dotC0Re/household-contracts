/**
 * Billing of release 0.7.0, pure logic without DOM: the balance range and
 * warning of the billing section (CFG-20), the bill form and its comparison
 * through IFC-25 (CFG-21), and "Take new advance" (CFG-22). The responses of
 * IFC-14 (`balance`) and IFC-25 are read here and nowhere else.
 */

import { isIsoDate } from "./dates.ts";
import { compareDec, decimalPlaces, DECIMALS_MAX, formatDec, parseAmount, parseDec } from "./decimal.ts";
import { clone, lastDay } from "./draft.ts";
import { type LocalProblem, SOURCE_REF_MAX, UNIT_PRICE_CATEGORIES } from "./forms.ts";
import { parsePath } from "./paths.ts";
import type { Advance, Bill, BillingPeriod, Contract, Deadline, Finding, ServiceData } from "./types.ts";

type Raw = Record<string, unknown>;

function obj(value: unknown): Raw | null {
  return value !== null && typeof value === "object" && !Array.isArray(value) ? (value as Raw) : null;
}

function num(value: unknown): number | null {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && value.trim() !== "" && Number.isFinite(Number(value))) return Number(value);
  return null;
}

function str(value: unknown): string | null {
  return typeof value === "string" && value !== "" ? value : null;
}

// --- Balance range and warning (CFG-20) ------------------------------------------

/** The expected balance of today with its range and warning (IFC-12, IFC-14 `balance`). */
export interface BalanceView {
  balance: number;
  low: number | null;
  high: number | null;
  advances: number | null;
  threshold: number | null;
  /** Percent, signed; null when not available (CAL-23). */
  drift: number | null;
  warning: "shortfall" | "surplus" | null;
  projection: string | null;
  assumedPrices: boolean;
  periodStart: string | null;
  periodEnd: string | null;
}

/** Read the `balance` of a service of IFC-14; null when there is none. */
export function readBalance(value: unknown): BalanceView | null {
  const raw = obj(value);
  const balance = raw ? num(raw.balance) : null;
  if (!raw || balance === null) return null;
  const warning = raw.warning === "shortfall" || raw.warning === "surplus" ? raw.warning : null;
  return {
    balance,
    low: num(raw.balance_low),
    high: num(raw.balance_high),
    advances: num(raw.advances),
    threshold: num(raw.warning_threshold),
    drift: num(raw.consumption_drift),
    warning,
    projection: str(raw.projection),
    assumedPrices: raw.assumed_prices === true,
    periodStart: str(raw.period_start),
    periodEnd: str(raw.period_end),
  };
}

/** Whether `contract` is in force on `day`: started, and not past its known last day. */
export function inForce(contract: Contract, day: string): boolean {
  if (!contract.start || contract.start > day) return false;
  const last = lastDay(contract);
  return !last || day <= last;
}

/** The index of the contract in force on `day`, or null. */
export function contractInForce(data: ServiceData, day: string): number | null {
  let found: number | null = null;
  data.contracts.forEach((contract, index) => {
    if (inForce(contract, day) && (found === null || contract.start > data.contracts[found].start)) found = index;
  });
  return found;
}

/** Whether a contract has billing data: an advance payment entry or `billing_first_end` (DLN-09). */
export function hasBillingData(contract: Contract): boolean {
  return (contract.advances ?? []).length > 0 || Boolean(contract.billing_first_end);
}

// --- Bills in the billing section (CFG-21) ----------------------------------------

/** The key of the bill check of a period (DLN-09). */
export function billCheckKey(contractKey: string, periodEnd: string): string {
  return `${contractKey}.bill_check.${periodEnd.replace(/-/g, "")}`;
}

/** The period end a `bill_check` deadline stands for, from its key or `effective`. */
export function billCheckEnd(deadline: Deadline): string | null {
  const match = /\.bill_check\.(\d{4})(\d{2})(\d{2})$/.exec(deadline.key ?? "");
  if (match) return `${match[1]}-${match[2]}-${match[3]}`;
  return isIsoDate(deadline.effective) ? deadline.effective : null;
}

/** One closed billing period of a contract with its bill check and bill. */
export interface PeriodRow {
  start: string;
  end: string;
  /** The bill check's state (`open`, `completed`, `skipped`), or null when none is listed. */
  check: string | null;
  /** The index of the draft's bill for this period, or null. */
  bill: number | null;
}

/**
 * The closed periods of contract `index` (IFC-15 `billing_periods`, newest
 * first) with their bill check and the draft's bill, and the draft's bills
 * that match none of them (unmatched, DAT-18). Bills are matched by
 * `period_end`, so a bill of the draft shows before it is saved.
 */
export function billingRows(
  data: ServiceData,
  index: number,
  periods: BillingPeriod[],
  deadlines: Deadline[],
): { periods: PeriodRow[]; unmatched: number[] } {
  const contract = data.contracts[index];
  if (!contract) return { periods: [], unmatched: [] };
  const bills = contract.bills ?? [];
  const own = contract.contract_id ? periods.filter((p) => p.contract_id === contract.contract_id) : [];
  const ends = new Set(own.map((p) => p.end));
  const rows = own.map((period) => {
    const key = contract.contract_key ? billCheckKey(contract.contract_key, period.end) : null;
    const deadline = key ? deadlines.find((d) => d.key === key) : undefined;
    const bill = bills.findIndex((b) => b.period_end === period.end);
    return {
      start: period.start,
      end: period.end,
      check: deadline ? deadline.state ?? (deadline.completed ? "completed" : "open") : null,
      bill: bill < 0 ? null : bill,
    };
  });
  const unmatched = bills
    .map((bill, i) => ({ bill, i }))
    .filter(({ bill }) => !ends.has(bill.period_end))
    .sort((a, b) => (a.bill.period_end < b.bill.period_end ? 1 : a.bill.period_end > b.bill.period_end ? -1 : a.i - b.i))
    .map(({ i }) => i);
  return { periods: rows, unmatched };
}

/** The contract of a `bill_check` deadline in the draft, by ID or key. */
export function contractOfDeadline(data: ServiceData, deadline: Deadline): number | null {
  const index = data.contracts.findIndex(
    (c) => (deadline.contract_id && c.contract_id === deadline.contract_id) || (deadline.contract_key && c.contract_key === deadline.contract_key),
  );
  return index < 0 ? null : index;
}

// --- The bill form (CFG-21) --------------------------------------------------------

export type Direction = "" | "refund" | "back_payment";

/** The text values of the bill form. The balance is an amount with a direction. */
export interface BillForm {
  period_end: string;
  billed_from: string;
  billed_to: string;
  issued: string;
  consumption: string;
  consumption_unit: "m3" | "kWh";
  total: string;
  credits: string;
  advances: string;
  balance: string;
  direction: Direction;
  new_advance: string;
  new_advance_from: string;
  source_ref: string;
}

/** What the form needs to know about the service. */
export interface BillContext {
  category: string;
  /** The gas unit of IFC-15 (`m³` or `kWh`). */
  gasUnit?: string | null;
}

/** The amount fields of a bill (DAT-18). */
export const BILL_AMOUNTS = ["consumption", "total", "credits", "advances", "balance", "new_advance"] as const;
/** The date fields of a bill (DAT-18). */
export const BILL_DATES = ["period_end", "billed_from", "billed_to", "issued", "new_advance_from"] as const;
/** The fields of DAT-18 that a request carries, in this order. */
export const BILL_FIELDS = [
  "bill_id",
  "period_end",
  "billed_from",
  "billed_to",
  "issued",
  "consumption",
  "consumption_unit",
  "total",
  "credits",
  "advances",
  "balance",
  "new_advance",
  "new_advance_from",
  "source_ref",
] as const;

/** Whether a bill states a consumption for the category (DAT-18: unit prices only). */
export function billHasConsumption(category: string): boolean {
  return UNIT_PRICE_CATEGORIES.has(category);
}

/** Whether the form offers the unit of the billed consumption, m³ or kWh (F-65). */
export function offersUnitChoice(context: BillContext): boolean {
  return context.category === "gas" && context.gasUnit === "m³";
}

function decimalText(value: unknown, sign: string): string {
  return value === null || value === undefined ? "" : String(value).replace(".", sign);
}

/** The form values of a bill; the signed balance becomes amount and direction. */
export function billForm(bill: Bill, decimalSign = "."): BillForm {
  const balance = bill.balance === null || bill.balance === undefined ? "" : String(bill.balance);
  const negative = balance.startsWith("-");
  return {
    period_end: bill.period_end ?? "",
    billed_from: bill.billed_from ?? "",
    billed_to: bill.billed_to ?? "",
    issued: bill.issued ?? "",
    consumption: decimalText(bill.consumption, decimalSign),
    consumption_unit: bill.consumption_unit === "kWh" ? "kWh" : "m3",
    total: decimalText(bill.total, decimalSign),
    credits: decimalText(bill.credits, decimalSign),
    advances: decimalText(bill.advances, decimalSign),
    balance: decimalText(negative ? balance.slice(1) : balance, decimalSign),
    direction: balance === "" ? "" : negative ? "back_payment" : "refund",
    new_advance: decimalText(bill.new_advance, decimalSign),
    new_advance_from: bill.new_advance_from ?? "",
    source_ref: bill.source_ref ?? "",
  };
}

/** Set an optional field; an empty one the original did not have stays absent. */
function put(target: Raw, original: Raw, key: string, value: unknown): void {
  if ((value === null || value === undefined) && !(key in original)) {
    delete target[key];
    return;
  }
  target[key] = value ?? null;
}

/**
 * The bill for the form values, merged into `original` so its ID and unknown
 * keys stay, and the problems the form sees by itself: required fields,
 * dates, numbers, signs, decimal places, text length and the balance's
 * direction. The server checks everything else (DAT-18).
 */
export function billInput(original: Bill, form: BillForm, context: BillContext): { bill: Bill; problems: LocalProblem[] } {
  const source = original as Raw;
  const bill = clone(original) as Raw;
  const problems: LocalProblem[] = [];
  const problem = (field: string, code: string) => {
    if (!problems.some((p) => p.field === field)) problems.push({ field, code });
  };

  for (const field of BILL_DATES) {
    const text = form[field].trim();
    if (text !== "" && !isIsoDate(text)) problem(field, "invalid_value");
    if (field === "period_end") bill[field] = text;
    else put(bill, source, field, text === "" ? null : text);
  }
  if (form.period_end.trim() === "") problem("period_end", "required");

  const amount = (field: string, text: string, rule: "min0" | "positive" | "any"): string | null => {
    const trimmed = text.trim();
    if (trimmed === "") return null;
    const value = parseAmount(trimmed);
    if (value === null) {
      problem(field, "invalid_value");
      return null;
    }
    if (decimalPlaces(value) > DECIMALS_MAX) problem(field, "too_many_decimals");
    const negative = value.startsWith("-");
    const zero = /^-?0*(\.0*)?$/.test(value);
    if ((rule === "min0" && negative && !zero) || (rule === "positive" && (negative || zero))) problem(field, "invalid_value");
    return value;
  };

  const hasConsumption = billHasConsumption(context.category);
  const consumption = hasConsumption ? amount("consumption", form.consumption, "min0") : null;
  put(bill, source, "consumption", kept(source.consumption, consumption));
  if (offersUnitChoice(context) && consumption !== null) {
    put(bill, source, "consumption_unit", form.consumption_unit === "kWh" ? "kWh" : source.consumption_unit ? "m3" : null);
  } else {
    put(bill, source, "consumption_unit", null);
  }

  const total = amount("total", form.total, "min0");
  bill.total = kept(source.total, total) ?? "";
  if (form.total.trim() === "") problem("total", "required");
  put(bill, source, "credits", kept(source.credits, amount("credits", form.credits, "min0")));
  put(bill, source, "advances", kept(source.advances, amount("advances", form.advances, "min0")));

  const balance = amount("balance", form.balance, "min0");
  if (balance !== null && form.direction === "") problem("balance", "direction_required");
  const zero = balance !== null && /^0*(\.0*)?$/.test(balance);
  const signed = balance === null ? null : form.direction === "back_payment" && !zero ? `-${balance}` : balance;
  put(bill, source, "balance", kept(source.balance, signed));

  put(bill, source, "new_advance", kept(source.new_advance, amount("new_advance", form.new_advance, "positive")));

  const ref = form.source_ref.trim();
  if (ref.length > SOURCE_REF_MAX) problem("source_ref", "text_too_long");
  put(bill, source, "source_ref", ref === "" ? null : ref);
  return { bill: bill as Bill, problems };
}

/** The stored text of an amount when the entry equals it ("1300.00" stays), else the entry. */
function kept(stored: unknown, entry: string | null): string | null {
  if (entry === null || (typeof stored !== "string" && typeof stored !== "number")) return entry;
  return compareDec(String(stored), entry) === 0 ? String(stored) : entry;
}

/** The form field of a finding's rest path (`total`, `consumption_unit` → `consumption`). */
export function billFieldOf(field: string | null): string | null {
  if (field === null) return null;
  if (field === "consumption_unit") return "consumption";
  return (BILL_FIELDS as readonly string[]).includes(field) && field !== "bill_id" ? field : null;
}

/**
 * Findings by form field: from IFC-25 (`bill.total`) or from the draft's
 * validation already grouped by field (`total`). A finding of no field of
 * the form, or of the bill as a whole, is listed above the form (null).
 */
export function billFindings(findings: Finding[]): Map<string | null, Finding[]> {
  const result = new Map<string | null, Finding[]>();
  for (const finding of findings) {
    const segments = parsePath(finding.path ?? "");
    const rest = segments[0]?.name === "bill" ? segments.slice(1) : segments;
    const field = billFieldOf(rest[0]?.name ?? null);
    const list = result.get(field) ?? [];
    list.push(finding);
    result.set(field, list);
  }
  return result;
}

/** Merge the draft's findings, grouped by field name, into form fields. */
export function billFieldFindings(byField: Map<string | null, Finding[]>): Map<string | null, Finding[]> {
  const result = new Map<string | null, Finding[]>();
  for (const [name, list] of byField) {
    const field = billFieldOf(name);
    result.set(field, [...(result.get(field) ?? []), ...list]);
  }
  return result;
}

/** The bill as IFC-25 takes it: the fields of DAT-18 that are set, nothing else. */
export function billRequest(bill: Bill): Record<string, unknown> {
  const request: Record<string, unknown> = {};
  const raw = bill as Raw;
  for (const field of BILL_FIELDS) {
    const value = raw[field];
    if (value !== null && value !== undefined && value !== "") request[field] = value;
  }
  return request;
}

/**
 * What the open form sends to IFC-25 (CFG-21): the request of a changed bill,
 * or null when it is not sent: a contract not yet saved (no ID), problems of
 * the form's own, or the same input as the last answer.
 */
export function comparisonRequest(
  bill: Bill,
  problems: LocalProblem[],
  contractId: string | null,
  answeredKey: string,
): { key: string; request: Record<string, unknown> | null } {
  const request = billRequest(bill);
  const key = JSON.stringify(request);
  const send = Boolean(contractId) && problems.length === 0 && key !== answeredKey;
  return { key, request: send ? request : null };
}

// --- The comparison of IFC-25 (CFG-21) --------------------------------------------

export interface Deviation {
  amount: number | null;
  percent: number | null;
}

export interface BillComparison {
  valid: true;
  today: string | null;
  currency: string | undefined;
  unit: string | null;
  period: { start: string | null; end: string | null; matched: boolean } | null;
  range: { first: string | null; last: string | null; billedDates: boolean } | null;
  /** Null fields when there are no own figures (`range` null). */
  own: {
    consumption: number | null;
    /** Gas in m³ with a bill in kWh: the metered m³ times the factor. */
    consumptionKwh: number | null;
    costs: number | null;
    costsAtBilled: number | null;
    scale: number | null;
    scaleRefused: boolean;
    advances: number | null;
    instalments: number | null;
    credits: number | null;
    balance: number | null;
    balanceAtBilled: number | null;
    days: number | null;
    daysWithoutPrice: number;
    daysWithoutMeter: number;
    complete: boolean;
  };
  bill: {
    consumption: number | null;
    /** `kWh` for a gas bill in kWh (F-65), else null. */
    consumptionUnit: string | null;
    /** The billed consumption in the service unit (`consumption_in_unit`; converted for a bill in kWh). */
    consumptionInUnit: number | null;
    total: number | null;
    credits: number | null;
    advances: number | null;
    balance: number | null;
    balanceDerived: boolean;
  };
  deviation: {
    consumption: Deviation | null;
    total: Deviation | null;
    advances: Deviation | null;
    balance: Deviation | null;
    consumptionEffect: number | null;
    priceEffect: number | null;
  };
}

export type BillOutcome = BillComparison | { valid: false; findings: Finding[] };

function deviationOf(value: unknown): Deviation | null {
  const raw = obj(value);
  if (!raw) return null;
  const amount = num(raw.amount);
  return amount === null ? null : { amount, percent: num(raw.percent) };
}

/** Read the answer of IFC-25; the only place that does. Missing values are null. */
export function readBillComparison(value: unknown): BillOutcome {
  const raw = obj(value) ?? {};
  if (raw.valid === false) {
    return { valid: false, findings: Array.isArray(raw.findings) ? (raw.findings as Finding[]) : [] };
  }
  const period = obj(raw.period);
  const range = obj(raw.range);
  const own = obj(raw.own) ?? {};
  const bill = obj(raw.bill) ?? {};
  const deviation = obj(raw.deviation) ?? {};
  const unit = str(bill.consumption_unit);
  return {
    valid: true,
    today: str(raw.today),
    currency: str(raw.currency) ?? undefined,
    unit: str(raw.unit),
    period: period ? { start: str(period.start), end: str(period.end), matched: period.matched !== false } : null,
    range: range && (str(range.first) || str(range.last))
      ? { first: str(range.first), last: str(range.last), billedDates: range.billed_dates === true }
      : null,
    own: {
      consumption: num(own.consumption),
      consumptionKwh: num(own.consumption_kwh),
      costs: num(own.costs),
      costsAtBilled: num(own.costs_at_billed_consumption),
      scale: num(own.scale),
      scaleRefused: own.scale_refused === true,
      advances: num(own.advances),
      instalments: num(own.instalments),
      credits: num(own.credits),
      balance: num(own.balance),
      balanceAtBilled: num(own.balance_at_billed_consumption),
      days: num(own.days),
      daysWithoutPrice: num(own.days_without_price) ?? 0,
      daysWithoutMeter: num(own.days_without_meter) ?? 0,
      complete: own.complete !== false,
    },
    bill: {
      consumption: num(bill.consumption),
      consumptionUnit: unit === "kWh" ? "kWh" : null,
      consumptionInUnit: num(bill.consumption_in_unit),
      total: num(bill.total),
      credits: num(bill.credits),
      advances: num(bill.advances),
      balance: num(bill.balance),
      balanceDerived: bill.balance_derived === true,
    },
    deviation: {
      consumption: deviationOf(deviation.consumption),
      total: deviationOf(deviation.total),
      advances: deviationOf(deviation.advances),
      balance: deviationOf(deviation.balance),
      consumptionEffect: num(deviation.consumption_effect),
      priceEffect: num(deviation.price_effect),
    },
  };
}

export type RowKey = "consumption" | "total" | "costs_at_billed_consumption" | "credits" | "advances" | "balance";

export interface ComparisonRow {
  key: RowKey;
  bill: number | null;
  own: number | null;
  deviation: Deviation | null;
  /** A quantity in the service unit rather than an amount. */
  quantity: boolean;
}

/**
 * The rows of the comparison table (CFG-21): consumption, total and the costs
 * at the billed consumption, credits, advances and balance. The balance's own
 * side is the one at the billed consumption when there is one (CAL-26).
 */
export function comparisonRows(view: BillComparison, category: string): ComparisonRow[] {
  const rows: ComparisonRow[] = [];
  if (billHasConsumption(category) || view.bill.consumption !== null || view.own.consumption !== null) {
    rows.push({
      key: "consumption",
      // Compared in the service unit, as `deviation.consumption` is (IFC-25).
      bill: view.bill.consumptionInUnit ?? (view.bill.consumptionUnit ? null : view.bill.consumption),
      own: view.own.consumption,
      deviation: view.deviation.consumption,
      quantity: true,
    });
  }
  rows.push({ key: "total", bill: view.bill.total, own: view.own.costs, deviation: view.deviation.total, quantity: false });
  if (view.own.costsAtBilled !== null) {
    rows.push({ key: "costs_at_billed_consumption", bill: null, own: view.own.costsAtBilled, deviation: null, quantity: false });
  }
  rows.push({ key: "credits", bill: view.bill.credits, own: view.own.credits, deviation: null, quantity: false });
  rows.push({ key: "advances", bill: view.bill.advances, own: view.own.advances, deviation: view.deviation.advances, quantity: false });
  rows.push({
    key: "balance",
    bill: view.bill.balance,
    own: view.own.balanceAtBilled ?? view.own.balance,
    deviation: view.deviation.balance,
    quantity: false,
  });
  return rows;
}

/** A mark of the comparison, with the values of its text. */
export interface Mark {
  key: string;
  values?: Record<string, string | number>;
}

/**
 * Marks of the comparison (CFG-21): an unmatched bill, no own figures, the
 * billed dates used, an incomplete own figure (days without price or meter
 * data), a derived balance and a refused scaling. A deviation is never
 * marked good or bad.
 */
export function comparisonMarks(view: BillComparison): Mark[] {
  const marks: Mark[] = [];
  if (view.period === null || !view.period.matched) marks.push({ key: "unmatched" });
  if (view.range === null) marks.push({ key: "no_range" });
  if (view.own.daysWithoutPrice > 0) {
    marks.push({ key: view.own.daysWithoutPrice === 1 ? "no_price_one" : "no_price", values: { count: view.own.daysWithoutPrice } });
  }
  if (view.own.daysWithoutMeter > 0) {
    marks.push({ key: view.own.daysWithoutMeter === 1 ? "no_meter_one" : "no_meter", values: { count: view.own.daysWithoutMeter } });
  }
  if (!view.own.complete && view.own.daysWithoutPrice === 0 && view.own.daysWithoutMeter === 0 && view.range !== null) {
    marks.push({ key: "incomplete" });
  }
  if (view.bill.balanceDerived) marks.push({ key: "balance_derived" });
  if (view.own.scaleRefused) marks.push({ key: "scale_refused" });
  return marks;
}

// --- Take the new advance (CFG-22) -------------------------------------------------

function sameAmount(a: string | null | undefined, b: string | null | undefined): boolean {
  const x = a === null || a === undefined ? null : parseDec(String(a));
  const y = b === null || b === undefined ? null : parseDec(String(b));
  return x !== null && y !== null && formatDec(x) === formatDec(y);
}

/** The advance payment entry of `contract` in force on `day` (the latest `valid_from` on or before it). */
export function advanceInForce(contract: Contract, day: string): Advance | null {
  let best: Advance | null = null;
  for (const advance of contract.advances ?? []) {
    if (advance.valid_from && advance.valid_from <= day && (best === null || advance.valid_from > best.valid_from)) best = advance;
  }
  return best;
}

/**
 * The first instalment of the taken entry (F-66): the day of the month of
 * `from` that has the due day of `schedule` (its `valid_from` day, at most
 * the month's last day), else `from` itself.
 */
export function scheduleDay(from: string, schedule: Advance | null): string {
  if (!schedule?.valid_from || !isIsoDate(schedule.valid_from)) return from;
  const day = Number(schedule.valid_from.slice(8, 10));
  const [y, m] = from.split("-").map(Number);
  const last = new Date(Date.UTC(y, m, 0)).getUTCDate();
  return `${from.slice(0, 8)}${String(Math.min(day, last)).padStart(2, "0")}`;
}

export type TakeState = "none" | "no_contract" | "taken" | "ready";

export interface TakeAdvance {
  state: TakeState;
  /** The contract in force on `new_advance_from`. */
  contract: number | null;
  /** The entry to add, for `ready` and `taken`. */
  advance: Advance | null;
}

/**
 * "Take new advance" of bill `bill` of contract `index` (CFG-22): the entry
 * for the contract in force on `new_advance_from`, with the schedule day,
 * interval and `in_arrears` of the entry in force on `period_end` (else
 * monthly, not in arrears). `none` without a new advance, `no_contract`
 * without a contract on that day, `taken` when that contract already has an
 * entry with this amount starting in that month.
 */
export function takeAdvance(data: ServiceData, index: number, bill: Bill): TakeAdvance {
  const amount = bill.new_advance;
  const from = bill.new_advance_from;
  if (!amount || !from || !isIsoDate(from)) return { state: "none", contract: null, advance: null };
  const target = contractInForce(data, from);
  if (target === null) return { state: "no_contract", contract: null, advance: null };
  const source = data.contracts[index];
  const schedule = source ? advanceInForce(source, bill.period_end) : null;
  const advance: Advance = {
    valid_from: scheduleDay(from, schedule),
    amount: String(amount),
    interval_months: schedule?.interval_months ?? 1,
    in_arrears: schedule?.in_arrears ?? false,
    source_ref: null,
  };
  const month = from.slice(0, 7);
  const taken = (data.contracts[target].advances ?? []).some(
    (entry) => entry.valid_from?.slice(0, 7) === month && sameAmount(entry.amount, amount),
  );
  return { state: taken ? "taken" : "ready", contract: target, advance };
}

/** A bill's balance as amount and direction, for the list (F-33). */
export function balanceDirection(value: string | number | null | undefined): Direction {
  if (value === null || value === undefined || value === "") return "";
  const number = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(number)) return "";
  return number < 0 ? "back_payment" : "refund";
}

/** The text key of a direction; feed-in has its own words (CFG-21). */
export function directionKey(direction: Direction, category: string): string | null {
  if (direction === "") return null;
  if (category === "electricity_feed_in") return direction === "refund" ? "further_payment" : "repayment";
  return direction;
}
