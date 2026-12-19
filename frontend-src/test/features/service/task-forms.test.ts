// The task forms on the service page (T-CFG-20): each saves one whole-service
// candidate with one IFC-17 call; the price change preselects its kind (D-161).

import "../../helpers/dom.ts";

import assert from "node:assert/strict";
import { test } from "node:test";

import "../../../src/features/service/service-page.ts";
import { electricity, serviceAnswer } from "../../fixtures/service.ts";
import { button, enter, menuItem, mount, settle, shadow, submit, text } from "../../helpers/dom.ts";
import { FakeHass } from "../../helpers/fake-hass.ts";
import type { Deadline, ServiceData } from "../../../src/core/types.ts";

type Page = HTMLElement & { serviceId: string };

function hassWith(data: ServiceData = electricity(), deadlines: Deadline[] = []): FakeHass {
  return new FakeHass()
    .answer("overview", { services: [] })
    .answer("service", () => ({ ...serviceAnswer(data), deadlines }))
    .answer("validate", { valid: true, findings: [] })
    .answer("save", { saved: true, valid: true, findings: [], revision: "r2" });
}

async function open(hass: FakeHass, label: string, scope: Element | ShadowRoot | null = null): Promise<{ element: Page; form: Element }> {
  const element = await mount<Page>("household-contracts-service", { ws: hass, serviceId: "s1" });
  const root = shadow(element);
  button(scope ?? (root.querySelector(".current") as Element), label).click();
  await settle(element as never);
  const form = root.querySelector(".page > :last-child") as Element;
  await settle(form as never);
  return { element, form };
}

function input(form: Element, name: string): HTMLInputElement {
  const found = shadow(form).querySelector<HTMLInputElement>(`input[id$="-${name}"]`);
  if (!found) throw new Error(`no input ${name}`);
  return found;
}

async function save(element: Element, form: Element, hass: FakeHass): Promise<ServiceData> {
  submit(shadow(form).querySelector("form"));
  await settle(element as never);
  assert.equal(hass.calls("save").length, 1, "one IFC-17 call");
  return (hass.calls("save")[0] as { data: ServiceData }).data;
}

test("Preisänderung: amounts as on the letter, the kind preselected, period and linked notice in one save (T-CFG-20, D-161)", async () => {
  const hass = hassWith();
  const { element, form } = await open(hass, "task.price_change");
  assert.equal(form.tagName.toLowerCase(), "household-contracts-price-change");
  const row = input(form, "row0");
  assert.equal(row.value, "35.7", "prefilled with today's amount in ct (CFG-34)");
  assert.equal(row.getAttribute("inputmode"), "decimal");
  assert.match(text(shadow(form)), /task\.previous/);
  assert.equal(input(form, "received").value, "2026-12-14", "the letter is from today");
  enter(input(form, "effective"), "2027-02-01");
  enter(row, "39.9");
  await settle(form as never);
  const checked = shadow(form).querySelector<HTMLInputElement>('input[type="radio"]:checked');
  assert.equal(checked?.value, "increase", "D-161");
  const data = await save(element, form, hass);
  const contract = data.contracts[1];
  const period = contract.price_periods.at(-1);
  assert.equal(period?.valid_from, "2027-02-01");
  assert.deepEqual(period?.components, [{ kind: "unit_price", basis: "per_unit", taxed: true, label: null, gross: "0.399", includes_tax: true }]);
  assert.ok(period?.period_id, "the new period has its ID");
  assert.equal(contract.notices.at(-1)?.period_id, period?.period_id, "the notice links to it");
  assert.equal(contract.notices.at(-1)?.kind, "increase");
  assert.equal(shadow(element).querySelector("household-contracts-price-change"), null, "the form closed");
});

test("the kind stays the user's once chosen (D-161)", async () => {
  const hass = hassWith();
  const { form } = await open(hass, "task.price_change");
  shadow(form).querySelector<HTMLInputElement>('input[type="radio"][value="terms"]')?.click();
  enter(input(form, "row0"), "39.9");
  await settle(form as never);
  assert.equal(shadow(form).querySelector<HTMLInputElement>('input[type="radio"]:checked')?.value, "terms");
});

