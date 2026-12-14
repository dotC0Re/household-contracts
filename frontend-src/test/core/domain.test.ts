import assert from "node:assert/strict";
import { test } from "node:test";

import { basesFor, componentKindsFor } from "../../src/core/domain.ts";

test("component kinds and bases follow the category (DAT-03, DAT-09)", () => {
  assert.ok(componentKindsFor("electricity").includes("unit_price"));
  assert.ok(!componentKindsFor("internet").includes("unit_price"));
  assert.deepEqual(basesFor("unit_price"), ["per_unit"]);
  assert.deepEqual(basesFor("base_fee"), ["per_day", "per_month", "per_year"]);
});
