// Grouped forms and help (T-CFG-14, T-CFG-15, T-CFG-22, CFG-11, CFG-27,
// CFG-28): the contract form's "Mehr" closed with its summary and opened by a
// finding, "Erstlaufzeit" as one control, help behind info buttons; compact
// price-component rows typed in ct for kWh prices.
import "../helpers/dom.ts";

import assert from "node:assert/strict";
import { test } from "node:test";

import "../../src/forms/item-form.ts";
import { componentFromEntry } from "../../src/draft/draft.ts";
import { formatDate } from "../../src/core/format.ts";
import { emptyItem } from "../../src/forms/field-specs.ts";
import { button, enter, mount, settle, shadow, submit, text } from "../helpers/dom.ts";
import { translator } from "../helpers/texts.ts";

type Form = HTMLElement & { updateComplete: Promise<unknown> };

const t = translator("en");
const taxPeriods = [{ valid_from: "2024-01-01", rate: "19" }];

async function form(kind: string, item: unknown, extra: Record<string, unknown> = {}): Promise<Form> {
  return mount<Form>("household-contracts-item-form", {
    kind,
    item,
    context: { category: "electricity", taxPeriods, decimalSign: ".", periods: [], locale: "en", currency: "EUR" },
    t,
    findings: new Map(),
    ...extra,
  });
}

function groups(element: Element): Record<string, { open: boolean; summary: string }> {
  return Object.fromEntries(
    [...shadow(element).querySelectorAll<HTMLDetailsElement>("details.group")].map((d) => [
      d.dataset.group,
      { open: d.open, summary: text(d.querySelector(".group-summary")) },
    ]),
  );
}

test("the contract form shows the letter's facts open and the rest under Mehr (CFG-11)", async () => {
  const element = await form("contract", emptyItem("contract", { day: "2026-01-01" }));
  const root = shadow(element);
  const open = [...root.querySelectorAll("form > .grid input:not([type=radio])")].map((i) => i.id.replace(/^f\d+-/, ""));
  assert.deepEqual(open, ["supplier", "tariff", "start", "minimum_term", "notice_period", "guarantee_until"]);
  assert.equal(root.querySelectorAll('input[type="radio"][name$="-term_mode"]').length, 2, "Erstlaufzeit: months or until a date");
  assert.deepEqual(groups(element), {
    more: { open: false, summary: "Continues open-ended · yearly, from the start of the contract" },
  });
  assert.equal(root.querySelector<HTMLInputElement>('input[id$="-notice_period"]')?.value, "1", "prefilled with 1 month");
  assert.equal(root.querySelector('select[id$="-outcome"]'), null, "no outcome without an end (D-168)");
  element.remove();
});

test("Erstlaufzeit writes the months or the date, never both (CFG-11)", async () => {
  const element = await form("contract", { ...emptyItem("contract"), supplier: "Example", start: "2026-01-01", minimum_term: 12 });
  const handed: Record<string, unknown>[] = [];
  element.addEventListener("hc-form-submit", (event) => handed.push((event as CustomEvent).detail.item));
  const root = shadow(element);
  const date = root.querySelector<HTMLInputElement>('input[name$="-term_mode"][value="date"]') as HTMLInputElement;
  date.checked = true;
  date.dispatchEvent(new Event("change", { bubbles: true }));
  await settle(element);
  assert.equal(root.querySelector('input[id$="-minimum_term"]'), null);
  enter(root.querySelector('input[id$="-first_term_end"]'), "2027-12-31");
  await settle(element);
  submit(root.querySelector("form"));
  await settle(element);
  assert.equal(handed[0].first_term_end, "2027-12-31");
  assert.equal(handed[0].minimum_term, null);
  element.remove();
});

test("Mehr's summary names the end and the billing; the outcome shows with an end (CFG-11, D-168)", async () => {
  const element = await form("contract", {
    ...emptyItem("contract"),
    supplier: "Example",
    start: "2026-01-01",
    end: "2026-12-31",
    renewal: "none",
    billing_first_end: "2026-12-31",
    billing_months: 6,
    outcome: "keep",
  });
  const until = formatDate("2026-12-31", "en");
  assert.deepEqual(groups(element), {
    more: { open: false, summary: `ends ${until} · ${t("option.renewal.none")} · every 6 months, first period ends ${until}` },
  });
  assert.notEqual(shadow(element).querySelector('select[id$="-outcome"]'), null);
  element.remove();
});

