// The offer comparison as an element (T-ARC-10, CFG-17): own problems at
// their fields, and one request per changed input after PAR-15.
import "../../helpers/dom.ts";

import assert from "node:assert/strict";
import { mock, test } from "node:test";

import "../../../src/features/offer/offer-view.ts";
import { VALIDATE_DELAY_MS } from "../../../src/draft/latest-request.ts";
import { enter, mount, settle, shadow, text } from "../../helpers/dom.ts";
import { FakeHass } from "../../helpers/fake-hass.ts";

type Offer = HTMLElement & { updateComplete: Promise<unknown> };

async function offer(hass: FakeHass): Promise<Offer> {
  return mount<Offer>("household-contracts-offer", {
    hass,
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
