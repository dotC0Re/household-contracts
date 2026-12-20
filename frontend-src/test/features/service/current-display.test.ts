// Findings of the browser check T-CFG-25 on the service page: "Grundkosten"
// with credits apart (F-103), euro amounts with 2 places (CFG-34), deadline
// rows with "kind · relative time" (CFG-35) and disclosures with a chevron and
// `aria-expanded` (CFG-27). Synthetic amounts only (SEC-05).

import "../../helpers/dom.ts";

import assert from "node:assert/strict";
import { test } from "node:test";

import "../../../src/features/service/service-page.ts";
import { fixedPerMonth } from "../../../src/features/service/price-lines.ts";
import { electricity, serviceAnswer } from "../../fixtures/service.ts";
import { button, enter, menuItem, mount, settle, shadow, submit, text, viewport } from "../../helpers/dom.ts";
import { FakeHass } from "../../helpers/fake-hass.ts";
import { translator } from "../../helpers/texts.ts";
import type { Component, Deadline, PricePeriod, ServiceData } from "../../../src/core/types.ts";

type Page = HTMLElement & { serviceId: string };

/** Today's period of the current contract with fixed components: costs 20.27 €, credits 28.57 € per month gross. */
const FIXED: Component[] = [
  { kind: "unit_price", net: "0.3", basis: "per_unit", taxed: true, label: null },
  { kind: "base_fee", net: "10", basis: "per_month", taxed: true, label: null },
  // 84.37 net at 19 % is 100.4003 gross per year: shown as 100.40 (CFG-34).
  { kind: "metering", net: "84.37", basis: "per_year", taxed: true, label: null },
  { kind: "grid_reduction", gross: "-300", includes_tax: true, basis: "per_year", taxed: true, label: null },
  { kind: "other_fixed", net: "-3", basis: "per_month", taxed: true, label: "Meter refund" },
];

function withFixed(components: Component[] = FIXED): ServiceData {
  const data = { ...electricity(), service_id: "s1" };
  data.contracts[1].price_periods[0].components = structuredClone(components);
  return data;
}

function hassWith(data: ServiceData, deadlines: Deadline[] = [], overview: unknown[] = []): FakeHass {
  return new FakeHass()
    .answer("overview", { services: overview })
    .answer("service", () => ({ ...serviceAnswer(data), deadlines }))
    .answer("validate", { valid: true, findings: [] });
}

async function germanPage(hass: FakeHass): Promise<Page> {
  return mount<Page>("household-contracts-service", { ws: hass, serviceId: "s1", t: translator("de"), locale: "de" });
}

function period(components: Component[]): PricePeriod {
  return { valid_from: "2026-01-01", valid_to: null, components };
}

test("fixed components per month: positive ones as costs, negative ones apart as credits without sign (F-103)", () => {
  assert.deepEqual(fixedPerMonth(period([FIXED[0]]), "19"), null, "no fixed components");
  const plain = fixedPerMonth(period(FIXED.slice(0, 2)), "19");
  assert.deepEqual(plain, { costs: 11.9, credits: null }, "no credits without negative components");
  const split = fixedPerMonth(period(FIXED), "19");
  assert.ok(split && split.costs !== null && split.credits !== null);
  assert.equal(split.costs.toFixed(2), "20.27");
  assert.equal(split.credits.toFixed(2), "28.57");
  const onlyCredits = fixedPerMonth(period([FIXED[3]]), "19");
  assert.deepEqual(onlyCredits, { costs: null, credits: 25 });
  assert.equal(fixedPerMonth(period([FIXED[2]]), null), null, "a gross amount unknown without a rate");
});

test("the price line shows Grundkosten and Gutschriften without sign; the detail has 2 places (F-103, CFG-34)", async () => {
  const element = await germanPage(hassWith(withFixed()));
  const root = shadow(element);
  const line = text(root.querySelector(".current .line2"));
  assert.match(line, /^35,70 ct\/kWh · Grundkosten 20,27 €\/Monat · Gutschriften 28,57 €\/Monat · Abschlag 80,00 €\/Monat$/);
  assert.equal(line.includes("−"), false, "no minus sign on the line");
  const detail = [...root.querySelectorAll(".price-detail li")].map((li) => text(li));
  assert.deepEqual(detail, [
    "Arbeitspreis 35,70 ct/kWh",
    "Grundpreis 11,90 €/Monat",
    "Messstellenentgelt 100,40 €/Jahr",
    "Netzentgeltreduzierung -300,00 €/Jahr",
    "Meter refund -3,57 €/Monat",
  ]);
});

test("without negative fixed components the price line has no Gutschriften (F-103)", async () => {
  const element = await germanPage(hassWith(withFixed(FIXED.slice(0, 3))));
  const line = text(shadow(element).querySelector(".current .line2"));
  assert.match(line, /Grundkosten 20,27 €\/Monat/);
  assert.equal(line.includes("Gutschriften"), false);
});

