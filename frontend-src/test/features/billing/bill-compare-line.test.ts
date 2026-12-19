// The bill form's comparison as one line (T-CFG-15, CFG-29): key figures open,
// the other fields in "More details", the comparison as a summary line that
// expands to the table, dimmed while it belongs to an earlier input, and the
// request the same as before for the same input.
import "../../helpers/dom.ts";

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { mock, test } from "node:test";

import "../../../src/features/billing/bill-form.ts";
import { VALIDATE_DELAY_MS } from "../../../src/draft/latest-request.ts";
import { enter, mount, settle, shadow, text } from "../../helpers/dom.ts";
import { commandError, FakeHass } from "../../helpers/fake-hass.ts";
import { translator } from "../../helpers/texts.ts";

type Form = HTMLElement & { updateComplete: Promise<unknown> };

const example = JSON.parse(readFileSync(join(import.meta.dirname, "../../fixtures/ifc25-example.json"), "utf8"));

async function form(hass: FakeHass, contractId: string | null = "c1"): Promise<Form> {
  return mount<Form>("household-contracts-bill-form", {
    ws: hass,
    contractId,
    serviceId: "s1",
    item: { period_end: "", total: "" },
    context: { category: "electricity" },
    t: translator("en"),
    locale: "en",
    unit: "kWh",
    decimalSign: ".",
    today: "2027-06-15",
  });
}

function field(element: Element, name: string): HTMLInputElement {
  return shadow(element).querySelector<HTMLInputElement>(`input[id$="-${name}"]`) as HTMLInputElement;
}

function line(element: Element): Element {
  return shadow(element).querySelector(".compare-line") as Element;
}

test("the key figures are open and the other fields sit in More details (CFG-29)", async () => {
  const element = await form(new FakeHass());
  const root = shadow(element);
  const details = root.querySelector('details[data-group="details"]') as HTMLDetailsElement;
  assert.equal(details.open, false);
  assert.equal(text(details.querySelector(".group-summary")), "None");
  const outside = (name: string) => !details.contains(field(element, name));
  // CFG-37: the new advance and its first due date are visible.
  for (const name of ["period_end", "total", "balance", "consumption", "new_advance", "new_advance_from"]) assert.equal(outside(name), true, name);
  for (const name of ["billed_from", "billed_to", "issued", "credits", "advances"]) {
    assert.equal(outside(name), false, name);
  }
  assert.equal(root.querySelectorAll('input[type="radio"][name$="-direction"]').length, 2, "the direction is a segmented toggle");
  // F-67: the explanation of total and credits stays visible.
  assert.equal((root.getElementById(`${field(element, "total").id}-help`) as HTMLElement).hidden, false);
  assert.equal((root.getElementById(`${field(element, "credits").id}-help`) as HTMLElement).hidden, false);
  assert.equal((root.getElementById(`${field(element, "period_end").id}-help`) as HTMLElement).hidden, true);
  enter(field(element, "advances"), "1200");
  await settle(element);
  assert.equal(text(details.querySelector(".group-summary")), "Advances credited");
  assert.equal(text(line(element)), "Comparison The comparison appears once the bill has its required figures.");
  element.remove();
});

test("a gas bill keeps the unit choice and its note visible (F-65)", async () => {
  const element = await mount<Form>("household-contracts-bill-form", {
    ws: new FakeHass(),
    contractId: "c1",
    serviceId: "s1",
    item: { period_end: "", total: "" },
    context: { category: "gas", gasUnit: "m³" },
    t: translator("en"),
    unit: "m³",
    today: "2027-06-15",
  });
  const unit = shadow(element).querySelector<HTMLInputElement>('input[type="radio"][id$="-unit"]') as HTMLInputElement;
  assert.equal(unit.value, "m3");
  assert.equal((shadow(element).getElementById(`${unit.id}-help`) as HTMLElement).hidden, false);
  element.remove();
});

test("the comparison is one line that expands to the table and is dimmed for an earlier input (T-CFG-15)", async () => {
  mock.timers.enable({ apis: ["setTimeout"] });
  try {
    const hass = new FakeHass().answer("compare_bill", example.valid);
    const element = await form(hass);
    enter(field(element, "period_end"), "2026-12-31");
    enter(field(element, "total"), "1300.00");
    enter(field(element, "consumption"), "3800");
    await settle(element);
    assert.equal(text(line(element)), "Comparison Comparing …");
    mock.timers.tick(VALIDATE_DELAY_MS);
    await settle(element);
    // The request is the one 0.8.0 sent for this input.
    assert.deepEqual(hass.calls("compare_bill")[0].bill, { period_end: "2026-12-31", consumption: "3800", total: "1300" });
    const summary = line(element);
    assert.equal(summary.tagName, "DETAILS");
    assert.equal((summary as HTMLDetailsElement).open, false);
    assert.match(text(summary.querySelector("summary")), /^Comparison Balance deviation −CHF\s?26\.70 \(.*\) · consumption \+150 kWh \(.*\)$/);
    assert.equal(summary.querySelector("household-contracts-bill-comparison") !== null, true, "the table is behind the line");
    assert.equal(summary.classList.contains("outdated"), false);
    enter(field(element, "total"), "1310");
    await settle(element);
    assert.equal(line(element).classList.contains("outdated"), true, "an answer of the previous input is dimmed");
    assert.match(text(line(element).querySelector("summary")), /Comparing …$/);
    hass.fail("compare_bill", commandError("not_loaded"));
    mock.timers.tick(VALIDATE_DELAY_MS);
    await settle(element);
    // A failure is shown in the line; the earlier table stays dimmed behind it.
    assert.notEqual(text(line(element).querySelector('[role="alert"]')), "");
    assert.equal(line(element).classList.contains("outdated"), true);
    element.remove();
  } finally {
    mock.timers.reset();
  }
});

test("a bill of an unsaved contract says so in the line (CFG-29)", async () => {
  const element = await form(new FakeHass(), null);
  assert.equal(text(line(element)), "Comparison The comparison is available once the contract is saved.");
  element.remove();
});
