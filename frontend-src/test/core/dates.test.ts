import assert from "node:assert/strict";
import { test } from "node:test";

import { addDays, addMonths, daysBetween, isIsoDate, localToday } from "../../src/core/dates.ts";

test("date arithmetic follows CAL-06", () => {
  assert.equal(addDays("2024-02-28", 1), "2024-02-29");
  assert.equal(addDays("2025-01-01", -1), "2024-12-31");
  assert.equal(addMonths("2027-01-31", 1), "2027-02-28");
  assert.equal(addMonths("2024-01-31", 1), "2024-02-29");
  assert.equal(addMonths("2025-03-15", -3), "2024-12-15");
  assert.equal(daysBetween("2024-01-01", "2025-01-01"), 366);
  assert.equal(isIsoDate("2025-02-29"), false);
  assert.equal(isIsoDate("2024-02-29"), true);
  assert.equal(localToday(new Date(2026, 11, 14, 23, 59)), "2026-12-14");
});
