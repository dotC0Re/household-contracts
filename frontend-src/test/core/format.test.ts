// The shared formatting helpers (U-11).
import assert from "node:assert/strict";
import { test } from "node:test";
import { contractLabel, decimalSign, formatAxisMoney } from "../../src/core/format.ts";

test("one decimal sign, axis amount and contract label for every view (U-11)", () => {
  assert.equal(decimalSign("en"), ".");
  assert.equal(decimalSign("de"), ",");
  assert.equal(formatAxisMoney(200, "EUR", "en"), "€200");
  assert.equal(formatAxisMoney(200, "EUR", "de").replace(/\s/g, " "), "200 €");
  assert.equal(formatAxisMoney(1200, "EUR", "en"), "€1,200");
  assert.equal(contractLabel("Green Power", "Basic"), "Green Power Basic");
  assert.equal(contractLabel("Green Power", null), "Green Power");
  assert.equal(contractLabel("", ""), "–");
});
