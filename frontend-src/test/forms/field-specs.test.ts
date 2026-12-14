import assert from "node:assert/strict";
import { test } from "node:test";

import { createDraft } from "../../src/draft/draft.ts";
import { basesFor, componentKindsFor, emptyItem, fromFormValues, toFormValues } from "../../src/forms/field-specs.ts";
import type { Advance, Contract, Notice } from "../../src/core/types.ts";
import { electricity } from "../fixtures/service.ts";

test("an unchanged form gives the entry back unchanged", () => {
  const data = createDraft(electricity());
  for (const contract of data.contracts) {
    const values = toFormValues("contract", contract);
    const { item, problems } = fromFormValues("contract", contract, values);
    assert.deepEqual(problems, []);
    const expected = { ...contract };
    // Hidden fields are cleared: renewal_notice only for indefinite, renewal_months only for fixed.
    if (contract.renewal !== "indefinite") expected.renewal_notice = null;
    if (contract.renewal !== "fixed") expected.renewal_months = null;
    if (contract.special_preset !== "window") expected.special_window = null;
    assert.deepEqual(item, expected);
  }
  const notice = data.contracts[1].notices[0];
  assert.deepEqual(fromFormValues("notice", notice, toFormValues("notice", notice)).item, notice);
});

test("form values keep IDs and unknown keys", () => {
  const data = createDraft(electricity());
  const contract = data.contracts[0];
  const values = toFormValues("contract", contract);
  values.tariff = "  Plus ";
  const { item } = fromFormValues("contract", contract, values);
  assert.equal((item as Contract).tariff, "Plus");
  assert.equal((item as Contract).contract_id, "c1");
  assert.equal((item as Contract).future_key, "kept");
  assert.equal((item as Contract).price_periods.length, 1);
});

test("decimals accept a comma and are checked for PAR-10", () => {
  const advance = emptyItem("advance", { day: "2025-01-01" }) as Advance;
  const values = toFormValues("advance", advance, ",");
  values.amount = "80,5";
  values.interval_months = "3";
  const { item, problems } = fromFormValues("advance", advance, values);
  assert.deepEqual(problems, []);
  assert.equal((item as Advance).amount, "80.5");
  assert.equal((item as Advance).interval_months, 3);
  values.amount = "1,1234567";
  assert.deepEqual(fromFormValues("advance", advance, values).problems, [{ field: "amount", code: "too_many_decimals" }]);
  values.amount = "x";
  assert.deepEqual(fromFormValues("advance", advance, values).problems, [{ field: "amount", code: "invalid_value" }]);
});

test("required fields, text limits, durations and lead days", () => {
  const contract = emptyItem("contract", { day: "2025-01-01" }) as Contract;
  const values = toFormValues("contract", contract);
  values.supplier = "x".repeat(101);
  values.notice_period = { number: "6", unit: "weeks" };
  values.lead_days = { cancel_by: "30", bill_check: "", term_end: "-1" };
  const { item, problems } = fromFormValues("contract", contract, values);
  assert.deepEqual(problems, [
    { field: "supplier", code: "text_too_long" },
    { field: "lead_days", code: "invalid_value" },
  ]);
  assert.deepEqual((item as Contract).notice_period, { number: 6, unit: "weeks" });
  assert.deepEqual((item as Contract).lead_days, { cancel_by: 30 });
  values.supplier = "";
  assert.ok(fromFormValues("contract", contract, values).problems.some((p) => p.field === "supplier" && p.code === "required"));
});

test("tri-state special cancellation and an empty select", () => {
  const notice = emptyItem("notice", { day: "2026-01-01" }) as Notice;
  const values = toFormValues("notice", notice);
  assert.equal(values.special_cancellation, "");
  values.effective = "2026-03-01";
  values.special_cancellation = "no";
  values.period_id = "";
  const { item, problems } = fromFormValues("notice", notice, values);
  assert.deepEqual(problems, []);
  assert.equal((item as Notice).special_cancellation, false);
  assert.equal((item as Notice).period_id, null);
});

test("component kinds and bases follow the category (DAT-03, DAT-09)", () => {
  assert.ok(componentKindsFor("electricity").includes("unit_price"));
  assert.ok(!componentKindsFor("internet").includes("unit_price"));
  assert.deepEqual(basesFor("unit_price"), ["per_unit"]);
  assert.deepEqual(basesFor("base_fee"), ["per_day", "per_month", "per_year"]);
});
