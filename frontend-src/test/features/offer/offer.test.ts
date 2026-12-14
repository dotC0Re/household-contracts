/** T-CFG-08: the offer comparison (CFG-17 to CFG-19, SEC-10). Synthetic data only. */

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

import { createDraft, toPayload } from "../../../src/draft/draft.ts";
import { currentIndex } from "../../../src/draft/contract-rules.ts";
import {
  applyOffer,
  basisKey,
  canCompare,
  type OfferComparison,
  offerMarks,
  defaultEnd,
  emptyOfferForm,
  latestStart,
  OFFER_BONUSES_MAX,
  offerFieldOf,
  offerFindings,
  offerInput,
  offerNeedsEnd,
  readOfferComparison,
  savingChart,
  savingTone,
  serviceUnit,
  switchLines,
  termAfterBonuses,
  offerStatus,
} from "../../../src/features/offer/offer.ts";
import type { Contract } from "../../../src/core/types.ts";
import { electricity } from "../../fixtures/service.ts";
import { sourceFiles } from "../../helpers/sources.ts";

/** A synthetic IFC-20 response: 12 months term, horizon 36, a bonus in month 1. */
function response(overrides: Record<string, unknown> = {}): Record<string, unknown> {
  let cumulative = 0;
  const months = Array.from({ length: 36 }, (_, index) => {
    const bonuses = index === 0 ? [{ label: "Welcome", amount: 60 }] : [];
    const current = 100;
    const offer = 110;
    cumulative += current - offer + (index === 0 ? 60 : 0);
    return {
      month: index + 1,
      first: `2027-${String((index % 12) + 1).padStart(2, "0")}-01`,
      last: `2027-${String((index % 12) + 1).padStart(2, "0")}-28`,
      current,
      offer,
      bonuses,
      cumulative,
    };
  });
  return {
    valid: true,
    service_id: "00000000-0000-4000-8000-000000000001",
    today: "2026-12-14",
    currency: "EUR",
    unit: "kWh",
    start: "2027-03-01",
    first_year: { first: "2027-03-01", last: "2028-02-29" },
    term_months: 12,
    horizon_months: 36,
    basis: { source: "average", consumption: 2500, basis_days: { previous_year: 353, average: 12 }, scale: null },
    current: {
      contract_key: "electricity_2",
      supplier: "Sample Power",
      tariff: "Green",
      fixed: 150,
      consumption_costs: 1050,
      total: 1200,
      assumed_prices: true,
      assumed_days: 200,
      days_without_price: 0,
      guarantee_until: "2027-02-28",
      days_beyond_guarantee: 366,
    },
    offer: {
      fixed: 180,
      consumption_costs: 1140,
      total: 1320,
      bonuses: [{ label: "Welcome", amount: 60, expected: "2027-03-01" }],
      guarantee_until: null,
      days_beyond_guarantee: 366,
      days_without_price: 0,
    },
    saving_per_year: -120,
    bonuses_in_term: 60,
    saving_over_term: -60,
    break_even: null,
    advantage_ends: { month: 7, last: "2027-09-30" },
    complete: true,
    months,
    switch: {
      current_end: "2027-02-28",
      last_cancel_day: "2027-01-31",
      earliest_start: "2027-03-01",
      gap_days: 0,
      overlap_days: 0,
      special_cancellation: null,
      offer_first_end: "2028-02-29",
      offer_first_cancel_by: "2028-01-31",
    },
    contract: {
      supplier: "Example Offer",
      tariff: "Eco",
      start: "2027-03-01",
      minimum_term: 12,
      renewal: "indefinite",
      notice_period: { number: 1, unit: "months" },
      renewal_notice: { number: 1, unit: "months" },
      guarantee_type: null,
      guarantee_until: null,
      price_periods: [
        {
          valid_from: "2027-03-01",
          components: [{ kind: "unit_price", basis: "per_unit", taxed: true, gross: "0.38", includes_tax: true }],
        },
      ],
      bonuses: [{ label: "Welcome", amount: "60", expected: "2027-03-01" }],
    },
    ...overrides,
  };
}

function comparison(overrides: Record<string, unknown> = {}): OfferComparison {
  const result = readOfferComparison(response(overrides));
  assert.equal(result.valid, true);
  return result as OfferComparison;
}

