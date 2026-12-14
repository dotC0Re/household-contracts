import assert from "node:assert/strict";
import { test } from "node:test";

import {
  applyCopyPeriod,
  applyFollowUp,
  componentAmounts,
  componentFromEntry,
  createDraft,
  defaultContract,
  dependents,
  entryText,
  followUpContract,
  followUpNeedsEnd,
  getItem,
  isAdvanceInactive,
  isAfterEnd,
  isDirty,
  lastDay,
  putItem,
  rateOn,
  refKey,
  removeItem,
  toPayload,
  tooManyDecimals,
} from "../../src/draft/draft.ts";
import type { Contract, PricePeriod, ServiceData } from "../../src/core/types.ts";
import { electricity } from "../fixtures/service.ts";

test("a new draft is not dirty, and key order does not count", () => {
  const data = electricity();
  const draft = createDraft(data);
  assert.equal(isDirty(data, draft), false);
  const reordered = JSON.parse(JSON.stringify(draft)) as ServiceData;
  const { supplier, ...rest } = reordered.contracts[0];
  reordered.contracts[0] = { ...rest, supplier } as Contract;
  assert.equal(isDirty(data, reordered), false);
});

test("operations return a new draft and leave the input unchanged", () => {
  const data = createDraft(electricity());
  const before = JSON.stringify(data);
  const { data: next, ref } = putItem(data, { kind: "tax_period", index: -1 }, {
    valid_from: "2027-01-01",
    rate: "20",
    source_ref: null,
  });
  assert.equal(JSON.stringify(data), before);
  assert.deepEqual(ref, { kind: "tax_period", index: 2 });
  assert.equal(next.tax_periods[2].rate, "20");
  assert.equal(isDirty(data, next), true);
});

test("edit keeps unknown keys of an entry", () => {
  const data = createDraft(electricity());
  const contract = getItem<Contract>(data, { kind: "contract", index: 0 });
  assert.ok(contract);
  const { data: next } = putItem(data, { kind: "contract", index: 0 }, { ...contract, tariff: "Plus" });
  assert.equal(next.contracts[0].tariff, "Plus");
  assert.equal(next.contracts[0].future_key, "kept");
});

test("items of a contract are addressed by contract and index", () => {
  const data = createDraft(electricity());
  const ref = { kind: "bonus" as const, contract: 1, index: 0 };
  assert.equal(refKey(ref), "contract:1/bonus:0");
  assert.equal(getItem(data, ref)?.label, "Welcome");
  assert.equal(getItem(data, { kind: "bonus", contract: 7, index: 0 }), undefined);
  const next = removeItem(data, ref);
  assert.equal(next.contracts[1].bonuses.length, 0);
  assert.equal(data.contracts[1].bonuses.length, 1);
});

test("deleting a contract names what goes with it", () => {
  const data = createDraft(electricity());
  assert.deepEqual(dependents(data, { kind: "contract", index: 1 }), {
    price_periods: 1,
    notices: 1,
    bonuses: 1,
    advances: 1,
    bills: 0,
  });
  const next = removeItem(data, { kind: "contract", index: 1 });
  assert.equal(next.contracts.length, 1);
});

test("deleting a price period unlinks its notices", () => {
  const data = createDraft(electricity());
  const ref = { kind: "price_period" as const, contract: 1, index: 0 };
  assert.deepEqual(dependents(data, ref), { components: 1, linked_notices: 1 });
  const next = removeItem(data, ref);
  assert.equal(next.contracts[1].price_periods.length, 0);
  assert.equal(next.contracts[1].notices[0].period_id, null);
});

test("follow-up contract starts the day after the end and copies the terms", () => {
  const data = createDraft(electricity());
  const follow = followUpContract(data.contracts[0]);
  assert.equal(follow.start, "2025-02-01");
  assert.equal(follow.supplier, "Example Energy");
  assert.equal(follow.tariff, "Basic");
  assert.equal(follow.minimum_term, 12);
  assert.deepEqual(follow.notice_period, { number: 1, unit: "months" });
  assert.equal(follow.renewal, "fixed");
  assert.equal(follow.renewal_months, 12);
  assert.deepEqual(follow.price_periods, []);
  assert.deepEqual(follow.notices, []);
  assert.equal(follow.contract_id, undefined);
  assert.equal(follow.contract_key, undefined);
  assert.equal(follow.end, undefined);
  assert.equal(follow.outcome, undefined);
  assert.equal(follow.guarantee_until, undefined);
});

