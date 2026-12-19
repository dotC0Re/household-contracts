import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

import {
  ADVANCE_INTERVALS,
  CATEGORIES,
  COMPONENT_KINDS,
  DEADLINE_KINDS,
  DURATION_UNITS,
  FIXED_BASES,
  GUARANTEE_TYPES,
  NOTICE_KINDS,
  OUTCOMES,
  PRESETS,
  RENEWALS,
} from "../src/core/domain.ts";
import { FORMS, TERM_MODES } from "../src/forms/field-specs.ts";
import { HELP_FIELDS } from "../src/forms/item-form.ts";
import { COMMAND_ERRORS } from "../src/core/api.ts";
import { BILL_COMPARE_STATUSES, BILL_ERRORS } from "../src/features/billing/billing.ts";
import { GROUPS } from "../src/features/costs/costs.ts";
import { TABS } from "../src/panel.ts";
import { SRC, sourceFiles } from "./helpers/sources.ts";

const root = join(import.meta.dirname, "..");
const translations = join(root, "../custom_components/household_contracts/translations");

function flatten(tree: Record<string, unknown>, prefix = ""): Map<string, string> {
  const result = new Map<string, string>();
  for (const [key, value] of Object.entries(tree)) {
    if (value !== null && typeof value === "object") {
      for (const [k, v] of flatten(value as Record<string, unknown>, `${prefix}${key}.`)) result.set(k, v);
    } else {
      result.set(`${prefix}${key}`, String(value));
    }
  }
  return result;
}

function panelTexts(language: string): Map<string, string> {
  const data = JSON.parse(readFileSync(join(translations, `${language}.json`), "utf8"));
  return flatten(data.config_panel ?? {});
}

const en = panelTexts("en");
const de = panelTexts("de");

test("English and German have the same panel keys (CFG-13)", () => {
  assert.deepEqual([...de.keys()].sort(), [...en.keys()].sort());
  for (const [key, value] of [...en, ...de]) {
    assert.notEqual(value.trim(), "", key);
    assert.equal(value, value.trim(), key);
  }
});

