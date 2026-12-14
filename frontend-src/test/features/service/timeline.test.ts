import assert from "node:assert/strict";
import { test } from "node:test";

import { addDays, addMonths, daysBetween, isIsoDate, localToday } from "../../../src/core/dates.ts";
import { createDraft } from "../../../src/draft/draft.ts";
import { formatDate, formatDecimal, formatMoney, makeTranslator, needsTranslations } from "../../../src/core/format.ts";
import { buildTimeline } from "../../../src/features/service/timeline.ts";
import { electricity } from "../../fixtures/service.ts";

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

test("texts fall back to the key and reload on a language switch", () => {
  const t = makeTranslator((key, values) =>
    key === "component.household_contracts.config_panel.title" ? `Contracts ${values?.n ?? ""}`.trim() : "",
  );
  assert.equal(t("title"), "Contracts");
  assert.equal(t("title", { n: 2 }), "Contracts 2");
  assert.equal(t("missing.key"), "missing.key");
  assert.equal(makeTranslator(null)("title"), "title");
  assert.equal(needsTranslations(null, "en"), true);
  assert.equal(needsTranslations("en", "en"), false);
  assert.equal(needsTranslations("en", "de"), true);
  assert.equal(needsTranslations("en", undefined), false);
});

test("dates and amounts in the user's language", () => {
  assert.equal(formatDate("2026-12-14", "de"), "14.12.2026");
  assert.equal(formatDate(null, "de"), "–");
  assert.equal(formatMoney(12.5, "EUR", "de").replace(/\s/g, " "), "12,50 €");
  assert.equal(formatMoney(null, "EUR", "en"), "–");
  assert.equal(formatDecimal("1234.5678", "de"), "1.234,5678");
  assert.equal(formatDecimal("-0.25", "en"), "−0.25");
});
