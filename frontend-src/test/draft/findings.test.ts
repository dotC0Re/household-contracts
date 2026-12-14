import assert from "node:assert/strict";
import { test } from "node:test";

import { findingsByField, hasFindings, locate, parsePath, placeFindings } from "../../src/draft/findings.ts";

test("parse a finding path", () => {
  assert.deepEqual(parsePath("contracts[2].price_periods[0].valid_from"), [
    { name: "contracts", index: 2 },
    { name: "price_periods", index: 0 },
    { name: "valid_from" },
  ]);
  assert.deepEqual(parsePath("contracts[0].lead_days.cancel_by"), [
    { name: "contracts", index: 0 },
    { name: "lead_days" },
    { name: "cancel_by" },
  ]);
  assert.deepEqual(parsePath("format_version"), [{ name: "format_version" }]);
});

test("locate entries and fields", () => {
  assert.deepEqual(locate("contracts[2].price_periods[0].valid_from"), {
    ref: { kind: "price_period", contract: 2, index: 0 },
    field: "valid_from",
  });
  assert.deepEqual(locate("contracts[1].start"), { ref: { kind: "contract", index: 1 }, field: "start" });
  assert.deepEqual(locate("contracts[1].notice_period.number"), {
    ref: { kind: "contract", index: 1 },
    field: "notice_period",
  });
  assert.deepEqual(locate("contracts[0].lead_days.cancel_by"), {
    ref: { kind: "contract", index: 0 },
    field: "lead_days",
  });
  assert.deepEqual(locate("tax_periods[3].rate"), { ref: { kind: "tax_period", index: 3 }, field: "rate" });
  assert.deepEqual(locate("conversion_periods[0].z_number"), {
    ref: { kind: "conversion_period", index: 0 },
    field: "z_number",
  });
  assert.deepEqual(locate("contracts[0].bonuses[1].received"), {
    ref: { kind: "bonus", contract: 0, index: 1 },
    field: "received",
  });
  assert.deepEqual(locate("contracts[0].advances[0].valid_from"), {
    ref: { kind: "advance", contract: 0, index: 0 },
    field: "valid_from",
  });
  assert.deepEqual(locate("contracts[0].notices[0]"), {
    ref: { kind: "notice", contract: 0, index: 0 },
    field: null,
  });
});

test("component amounts map to the amount field, net or gross", () => {
  for (const name of ["net", "gross"]) {
    assert.deepEqual(locate(`contracts[0].price_periods[1].components[2].${name}`), {
      ref: { kind: "price_period", contract: 0, index: 1 },
      field: "components[2].amount",
    });
  }
  assert.deepEqual(locate("contracts[0].price_periods[1].components[0].kind").field, "components[0].kind");
  assert.deepEqual(locate("contracts[0].price_periods[1].components").field, "components");
});

test("findings without an entry are general", () => {
  assert.deepEqual(locate("format_version"), { ref: null, field: "format_version" });
  assert.deepEqual(locate("price_periods"), { ref: null, field: "price_periods" });
  assert.deepEqual(locate("gas_unit"), { ref: null, field: "gas_unit" });
  assert.deepEqual(locate(""), { ref: null, field: null });
});

test("place findings by entry and field", () => {
  const findings = [
    { path: "contracts[0].start", code: "contract_overlap" },
    { path: "contracts[0].price_periods[0].valid_from", code: "period_before_contract" },
    { path: "contracts[0].price_periods[0].components[0].net", code: "too_many_decimals" },
    { path: "tax_periods[0].rate", code: "rate_out_of_range" },
    { path: "category", code: "category_mismatch" },
  ];
  const placed = placeFindings(findings);
  assert.deepEqual([...placed.byItem.keys()], ["contract:0", "contract:0/price_period:0", "tax_period:0"]);
  assert.equal(placed.general.length, 1);
  assert.equal(placed.general[0].code, "category_mismatch");
  const fields = findingsByField(placed.byItem.get("contract:0/price_period:0") ?? []);
  assert.deepEqual([...fields.keys()], ["valid_from", "components[0].amount"]);
  assert.equal(hasFindings(placed, { kind: "contract", index: 0 }), true);
  assert.equal(hasFindings(placed, { kind: "contract", index: 1 }), false);
  const childOnly = placeFindings([findings[1]]);
  assert.equal(hasFindings(childOnly, { kind: "contract", index: 0 }), false);
  assert.equal(hasFindings(childOnly, { kind: "contract", index: 0 }, true), true);
});