test("offers can be compared for the categories of DAT-17 only", () => {
  for (const category of ["electricity", "gas", "heat", "internet", "mobile", "insurance", "other"]) {
    assert.equal(canCompare(category), true, category);
  }
  assert.equal(canCompare("water"), false);
  assert.equal(canCompare("electricity_feed_in"), false);
  assert.equal(canCompare(undefined), false);
  assert.equal(serviceUnit("gas", "m³"), "m³");
  assert.equal(serviceUnit("electricity"), "kWh");
  assert.equal(serviceUnit("internet"), null);
});

test("the empty form has gross prices and the default notice of DAT-17", () => {
  const form = emptyOfferForm("electricity");
  assert.deepEqual(form.components.map((c) => [c.kind, c.basis, c.mode, c.taxed]), [
    ["unit_price", "per_unit", "gross", true],
    ["base_fee", "per_month", "gross", true],
  ]);
  assert.equal(form.renewal, "indefinite");
  assert.deepEqual(form.notice_period, { number: "1", unit: "months" });
  assert.deepEqual(emptyOfferForm("insurance").components.map((c) => c.kind), ["base_fee"]);
});

test("the form becomes the offer of IFC-20, gross entries with includes_tax", () => {
  const form = emptyOfferForm("electricity");
  form.supplier = " Example Offer ";
  form.components[0].text = "0,38";
  form.components[1].text = "12.5";
  form.components[1].mode = "net";
  form.components.push({ kind: "other_fixed", basis: "per_year", taxed: false, label: "Fee", mode: "gross", text: "10" });
  form.minimum_term = "24";
  form.guarantee_type = "full";
  form.guarantee_months = "12";
  form.bonuses = [{ label: "Welcome", amount: "60", after_months: "0" }];
  form.consumption = "2500,5";
  const { offer, consumption, problems } = offerInput(form, "electricity");
  assert.deepEqual(problems, []);
  assert.equal(consumption, 2500.5);
  assert.deepEqual(offer, {
    supplier: "Example Offer",
    components: [
      { kind: "unit_price", basis: "per_unit", taxed: true, gross: "0.38", includes_tax: true },
      { kind: "base_fee", basis: "per_month", taxed: true, net: "12.5" },
      // Untaxed: the amount is the net, whatever the mode (CFG-04).
      { kind: "other_fixed", basis: "per_year", taxed: false, label: "Fee", net: "10" },
    ],
    minimum_term: 24,
    notice_period: { number: 1, unit: "months" },
    renewal: "indefinite",
    renewal_notice: { number: 1, unit: "months" },
    guarantee_type: "full",
    guarantee_months: 12,
    bonuses: [{ label: "Welcome", amount: "60", after_months: 0 }],
  });
  // Empty optional fields are left out; renewal_months only with `fixed`.
  form.tariff = "";
  form.start = "2027-03-01";
  form.renewal = "fixed";
  form.renewal_months = "12";
  form.consumption = "";
  const fixed = offerInput(form, "electricity");
  assert.equal("tariff" in fixed.offer, false);
  assert.equal(fixed.offer.start, "2027-03-01");
  assert.equal(fixed.offer.renewal_months, 12);
  assert.equal("renewal_notice" in fixed.offer, false);
  assert.equal(fixed.consumption, null);
});

test("the form's own problems, by field", () => {
  const form = emptyOfferForm("internet");
  form.components[0].text = "1.1234567";
  form.minimum_term = "61";
  form.guarantee_months = "-1";
  form.bonuses = [{ label: "", amount: "0", after_months: "" }];
  form.consumption = "0";
  form.supplier = "x".repeat(101);
  const fields = offerInput(form, "internet").problems.map((p) => `${p.field}:${p.code}`);
  assert.deepEqual(fields.sort(), [
    "bonuses[0].after_months:required",
    "bonuses[0].amount:invalid_value",
    "bonuses[0].label:required",
    "components[0].amount:too_many_decimals",
    "consumption:invalid_value",
    "guarantee_months:invalid_value",
    "minimum_term:invalid_value",
    "supplier:text_too_long",
  ]);
  const empty = emptyOfferForm("internet");
  empty.components = [];
  empty.bonuses = Array.from({ length: OFFER_BONUSES_MAX + 1 }, () => ({ label: "B", amount: "1", after_months: "0" }));
  assert.deepEqual(
    offerInput(empty, "internet").problems.map((p) => `${p.field}:${p.code}`),
    ["supplier:required", "components:required", "bonuses:invalid_value"],
  );
  // A unit price is not a component of a category without unit prices.
  const wrong = emptyOfferForm("electricity");
  wrong.supplier = "S";
  wrong.components[0].text = "0.3";
  wrong.components[1].text = "10";
  assert.ok(offerInput(wrong, "insurance").problems.some((p) => p.field === "components[0]"));
});