test("a finding or a required field under Mehr opens it", async () => {
  const findings = new Map([["renewal_notice", [{ code: "invalid_value", message: "Too long." }]]]);
  const element = await form("contract", emptyItem("contract", { day: "2026-01-01" }), { findings });
  assert.equal(groups(element).more.open, true);
  assert.equal(shadow(element).querySelector('details[data-group="more"]')?.classList.contains("has-problem"), true);
  element.remove();
  const required = await form("contract", { ...emptyItem("contract", { day: "2026-01-01" }), supplier: "X", renewal: "" });
  assert.equal(groups(required).more.open, false);
  submit(shadow(required).querySelector("form"));
  await settle(required);
  assert.equal(groups(required).more.open, true);
  required.remove();
});

test("help texts are hidden behind info buttons and still referenced; no source field (CFG-28, REM-02)", async () => {
  const element = await form("contract", emptyItem("contract", { day: "2026-01-01" }));
  const root = shadow(element);
  const start = root.querySelector<HTMLInputElement>('input[id$="-start"]') as HTMLInputElement;
  const help = root.getElementById(`${start.id}-help`) as HTMLElement;
  assert.equal(help.hidden, true);
  assert.match(start.getAttribute("aria-describedby") ?? "", new RegExp(`${start.id}-help`));
  const info = root.querySelector(`button.info[aria-controls="${start.id}-help"]`) as HTMLButtonElement;
  assert.equal(info.getAttribute("aria-label"), "Show or hide help");
  info.click();
  assert.equal(help.hidden, false);
  assert.equal(root.querySelector('input[id$="-source_ref"]'), null);
  element.remove();
});

const period = {
  period_id: "p1",
  valid_from: "2026-01-01",
  valid_to: null,
  components: [
    { kind: "unit_price", net: "0.25", gross: "0.2975", basis: "per_unit", taxed: true, label: null },
    { kind: "base_fee", net: "10", gross: "11.9", basis: "per_month", taxed: true, label: null },
    { kind: "other_fixed", net: "5", gross: "5", basis: "per_year", taxed: false, label: "Meter" },
  ],
};

function rows(element: Element): HTMLDetailsElement[] {
  return [...shadow(element).querySelectorAll<HTMLDetailsElement>("details.component")];
}

test("stored components show as one line each, collapsed; a new one opens expanded (T-CFG-15)", async () => {
  const element = await form("price_period", period);
  const lines = rows(element).map((row) => text(row.querySelector(".component-line")));
  assert.deepEqual(rows(element).map((row) => row.open), [false, false, false]);
  assert.equal(lines[0], "Unit price · per unit · 29.75 ct gross", "a kWh price in ct (CFG-34)");
  assert.match(lines[1], /^Base fee · per month · .*11\.90 gross$/);
  assert.match(lines[2], /^Meter · per year · .*5\.00 not taxed$/);
  button(shadow(element), "Add a component").click();
  await settle(element);
  assert.deepEqual(rows(element).map((row) => row.open), [false, false, false, true]);
  element.remove();
});

test("an unchanged period and a gross/net switch hand over the stored components unchanged (T-CFG-15)", async () => {
  const element = await form("price_period", period);
  const handed: { components: unknown[] }[] = [];
  element.addEventListener("hc-form-submit", (event) => handed.push((event as CustomEvent).detail.item));
  // The segmented toggle of the first row: net shows the stored net.
  const net = shadow(element).querySelector<HTMLInputElement>('input[name$="-mode"][value="net"]') as HTMLInputElement;
  net.checked = true;
  net.dispatchEvent(new Event("change", { bubbles: true }));
  await settle(element);
  assert.equal(shadow(element).querySelector<HTMLInputElement>('input[id$="components_0_-amount"]')?.value, "25", "the stored net in ct (CFG-34)");
  submit(shadow(element).querySelector("form"));
  await settle(element);
  assert.deepEqual(handed[0].components, period.components);
  element.remove();
});

