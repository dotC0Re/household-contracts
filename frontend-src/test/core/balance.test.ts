import assert from "node:assert/strict";
import { test } from "node:test";

import { balanceText, readBalance } from "../../src/core/balance.ts";

test("the balance of IFC-14 with range, threshold, drift and warning", () => {
  const view = readBalance({
    balance: -90,
    period_start: "2026-03-01",
    period_end: "2027-02-28",
    advances: 1200,
    projection: "previous_year",
    assumed_prices: true,
    balance_low: -240,
    balance_high: 60,
    consumption_drift: 25,
    warning: "shortfall",
    warning_threshold: 120,
  });
  assert.deepEqual(view, {
    balance: -90,
    low: -240,
    high: 60,
    advances: 1200,
    threshold: 120,
    drift: 25,
    warning: "shortfall",
    projection: "previous_year",
    assumedPrices: true,
    periodStart: "2026-03-01",
    periodEnd: "2027-02-28",
  });
  // Without a range, warning or threshold (hub option off): null, never zero.
  const plain = readBalance({ balance: 10, balance_low: null, balance_high: null, warning: null, warning_threshold: null });
  assert.equal(plain?.low, null);
  assert.equal(plain?.warning, null);
  assert.equal(plain?.threshold, null);
  assert.equal(readBalance({ balance: 1, warning: "other" })?.warning, null);
  assert.equal(readBalance(null), null);
  assert.equal(readBalance({ balance: null }), null);
});

test("a balance is shown one way everywhere: amount without sign and its direction (CFG-33, U-39)", () => {
  const t = (key: string, values?: Record<string, unknown>) =>
    key === "billing.balance.directed" ? `${values?.amount} (${values?.direction})` : key;
  assert.equal(balanceText(-90, "electricity", t, "EUR", "en"), "€90.00 (billing.direction.back_payment)");
  assert.equal(balanceText("45.5", "gas", t, "EUR", "en"), "€45.50 (billing.direction.refund)");
  assert.equal(balanceText(30, "electricity_feed_in", t, "EUR", "en"), "€30.00 (billing.direction.further_payment)");
  assert.equal(balanceText(0, "gas", t, "EUR", "en"), "€0.00", "zero has no direction");
  assert.equal(balanceText(null, "gas", t, "EUR", "en"), "–");
});
