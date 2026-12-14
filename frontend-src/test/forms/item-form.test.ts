// The item form as an element (T-ARC-10, CFG-11, CFG-12): required fields at
// submit, findings at their field, and the entry it hands over.
import "../helpers/dom.ts";

import assert from "node:assert/strict";
import { test } from "node:test";

import "../../src/forms/item-form.ts";
import { enter, mount, settle, shadow, submit, text } from "../helpers/dom.ts";

type Form = HTMLElement & { updateComplete: Promise<unknown> };

function context() {
  return { category: "electricity", taxPeriods: [], decimalSign: ",", periods: [], locale: "de" };
}

async function form(kind: string, item: Record<string, unknown>, findings = new Map()): Promise<Form> {
  return mount<Form>("household-contracts-item-form", { kind, item, context: context(), t: (key: string) => key, findings });
}

test("an empty contract shows its required fields at submit and is not handed over (CFG-11)", async () => {
  const element = await form("contract", { supplier: "", start: "", renewal: "indefinite", price_periods: [], notices: [], bonuses: [], advances: [] });
  let handed = false;
  element.addEventListener("hc-form-submit", () => (handed = true));
  submit(shadow(element).querySelector("form"));
  await settle(element);
  assert.equal(handed, false);
  for (const name of ["supplier", "start"]) {
    const input = shadow(element).querySelector<HTMLInputElement>(`input[id$="-${name}"]`);
    assert.equal(input?.getAttribute("aria-invalid"), "true", name);
    assert.equal(text(shadow(element).getElementById(`${input?.id}-msg`)), "problem.required", name);
  }
});

test("a tax period typed with a decimal comma is handed over canonical; a finding shows at its field (CFG-12)", async () => {
  const findings = new Map([["rate", [{ code: "invalid_value", message: "The rate is too high." }]]]);
  const element = await form("tax_period", { valid_from: "", rate: "", source_ref: null }, findings);
  const rate = shadow(element).querySelector<HTMLInputElement>('input[id$="-rate"]');
  assert.equal(rate?.getAttribute("aria-invalid"), "true");
  assert.equal(text(shadow(element).getElementById(`${rate?.id}-msg`)), "The rate is too high.");
  const handed: Record<string, unknown>[] = [];
  element.addEventListener("hc-form-submit", (event) => handed.push((event as CustomEvent).detail.item));
  enter(shadow(element).querySelector('input[id$="-valid_from"]'), "2026-01-01");
  enter(rate, "19,0");
  await settle(element);
  submit(shadow(element).querySelector("form"));
  await settle(element);
  assert.equal(handed.length, 1);
  assert.equal(handed[0].valid_from, "2026-01-01");
  assert.equal(handed[0].rate, "19");
});
