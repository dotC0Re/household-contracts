// The shared formatting helpers (U-11).
import assert from "node:assert/strict";
import { test } from "node:test";
import { contractLabel, decimalSign, formatAxisMoney } from "../../src/core/format.ts";
import { formatDate, formatDecimal, formatMoney } from "../../src/core/format.ts";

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

test("dates and amounts in the user's language", () => {
  assert.equal(formatDate("2026-12-14", "de"), "14.12.2026");
  assert.equal(formatDate(null, "de"), "–");
  assert.equal(formatMoney(12.5, "EUR", "de").replace(/\s/g, " "), "12,50 €");
  assert.equal(formatMoney(null, "EUR", "en"), "–");
  assert.equal(formatDecimal("1234.5678", "de"), "1.234,5678");
  assert.equal(formatDecimal("-0.25", "en"), "−0.25");
});
