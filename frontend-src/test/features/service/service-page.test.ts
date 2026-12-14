import "../../helpers/dom.ts";

import assert from "node:assert/strict";
import { mock, test } from "node:test";

import "../../../src/features/service/service-page.ts";
import { SUBSCRIBE_RETRY_MS } from "../../../src/draft/draft-controller.ts";
import { VALIDATE_DELAY_MS } from "../../../src/draft/latest-request.ts";
import { electricity, serviceAnswer } from "../../fixtures/service.ts";
import { button, menuItem, mount, settle, shadow, text } from "../../helpers/dom.ts";
import { commandError, FakeHass } from "../../helpers/fake-hass.ts";
import type { ServiceData } from "../../../src/core/types.ts";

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
  menuItem(root, "action.delete_contract").click();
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
  menuItem(root, "action.delete_contract").click();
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

test("a failed change subscription is retried after a delay and after a reconnect, not on every state change (U-25)", async () => {
  mock.timers.enable({ apis: ["setTimeout"] });
  try {
    const hass = hassFor(service("s1"));
    hass.subscribeErrors.push(commandError("not_loaded"), commandError("not_loaded"));
    const element = await page(hass);
    assert.equal(hass.subscribeCalls, 1);
    for (let i = 0; i < 3; i += 1) {
      element.hass = hass.next();
      await settle(element as never);
    }
    assert.equal(hass.subscribeCalls, 1, "no retry on a state change");
    mock.timers.tick(SUBSCRIBE_RETRY_MS);
    await settle(element as never);
    assert.equal(hass.subscribeCalls, 2, "retried after the delay");
    // The second failure waits twice as long.
    mock.timers.tick(SUBSCRIBE_RETRY_MS);
    await settle(element as never);
    assert.equal(hass.subscribeCalls, 2);
    hass.reconnect();
    await settle(element as never);
    assert.equal(hass.subscribeCalls, 3, "retried at once after a reconnect");
    assert.equal(hass.subscribers.size, 1);
    mock.timers.tick(10 * SUBSCRIBE_RETRY_MS);
    hass.reconnect();
    await settle(element as never);
    assert.equal(hass.subscribeCalls, 3, "a working subscription is not repeated");
    element.remove();
    assert.equal(hass.subscribers.size, 0);
  } finally {
    mock.timers.reset();
  }
});

test("the draft bar shows while the draft is dirty, with its state, and goes with discard (T-CFG-16, CFG-31)", async () => {
  mock.timers.enable({ apis: ["setTimeout"] });
  try {
    const hass = hassFor(service("s1"));
    const element = await page(hass);
    const root = shadow(element);
    const bar = () => root.querySelector(".draft-bar");
    const state = () => text(root.querySelector(".draft-bar .draft-state"));
    assert.equal(bar() === null, true, "no bar on the stored service");
    assert.equal([...root.querySelectorAll(".head button")].some((b) => text(b) === "action.save"), false, "Save is not in the head");
    const held = hass.hold("validate");
    await deleteShownContract(element);
    assert.equal(bar() !== null, true, "a bar on a changed draft");
    assert.equal(bar()?.getAttribute("role"), "region");
    assert.equal(state(), "status.unsaved");
    assert.equal(root.querySelector(".page")?.lastElementChild?.classList.contains("draft-bar"), true, "the bar ends the page");
    mock.timers.tick(VALIDATE_DELAY_MS);
    await settle(element as never);
    assert.equal(state(), "status.checking");
    held[0].resolve({ valid: false, findings: [{ code: "x", message: "m", path: "" }] });
    await settle(element as never);
    assert.equal(state(), "status.findings");
    mock.timers.tick(VALIDATE_DELAY_MS);
    hass.release("validate");
    button(root.querySelector(".draft-bar") as Element, "action.discard").click();
    await settle(element as never);
    button(root.querySelector("household-contracts-dialog") as Element, "action.discard").click();
    await settle(element as never);
    assert.equal(bar() === null, true, "no bar once discarded");
  } finally {
    mock.timers.reset();
  }
});

test("a checked draft without findings is ready to save (CFG-31)", async () => {
  mock.timers.enable({ apis: ["setTimeout"] });
  try {
    const hass = hassFor(service("s1")).answer("validate", { valid: true, findings: [] });
    const element = await page(hass);
    await deleteShownContract(element);
    mock.timers.tick(VALIDATE_DELAY_MS);
    await settle(element as never);
    assert.equal(text(shadow(element).querySelector(".draft-bar .draft-state")), "status.ready");
  } finally {
    mock.timers.reset();
  }
});
