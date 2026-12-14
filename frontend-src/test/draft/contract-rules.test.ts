import assert from "node:assert/strict";
import { test } from "node:test";

import {
  componentAmounts,
  defaultContract,
  isAdvanceInactive,
  isAfterEnd,
  rateOn,
} from "../../src/draft/contract-rules.ts";
import { createDraft } from "../../src/draft/draft.ts";
import { electricity } from "../fixtures/service.ts";

test("the tax rate on a day is the latest period on or before it", () => {
  const periods = electricity().tax_periods;
  assert.equal(rateOn(periods, "2023-12-31"), null);
  assert.equal(rateOn(periods, "2024-01-01"), "19");
  assert.equal(rateOn(periods, "2026-06-30"), "19");
  assert.equal(rateOn(periods, "2026-07-01"), "7");
  assert.equal(rateOn(periods, null), null);
});

test("gross and net display of components", () => {
  const stored = { kind: "unit_price", net: "0.25", gross: "0.2975", basis: "per_unit", taxed: true };
  // The gross shown follows the draft's tax rate, not the server's value.
  assert.deepEqual(componentAmounts(stored, "19"), { net: "0.25", gross: "0.2975" });
  assert.deepEqual(componentAmounts(stored, "7"), { net: "0.25", gross: "0.2675" });
  assert.deepEqual(componentAmounts(stored, null), { net: "0.25", gross: null });
  const untaxed = { ...stored, taxed: false };
  assert.deepEqual(componentAmounts(untaxed, "19"), { net: "0.25", gross: "0.25" });
  const entered = { kind: "unit_price", gross: "0.35", includes_tax: true, basis: "per_unit" };
  assert.deepEqual(componentAmounts(entered, "19"), { net: "0.2941176471", gross: "0.35" });
});

test("entries after the contract end are inactive (DAT-08, DAT-15)", () => {
  const data = createDraft(electricity());
  const first = data.contracts[0];
  assert.equal(isAfterEnd(first, "2025-01-31"), false);
  assert.equal(isAfterEnd(first, "2025-02-01"), true);
  assert.equal(isAfterEnd(data.contracts[1], "2099-01-01"), false);
  const advance = { valid_from: "2025-02-01", amount: "1", interval_months: 1, in_arrears: false };
  assert.equal(isAdvanceInactive(first, advance), true);
  // In arrears, the instalment of 1 February pays for January.
  assert.equal(isAdvanceInactive(first, { ...advance, in_arrears: true }), false);
});

test("the contract shown first is the one in force today", () => {
  const data = createDraft(electricity());
  assert.equal(defaultContract(data, "2026-12-14"), 1);
  assert.equal(defaultContract(data, "2024-06-01"), 0);
  assert.equal(defaultContract(data, "2020-01-01"), 0);
  assert.equal(defaultContract({ ...data, contracts: [] }, "2026-12-14"), null);
});