test("placeholders are the same in both languages", () => {
  const names = (text: string) => [...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();
  for (const [key, value] of en) assert.deepEqual(names(de.get(key) ?? ""), names(value), key);
});

test("every text key the sources use exists", () => {
  const used = new Set<string>();
  for (const { source } of sourceFiles()) {
    for (const match of source.matchAll(/\bt\(\s*"([a-z_.]+)"/g)) used.add(match[1]);
  }
  assert.ok(used.size > 100);
  const missing = [...used].filter((key) => !en.has(key));
  assert.deepEqual(missing, []);
});

/** The keys the sources build from a prefix and a value list. */
function generatedKeys(): string[] {
  const keys: string[] = [];
  const family = (prefix: string, values: readonly (string | number)[]) =>
    values.forEach((value) => keys.push(`${prefix}.${value}`));
  family("category", CATEGORIES);
  family("deadline_kind", DEADLINE_KINDS);
  family("deadline_state", ["open", "completed", "skipped"]);
  family("outcome", OUTCOMES);
  family("option.renewal", RENEWALS);
  family("option.guarantee_type", GUARANTEE_TYPES);
  family("option.special_preset", PRESETS);
  family("option.outcome", OUTCOMES);
  family("option.kind", NOTICE_KINDS);
  family("option.interval_months", ADVANCE_INTERVALS);
  family("option.component_kind", COMPONENT_KINDS);
  family("option.basis", [...FIXED_BASES, "per_unit"]);
  family("unit", DURATION_UNITS);
  family("unit_one", DURATION_UNITS);
  family("problem", ["required", "invalid_value", "too_many_decimals", "text_too_long"]);
  family("delete.with", ["price_periods", "notices", "bonuses", "advances", "bills", "components", "linked_notices"]);
  // Command errors in the user's language (U-28).
  family("error", [...COMMAND_ERRORS, "other"]);
  // Cost overview (CFG-14 to CFG-16).
  family("tab", TABS);
  family("costs.group", GROUPS);
  family("costs.kind", ["actual", "mixed", "projected"]);
  family("costs.column", ["fixed", "consumption_costs", "bonuses", "total"]);
  family("costs.missing", ["contract", "price", "meter", "months", "projection", "other"]);
  family("costs.missing_one", ["contract", "price", "meter", "months"]);
  family("costs.months", ["incomplete"]);
  family("costs.months_one", ["incomplete"]);
  family("costs.error", ["heading", "unreadable", "meter_unreadable", "calculation_failed", "other"]);
  family("billing.status", BILL_COMPARE_STATUSES);
  // Billing (CFG-20 to CFG-22, CFG-24).
  family("billing.balance.warning_line", ["shortfall", "surplus"]);
  family("per", FIXED_BASES);
  family("billing.projection", ["previous_year", "average", "fixed_only", "unavailable"]);
  family("billing.direction", ["refund", "back_payment", "further_payment", "repayment"]);
  family("billing.row", ["consumption", "total", "costs_at_billed_consumption", "credits", "advances", "balance"]);
  family("billing.mark", ["unmatched", "no_range", "no_price", "no_price_one", "no_meter", "no_meter_one", "incomplete", "balance_derived", "scale_refused"]);
  family("billing.error", [...BILL_ERRORS, "other"]);
  family("billing.field", [
    "period_end",
    "billed_from",
    "billed_to",
    "issued",
    "consumption",
    "total",
    "total_feed_in",
    "credits",
    "advances",
    "advances_feed_in",
    "new_advance",
    "new_advance_from",
  ]);
  family("billing.help", [
    "period_end",
    "billed_to",
    "consumption",
    "total",
    "credits",
    "advances",
    "balance",
    "balance_feed_in",
    "new_advance_from",
  ]);
  family("billing.compare", ["range_billed", "range_period"]);
  family("billing.problem", ["direction_required"]);
  const kinds = Object.keys(FORMS);
  family("kind", kinds);
  family("dialog.add", kinds);
  family("dialog.edit", kinds);
  for (const fields of Object.values(FORMS)) {
    for (const field of fields) keys.push(`field.${field.label ?? field.name}`);
  }
  // Task forms and the service page (CFG-35 to CFG-39).
  family("task", ["price_change", "bill", "advance", "new_contract", "cancelled", "bonus_received"]);
  family("task.kind", NOTICE_KINDS);
  family("option.term_mode", TERM_MODES);
  family("overview.warning", ["shortfall", "surplus"]);
  family("service.head", ["rename", "meter", "delete"]);
  family("help", [...HELP_FIELDS]);
  return keys;
}

test("texts of the generated keys exist", () => {
  const keys = generatedKeys();
  const missing = keys.filter((key) => !en.has(key));
  assert.deepEqual(missing, []);
});

test("the source scans read src/ recursively (ARC-15)", () => {
  const all = (readdirSync(SRC, { recursive: true }) as string[]).filter((f) => f.endsWith(".ts"));
  assert.equal(sourceFiles().length, all.length);
  assert.ok(sourceFiles().some(({ file }) => file === "panel.ts"));
});

test("no panel key is unused; no key of a removed feature is left (T-CFG-24)", () => {
  const used = new Set(generatedKeys());
  for (const { source } of sourceFiles()) {
    for (const match of source.matchAll(/"([a-z_][a-z0-9_.]*)"/g)) used.add(match[1]);
  }
  // `counted()` reads `<key>_one` beside `<key>` (CFG-13).
  const unused = [...en.keys()].filter((key) => !used.has(key) && !used.has(key.replace(/_one(?=\.|$)/, "")));
  assert.deepEqual(unused, []);
  const removed = /^(offer|timeline|draft_bar|reminders?|lead_days)\b|^(dialog\.(preview|draft_hint)|overview\.intro|deadlines\.|field\.source_ref)/;
  assert.deepEqual([...en.keys()].filter((key) => removed.test(key)), []);
});

test("German texts say du, never Sie (CFG-40)", () => {
  const formal = /\b(Sie|Ihnen|Ihr|Ihre|Ihren|Ihrem|Ihrer|Ihres)\b/;
  assert.deepEqual([...de].filter(([, text]) => formal.test(text)).map(([key]) => key), []);
});
