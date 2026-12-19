/** T-CFG-10: balance range and warning, bills and their comparison, taking the new advance (CFG-20 to CFG-22, SEC-11). Synthetic data only. */

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

import { compareBill, errorCode, type Hass } from "../../../src/core/api.ts";
import { contractInForce } from "../../../src/draft/contract-rules.ts";
import {
  advanceInForce,
  type BillComparison,
  billCheckEnd,
  billFieldFindings,
  billFindings,
  billForm,
  billingRows,
  billInput,
  billRequest,
  type BillForm,
  billMarks,
  comparisonRequest,
  comparisonRows,
  contractOfDeadline,
  directionKey,
  hasBillingData,
  offersUnitChoice,
  readBillComparison,
  scheduleDay,
  takeAdvance,
  BILL_ERRORS,
  billCompareStatus,
} from "../../../src/features/billing/billing.ts";
import { isIsoDate } from "../../../src/core/dates.ts";
import { createDraft, dependents, getItem, isDirty, putItem, removeItem, toPayload } from "../../../src/draft/draft.ts";
import { findingsByField, placeFindings } from "../../../src/draft/findings.ts";
import type { Bill, BillingPeriod, Deadline, ServiceData } from "../../../src/core/types.ts";
import { electricity } from "../../fixtures/service.ts";
import { sourceFiles } from "../../helpers/sources.ts";

const C2 = 1;

/** The fixture with a bill for the first period of contract 2 (2025-03-01 to 2026-02-28). */
function withBill(bill: Partial<Bill> = {}): ServiceData {
  const data = createDraft(electricity());
  data.contracts[C2].bills = [
    {
      bill_id: "bill-1",
      period_end: "2026-02-28",
      consumption: "2400",
      total: "900.50",
      credits: "50",
      advances: "960",
      balance: "109.5",
      new_advance: "85",
      new_advance_from: "2026-04-02",
      ...bill,
    },
  ];
  return data;
}

const PERIODS: BillingPeriod[] = [
  { contract_id: "c2", start: "2026-03-01", end: "2026-11-30", bill_id: null },
  { contract_id: "c2", start: "2025-03-01", end: "2026-02-28", bill_id: "bill-1" },
  { contract_id: "c1", start: "2024-02-01", end: "2025-01-31", bill_id: null },
];

function form(patch: Partial<BillForm> = {}): BillForm {
  return { ...billForm({ period_end: "", total: "" }), ...patch };
}

// --- CFG-20 ------------------------------------------------------------------------

test("the billing section shows the balance for the contract in force today", () => {
  const data = createDraft(electricity());
  assert.equal(contractInForce(data, "2026-12-14"), C2);
  assert.equal(contractInForce(data, "2024-06-01"), 0);
  assert.equal(contractInForce(data, "2025-02-15"), null);
  assert.equal(hasBillingData(data.contracts[C2]), true);
  assert.equal(hasBillingData(data.contracts[0]), false);
});

test("the one line and the note of CFG-20 exist in both languages", () => {
  const texts = (language: string) =>
    JSON.parse(readFileSync(join(import.meta.dirname, `../../../../custom_components/household_contracts/translations/${language}.json`), "utf8"))
      .config_panel.billing;
  for (const language of ["en", "de"]) {
    const billing = texts(language);
    assert.match(billing.balance.note, /\S/);
    assert.match(billing.balance.line, /\{period\}.*≈ \{amount\}/);
    assert.match(billing.balance.range_line, /\{low\}.*\{high\}.*\{basis\}/);
    assert.ok(billing.balance.warning_line.shortfall && billing.balance.warning_line.surplus);
  }
  assert.equal(texts("de").balance.warning_line.shortfall, "≈ {amount} Nachzahlung erwartet");
});

// --- CFG-21: list ------------------------------------------------------------------