test("findings of IFC-20 are placed at their form fields", () => {
  assert.equal(offerFieldOf("offer.components[1].gross"), "components[1].amount");
  assert.equal(offerFieldOf("offer.components[1].net"), "components[1].amount");
  assert.equal(offerFieldOf("offer.components[0].basis"), "components[0]");
  assert.equal(offerFieldOf("offer.bonuses[0].after_months"), "bonuses[0].after_months");
  assert.equal(offerFieldOf("offer.notice_period.number"), "notice_period");
  assert.equal(offerFieldOf("offer.start"), "start");
  assert.equal(offerFieldOf("consumption"), "consumption");
  assert.equal(offerFieldOf("offer"), null);
  assert.equal(offerFieldOf(""), null);
  const placed = offerFindings([
    { path: "offer.components[1].gross", code: "no_tax_period", message: "No tax rate" },
    { path: "offer", code: "x" },
  ]);
  assert.equal(placed.get("components[1].amount")?.[0].code, "no_tax_period");
  assert.equal(placed.get(null)?.length, 1);
});

test("an invalid offer gives its findings", () => {
  const result = readOfferComparison({ valid: false, findings: [{ path: "offer.supplier", code: "required", message: "m" }] });
  assert.equal(result.valid, false);
  assert.equal(result.valid === false && result.findings[0].path, "offer.supplier");
});

test("the response is read in one place, missing values are null", () => {
  const view = comparison();
  assert.equal(view.start, "2027-03-01");
  assert.equal(view.current?.total, 1200);
  assert.equal(view.current?.contractKey, "electricity_2");
  assert.equal(view.offer.consumptionCosts, 1140);
  assert.equal(view.savingPerYear, -120);
  assert.equal(view.breakEven, null);
  assert.deepEqual(view.advantageEnds, { month: 7, last: "2027-09-30" });
  assert.equal(view.months.length, 36);
  assert.equal(view.months[0].bonuses, 60);
  assert.equal(view.basis.basisDays, 12);
  assert.equal(comparison({ basis: { source: "average", basis_days: 7 } }).basis.basisDays, 7);
  // Costs over the term T = 12 from the months; the offer's after its bonuses.
  assert.equal(view.current?.termTotal, 1200);
  assert.equal(view.offer.termTotal, 1320);
  assert.deepEqual(termAfterBonuses(view), { current: 1200, offer: 1260 });
  assert.equal(view.switchDates.lastCancelDay, "2027-01-31");
  // First-year figures nested in `first_year`, a break-even as a bare number.
  const nested = comparison({
    current: null,
    offer: { first_year: { fixed: 1, consumption_costs: 2, total: 3 } },
    break_even: 4,
    saving_per_year: null,
  });
  assert.equal(nested.offer.total, 3);
  assert.equal(nested.current, null);
  assert.deepEqual(nested.breakEven, { month: 4, last: null });
  assert.equal(nested.savingPerYear, null);
  // No months: no term sums, never zero.
  const fixedOnly = comparison({
    basis: { source: "fixed_only", consumption: null, basis_days: { previous_year: 0, average: 0 }, scale: null },
    offer: { fixed: 120, consumption_costs: null, total: 120, term_total: 240 },
    switch: { gap_days: null, overlap_days: null, cancelled: true },
  });
  assert.equal(fixedOnly.offer.consumptionCosts, null);
  assert.equal(fixedOnly.offer.termTotal, 240);
  assert.equal(fixedOnly.switchDates.gapDays, 0);
  assert.equal(fixedOnly.switchDates.cancelled, true);
  const bare = comparison({ months: [] });
  assert.equal(bare.offer.termTotal, null);
});