test("a typed gross amount is handed over as 0.8.0 computed it (T-CFG-15)", async () => {
  const element = await form("price_period", period);
  const handed: { components: Record<string, unknown>[] }[] = [];
  element.addEventListener("hc-form-submit", (event) => handed.push((event as CustomEvent).detail.item));
  enter(shadow(element).querySelector('input[id$="components_1_-amount"]'), "12.5");
  await settle(element);
  submit(shadow(element).querySelector("form"));
  await settle(element);
  const expected = componentFromEntry(period.components[1], "gross", "12.5", "19");
  assert.deepEqual(handed[0].components[1], expected);
  assert.deepEqual(handed[0].components[0], period.components[0]);
  element.remove();
});

test("a kWh price is typed in ct and handed over in euros; at most 4 places (T-CFG-22)", async () => {
  const element = await form("price_period", period);
  const handed: { components: Record<string, unknown>[] }[] = [];
  element.addEventListener("hc-form-submit", (event) => handed.push((event as CustomEvent).detail.item));
  const amount = shadow(element).querySelector<HTMLInputElement>('input[id$="components_0_-amount"]') as HTMLInputElement;
  assert.equal(amount.value, "29.75");
  assert.match(text(shadow(element).querySelector(`label[for="${amount.id}"]`)), /ct\/kWh/);
  enter(amount, "31.12345");
  await settle(element);
  submit(shadow(element).querySelector("form"));
  await settle(element);
  assert.equal(handed.length, 0, "5 places in ct are too many");
  enter(amount, "31,1234");
  await settle(element);
  submit(shadow(element).querySelector("form"));
  await settle(element);
  assert.equal(handed[0].components[0].gross, "0.311234");
  assert.equal(handed[0].components[0].includes_tax, true);
  element.remove();
});

test("water stays in the currency per m³; a fixed amount is typed on its basis (T-CFG-22)", async () => {
  const water = {
    valid_from: "2026-01-01",
    valid_to: null,
    components: [
      { kind: "unit_price", basis: "per_unit", taxed: true, label: null, net: "4.12" },
      { kind: "base_fee", basis: "per_month", taxed: true, label: null, net: "10" },
    ],
  };
  const element = await mount<Form>("household-contracts-item-form", {
    kind: "price_period",
    item: water,
    context: { category: "water", taxPeriods, decimalSign: ",", periods: [], locale: "de", currency: "EUR" },
    t,
    findings: new Map(),
  });
  const handed: { components: Record<string, unknown>[] }[] = [];
  element.addEventListener("hc-form-submit", (event) => handed.push((event as CustomEvent).detail.item));
  const amount = (i: number) => shadow(element).querySelector<HTMLInputElement>(`input[id$="components_${i}_-amount"]`) as HTMLInputElement;
  assert.equal(amount(0).value, "4,9028", "€/m³ gross, not ct");
  assert.doesNotMatch(text(shadow(element).querySelector(`label[for="${amount(0).id}"]`)), /ct/);
  enter(amount(1), "12,40");
  await settle(element);
  submit(shadow(element).querySelector("form"));
  await settle(element);
  assert.deepEqual(handed[0].components[0], water.components[0], "unchanged");
  assert.deepEqual(handed[0].components[1], { kind: "base_fee", basis: "per_month", taxed: true, label: null, gross: "12.4", includes_tax: true });
  element.remove();
});

test("a stored contract with both a minimum term and a first term end keeps both on an unchanged save (D-203)", async () => {
  const stored = { ...emptyItem("contract"), supplier: "Example", start: "2026-01-01", minimum_term: 12, first_term_end: "2026-12-31" };
  const element = await form("contract", stored);
  const handed: Record<string, unknown>[] = [];
  element.addEventListener("hc-form-submit", (event) => handed.push((event as CustomEvent).detail.item));
  const root = shadow(element);
  assert.notEqual(root.querySelector('input[id$="-minimum_term"]'), null);
  assert.notEqual(root.querySelector('input[id$="-first_term_end"]'), null);
  submit(root.querySelector("form"));
  await settle(element);
  assert.equal(handed[0].minimum_term, 12);
  assert.equal(handed[0].first_term_end, "2026-12-31");
  element.remove();
});
