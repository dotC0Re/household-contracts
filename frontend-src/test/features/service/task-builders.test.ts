// The task forms' candidates (T-CFG-20): each task builds the whole service
// from the stored data and its input; D-161 preselection and D-171 defaults.

import assert from "node:assert/strict";
import { test } from "node:test";

import {
  advanceInput,
  bonusOf,
  buildAdvance,
  buildBill,
  buildBonusReceived,
  buildCancelled,
  buildNewContract,
  buildPriceChange,
  defaultRows,
  letterText,
  newContractInput,
  nextDueDay,
  preselectKind,
  priceChangeRows,
  rowEuros,
} from "../../../src/features/service/tasks/builders.ts";
import { electricity } from "../../fixtures/service.ts";

const TODAY = "2026-12-14";

test("a price change writes the new period and its notice, linked by the period's ID (T-CFG-20)", () => {
  const data = electricity();
  const rows = priceChangeRows(data, 1, TODAY, ",");
  assert.deepEqual(
    rows.map((row) => [row.kind, row.text]),
    [["unit_price", "35,7"]],
    "today's components, as on the letter in ct (CFG-34)",
  );
  rows[0] = { ...rows[0], text: "39,9" };
  assert.equal(preselectKind(rows, data.category, "19"), "increase");
  const next = buildPriceChange(
    data,
    1,
    { received: TODAY, effective: "2027-02-01", kind: "increase", special: "", net: false, rows, reshaped: false },
    "p-new",
  );
  assert.ok(next);
  const contract = next.contracts[1];
  assert.equal(contract.price_periods.length, 2);
  assert.equal(contract.price_periods[0].valid_to, null, "the previous period stays open (DAT-08)");
  assert.deepEqual(contract.price_periods[1], {
    period_id: "p-new",
    valid_from: "2027-02-01",
    valid_to: null,
    components: [{ kind: "unit_price", basis: "per_unit", taxed: true, label: null, gross: "0.399", includes_tax: true }],
  });
  assert.deepEqual(contract.notices.at(-1), {
    received: TODAY,
    effective: "2027-02-01",
    kind: "increase",
    special_cancellation: null,
    period_id: "p-new",
  });
  assert.deepEqual(next.contracts[0], data.contracts[0], "nothing else changes");
});

test("an unchanged amount keeps its stored component; terms only writes the notice alone", () => {
  const data = electricity();
  const rows = priceChangeRows(data, 1, TODAY, ".");
  const input = { received: TODAY, effective: "2027-02-01", kind: "increase", special: "yes", net: false, rows, reshaped: false };
  const same = buildPriceChange(data, 1, input, "p-new");
  assert.ok(same);
  assert.deepEqual(same.contracts[1].price_periods[1].components, data.contracts[1].price_periods[0].components.map((c) => ({ ...c })));
  assert.equal(same.contracts[1].notices.at(-1)?.special_cancellation, true);
  const terms = buildPriceChange(data, 1, { ...input, kind: "terms" }, "p-new");
  assert.ok(terms);
  assert.equal(terms.contracts[1].price_periods.length, 1, "no period without new amounts");
  assert.equal(terms.contracts[1].notices.at(-1)?.period_id, null);
});

test("the kind follows the direction of the amounts (D-161)", () => {
  const data = electricity();
  const rows = priceChangeRows(data, 0, "2024-06-01", ".");
  const typed = (unit: string, fee: string) => [
    { ...rows[0], text: unit },
    { ...rows[1], text: fee },
  ];
  assert.equal(preselectKind(typed("31", "11.9"), "electricity", "19"), "increase");
  assert.equal(preselectKind(typed("28", "11.9"), "electricity", "19"), "decrease");
  assert.equal(preselectKind(typed("31", "10"), "electricity", "19"), "", "mixed: the user chooses");
  assert.equal(preselectKind(typed("29.75", "11.9"), "electricity", "19"), "", "unchanged");
});

