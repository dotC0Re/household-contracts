// Grouped forms and help (T-CFG-14, T-CFG-15, CFG-27, CFG-28): groups closed
// with their summaries, a group with a finding open, "Edit billing" with only
// "Billing" open, help behind info buttons; compact price-component rows with
// the same entry handed over as before for the same input.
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
const taxPeriods = [{ valid_from: "2024-01-01", rate: "19", source_ref: null }];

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

test("a new contract shows supplier, tariff, start and end open and every other field in a closed group (CFG-27)", async () => {
  const element = await form("contract", emptyItem("contract", { day: "2026-01-01" }));
  const root = shadow(element);
  const open = [...root.querySelectorAll("form > .grid input")].map((i) => i.id.replace(/^f\d+-/, ""));
  assert.deepEqual(open, ["supplier", "tariff", "start", "end"]);
  assert.deepEqual(groups(element), {
    term: { open: false, summary: "Continues open-ended" },
    guarantee: { open: false, summary: "No price guarantee" },
    billing: { open: false, summary: "Every 12 months · From the contract start" },
    outcome: { open: false, summary: "Not set" },
    reminders: { open: false, summary: "Default" },
    source: { open: false, summary: "None" },
  });
  element.remove();
});

test("a closed group's summary shows the values set in it (CFG-27)", async () => {
  const element = await form("contract", {
    ...emptyItem("contract"),
    supplier: "Example",
    start: "2026-01-01",
    minimum_term: 12,
    notice_period: { number: 1, unit: "months" },
    guarantee_type: "full",
    guarantee_until: "2026-12-31",
    billing_first_end: "2026-12-31",
    billing_months: 12,
    outcome: "keep",
    lead_days: { cancel_by: 30 },
    source_ref: "Folder A",
  });
  const until = formatDate("2026-12-31", "en");
  assert.deepEqual(groups(element), {
    term: { open: false, summary: "Continues open-ended · 12 months · 1 month notice" },
    guarantee: { open: false, summary: `${t("option.guarantee_type.full")} until ${until}` },
    billing: { open: false, summary: `Every 12 months · first period ends ${until}` },
    outcome: { open: false, summary: t("option.outcome.keep") },
    reminders: { open: false, summary: "Own lead days: 1" },
    source: { open: false, summary: "Folder A" },
  });
  element.remove();
});

test("a finding in a group opens that group only; Edit billing opens only Billing (CFG-27)", async () => {
  const findings = new Map([["lead_days", [{ code: "invalid_value", message: "Too many days." }]]]);
  const element = await form("contract", emptyItem("contract", { day: "2026-01-01" }), { findings });
  const open = Object.entries(groups(element)).filter(([, g]) => g.open).map(([id]) => id);
  assert.deepEqual(open, ["reminders"]);
  assert.equal(shadow(element).querySelector('details[data-group="reminders"]')?.classList.contains("has-problem"), true);
  element.remove();
  const billing = await form("contract", emptyItem("contract", { day: "2026-01-01" }), { openGroups: ["billing"] });
  assert.deepEqual(Object.entries(groups(billing)).filter(([, g]) => g.open).map(([id]) => id), ["billing"]);
  billing.remove();
});

test("a required field in a closed group opens it on submit", async () => {
  const element = await form("contract", { ...emptyItem("contract", { day: "2026-01-01" }), supplier: "X", renewal: "" });
  submit(shadow(element).querySelector("form"));
  await settle(element);
  assert.equal(groups(element).term.open, true);
  element.remove();
});

test("help texts are hidden behind info buttons and still referenced; the source rule stays visible (CFG-28)", async () => {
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
  const source = root.querySelector<HTMLInputElement>('input[id$="-source_ref"]') as HTMLInputElement;
  assert.equal((root.getElementById(`${source.id}-help`) as HTMLElement).hidden, false, "CFG-05 rule visible");
  assert.equal(root.querySelector(`button.info[aria-controls="${source.id}-help"]`), null);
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
  source_ref: null,
};

function rows(element: Element): HTMLDetailsElement[] {
  return [...shadow(element).querySelectorAll<HTMLDetailsElement>("details.component")];
}

test("stored components show as one line each, collapsed; a new one opens expanded (T-CFG-15)", async () => {
  const element = await form("price_period", period);
  const lines = rows(element).map((row) => text(row.querySelector(".component-line")));
  assert.deepEqual(rows(element).map((row) => row.open), [false, false, false]);
  assert.match(lines[0], /^Unit price · per unit · .*0\.2975 gross$/);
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
  assert.equal(shadow(element).querySelector<HTMLInputElement>('input[id$="components_0_-amount"]')?.value, "0.25");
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
