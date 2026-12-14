import assert from "node:assert/strict";
import { test } from "node:test";

import { createDraft } from "../../../src/draft/draft.ts";
import { buildTimeline } from "../../../src/features/service/timeline.ts";
import { electricity } from "../../fixtures/service.ts";

test("timeline bars, gaps and marks", () => {
  const data = createDraft(electricity());
  const timeline = buildTimeline(
    data,
    [{ key: "electricity_2.price_guarantee_end", kind: "price_guarantee_end", date: "2026-02-28", contract_id: "c2", state: "completed" }],
    "2026-12-14",
  );
  assert.equal(timeline.from, "2024-02-01");
  // The open-ended contract runs to today + 12 months.
  assert.equal(timeline.to, "2027-12-14");
  assert.equal(timeline.bars.length, 2);
  assert.equal(timeline.bars[0].left, 0);
  assert.equal(timeline.bars[1].openEnded, true);
  assert.equal(timeline.bars[1].end, "2027-12-14");
  assert.ok(Math.abs(timeline.bars[1].left + timeline.bars[1].width - 100) < 0.05);
  assert.equal(timeline.gaps.length, 1);
  assert.equal(timeline.gaps[0].first, "2025-02-01");
  assert.equal(timeline.gaps[0].last, "2025-02-28");
  const kinds = timeline.marks.map((m) => [m.kind, m.contract]);
  assert.deepEqual(kinds, [
    ["guarantee", 1],
    ["price_guarantee_end", 1],
  ]);
  assert.deepEqual(
    timeline.ticks.map((t) => t.label),
    ["2025", "2026", "2027"],
  );
  assert.ok(timeline.today !== null && timeline.today > 70 && timeline.today < 80);
});

test("timeline of a service without contracts", () => {
  const data = createDraft({ ...electricity(), contracts: [] });
  const timeline = buildTimeline(data, [], "2026-12-14");
  assert.equal(timeline.bars.length, 0);
  assert.equal(timeline.from, "2026-12-14");
});
