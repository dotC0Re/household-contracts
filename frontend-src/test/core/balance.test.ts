import assert from "node:assert/strict";
import { test } from "node:test";

import { readBalance } from "../../src/core/balance.ts";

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