test("closed periods with their bill check and bill, unmatched bills below", () => {
  const data = withBill();
  data.contracts[C2].bills?.push({ period_end: "2025-12-31", total: "10" }, { period_end: "2026-06-30", total: "20" });
  const deadlines: Deadline[] = [
    { key: "electricity_2.bill_check.20261130", kind: "bill_check", date: "2027-01-11", state: "open", contract_key: "electricity_2" },
    { key: "electricity_2.bill_check.20260228", kind: "bill_check", date: "2026-04-11", state: "completed", completed: "2026-04-01" },
  ];
  const rows = billingRows(data, C2, PERIODS, deadlines);
  assert.deepEqual(rows.periods, [
    { start: "2026-03-01", end: "2026-11-30", check: "open", bill: null },
    { start: "2025-03-01", end: "2026-02-28", check: "completed", bill: 0 },
  ]);
  // Unmatched: no period of this contract ends on their date; newest first.
  assert.deepEqual(rows.unmatched, [2, 1]);
  // A contract of the draft not yet saved has no periods; its bills are all unmatched.
  const unsaved = withBill();
  delete unsaved.contracts[C2].contract_id;
  assert.deepEqual(billingRows(unsaved, C2, PERIODS, []), { periods: [], unmatched: [0] });
});

test("a bill of the draft settles its period's row before it is saved", () => {
  const data = createDraft(electricity());
  const { data: next } = putItem(data, { kind: "bill", contract: C2, index: -1 }, { period_end: "2026-11-30", total: "700" });
  const rows = billingRows(next, C2, PERIODS, []);
  assert.equal(rows.periods[0].bill, 0);
  assert.deepEqual(rows.unmatched, []);
});

test("a bill check row leads to the form for its contract and period", () => {
  const data = createDraft(electricity());
  const deadline: Deadline = { key: "electricity_2.bill_check.20261130", kind: "bill_check", date: "2027-01-11", contract_key: "electricity_2", effective: "2026-11-30" };
  assert.equal(contractOfDeadline(data, deadline), C2);
  assert.equal(billCheckEnd(deadline), "2026-11-30");
  assert.equal(billCheckEnd({ key: "x", kind: "bill_check", date: null, effective: "2026-05-31" }), "2026-05-31");
  assert.equal(contractOfDeadline(data, { key: "gas_1.bill_check.20260101", kind: "bill_check", date: null, contract_key: "gas_1" }), null);
});

// --- CFG-21: form ------------------------------------------------------------------

test("the balance is an amount with refund or back-payment, stored with the sign of F-33", () => {
  const context = { category: "electricity" };
  const base = form({ period_end: "2026-11-30", total: "700,25" });
  const refund = billInput({ period_end: "", total: "" }, { ...base, balance: "12,5", direction: "refund" }, context);
  assert.deepEqual(refund.problems, []);
  assert.equal(refund.bill.balance, "12.5");
  assert.equal(refund.bill.total, "700.25");
  const back = billInput({ period_end: "", total: "" }, { ...base, balance: "40", direction: "back_payment" }, context);
  assert.equal(back.bill.balance, "-40");
  const zero = billInput({ period_end: "", total: "" }, { ...base, balance: "0", direction: "back_payment" }, context);
  assert.equal(zero.bill.balance, "0");
  // An amount without a direction is the form's own problem.
  const open = billInput({ period_end: "", total: "" }, { ...base, balance: "40" }, context);
  assert.deepEqual(open.problems, [{ field: "balance", code: "direction_required" }]);
  // No balance: it is derived by the server (CAL-26); no key is added.
  assert.equal("balance" in billInput({ period_end: "", total: "" }, base, context).bill, false);
  // Back from a stored bill: amount and direction.
  assert.deepEqual([billForm({ period_end: "x", total: "1", balance: "-40.5" }, ",").balance, billForm({ period_end: "x", total: "1", balance: "-40.5" }).direction], ["40,5", "back_payment"]);
  assert.equal(billForm({ period_end: "x", total: "1", balance: "3" }).direction, "refund");
  // Feed-in has its own words.
  assert.equal(directionKey("refund", "electricity_feed_in"), "further_payment");
  assert.equal(directionKey("back_payment", "electricity_feed_in"), "repayment");
  assert.equal(directionKey("back_payment", "gas"), "back_payment");
});

test("the form's own problems: required, dates, numbers, signs, decimals", () => {
  const context = { category: "electricity" };
  const { problems } = billInput({ period_end: "", total: "" }, form({
    billed_from: "2026-02-30",
    consumption: "-1",
    credits: "abc",
    advances: "1.1234567",
    new_advance: "0",
  }), context);
  assert.deepEqual(
    problems.map((p) => `${p.field}:${p.code}`).sort(),
    [
      "advances:too_many_decimals",
      "billed_from:invalid_value",
      "consumption:invalid_value",
      "credits:invalid_value",
      "new_advance:invalid_value",
      "period_end:required",
      "total:required",
    ],
  );
});