test("prefilled fixed amounts have 2 places, unit prices their stored places; untouched they are no change (CFG-34, D-161)", () => {
  assert.equal(letterText("100.4003", "electricity", "metering", ","), "100,40");
  assert.equal(letterText("12", "gas", "base_fee", ","), "12,00");
  assert.equal(letterText("-25", "electricity", "grid_reduction", "."), "-25.00");
  assert.equal(letterText("0.35699", "electricity", "unit_price", ","), "35,699");
  assert.equal(letterText("4.1234", "water", "unit_price", ","), "4,1234");
  const data = electricity();
  data.contracts[1].price_periods[0].components.push({ kind: "metering", net: "84.37", basis: "per_year", taxed: true, label: null });
  const rows = priceChangeRows(data, 1, TODAY, ",");
  assert.deepEqual(
    rows.map((row) => [row.text, row.oldText]),
    [
      ["35,7", "35,7"],
      ["100,40", "100,40"],
    ],
  );
  assert.equal(preselectKind(rows, data.category, "19"), "", "the rounded 100.40 is no increase over 100.4003");
  const up = [{ ...rows[0], text: "36,1" }, rows[1]];
  assert.equal(preselectKind(up, data.category, "19"), "increase");
  const input = { received: TODAY, effective: "2027-02-01", kind: "increase", special: "", net: false, rows: up, reshaped: false };
  const next = buildPriceChange(data, 1, input, "p-new");
  assert.deepEqual(next?.contracts[1].price_periods[1].components[1], {
    kind: "metering",
    net: "84.37",
    basis: "per_year",
    taxed: true,
    label: null,
  });
});

test("kWh prices are typed in ct, water in currency per m³ (CFG-34)", () => {
  const row = { kind: "unit_price", basis: "per_unit", taxed: true, label: null, text: "35,69" };
  assert.deepEqual(rowEuros(row, "electricity"), { euros: "0.3569", problem: null });
  assert.deepEqual(rowEuros({ ...row, text: "35.12345" }, "gas"), { euros: null, problem: "too_many_decimals" });
  assert.deepEqual(rowEuros({ ...row, text: "4,5" }, "water"), { euros: "4.5", problem: null });
  assert.deepEqual(rowEuros({ ...row, text: "" }, "water"), { euros: null, problem: "required" });
  assert.deepEqual(rowEuros({ ...row, kind: "base_fee", basis: "per_month", text: "12,5" }, "electricity"), { euros: "12.5", problem: null });
});

test("a first contract's components follow the category (D-171)", () => {
  const shape = (category: string) => defaultRows(category).map((row) => `${row.kind}/${row.basis}`);
  assert.deepEqual(shape("electricity"), ["unit_price/per_unit", "base_fee/per_month"]);
  assert.deepEqual(shape("water"), ["unit_price/per_unit", "base_fee/per_month"]);
  assert.deepEqual(shape("electricity_feed_in"), ["unit_price/per_unit"]);
  assert.deepEqual(shape("internet"), ["base_fee/per_month"]);
  assert.deepEqual(shape("insurance"), ["base_fee/per_year"]);
});

test("change advance: next due day, kept interval, one new entry (CFG-37)", () => {
  const data = electricity();
  const schedule = data.contracts[1].advances[0];
  assert.equal(nextDueDay(TODAY, schedule), "2026-12-15");
  assert.equal(nextDueDay("2026-12-15", schedule), "2027-01-15");
  assert.equal(nextDueDay(TODAY, null), TODAY);
  const input = advanceInput(data.contracts[1], TODAY);
  assert.deepEqual(input, { amount: "", from: "2026-12-15", interval: 1, inArrears: false });
  assert.equal(buildAdvance(data, 1, input), null, "no amount, no candidate");
  const next = buildAdvance(data, 1, { ...input, amount: "95,5" });
  assert.deepEqual(next?.contracts[1].advances.at(-1), { valid_from: "2026-12-15", amount: "95.5", interval_months: 1, in_arrears: false });
});

