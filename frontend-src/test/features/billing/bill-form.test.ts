// The bill form as an element (T-ARC-10, CFG-21): required fields, own
// problems at their fields, and the entry it hands to the service page.
import "../../helpers/dom.ts";

import assert from "node:assert/strict";
import { test } from "node:test";

import "../../../src/features/billing/bill-form.ts";
import { enter, mount, settle, shadow, submit, text } from "../../helpers/dom.ts";
import { FakeHass } from "../../helpers/fake-hass.ts";

type Form = HTMLElement & { updateComplete: Promise<unknown> };

async function form(): Promise<Form> {
  return mount<Form>("household-contracts-bill-form", {
    hass: new FakeHass(),
    serviceId: "s1",
    item: { period_end: "", total: "" },
    context: { category: "electricity" },
    t: (key: string) => key,
    decimalSign: ",",
    today: "2026-12-14",
  });
}

function field(element: Element, name: string): HTMLInputElement {
  const input = shadow(element).querySelector<HTMLInputElement>(`input[id$="-${name}"]`);
  if (!input) throw new Error(`no field ${name}`);
  return input;
}

test("an empty bill shows its required fields at submit and is not handed over (CFG-21)", async () => {
  const element = await form();
  let submitted = false;
  element.addEventListener("hc-form-submit", () => (submitted = true));
  assert.equal(field(element, "total").getAttribute("aria-invalid"), "false", "no problem before submit");
  submit(shadow(element).querySelector("form"));
  await settle(element);
  assert.equal(submitted, false);
  for (const name of ["period_end", "total"]) {
    const input = field(element, name);
    assert.equal(input.getAttribute("aria-invalid"), "true", name);
    assert.equal(input.getAttribute("aria-describedby"), `${input.id}-msg ${input.id}-help`, name);
    assert.equal(text(shadow(element).getElementById(`${input.id}-msg`)), "problem.required", name);
  }
});

test("a bill typed with a decimal comma is handed over with canonical amounts (CFG-21)", async () => {
  const element = await form();
  const handed: Record<string, unknown>[] = [];
  element.addEventListener("hc-form-submit", (event) => handed.push((event as CustomEvent).detail.item));
  enter(field(element, "period_end"), "2026-11-30");
  enter(field(element, "total"), "1234,5");
  enter(field(element, "balance"), "12,30");
  await settle(element);
  submit(shadow(element).querySelector("form"));
  await settle(element);
  assert.equal(handed.length, 0, "a balance needs its direction");
  assert.equal(text(shadow(element).getElementById(`${field(element, "balance").id}-msg`)), "billing.problem.direction_required");
  enter(shadow(element).querySelector(`select[id$="-direction"]`), "back_payment", "change");
  await settle(element);
  submit(shadow(element).querySelector("form"));
  await settle(element);
  assert.equal(handed.length, 1);
  assert.equal(handed[0].period_end, "2026-11-30");
  assert.equal(handed[0].total, "1234.5");
  assert.equal(handed[0].balance, "-12.3");
});