test("Preisänderung prefills fixed amounts with 2 places and keeps the stored ones when untouched (CFG-34, CFG-37)", async () => {
  const data = withFixed();
  const hass = hassWith(data).answer("save", { saved: true, valid: true, findings: [], revision: "r2" });
  const element = await germanPage(hass);
  const root = shadow(element);
  button(root.querySelector(".current") as Element, "Preisänderung").click();
  await settle(element as never);
  const form = root.querySelector("household-contracts-price-change") as Element;
  await settle(form as never);
  const values = [...shadow(form).querySelectorAll<HTMLInputElement>('.rows input[id*="-row"]')].map((input) => input.value);
  assert.deepEqual(values, ["35,7", "11,90", "100,40", "-300,00", "-3,57"]);
  assert.match(text(shadow(form)), /bisher 100,40 €\/Jahr/);
  assert.equal(text(shadow(form)).includes("100,4003"), false);
  const kind = shadow(form).querySelector<HTMLInputElement>('input[type="radio"]:checked');
  assert.equal(kind, null, "untouched rounded amounts preselect no kind (D-161)");
  enter(shadow(form).querySelector('input[id$="-effective"]'), "2027-02-01");
  (shadow(form).querySelector('input[type="radio"][value="increase"]') as HTMLInputElement).click();
  await settle(form as never);
  submit(shadow(form).querySelector("form"));
  await settle(element as never);
  const saved = (hass.calls("save")[0] as { data: ServiceData }).data;
  const periods = saved.contracts[1].price_periods;
  assert.equal(periods.length, 2);
  assert.deepEqual(
    periods[1].components,
    FIXED.map((component) => ({ ...component })),
    "the untouched amounts keep the stored components, not the rounded gross",
  );
});

test("deadline rows separate the kind and the relative time with · on desktop rows and phone cards (CFG-35)", async () => {
  const deadlines: Deadline[] = [
    { key: "k1", kind: "price_guarantee_end", date: "2027-03-31", remind_on: "2027-03-01", state: "open", contract_key: "electricity_2" },
  ];
  for (const width of [1400, 375]) {
    viewport(width);
    const element = await germanPage(hassWith(withFixed(), deadlines));
    const row = shadow(element).querySelector(".next-list li") as Element;
    assert.equal(text(row.querySelector(".what")), "Preisgarantie endet · in 107 Tagen", `width ${width}`);
    assert.equal(row.querySelector(".what .sep")?.getAttribute("aria-hidden"), "true");
    element.remove();
  }
  viewport(1280);
});

test("every disclosure has a chevron and states aria-expanded, also after a toggle (CFG-27)", async () => {
  const data = withFixed();
  const balance = {
    balance: -120,
    balance_low: -180,
    balance_high: -60,
    warning: "shortfall",
    projection: "previous_year",
    period_start: "2026-03-01",
    period_end: "2027-02-28",
    advances: 880,
  };
  const element = await mount<Page>("household-contracts-service", {
    ws: hassWith(data, [], [{ service_id: "s1", balance }]),
    serviceId: "s1",
  });
  const root = shadow(element);
  const all = [...root.querySelectorAll("details")];
  const names = all.map((d) => d.className || d.id || d.parentElement?.className);
  for (const expected of ["price-detail", "entries", "contract-row", "advanced", "card history", "card balance"]) {
    assert.ok(names.includes(expected), `${expected} is a disclosure`);
  }
  for (const details of all) {
    const summary = details.querySelector(":scope > summary") as Element;
    assert.equal(summary.getAttribute("aria-expanded"), details.open ? "true" : "false", String(details.className));
    assert.equal(summary.querySelector(":scope > .chevron") !== null, true, `chevron in ${details.className || details.id}`);
  }
  const detail = root.querySelector<HTMLDetailsElement>(".price-detail") as HTMLDetailsElement;
  detail.open = true;
  detail.dispatchEvent(new Event("toggle"));
  assert.equal(detail.querySelector("summary")?.getAttribute("aria-expanded"), "true");
  detail.open = false;
  detail.dispatchEvent(new Event("toggle"));
  assert.equal(detail.querySelector("summary")?.getAttribute("aria-expanded"), "false");
  // The groups and component rows of a form too.
  menuItem(root, "action.edit_contract", "common.actions: Sample Power").click();
  await settle(element as never);
  const form = root.querySelector("household-contracts-item-form") as Element;
  await settle(form as never);
  const inForm = [...shadow(form).querySelectorAll("details")];
  assert.ok(inForm.length > 0);
  for (const details of inForm) {
    const summary = details.querySelector(":scope > summary") as Element;
    assert.equal(summary.getAttribute("aria-expanded"), details.open ? "true" : "false");
    assert.equal(summary.querySelector(":scope > .chevron") !== null, true);
  }
});