test("a bill with 'Als Abschlag übernehmen' also writes the advance (CFG-22, CFG-37)", () => {
  const data = electricity();
  const bill = { period_end: "2026-02-28", total: "900", new_advance: "90", new_advance_from: "2027-03-01" };
  const taken = buildBill(data, 1, -1, bill, true);
  assert.equal(taken.contracts[1].bills?.length, 1);
  assert.deepEqual(taken.contracts[1].advances.at(-1), { valid_from: "2027-03-15", amount: "90", interval_months: 1, in_arrears: false });
  const kept = buildBill(data, 1, -1, bill, false);
  assert.equal(kept.contracts[1].advances.length, 1, "unchecked: the bill alone");
});

test("a new contract ends its predecessor as switched and starts the day after (CFG-37, D-168)", () => {
  const data = electricity();
  const input = newContractInput(data, TODAY, "2027-01-31", ",");
  assert.equal(input.predecessorEnd, "2027-01-31", "the next possible end");
  assert.equal(input.start, "2027-02-01");
  assert.equal(input.advanceFrom, "2027-02-01");
  assert.deepEqual(input.notice, { number: "6", unit: "weeks" }, "from the predecessor");
  assert.deepEqual(
    input.rows.map((row) => [row.kind, row.text]),
    [["unit_price", ""]],
    "the predecessor's components with empty amounts",
  );
  assert.equal(buildNewContract(data, TODAY, input), null, "no supplier, no candidate");
  const next = buildNewContract(data, TODAY, {
    ...input,
    supplier: "Other Power",
    term: "12",
    rows: [{ ...input.rows[0], text: "31,5" }],
    advanceAmount: "70",
  });
  assert.ok(next);
  assert.equal(next.contracts.length, 3);
  assert.equal(next.contracts[1].end, "2027-01-31");
  assert.equal(next.contracts[1].outcome, "switched");
  const added = next.contracts.find((c) => c.supplier === "Other Power");
  assert.ok(added);
  assert.equal(added.start, "2027-02-01");
  assert.equal(added.minimum_term, 12);
  assert.deepEqual(added.notice_period, { number: 6, unit: "weeks" });
  assert.deepEqual(added.price_periods, [
    {
      valid_from: "2027-02-01",
      valid_to: null,
      components: [{ kind: "unit_price", basis: "per_unit", taxed: true, label: null, gross: "0.315", includes_tax: true }],
    },
  ]);
  assert.deepEqual(added.advances, [{ valid_from: "2027-02-01", amount: "70", interval_months: 1, in_arrears: false }]);
});

test("a set outcome is kept; without a contract today the category's defaults apply (D-168, D-171)", () => {
  const data = electricity();
  data.contracts[1].outcome = "keep";
  const input = newContractInput(data, TODAY, "2027-01-31", ".");
  const next = buildNewContract(data, TODAY, { ...input, supplier: "Other", rows: [{ ...input.rows[0], text: "30" }] });
  assert.equal(next?.contracts[1].outcome, "keep");

  const empty = { ...electricity(), contracts: [] };
  const first = newContractInput(empty, TODAY, null, ".");
  assert.equal(first.predecessorEnd, "");
  assert.equal(first.start, TODAY);
  assert.equal(first.guaranteeType, "restricted", "energy: 'eingeschränkt' by default (CFG-11)");
  assert.deepEqual(first.notice, { number: "1", unit: "months" });
  assert.deepEqual(
    first.rows.map((row) => row.kind),
    ["unit_price", "base_fee"],
  );
});

test("cancelled sets end and outcome; bonus received sets received (CFG-37)", () => {
  const data = electricity();
  const cancelled = buildCancelled(data, 1, "2027-01-31");
  assert.equal(cancelled?.contracts[1].end, "2027-01-31");
  assert.equal(cancelled?.contracts[1].outcome, "cancelled");
  assert.equal(buildCancelled(data, 1, ""), null);
  const b = bonusOf(data.contracts[1], "2025-09-01");
  assert.equal(b, 0);
  const received = buildBonusReceived(data, 1, b, TODAY);
  assert.equal(received?.contracts[1].bonuses[0].received, TODAY);
});
