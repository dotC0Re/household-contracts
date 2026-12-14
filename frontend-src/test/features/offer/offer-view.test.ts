// The offer comparison as an element (T-ARC-10, CFG-17): own problems at
// their fields, and one request per changed input after PAR-15.
import "../../helpers/dom.ts";

import assert from "node:assert/strict";
import { mock, test } from "node:test";

import "../../../src/features/offer/offer-view.ts";
import { VALIDATE_DELAY_MS } from "../../../src/draft/latest-request.ts";
import { readFileSync } from "node:fs";
import { join } from "node:path";

import { button, enter, mount, settle, shadow, text } from "../../helpers/dom.ts";
import { FakeHass } from "../../helpers/fake-hass.ts";
import { translator } from "../../helpers/texts.ts";

type Offer = HTMLElement & { updateComplete: Promise<unknown> };

async function offer(hass: FakeHass): Promise<Offer> {
  return mount<Offer>("household-contracts-offer", {
    ws: hass,
    serviceId: "s1",
    category: "internet",
    t: (key: string) => key,
    today: "2026-12-14",
  });
}

function input(element: Element, suffix: string): HTMLInputElement {
  const found = shadow(element).querySelector<HTMLInputElement>(`input[id$="${suffix}"]`);
  if (!found) throw new Error(`no input ${suffix}`);
  return found;
}

test("a cleared required field shows its problem at the field (CFG-17)", async () => {
  const element = await offer(new FakeHass());
  const supplier = input(element, "-supplier");
  assert.equal(supplier.getAttribute("aria-invalid"), "false");
  enter(supplier, "x");
  enter(supplier, "");
  await settle(element);
  assert.equal(supplier.getAttribute("aria-invalid"), "true");
  assert.equal(text(shadow(element).getElementById(`${supplier.id}-msg`)), "problem.required");
});

test("a complete offer is sent once after PAR-15, and the same input not again (CFG-17)", async () => {
  mock.timers.enable({ apis: ["setTimeout"] });
  try {
    const hass = new FakeHass().answer("compare_offer", { valid: false, findings: [] });
    const element = await offer(hass);
    enter(input(element, "-supplier"), "Sample Net");
    enter(input(element, "-amount"), "29,99");
    await settle(element);
    assert.equal(hass.calls("compare_offer").length, 0, "nothing before the delay");
    mock.timers.tick(VALIDATE_DELAY_MS);
    await settle(element);
    const sent = hass.calls("compare_offer");
    assert.equal(sent.length, 1);
    const sentOffer = sent[0].offer as { supplier: string; components: { net?: string; gross?: string }[] };
    assert.equal(sentOffer.supplier, "Sample Net");
    assert.equal(sentOffer.components[0].gross ?? sentOffer.components[0].net, "29.99");
    enter(input(element, "-supplier"), "Sample Net ");
    await settle(element);
    mock.timers.tick(VALIDATE_DELAY_MS);
    await settle(element);
    assert.equal(hass.calls("compare_offer").length, 1, "the trimmed input is unchanged");
  } finally {
    mock.timers.reset();
  }
});

test("the offer shows prices first, terms and bonuses in groups, and its result as one line (T-CFG-15, CFG-29)", async () => {
  mock.timers.enable({ apis: ["setTimeout"] });
  try {
    const example = JSON.parse(readFileSync(join(import.meta.dirname, "../../fixtures/ifc20-example.json"), "utf8"));
    const hass = new FakeHass().answer("compare_offer", example.result);
    const element = await mount<Offer>("household-contracts-offer", {
      ws: hass,
      serviceId: "s1",
      category: "internet",
      t: translator("en"),
      locale: "en",
      today: "2027-06-15",
    });
    const root = shadow(element);
    const groups = [...root.querySelectorAll<HTMLDetailsElement>("details.group")].map((d) => [d.dataset.group, d.open, text(d.querySelector(".group-summary"))]);
    assert.deepEqual(groups, [
      ["terms", false, "Continues open-ended · No minimum term · 1 month notice"],
      ["bonuses", false, "None"],
    ]);
    enter(input(element, "-supplier"), "Sample Net");
    enter(input(element, "-amount"), "29.99");
    await settle(element);
    mock.timers.tick(VALIDATE_DELAY_MS);
    await settle(element);
    const result = root.querySelector("details.result-line") as HTMLDetailsElement;
    assert.equal(result.open, false);
    assert.match(text(result.querySelector("summary")), /^Saving per year, without bonuses: .+ · Break-even: .+$/);
    assert.equal(result.querySelector("table") !== null, true, "the table is behind the line");
    assert.equal(result.querySelector("figure.chart") !== null, true, "and the chart");
    assert.equal(root.querySelector(".section.outdated"), null);
    enter(input(element, "-supplier"), "Sample Net 2");
    await settle(element);
    assert.notEqual(root.querySelector(".section.outdated"), null, "an answer of the previous input is dimmed");
    assert.equal(button(root, "Take as follow-up contract").disabled, true);
    element.remove();
  } finally {
    mock.timers.reset();
  }
});
