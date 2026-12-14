// Dropping typed input (T-CFG-13, CFG-25, CFG-32): an unchanged form closes
// at once on Escape, the close button and Cancel; a changed form asks first;
// "keep editing" returns to the form with its input; the leave guard counts
// a changed open form as unsaved.
import "../helpers/dom.ts";

import assert from "node:assert/strict";
import { test } from "node:test";

import "../../src/forms/item-form.ts";
import "../../src/features/billing/bill-form.ts";
import "../../src/features/service/service-page.ts";
import { electricity, serviceAnswer } from "../fixtures/service.ts";
import { button, enter, mount, settle, shadow, text } from "../helpers/dom.ts";
import { FakeHass } from "../helpers/fake-hass.ts";

type Form = HTMLElement & { updateComplete: Promise<unknown>; dirty: boolean };

const contract = { supplier: "Example", start: "2026-01-01", renewal: "indefinite", price_periods: [], notices: [], bonuses: [], advances: [] };

async function itemForm(): Promise<{ element: Form; cancels: () => number }> {
  const element = await mount<Form>("household-contracts-item-form", {
    kind: "contract",
    item: contract,
    context: { category: "electricity", taxPeriods: [], decimalSign: ",", periods: [], locale: "de" },
    t: (key: string) => key,
    heading: "dialog.edit.contract",
  });
  let cancelled = 0;
  element.addEventListener("hc-form-cancel", () => (cancelled += 1));
  return { element, cancels: () => cancelled };
}

/** The form's own dialog shell, and the question dialog when one is asked. */
function shells(element: Element): Element[] {
  return [...shadow(element).querySelectorAll("household-contracts-dialog")];
}

function escape(dialogElement: Element): void {
  shadow(dialogElement).querySelector("dialog")?.dispatchEvent(new Event("cancel", { cancelable: true }));
}

function closeButton(dialogElement: Element): HTMLButtonElement {
  return shadow(dialogElement).querySelector("header button.close") as HTMLButtonElement;
}

test("an unchanged form closes at once on Escape, the close button and Cancel (CFG-32)", async () => {
  const { element, cancels } = await itemForm();
  const [shell] = shells(element);
  assert.equal(text(shadow(shell).querySelector("h2")), "dialog.edit.contract");
  escape(shell);
  closeButton(shell).click();
  button(element.shadowRoot as ShadowRoot, "action.cancel").click();
  await settle(element);
  assert.equal(cancels(), 3);
  assert.equal(shells(element).length, 1, "nothing asked");
  element.remove();
});

test("a changed form asks before its input is dropped; keep returns to the input, discard drops it (CFG-32)", async () => {
  const { element, cancels } = await itemForm();
  const supplier = () => shadow(element).querySelector<HTMLInputElement>('input[id$="-supplier"]') as HTMLInputElement;
  enter(supplier(), "Example Energy");
  await settle(element);
  assert.equal(element.dirty, true);
  for (const cancel of [() => escape(shells(element)[0]), () => closeButton(shells(element)[0]).click(), () => button(element.shadowRoot as ShadowRoot, "action.cancel").click()]) {
    cancel();
    await settle(element);
    assert.equal(cancels(), 0, "not dropped");
    const question = shells(element)[1];
    assert.equal(text(shadow(question).querySelector("h2")), "discard_form.title");
    assert.equal(button(question, "discard_form.confirm").className, "primary danger");
    button(question, "action.keep_editing").click();
    await settle(element);
    assert.equal(shells(element).length, 1, "back to the form");
    assert.equal(supplier().value, "Example Energy", "with its input");
  }
  // Escape in the question is "keep editing" as well.
  escape(shells(element)[0]);
  await settle(element);
  escape(shells(element)[1]);
  await settle(element);
  assert.equal(shells(element).length, 1);
  assert.equal(cancels(), 0);
  closeButton(shells(element)[0]).click();
  await settle(element);
  button(shells(element)[1], "discard_form.confirm").click();
  await settle(element);
  assert.equal(cancels(), 1);
  element.remove();
});

test("typing a field back to what it was makes the form unchanged again (CFG-32)", async () => {
  const { element, cancels } = await itemForm();
  const supplier = shadow(element).querySelector<HTMLInputElement>('input[id$="-supplier"]') as HTMLInputElement;
  const reported: boolean[] = [];
  element.addEventListener("hc-form-dirty", (event) => reported.push((event as CustomEvent).detail.dirty));
  enter(supplier, "Other");
  enter(supplier, "Example");
  await settle(element);
  assert.deepEqual(reported, [true, false]);
  escape(shells(element)[0]);
  await settle(element);
  assert.equal(cancels(), 1);
  element.remove();
});

test("the footer's submit button belongs to the form in the same tree (CFG-25)", async () => {
  const { element } = await itemForm();
  const submitted: unknown[] = [];
  element.addEventListener("hc-form-submit", (event) => submitted.push((event as CustomEvent).detail.item));
  const apply = button(element.shadowRoot as ShadowRoot, "action.apply");
  const form = shadow(element).querySelector("form") as HTMLFormElement;
  assert.equal(apply.slot, "footer");
  assert.equal(apply.type, "submit");
  assert.equal(apply.getAttribute("form"), form.id);
  // Browsers resolve `form` in the button's own tree, the form element's
  // shadow root; happy-dom looks only in the document, so the submission the
  // button starts is dispatched here.
  assert.equal(apply.getRootNode() === form.getRootNode(), true);
  form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
  await settle(element);
  assert.equal(submitted.length, 1);
  element.remove();
});

test("a changed bill form asks on the close button (CFG-32)", async () => {
  const element = await mount<Form>("household-contracts-bill-form", {
    ws: new FakeHass(),
    serviceId: "s1",
    item: { period_end: "2026-11-30", total: "900" },
    context: { category: "electricity" },
    t: (key: string) => key,
    decimalSign: ",",
    today: "2026-12-14",
  });
  let cancelled = 0;
  element.addEventListener("hc-form-cancel", () => (cancelled += 1));
  assert.equal(element.dirty, false);
  enter(shadow(element).querySelector('input[id$="-total"]'), "950");
  await settle(element);
  closeButton(shells(element)[0]).click();
  await settle(element);
  assert.equal(cancelled, 0);
  assert.equal(shells(element).length, 2, "asked");
  element.remove();
});

test("the leave guard counts a changed open form as unsaved (CFG-12, CFG-32)", async () => {
  const hass = new FakeHass().answer("overview", { services: [] }).answer("service", serviceAnswer(electricity()));
  const page = await mount<HTMLElement & { unsaved: boolean }>("household-contracts-service", { ws: hass, serviceId: "s1" });
  const reported: boolean[] = [];
  page.addEventListener("hc-dirty", (event) => reported.push((event as CustomEvent).detail.dirty));
  const root = shadow(page);
  // Open the shown contract in its form through the contract's menu or button.
  const edit = [...root.querySelectorAll("button")].find((b) => text(b) === "action.edit_contract");
  edit?.click();
  await settle(page as never);
  const form = root.querySelector("household-contracts-item-form") as Form;
  await settle(form);
  enter(shadow(form).querySelector('input[id$="-tariff"]'), "Green Plus");
  await settle(page as never);
  assert.equal(page.unsaved, true);
  assert.deepEqual(reported, [true]);
  escape(shells(form)[0]);
  await settle(page as never);
  button(shells(form)[1], "discard_form.confirm").click();
  await settle(page as never);
  assert.equal(root.querySelector("household-contracts-item-form"), null, "closed");
  assert.equal(page.unsaved, false);
  assert.deepEqual(reported, [true, false]);
  page.remove();
});
