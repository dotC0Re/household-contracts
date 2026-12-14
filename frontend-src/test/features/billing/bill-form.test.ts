// The bill form as an element (T-ARC-10, CFG-21): required fields, own
// problems at their fields, and the entry it hands to the service page.
import "../../helpers/dom.ts";

import assert from "node:assert/strict";
import { mock, test } from "node:test";

import "../../../src/features/billing/bill-form.ts";
import { enter, mount, settle, shadow, submit, text } from "../../helpers/dom.ts";
import { commandError, FakeHass } from "../../helpers/fake-hass.ts";
import { VALIDATE_DELAY_MS } from "../../../src/draft/latest-request.ts";

type Form = HTMLElement & { updateComplete: Promise<unknown> };

async function form(hass = new FakeHass(), contractId: string | null = null): Promise<Form> {
  return mount<Form>("household-contracts-bill-form", {
    ws: hass,
    contractId,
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
  const backPayment = shadow(element).querySelector<HTMLInputElement>('input[name$="-direction"][value="back_payment"]') as HTMLInputElement;
  backPayment.checked = true;
  backPayment.dispatchEvent(new Event("change", { bubbles: true }));
  await settle(element);
  submit(shadow(element).querySelector("form"));
  await settle(element);
  assert.equal(handed.length, 1);
  assert.equal(handed[0].period_end, "2026-11-30");
  assert.equal(handed[0].total, "1234.5");
  assert.equal(handed[0].balance, "-12.3");
});

test("after a failed comparison the same bill is sent again after the next change (F-77)", async () => {
  mock.timers.enable({ apis: ["setTimeout"] });
  try {
    const hass = new FakeHass().fail("compare_bill", commandError("not_loaded"));
    const element = await form(hass, "c1");
    enter(field(element, "period_end"), "2026-11-30");
    enter(field(element, "total"), "900");
    await settle(element);
    mock.timers.tick(VALIDATE_DELAY_MS);
    await settle(element);
    assert.equal(hass.calls("compare_bill").length, 1);
    hass.answer("compare_bill", { valid: false, findings: [] });
    enter(field(element, "total"), "901");
    enter(field(element, "total"), "900");
    await settle(element);
    mock.timers.tick(VALIDATE_DELAY_MS);
    await settle(element);
    assert.equal(hass.calls("compare_bill").length, 2, "the failed input is sent again");
    enter(field(element, "total"), "900,0");
    await settle(element);
    mock.timers.tick(VALIDATE_DELAY_MS);
    await settle(element);
    assert.equal(hass.calls("compare_bill").length, 2, "an answered input is not sent again");
  } finally {
    mock.timers.reset();
  }
});