test("an unchanged stored bill stays the same entry, unknown keys kept", () => {
  const stored: Bill = { bill_id: "b9", period_end: "2026-02-28", total: "900.5", balance: "-12", future: "kept" };
  const { bill, problems } = billInput(stored, billForm(stored, ","), { category: "electricity" });
  assert.deepEqual(problems, []);
  assert.deepEqual(bill, stored);
});

test("consumption: only with unit prices; gas in m³ offers kWh (F-65)", () => {
  const insurance = billInput({ period_end: "", total: "" }, form({ period_end: "2026-01-31", total: "100", consumption: "5" }), { category: "insurance" });
  assert.equal("consumption" in insurance.bill, false);
  const gas = { category: "gas", gasUnit: "m³" };
  assert.equal(offersUnitChoice(gas), true);
  assert.equal(offersUnitChoice({ category: "gas", gasUnit: "kWh" }), false);
  assert.equal(offersUnitChoice({ category: "water", gasUnit: null }), false);
  const kwh = billInput({ period_end: "", total: "" }, form({ period_end: "2026-01-31", total: "100", consumption: "12000", consumption_unit: "kWh" }), gas);
  assert.equal(kwh.bill.consumption, "12000");
  assert.equal(kwh.bill.consumption_unit, "kWh");
  const m3 = billInput({ period_end: "", total: "" }, form({ period_end: "2026-01-31", total: "100", consumption: "1100" }), gas);
  assert.equal("consumption_unit" in m3.bill, false);
  const back = billInput({ period_end: "", total: "", consumption_unit: "kWh" }, form({ period_end: "2026-01-31", total: "100", consumption: "1100" }), gas);
  assert.equal(back.bill.consumption_unit, "m3");
  assert.equal(billForm({ period_end: "x", total: "1", consumption: "12000", consumption_unit: "kWh" }).consumption_unit, "kWh");
});

test("findings by path: from the draft's validation and from IFC-25", () => {
  const draftFindings = [
    { path: "contracts[1].bills[0].total", code: "invalid_value", message: "Total" },
    { path: "contracts[1].bills[0].consumption_unit", code: "invalid_value", message: "Unit" },
    { path: "contracts[1].bills[0].period_end", code: "duplicate_date", message: "Duplicate" },
    { path: "contracts[1].bills[0]", code: "bill_outside_contract", message: "Outside" },
  ];
  const placed = placeFindings(draftFindings);
  const byField = billFieldFindings(findingsByField(placed.byItem.get("contract:1/bill:0") ?? []));
  assert.deepEqual([...byField.keys()].sort((a, b) => String(a).localeCompare(String(b))), ["consumption", "null", "period_end", "total"].map((k) => (k === "null" ? null : k)).sort((a, b) => String(a).localeCompare(String(b))));
  assert.equal(byField.get("consumption")?.[0].message, "Unit");
  assert.equal(byField.get(null)?.[0].code, "bill_outside_contract");
  const compared = billFindings([
    { path: "bill.billed_to", code: "required", message: "Both" },
    { path: "bill.new_advance_from", code: "required", message: "Both" },
    { path: "bill", code: "invalid_format", message: "Bill" },
    { path: "contract_id", code: "unknown_contract", message: "Contract" },
  ]);
  assert.equal(compared.get("billed_to")?.[0].message, "Both");
  assert.equal(compared.get("new_advance_from")?.length, 1);
  assert.equal(compared.get(null)?.length, 2);
});

test("only a new input without own problems is sent, and only for a saved contract", () => {
  const bill: Bill = { bill_id: "b1", period_end: "2026-02-28", total: "900", balance: null, credits: null };
  const first = comparisonRequest(bill, [], "c2", "");
  // Only the fields of DAT-18 that are set.
  assert.deepEqual(first.request, { bill_id: "b1", period_end: "2026-02-28", total: "900" });
  assert.equal(comparisonRequest(bill, [], "c2", first.key).request, null, "same input as the last answer");
  assert.equal(comparisonRequest(bill, [{ field: "total", code: "required" }], "c2", "").request, null, "own problems");
  assert.equal(comparisonRequest(bill, [], null, "").request, null, "contract not saved");
  assert.notEqual(comparisonRequest({ ...bill, total: "901" }, [], "c2", first.key).request, null);
  assert.deepEqual(billRequest({ period_end: "2026-02-28", total: "1", extra: "x" } as Bill), { period_end: "2026-02-28", total: "1" });
});

