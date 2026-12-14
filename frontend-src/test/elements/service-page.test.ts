import "../helpers/dom.ts";

import assert from "node:assert/strict";
import { mock, test } from "node:test";

import "../../src/service-page.ts";
import { electricity, serviceAnswer } from "../fixtures.ts";
import { button, mount, settle, shadow, text } from "../helpers/dom.ts";
import { FakeHass } from "../helpers/fake-hass.ts";
import type { ServiceData } from "../../src/types.ts";

type Page = HTMLElement & { serviceId: string; hass: FakeHass; load(): Promise<void> };

function service(id: string): ServiceData {
  return { ...electricity(), service_id: id };
}

function hassFor(...services: ServiceData[]): FakeHass {
  return new FakeHass()
    .answer("overview", { services: [] })
    .answer("service", (message) => serviceAnswer(services.find((s) => s.service_id === message.service_id)));
}

async function page(hass: FakeHass, serviceId = "s1"): Promise<Page> {
  return mount<Page>("household-contracts-service", { hass, serviceId });
}

function shownContract(element: Element): string {
  return text(shadow(element).querySelector("#contract-h"));
}

test("another service opens on its contract in force today, not on the index selected before (U-20)", async () => {
  const hass = hassFor(service("s1"), service("s2"));
  const element = await page(hass);
  const root = shadow(element);
  assert.equal(shownContract(element), "Sample Power Green");
  root.querySelector("household-contracts-timeline")?.dispatchEvent(
    new CustomEvent("hc-select", { detail: { index: 0 }, bubbles: true, composed: true }),
  );
  await settle(element as never);
  assert.equal(shownContract(element), "Example Energy Basic");
  button(root, "action.delete_contract").click();
  await settle(element as never);
  assert.equal(root.querySelector("household-contracts-dialog") !== null, true, "a dialog");

  const held = hass.hold("service");
  element.serviceId = "s2";
  await settle(element as never);
  // While the other service loads, nothing of the first one is shown or open.
  assert.equal(root.querySelector("household-contracts-dialog") === null, true, "no dialog");
  assert.equal(shownContract(element), "");
  held[0].resolve(serviceAnswer(service("s2")));
  await settle(element as never);
  assert.equal(shownContract(element), "Sample Power Green");

  // A reload of the same service keeps the selection.
  hass.release("service");
  root.querySelector("household-contracts-timeline")?.dispatchEvent(
    new CustomEvent("hc-select", { detail: { index: 0 }, bubbles: true, composed: true }),
  );
  await element.load();
  await settle(element as never);
  assert.equal(shownContract(element), "Example Energy Basic");
});

/** Delete the shown contract through its dialog, which makes the draft dirty. */
async function deleteShownContract(element: Page): Promise<void> {
  const root = shadow(element);
  button(root, "action.delete_contract").click();
  await settle(element as never);
  button(root.querySelector("household-contracts-dialog") as Element, "action.delete").click();
  await settle(element as never);
}

function previewText(element: Element): string {
  return text(shadow(element).querySelector("household-contracts-dialog .preview"));
}

test("a slower, older save preview never fills a newer one (U-22)", async () => {
  mock.timers.enable({ apis: ["setTimeout"] });
  try {
    const hass = hassFor(service("s1"));
    const element = await page(hass);
    const root = shadow(element);
    await deleteShownContract(element);
    const held = hass.hold("validate");
    button(root, "action.save").click();
    await settle(element as never);
    root.querySelector("household-contracts-dialog")?.dispatchEvent(new CustomEvent("hc-dialog-cancel", { bubbles: true, composed: true }));
    await settle(element as never);
    button(root, "action.save").click();
    await settle(element as never);
    assert.equal(held.length, 2);
    const changes = (id: string) => ({ valid: true, findings: [], changes: [{ change: "removed", type: "contract", id }] });
    held[0].resolve(changes("older"));
    await settle(element as never);
    assert.equal(previewText(element), "status.checking");
    assert.equal(button(root, "action.confirm_save").disabled, true);
    held[1].resolve(changes("newer"));
    await settle(element as never);
    assert.match(previewText(element), /newer/);
    assert.equal(button(root, "action.confirm_save").disabled, false);
  } finally {
    mock.timers.reset();
  }
});

test("a slower, older load of the service never replaces a newer one (U-26)", async () => {
  const hass = hassFor(service("s1"));
  const element = await page(hass);
  const held = hass.hold("service");
  const first = element.load();
  const second = element.load();
  await settle(element as never);
  const named = (supplier: string, revision: string) => {
    const data = service("s1");
    data.contracts[1].supplier = supplier;
    return serviceAnswer(data, revision);
  };
  held[1].resolve(named("Newer", "r3"));
  await second;
  held[0].resolve(named("Older", "r2"));
  await first;
  await settle(element as never);
  assert.equal(shownContract(element), "Newer Green");
});