test("follow-up of an open-ended contract asks for its end first", () => {
  const data = createDraft(electricity());
  assert.equal(followUpNeedsEnd(data.contracts[0]), false);
  assert.equal(followUpNeedsEnd(data.contracts[1]), true);
  assert.throws(() => applyFollowUp(data, 1), /end_required/);
  const { data: next, ref } = applyFollowUp(data, 1, "2026-12-31");
  assert.equal(next.contracts[1].end, "2026-12-31");
  assert.deepEqual(ref, { kind: "contract", index: 2 });
  assert.equal(next.contracts[2].start, "2027-01-01");
  assert.equal(next.contracts[2].supplier, "Sample Power");
  assert.deepEqual(next.contracts[2].renewal_notice, { number: 1, unit: "months" });
  assert.equal(data.contracts[1].end, null);
});

test("renewal none ends at the first term end", () => {
  const contract: Contract = {
    supplier: "X",
    start: "2027-01-31",
    renewal: "none",
    minimum_term: 1,
    price_periods: [],
    notices: [],
    bonuses: [],
    advances: [],
  };
  assert.equal(lastDay(contract), "2027-02-27");
  assert.equal(followUpNeedsEnd(contract), false);
  assert.equal(followUpContract(contract).start, "2027-02-28");
});

test("copy a price period with a new valid_from", () => {
  const data = createDraft(electricity());
  const { data: next, ref } = applyCopyPeriod(data, 0, 0, "2024-08-01");
  assert.deepEqual(ref, { kind: "price_period", contract: 0, index: 1 });
  const copy = next.contracts[0].price_periods[1];
  assert.equal(copy.valid_from, "2024-08-01");
  assert.equal(copy.valid_to, null);
  assert.equal(copy.period_id, undefined);
  assert.equal(copy.components.length, 2);
  assert.deepEqual(copy.components[0], {
    kind: "unit_price",
    net: "0.25",
    basis: "per_unit",
    taxed: true,
    label: null,
  });
  // The copy is independent of the original.
  copy.components[0].net = "1";
  assert.equal(next.contracts[0].price_periods[0].components[0].net, "0.25");
});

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

test("an unchanged gross entry keeps the stored net (CFG-04)", () => {
  const stored = { kind: "unit_price", net: "0.2941176471", basis: "per_unit", taxed: true };
  const text = entryText(stored, "gross", "19");
  assert.equal(text, "0.35");
  assert.deepEqual(componentFromEntry(stored, "gross", "0,35", "19"), stored);
});

test("a changed gross entry is sent as gross with includes_tax", () => {
  const stored = { kind: "unit_price", net: "0.25", gross: "0.2975", basis: "per_unit", taxed: true };
  assert.deepEqual(componentFromEntry(stored, "gross", "0,31", "19"), {
    kind: "unit_price",
    basis: "per_unit",
    taxed: true,
    gross: "0.31",
    includes_tax: true,
  });
  assert.deepEqual(componentFromEntry(stored, "net", "0.26", "19"), {
    kind: "unit_price",
    basis: "per_unit",
    taxed: true,
    net: "0.26",
  });
  // Untaxed: the gross entry is the net.
  assert.deepEqual(componentFromEntry({ ...stored, taxed: false }, "gross", "1", "19"), {
    kind: "unit_price",
    basis: "per_unit",
    taxed: false,
    net: "1",
  });
  assert.equal(componentFromEntry(stored, "gross", "abc", "19"), null);
});

test("too many decimal places (PAR-10)", () => {
  assert.equal(tooManyDecimals("0.123456"), false);
  assert.equal(tooManyDecimals("0.1234567"), true);
  assert.equal(tooManyDecimals("0.1234560"), false);
});

test("the payload drops the displayed gross and keeps gross entries", () => {
  const data = createDraft(electricity());
  const period = data.contracts[0].price_periods[0] as PricePeriod;
  period.components[1] = { kind: "base_fee", gross: "12", includes_tax: true, basis: "per_month", taxed: true };
  const payload = toPayload(data);
  assert.deepEqual(payload.contracts[0].price_periods[0].components, [
    { kind: "unit_price", net: "0.25", basis: "per_unit", taxed: true, label: null },
    { kind: "base_fee", gross: "12", includes_tax: true, basis: "per_month", taxed: true },
  ]);
  assert.equal(payload.contracts[0].future_key, "kept");
  assert.equal(data.contracts[0].price_periods[0].components[0].gross, "0.2975");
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