// --- CFG-21: comparison ------------------------------------------------------------

/** A synthetic IFC-25 answer as specified. */
function answer(overrides: Record<string, unknown> = {}): Record<string, unknown> {
  return {
    valid: true,
    service_id: "00000000-0000-4000-8000-000000000001",
    contract_id: "c2",
    today: "2026-12-14",
    currency: "EUR",
    unit: "kWh",
    period: { start: "2025-03-01", end: "2026-02-28", matched: true },
    range: { first: "2025-03-01", last: "2026-02-28", billed_dates: false },
    own: {
      consumption: 2300,
      costs: 880,
      costs_at_billed_consumption: 905,
      scale: 1.0434782609,
      scale_refused: false,
      advances: 960,
      instalments: 12,
      credits: 50,
      balance: 130,
      balance_at_billed_consumption: 105,
      days: 365,
      days_without_price: 0,
      days_without_meter: 0,
      complete: true,
    },
    bill: { consumption: 2400, total: 900.5, credits: 50, advances: 960, balance: 109.5, balance_derived: false },
    deviation: {
      consumption: { amount: 100, percent: 4.3478 },
      total: { amount: 20.5, percent: 2.3295 },
      advances: { amount: 0, percent: 0 },
      balance: { amount: 4.5, percent: 4.2857 },
      consumption_effect: 25,
      price_effect: -4.5,
    },
    ...overrides,
  };
}

test("the IFC-25 answer is read in one place, null means not available", () => {
  const view = readBillComparison(answer()) as BillComparison;
  assert.equal(view.valid, true);
  assert.equal(view.own.costsAtBilled, 905);
  assert.equal(view.deviation.priceEffect, -4.5);
  assert.deepEqual(view.range, { first: "2025-03-01", last: "2026-02-28", billedDates: false });
  const sparse = readBillComparison({ valid: true, own: { costs: null }, bill: { total: 1 }, deviation: { total: null } }) as BillComparison;
  assert.equal(sparse.own.costs, null);
  assert.equal(sparse.deviation.total, null);
  assert.equal(sparse.range, null);
  const invalid = readBillComparison({ valid: false, findings: [{ path: "bill.total", code: "required", message: "x" }] });
  assert.equal(invalid.valid, false);
});

test("comparison table: rows, columns and the effects adding up to the total's deviation", () => {
  const view = readBillComparison(answer()) as BillComparison;
  const rows = comparisonRows(view, "electricity");
  assert.deepEqual(rows.map((r) => r.key), ["consumption", "total", "costs_at_billed_consumption", "credits", "advances", "balance"]);
  const balance = rows.find((r) => r.key === "balance");
  // The own balance is the one at the billed consumption when there is one (CAL-26).
  assert.equal(balance?.own, 105);
  assert.equal(balance?.deviation?.amount, 4.5);
  const total = rows.find((r) => r.key === "total");
  assert.equal(
    Math.round(((view.deviation.consumptionEffect ?? 0) + (view.deviation.priceEffect ?? 0)) * 100),
    Math.round((total?.deviation?.amount ?? 0) * 100),
  );
  assert.deepEqual(billMarks(view), []);
  // An insurance: no consumption row, no costs at the billed consumption.
  const insurance = readBillComparison(answer({
    unit: null,
    own: { costs: 120, advances: 120, credits: 0, balance: 0, costs_at_billed_consumption: null, consumption: null, complete: true },
    bill: { total: 120, advances: 120, credits: null, balance: 0, balance_derived: true },
  })) as BillComparison;
  assert.deepEqual(comparisonRows(insurance, "insurance").map((r) => r.key), ["total", "credits", "advances", "balance"]);
});