test("Neuer Vertrag: predecessor ended as switched, the new contract with its period and advance (T-CFG-20, D-168)", async () => {
  const hass = hassWith();
  const { element, form } = await open(hass, "task.new_contract");
  enter(input(form, "predecessor_end"), "2027-01-31");
  await settle(form as never);
  assert.equal(input(form, "start").value, "2027-02-01", "the start follows the predecessor's end");
  enter(input(form, "supplier"), "Other Power");
  enter(input(form, "row0"), "31.5");
  enter(input(form, "advance_amount"), "70");
  const data = await save(element, form, hass);
  assert.equal(data.contracts.length, 3);
  assert.equal(data.contracts[1].end, "2027-01-31");
  assert.equal(data.contracts[1].outcome, "switched");
  const added = data.contracts.find((c) => c.supplier === "Other Power");
  assert.equal(added?.start, "2027-02-01");
  assert.equal(added?.price_periods[0].components[0].gross, "0.315");
  assert.deepEqual(added?.advances, [{ valid_from: "2027-02-01", amount: "70", interval_months: 1, in_arrears: false }]);
});

test("Abschlag ändern: amount and the next due day, one new entry (T-CFG-20)", async () => {
  const hass = hassWith();
  const { element, form } = await open(hass, "task.advance");
  assert.equal(input(form, "from").value, "2026-12-15");
  submit(shadow(form).querySelector("form"));
  await settle(form as never);
  assert.equal(hass.calls("save").length, 0, "the amount is required");
  enter(input(form, "amount"), "95,5");
  const data = await save(element, form, hass);
  assert.deepEqual(data.contracts[1].advances.at(-1), { valid_from: "2026-12-15", amount: "95.5", interval_months: 1, in_arrears: false });
});

test("Rechnung: the new advance is visible and taken over by default (T-CFG-20, CFG-22)", async () => {
  const hass = hassWith();
  const { element, form } = await open(hass, "task.bill");
  assert.equal(form.tagName.toLowerCase(), "household-contracts-bill-form");
  enter(input(form, "period_end"), "2026-02-28");
  enter(input(form, "total"), "900");
  enter(input(form, "new_advance"), "90");
  enter(input(form, "new_advance_from"), "2027-03-01");
  await settle(form as never);
  const take = input(form, "take");
  assert.equal(take.checked, true, "checked by default");
  const data = await save(element, form, hass);
  assert.equal(data.contracts[1].bills?.length, 1);
  assert.deepEqual(data.contracts[1].advances.at(-1), { valid_from: "2027-03-15", amount: "90", interval_months: 1, in_arrears: false });
});

test("Gekündigt … and Bonus erhalten are date questions that save at once (T-CFG-20)", async () => {
  const deadlines: Deadline[] = [
    { key: "k1", kind: "cancel_by", date: "2026-12-20", remind_on: "2026-12-01", state: "open", contract_key: "electricity_2" },
    { key: "k2", kind: "bonus_check", date: "2025-09-01", remind_on: "2025-09-01", state: "open", overdue: true, contract_key: "electricity_2" },
  ];
  let hass = hassWith(electricity(), deadlines);
  let element = await mount<Page>("household-contracts-service", { ws: hass, serviceId: "s1" });
  let root = shadow(element);
  menuItem(root, "task.cancelled").click();
  await settle(element as never);
  let dialog = root.querySelector("household-contracts-date-dialog") as Element;
  await settle(dialog as never);
  enter(shadow(dialog).querySelector('input[type="date"]'), "2027-01-31");
  let data = await save(element, dialog, hass);
  assert.equal(data.contracts[1].end, "2027-01-31");
  assert.equal(data.contracts[1].outcome, "cancelled");

  hass = hassWith(electricity(), deadlines);
  element = await mount<Page>("household-contracts-service", { ws: hass, serviceId: "s1" });
  root = shadow(element);
  button(root.querySelector('.next-list li[data-kind="bonus_check"]') as Element, "task.bonus_received").click();
  await settle(element as never);
  dialog = root.querySelector("household-contracts-date-dialog") as Element;
  await settle(dialog as never);
  assert.equal(shadow(dialog).querySelector<HTMLInputElement>('input[type="date"]')?.value, "2026-12-14", "today");
  data = await save(element, dialog, hass);
  assert.equal(data.contracts[1].bonuses[0].received, "2026-12-14");
});

test("below PAR-27 one sticky Erfassen menu holds the four tasks (CFG-39)", async () => {
  const { viewport } = await import("../../helpers/dom.ts");
  viewport(375);
  try {
    const hass = hassWith();
    const element = await mount<Page>("household-contracts-service", { ws: hass, serviceId: "s1" });
    const root = shadow(element);
    assert.equal(root.querySelector(".current .tasks"), null, "no task buttons in the block");
    const capture = root.querySelector(".capture household-contracts-menu") as Element & { items: { label: string }[] };
    assert.deepEqual(
      capture.items.map((item) => item.label),
      ["task.price_change", "task.bill", "task.advance", "task.new_contract"],
    );
    assert.equal(text(shadow(capture).querySelector("button.trigger")), "task.capture");
    assert.equal(root.querySelector("table"), null, "no table on the phone");
  } finally {
    viewport(1024, 768);
  }
});