test("marks: assumed prices, guarantees, incomplete, missing current contract", () => {
  const keys = (view: OfferComparison, category = "electricity") => offerMarks(view, category).map((m) => m.key);
  assert.deepEqual(keys(comparison()), [
    "offer.mark.assumed_prices",
    "offer.mark.beyond_guarantee_current",
    "offer.mark.no_guarantee_offer",
  ]);
  const marks = offerMarks(comparison(), "electricity");
  assert.equal(marks[1].date, "2027-02-28");
  assert.equal(marks[1].count, 366);
  // Days beyond a guarantee only for categories with unit prices.
  assert.deepEqual(keys(comparison(), "internet"), ["offer.mark.assumed_prices"]);
  const incomplete = comparison({
    complete: false,
    basis: { source: "unavailable", consumption: null, basis_days: null, scale: null },
    current: null,
    offer: { total: 10, days_without_price: 3, days_beyond_guarantee: 0 },
  });
  assert.deepEqual(keys(incomplete), ["offer.mark.no_current", "offer.mark.no_price_offer", "offer.mark.no_consumption"]);
  assert.deepEqual(keys(comparison({ complete: false, current: null, offer: {} }), "insurance"), [
    "offer.mark.no_current",
    "offer.mark.incomplete",
  ]);
});

test("the basis line", () => {
  assert.equal(basisKey(comparison(), "electricity"), "offer.basis.average");
  const fixed = comparison({ basis: { source: "fixed_only" } });
  assert.equal(basisKey(fixed, "internet"), "offer.basis.fixed_only");
  assert.equal(basisKey(fixed, "heat"), "offer.basis.fixed_only_unit");
  assert.equal(basisKey(comparison({ basis: { source: "something_new" } }), "gas"), "offer.basis.unavailable");
});

test("switch dates of DLN-10 in the order of CFG-17", () => {
  const lines = switchLines(comparison());
  assert.deepEqual(lines.map((l) => l.key), [
    "offer.switch.last_cancel_day",
    "offer.switch.current_end",
    "offer.switch.earliest_start",
    "offer.switch.start",
    "offer.switch.offer_first_cancel_by",
    "offer.switch.offer_first_end",
  ]);
  const later = switchLines(
    comparison({
      start: "2027-04-01",
      switch: {
        current_end: "2027-02-28",
        last_cancel_day: null,
        earliest_start: "2027-03-01",
        gap_days: 31,
        overlap_days: 0,
        special_cancellation: { key: "special_cancel_by:x", date: "2027-01-15" },
        offer_first_end: null,
        offer_first_cancel_by: null,
      },
    }),
  );
  assert.deepEqual(later.map((l) => [l.key, l.date ?? l.count ?? null]), [
    ["offer.switch.already_ends", null],
    ["offer.switch.current_end", "2027-02-28"],
    ["offer.switch.earliest_start", "2027-03-01"],
    ["offer.switch.start", "2027-04-01"],
    ["offer.switch.gap", 31],
    ["offer.switch.special_cancellation", "2027-01-15"],
    ["offer.switch.offer_no_term", null],
  ]);
  const none = switchLines(comparison({ current: null, switch: { earliest_start: "2026-12-15" } }));
  assert.equal(none[0].key, "offer.switch.no_current");
});

test("saving tone: plus is money for the household", () => {
  assert.equal(savingTone(12), "better");
  assert.equal(savingTone(-0.01), "worse");
  assert.equal(savingTone(0.001), "even");
  assert.equal(savingTone(null), "none");
});

test("chart of the cumulative saving: zero line, points, bonus months, labels", () => {
  const view = comparison();
  const chart = savingChart(view, 720, 240);
  assert.equal(chart.points.length, 36);
  assert.ok(chart.ticks.some((tick) => tick.value === 0 && tick.y === chart.zero));
  // The cumulative saving starts at +50 and falls by 10 a month to −300.
  const first = chart.points[0];
  const last = chart.points[35];
  assert.ok(first && last && first.y < chart.zero && last.y > chart.zero);
  assert.ok(chart.ticks[0].value <= -300 && chart.ticks.at(-1)!.value >= 50);
  for (const point of chart.points) {
    assert.ok(point && point.y >= chart.top - 0.1 && point.y <= chart.top + chart.plotHeight + 0.1);
  }
  assert.deepEqual(chart.bonuses.map((b) => b.month), [1]);
  assert.deepEqual(chart.labels.map((l) => l.month), [1, 6, 12, 18, 24, 30, 36]);
  assert.equal(chart.breakEven, null);
  const missing = savingChart(comparison({ months: [{ month: 1, cumulative: null }, { month: 2, cumulative: 5 }], break_even: 2 }));
  assert.equal(missing.points[0], null);
  assert.equal(missing.breakEven?.month, 2);
});