test("marks: incomplete own figures, derived balance, refused scaling, unmatched bill", () => {
  const view = readBillComparison(answer({
    period: { start: null, end: "2026-01-15", matched: false },
    range: { first: "2025-01-10", last: "2026-01-15", billed_dates: true },
    own: { costs: 800, days_without_price: 1, days_without_meter: 3, complete: false, scale_refused: true },
    bill: { total: 900, advances: 960, credits: 0, balance: 60, balance_derived: true },
  })) as BillComparison;
  assert.deepEqual(billMarks(view), [
    { key: "unmatched" },
    { key: "no_price_one", values: { count: 1 } },
    { key: "no_meter", values: { count: 3 } },
    { key: "balance_derived" },
    { key: "scale_refused" },
  ]);
  // No own figures: `own` and `range` are null (IFC-25).
  const unmatched = readBillComparison(answer({ period: { start: null, end: "2026-01-15", matched: false }, range: null, own: null })) as BillComparison;
  assert.equal(unmatched.own.costs, null);
  assert.deepEqual(billMarks(unmatched).map((m) => m.key), ["unmatched", "no_range"]);
});

test("a gas bill in kWh shows both units", () => {
  const view = readBillComparison(answer({
    unit: "m³",
    own: { consumption: 1050, consumption_kwh: 11550, costs: 880, complete: true },
    bill: { consumption: 12000, consumption_unit: "kWh", consumption_in_unit: 1090.9, total: 900, balance: 0 },
  })) as BillComparison;
  assert.equal(view.bill.consumptionUnit, "kWh");
  assert.equal(view.bill.consumptionInUnit, 1090.9);
  assert.equal(view.own.consumptionKwh, 11550);
  assert.equal(comparisonRows(view, "gas")[0].bill, 1090.9);
});

// --- CFG-22 ------------------------------------------------------------------------

test("take new advance: schedule day of the entry in force, month of the first due date (F-66)", () => {
  const data = withBill();
  // Entry in force on 2026-02-28: due on the 15th, monthly; the bill's first due date 2026-04-02.
  assert.equal(advanceInForce(data.contracts[C2], "2026-02-28")?.advance_id, "a1");
  const take = takeAdvance(data, C2, data.contracts[C2].bills?.[0] as Bill);
  assert.equal(take.state, "ready");
  assert.equal(take.contract, C2);
  assert.deepEqual(take.advance, { valid_from: "2026-04-15", amount: "85", interval_months: 1, in_arrears: false });
  // The schedule day is kept at most at the month's end.
  assert.equal(scheduleDay("2026-04-02", { valid_from: "2025-01-31", amount: "1" }), "2026-04-30");
  assert.equal(scheduleDay("2028-02-03", { valid_from: "2025-01-31", amount: "1" }), "2028-02-29");
  assert.equal(scheduleDay("2026-04-02", null), "2026-04-02");
});

test("take new advance copies interval and arrears, else monthly and not in arrears", () => {
  const data = withBill();
  data.contracts[C2].advances[0] = { ...data.contracts[C2].advances[0], interval_months: 3, in_arrears: true };
  const take = takeAdvance(data, C2, data.contracts[C2].bills?.[0] as Bill);
  assert.equal(take.advance?.interval_months, 3);
  assert.equal(take.advance?.in_arrears, true);
  const none = withBill();
  none.contracts[C2].advances = [];
  const plain = takeAdvance(none, C2, none.contracts[C2].bills?.[0] as Bill);
  assert.deepEqual(plain.advance, { valid_from: "2026-04-02", amount: "85", interval_months: 1, in_arrears: false });
});

test("take new advance is marked taken by amount and month, and disabled without a contract", () => {
  const data = withBill();
  data.contracts[C2].advances.push({ valid_from: "2026-04-01", amount: "85.00", interval_months: 1, in_arrears: false });
  assert.equal(takeAdvance(data, C2, data.contracts[C2].bills?.[0] as Bill).state, "taken");
  const other = withBill();
  other.contracts[C2].advances.push({ valid_from: "2026-04-01", amount: "90", interval_months: 1, in_arrears: false });
  assert.equal(takeAdvance(other, C2, other.contracts[C2].bills?.[0] as Bill).state, "ready");
  // No contract in force on the first due date: between the two contracts.
  const gap = withBill({ new_advance_from: "2025-02-15" });
  assert.equal(takeAdvance(gap, C2, gap.contracts[C2].bills?.[0] as Bill).state, "no_contract");
  const without = withBill({ new_advance: null, new_advance_from: null });
  assert.equal(takeAdvance(without, C2, without.contracts[C2].bills?.[0] as Bill).state, "none");
  // Nothing changes without it: the bill alone adds no advance entry.
  assert.equal(withBill().contracts[C2].advances.length, 1);
});

// --- CFG-12 with bills -------------------------------------------------------------

test("a bill is an item of the draft: added, sent, deleted with its contract", () => {
  const data = createDraft(electricity());
  const { data: next, ref } = putItem(data, { kind: "bill", contract: C2, index: -1 }, { period_end: "2026-11-30", total: "700", balance: "-20" });
  assert.deepEqual(ref, { kind: "bill", contract: C2, index: 0 });
  assert.equal(isDirty(data, next), true);
  assert.equal(getItem<Bill>(next, ref)?.balance, "-20");
  // The save preview validates exactly this payload (IFC-16, IFC-17).
  assert.deepEqual(toPayload(next).contracts[C2].bills, [{ period_end: "2026-11-30", total: "700", balance: "-20" }]);
  assert.equal(dependents(next, { kind: "contract", index: C2 }).bills, 1);
  assert.equal(removeItem(next, ref).contracts[C2].bills?.length, 0);
  // A contract of an older export without `bills` gets an empty list.
  const old = electricity();
  delete old.contracts[0].bills;
  assert.deepEqual(createDraft(old).contracts[0].bills, []);
});

// --- SEC-11 ------------------------------------------------------------------------

test("SEC-11: the comparison sends only IFC-25 and keeps nothing in the browser", async () => {
  const sent: Record<string, unknown>[] = [];
  const hass = {
    language: "de",
    callWS: async (message: Record<string, unknown>) => {
      sent.push(message);
      return answer();
    },
    connection: { subscribeMessage: async () => () => undefined },
  } as unknown as Hass;
  await compareBill(hass, "s1", "c2", { period_end: "2026-02-28", total: "1" });
  assert.deepEqual(sent, [
    { type: "household_contracts/compare_bill", service_id: "s1", contract_id: "c2", bill: { period_end: "2026-02-28", total: "1" }, language: "de" },
  ]);
  // Every source, not only the bill modules: the bill form, its comparison and
  // the billing section may live anywhere below src/.
  const sources = sourceFiles();
  assert.ok(sources.filter(({ source }) => /compareBill|readBillComparison/.test(source)).length >= 3);
  for (const { file, source } of sources) {
    assert.doesNotMatch(source, /localStorage|sessionStorage|indexedDB|document\.cookie|\bcaches\b|console\./, file);
  }
});

/**
 * Contract test against the backend's real IFC-25 answers, dumped from
 * `tests/test_bills.py` (synthetic household; today 2027-06-15).
 */