test("take as follow-up contract: the current contract's end first, then the offer (CFG-18)", () => {
  const draft = createDraft(electricity());
  const before = JSON.stringify(draft);
  const view = comparison();
  const contract = { ...(view.contract as Contract), contract_id: "x", contract_key: "y" };
  assert.equal(currentIndex(draft, "electricity_2"), 1);
  assert.equal(offerNeedsEnd(draft, "electricity_2"), true);
  assert.equal(offerNeedsEnd(draft, "electricity_1"), false);
  assert.equal(offerNeedsEnd(draft, null), false);
  assert.equal(defaultEnd(view.start), "2027-02-28");
  const { data, ref } = applyOffer(draft, contract, "electricity_2", defaultEnd(view.start));
  assert.equal(JSON.stringify(draft), before);
  assert.deepEqual(ref, { kind: "contract", index: 2 });
  assert.equal(data.contracts[1].end, "2027-02-28");
  // Only `end` is set, not `outcome`.
  assert.equal(data.contracts[1].outcome, null);
  const added = data.contracts[2];
  assert.equal(added.supplier, "Example Offer");
  assert.equal("contract_id" in added || "contract_key" in added, false);
  assert.deepEqual(added.notices, []);
  assert.deepEqual(added.advances, []);
  assert.deepEqual(added.price_periods[0].components[0], {
    kind: "unit_price",
    basis: "per_unit",
    taxed: true,
    gross: "0.38",
    includes_tax: true,
  });
  // Without a current contract the offer is only added.
  const alone = applyOffer(draft, contract, null);
  assert.equal(alone.data.contracts.length, 3);
  assert.equal(alone.data.contracts[1].end, null);
  assert.equal(latestStart("2026-12-14"), "2031-12-14");
});