test("the backend's real IFC-25 answers are read as the panel shows them", () => {
  const example = JSON.parse(readFileSync(join(import.meta.dirname, "../../fixtures/ifc25-example.json"), "utf8"));

  const view = readBillComparison(example.valid) as BillComparison;
  assert.equal(view.valid, true);
  assert.equal(view.currency, "CHF");
  assert.equal(view.unit, "kWh");
  assert.deepEqual(view.period, { start: "2026-01-01", end: "2026-12-31", matched: true });
  assert.deepEqual(view.range, { first: "2026-01-01", last: "2026-12-31", billedDates: false });
  assert.equal(view.own.instalments, 12);
  const rows = comparisonRows(view, "electricity");
  assert.deepEqual(
    rows.map((r) => [r.key, r.bill, r.own, r.deviation?.amount ?? null]),
    [
      ["consumption", 3800, 3650, 150],
      ["total", 1300, 1228.675, 71.325],
      ["costs_at_billed_consumption", null, 1273.3, null],
      ["credits", 50, 50, null],
      ["advances", 1200, 1200, 0],
      ["balance", -50, -23.3, -26.7],
    ],
  );
  assert.ok(Math.abs((view.deviation.consumptionEffect ?? 0) + (view.deviation.priceEffect ?? 0) - 71.325) < 1e-9);
  assert.deepEqual(billMarks(view), []);

  const unmatched = readBillComparison(example.unmatched_without_billed_dates) as BillComparison;
  assert.equal(unmatched.range, null);
  assert.equal(unmatched.own.costs, null);
  assert.deepEqual(billMarks(unmatched).map((m) => m.key), ["unmatched", "no_range"]);
  assert.deepEqual(comparisonRows(unmatched, "electricity").find((r) => r.key === "total"), {
    key: "total",
    bill: 1300,
    own: null,
    deviation: null,
    quantity: false,
  });

  const invalid = readBillComparison(example.invalid_de);
  assert.equal(invalid.valid, false);
  const placed = billFindings(invalid.valid ? [] : invalid.findings);
  assert.match(placed.get("period_end")?.[0].message ?? "", /Rechnung/);
  for (const [field] of placed) assert.ok(field === null || typeof field === "string");

  assert.ok(BILL_ERRORS.includes(errorCode(example.error_unknown_contract.error)));

  // The service read: the period is matched by the stored bill, no unmatched bill.
  const data = createDraft(electricity());
  data.contracts[C2].contract_id = example.service_read_billing_periods[0].contract_id;
  data.contracts[C2].bills = example.service_read_bills;
  const list = billingRows(data, C2, example.service_read_billing_periods, []);
  assert.deepEqual(list, { periods: [{ start: "2026-01-01", end: "2026-12-31", check: null, bill: 0 }], unmatched: [] });
  const stored = billForm(example.service_read_bills[0]);
  assert.deepEqual([stored.balance, stored.direction, stored.total], ["50", "back_payment", "1300.00"]);
  const { bill, problems } = billInput(example.service_read_bills[0], stored, { category: "electricity" });
  assert.deepEqual(problems, []);
  assert.deepEqual(bill, example.service_read_bills[0], "an unchanged stored bill is sent back unchanged");

  // The panel's request for the backend's request bill has the same keys, amounts as strings.
  const typed = billInput({ period_end: "", total: "" }, form({
    period_end: "2026-12-31",
    consumption: "3800",
    total: "1300.00",
    credits: "50",
    advances: "1200",
    balance: "50",
    direction: "back_payment",
    new_advance: "110",
    new_advance_from: "2027-02-01",
  }), { category: "electricity" });
  const request = billRequest(typed.bill);
  assert.deepEqual(Object.keys(request).sort(), Object.keys(example.request.bill).sort());
  for (const [key, value] of Object.entries(example.request.bill)) {
    // Dates as they are, amounts by value: the panel sends decimal strings.
    if (isIsoDate(value)) assert.equal(request[key], value, key);
    else assert.equal(Number(request[key]), Number(value), key);
  }
});

test("the status line of the live comparison: unsaved contract, running, outdated, waiting (CFG-21)", () => {
  const base = { contractSaved: true, pending: false, shown: false, current: true, failed: false };
  assert.equal(billCompareStatus({ ...base, contractSaved: false, pending: true }), "contract_unsaved");
  assert.equal(billCompareStatus({ ...base, pending: true, shown: true, current: false }), "comparing");
  assert.equal(billCompareStatus({ ...base, shown: true, current: false }), "outdated");
  assert.equal(billCompareStatus(base), "waiting");
  assert.equal(billCompareStatus({ ...base, failed: true }), null);
  assert.equal(billCompareStatus({ ...base, shown: true }), null);
});

test("below PAR-27 the comparison is a list of label and value, no table (CFG-39)", async () => {
  const { mount, shadow, viewport } = await import("../../helpers/dom.ts");
  await import("../../../src/features/billing/bill-comparison.ts");
  viewport(375);
  try {
    const element = await mount("household-contracts-bill-comparison", { view: readBillComparison(answer()), category: "electricity" });
    const root = shadow(element);
    assert.equal(root.querySelector("table"), null, "no table on the phone");
    const items = [...root.querySelectorAll(".figure-list > li")];
    assert.ok(items.length > 0);
    const terms = [...items[0].querySelectorAll("dt")].map((dt) => dt.textContent?.trim());
    assert.deepEqual(terms.slice(0, 2), ["billing.compare.bill", "billing.compare.own"]);
    element.remove();
  } finally {
    viewport(1024, 768);
  }
});