test("SEC-10: no browser storage, no requests besides the panel commands", () => {
  const types = new Set<string>();
  for (const { file, source } of sourceFiles()) {
    assert.doesNotMatch(source, /localStorage|sessionStorage|indexedDB|document\.cookie|\bcaches\b/, file);
    assert.doesNotMatch(source, /\bfetch\(|XMLHttpRequest|new WebSocket|sendBeacon|EventSource|import\(/, file);
    if (!file.endsWith("api.ts")) assert.doesNotMatch(source, /callWS|subscribeMessage/, file);
    for (const match of source.matchAll(/type: `\$\{DOMAIN\}\/(\w+)`/g)) types.add(match[1]);
  }
  assert.deepEqual([...types].sort(), ["compare_bill", "compare_offer", "costs", "overview", "save", "service", "subscribe", "validate"]);
});

/**
 * Contract test against the backend's real IFC-20 answer, dumped from
 * `tests/test_offer.py::test_power_with_meter_and_stored_future_period`
 * (synthetic household; today 2027-06-15).
 */
test("the backend's real IFC-20 answer is read as the panel shows it", () => {
  const example = JSON.parse(readFileSync(join(import.meta.dirname, "../../fixtures/ifc20-example.json"), "utf8"));
  const view = readOfferComparison(example.result);
  assert.equal(view.valid, true);
  const result = view as OfferComparison;
  assert.equal(result.start, "2027-08-01");
  assert.deepEqual(result.firstYear, { first: "2027-08-01", last: "2028-07-31" });
  assert.equal(result.unit, "kWh");
  assert.equal(result.currency, "CHF");
  assert.deepEqual(result.basis, { source: "previous_year", consumption: 3660, basisDays: 0, scale: null });
  assert.equal(result.current?.total, 1413.125);
  assert.equal(result.current?.termTotal, 1413.125);
  assert.equal(result.offer.consumptionCosts, 1306.62);
  assert.equal(result.savingPerYear, -36.295);
  assert.equal(result.savingOverTerm, 13.705);
  assert.deepEqual(termAfterBonuses(result), { current: 1413.125, offer: 1449.42 - 50 });
  assert.deepEqual(result.breakEven, { month: 1, last: "2027-08-31" });
  assert.equal(result.advantageEnds, null);
  assert.equal(result.months.length, 36);
  assert.deepEqual(
    [result.months[0].bonuses, result.months[0].cumulative, result.months[1].cumulative],
    [50, 31.555, 13.705],
  );
  assert.deepEqual(offerMarks(result, "electricity").map((m) => [m.key, m.count, m.date ?? null]), [
    ["offer.mark.no_guarantee_current", 1096, null],
    ["offer.mark.beyond_guarantee_offer", 730, "2028-07-31"],
  ]);
  assert.equal(basisKey(result, "electricity"), "offer.basis.previous_year");
  assert.deepEqual(switchLines(result).map((l) => [l.key, l.date ?? l.count ?? null]), [
    ["offer.switch.last_cancel_day", "2027-06-30"],
    ["offer.switch.current_end", "2027-07-31"],
    ["offer.switch.earliest_start", "2027-07-16"],
    ["offer.switch.start", "2027-08-01"],
    ["offer.switch.offer_first_cancel_by", "2028-06-30"],
    ["offer.switch.offer_first_end", "2028-07-31"],
  ]);
  const chart = savingChart(result);
  assert.equal(chart.points.filter(Boolean).length, 36);
  assert.deepEqual(chart.bonuses.map((b) => b.month), [1]);
  assert.equal(chart.breakEven?.month, 1);

  // CFG-18: the real contract goes into the draft and is sent as a gross entry.
  const draft = createDraft(electricity());
  const { data, ref } = applyOffer(draft, result.contract as Contract, null);
  const payload = toPayload(data).contracts[ref.index];
  assert.deepEqual(payload.price_periods[0].components[0], {
    kind: "unit_price",
    basis: "per_unit",
    taxed: true,
    label: null,
    gross: "0.357",
    includes_tax: true,
  });
  assert.equal(payload.bonuses[0].expected, "2027-08-01");

  // The invalid answer: its finding lands at the start field.
  const invalid = readOfferComparison(example.invalid_result);
  assert.equal(invalid.valid, false);
  assert.equal(offerFindings(invalid.valid ? [] : invalid.findings).get("start")?.[0].code, "offer_start_out_of_range");

  // The panel's request for the same offer has the keys of the backend's request.
  const form = emptyOfferForm("electricity");
  Object.assign(form, { supplier: "Synthetic Offer Power", tariff: "Synthetic Green", start: "2027-08-01" });
  form.components[0].text = "0.357";
  form.components[1].text = "11.90";
  Object.assign(form, { minimum_term: "12", guarantee_type: "full", guarantee_months: "12" });
  form.bonuses = [{ label: "Synthetic welcome", amount: "50", after_months: "0" }];
  const { offer, problems } = offerInput(form, "electricity");
  assert.deepEqual(problems, []);
  for (const key of Object.keys(example.request.offer)) assert.ok(key in offer, key);
  const sent = offer.components as Record<string, unknown>[];
  example.request.offer.components.forEach((component: Record<string, unknown>, index: number) => {
    assert.equal(Number(sent[index].gross), Number(component.gross));
    assert.equal(sent[index].includes_tax, true);
  });
});

test("the status line of the offer comparison: computing, findings, incomplete, outdated (CFG-17)", () => {
  const base = { pending: false, inputProblems: 0, ownProblems: 0, findings: 0, shown: false, current: true };
  assert.equal(offerStatus({ ...base, pending: true, inputProblems: 2 }), "computing");
  assert.equal(offerStatus({ ...base, inputProblems: 1, ownProblems: 1 }), "findings");
  assert.equal(offerStatus({ ...base, inputProblems: 1 }), "incomplete_form");
  assert.equal(offerStatus({ ...base, findings: 1, shown: true, current: false }), "findings");
  assert.equal(offerStatus({ ...base, shown: true, current: false }), "outdated");
  assert.equal(offerStatus({ ...base, shown: true }), null);
  assert.equal(offerStatus(base), null);
});
