import "../../helpers/dom.ts";

import assert from "node:assert/strict";
import { mock, test } from "node:test";

import "../../../src/features/service/service-page.ts";
import { SUBSCRIBE_RETRY_MS } from "../../../src/draft/service-controller.ts";
import { VALIDATE_DELAY_MS } from "../../../src/draft/latest-request.ts";
import { electricity, serviceAnswer } from "../../fixtures/service.ts";
import { button, enter, menuItem, mount, settle, shadow, submit, text } from "../../helpers/dom.ts";
import { commandError, FakeHass } from "../../helpers/fake-hass.ts";
import type { Deadline, ServiceData } from "../../../src/core/types.ts";

type Page = HTMLElement & { serviceId: string; ws: FakeHass; load(): Promise<void> };

function service(id: string): ServiceData {
  return { ...electricity(), service_id: id };
}

function hassFor(...services: ServiceData[]): FakeHass {
  return new FakeHass()
    .answer("overview", { services: [] })
    .answer("service", (message) => serviceAnswer(services.find((s) => s.service_id === message.service_id)));
}

async function page(hass: FakeHass, serviceId = "s1"): Promise<Page> {
  return mount<Page>("household-contracts-service", { ws: hass, serviceId });
}

/** The contract the "Current" block shows (CFG-35). */
function shownContract(element: Element): string {
  return text(shadow(element).querySelector(".current .line1 strong"));
}

function itemForm(element: Element): Element {
  const form = shadow(element).querySelector("household-contracts-item-form");
  if (!form) throw new Error("no item form");
  return form;
}

async function editCurrentContract(element: Page): Promise<Element> {
  menuItem(shadow(element), "action.edit_contract", "common.actions: Sample Power").click();
  await settle(element as never);
  const form = itemForm(element);
  await settle(form as never);
  return form;
}

function tariffInput(form: Element): HTMLInputElement {
  const input = shadow(form).querySelector<HTMLInputElement>('input[id$="-tariff"]');
  if (!input) throw new Error("no tariff input");
  return input;
}

test("another service opens without the dialog of the one before (U-20)", async () => {
  const hass = hassFor(service("s1"), service("s2"));
  const element = await page(hass);
  const root = shadow(element);
  assert.equal(shownContract(element), "Sample Power Green");
  menuItem(root, "action.delete_contract", "common.actions: Sample Power").click();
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
      element.ws = hass.next();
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

/** A service with an ended, a current and a future contract and deadlines of every state (T-CFG-19). */
function fullService(): { data: ServiceData; deadlines: Deadline[] } {
  const data = service("s1");
  data.contracts.push({
    ...structuredClone(data.contracts[1]),
    contract_id: "c3",
    contract_key: "electricity_3",
    supplier: "Future Power",
    tariff: "Next",
    start: "2027-06-01",
    price_periods: [],
    notices: [],
    bonuses: [],
    advances: [],
  });
  const deadlines: Deadline[] = [
    { key: "k1", kind: "cancel_by", date: "2026-12-20", remind_on: "2026-12-01", state: "open", contract_key: "electricity_2" },
    { key: "k2", kind: "price_guarantee_end", date: "2027-03-31", remind_on: "2027-03-01", state: "open", contract_key: "electricity_2" },
    { key: "k3", kind: "advance_check", date: "2026-12-10", state: "open", overdue: true, contract_key: "electricity_2" },
    { key: "k4", kind: "bill_check", date: "2026-11-01", state: "completed", contract_key: "electricity_2" },
    { key: "k5", kind: "bonus_check", date: "2025-09-01", state: "skipped", contract_key: "electricity_2" },
    { key: "k6", kind: "special_cancel_by", date: "2027-02-28", remind_on: "2027-02-01", state: "open", contract_key: "electricity_2" },
  ];
  return { data, deadlines };
}

test("the page shows only open deadlines, now before later, each with its task button; no key, no source, no timeline (T-CFG-19)", async () => {
  const { data, deadlines } = fullService();
  const hass = new FakeHass().answer("overview", { services: [] }).answer("service", () => ({ ...serviceAnswer(data), deadlines }));
  const element = await page(hass);
  const root = shadow(element);
  const rows = [...root.querySelectorAll(".next-list li")];
  assert.deepEqual(
    rows.map((row) => `${row.className}:${row.getAttribute("data-kind")}`),
    ["now:advance_check", "now:cancel_by", "later:special_cancel_by", "later:price_guarantee_end"],
  );
  const buttons = rows.map((row) => text(row.querySelector(".row-actions > button")));
  assert.deepEqual(buttons, ["task.advance", "task.new_contract", "task.new_contract", "task.price_change"]);
  assert.match(text(rows[0]), /next\.overdue/);
  assert.match(text(rows[1]), /next\.now/);
  // `cancel_by` also offers "Gekündigt …" in its row's ⋮ (CFG-35).
  assert.equal(rows[1].querySelector("household-contracts-menu") !== null, true);
  const shown = text(root);
  for (const hidden of ["electricity_1", "electricity_2", "electricity_3", "R-1", "bill_check", "bonus_check"]) {
    assert.equal(shown.includes(hidden), false, `${hidden} is not on the page`);
  }
  assert.equal(root.querySelector("household-contracts-timeline") === null, true);
  assert.equal(root.querySelector(".draft-bar") === null, true);
  // History and Advanced are collapsed; the future contract is above the block.
  assert.equal(root.querySelector<HTMLDetailsElement>(".history details")?.open, false);
  assert.equal(root.querySelector<HTMLDetailsElement>("#advanced")?.open, false);
  assert.match(text(root.querySelector(".history summary")), /history\.summary_one/);
  const order = [...root.querySelectorAll(".page > section")].map((s) => s.classList[1]);
  assert.deepEqual(order, ["future", "current", "history", "advanced"]);
  assert.match(text(root.querySelector(".current .line1")), /current\.since/);
  // Each row of History expands in place with the entry lists (D-167).
  const row = root.querySelector<HTMLDetailsElement>(".history .contract-row") as HTMLDetailsElement;
  assert.match(text(row.querySelector("summary")), /Example Energy Basic · outcome\.switched/);
  assert.equal(row.querySelector("#pp-h-0") !== null, true);
});

test("a service without a contract today shows the empty state with the tax rate (CFG-10, T-CFG-19)", async () => {
  const data = service("s1");
  data.contracts = [data.contracts[0]];
  const hass = new FakeHass().answer("overview", { services: [] }).answer("service", () => serviceAnswer(data));
  const element = await page(hass);
  const root = shadow(element);
  assert.equal(root.querySelector(".current") === null, true);
  assert.equal(text(root.querySelector(".empty h2")), "current.empty");
  assert.equal(button(root.querySelector(".empty") as Element, "task.first_contract").classList.contains("primary"), true);
  assert.match(text(root.querySelector(".empty p")), /advanced\.rate/);
  button(root.querySelector(".empty") as Element, "action.change").click();
  await settle(element as never);
  assert.equal(root.querySelector<HTMLDetailsElement>("#advanced")?.open, true);
});

test("the page tells the panel its title and the ⋮ links to the integration page (CFG-10)", async () => {
  const heads: unknown[] = [];
  document.addEventListener("hc-page-head", (e) => heads.push((e as CustomEvent).detail));
  const element = await page(hassFor(service("s1")));
  await settle(element as never);
  const head = heads.at(-1) as { title: string; actions: { label: string; href: string }[] };
  assert.equal(head.title, "Power");
  assert.deepEqual(
    head.actions.map((a) => a.label),
    ["service.head.rename", "service.head.meter", "service.head.delete"],
  );
  assert.equal(head.actions[0].href, "/config/integrations/integration/household_contracts");
});

test("a form shows the deadline effect while typing, keeps its findings and its input on stale, and saves at once (T-CFG-21)", async () => {
  mock.timers.enable({ apis: ["setTimeout"] });
  try {
    const effects = {
      added: [{ key: "a", kind: "cancel_by", date: "2027-01-31" }],
      changed: [{ key: "b", kind: "term_end", date: "2027-03-31", previous: { date: "2027-02-28" } }],
      removed: [{ key: "c", kind: "price_guarantee_end", date: "2027-02-28" }],
    };
    const hass = hassFor(service("s1")).answer("validate", { valid: true, findings: [], deadlines: effects });
    const element = await page(hass);
    const root = shadow(element);
    const form = await editCurrentContract(element);
    enter(tariffInput(form), "Typed");
    mock.timers.tick(VALIDATE_DELAY_MS);
    await settle(element as never);
    await settle(form as never);
    const notes = () => text(shadow(form).querySelector(".form-notes"));
    assert.match(notes(), /effect\.added/);
    assert.match(notes(), /effect\.moved/);
    assert.match(notes(), /effect\.removed/);

    // Not saved: the form stays open with the finding.
    hass.answer("save", { saved: false, valid: false, findings: [{ path: "contracts[1].tariff", code: "bad", message: "Bad tariff" }] });
    submit(shadow(form).querySelector("form"));
    await settle(element as never);
    await settle(form as never);
    assert.equal(itemForm(element) === form, true, "the form stays open");
    assert.match(text(shadow(form)), /Bad tariff/);

    // Stale: the service is read again; the form keeps its input and says so.
    const changed = service("s1");
    changed.contracts[1].bonuses[0].label = "Changed elsewhere";
    hass.answer("service", () => serviceAnswer(changed, "r2"));
    hass.fail("save", commandError("stale"));
    submit(shadow(form).querySelector("form"));
    await settle(element as never);
    await settle(form as never);
    assert.match(notes(), /form\.stale/);
    assert.equal(tariffInput(form).value, "Typed");

    // Saved: one IFC-17 call with the input on the new data; the message is announced, focus returns.
    hass.answer("save", { saved: true, valid: true, findings: [], revision: "r3" });
    submit(shadow(form).querySelector("form"));
    await settle(element as never);
    const saved = hass.calls("save").at(-1) as { data: ServiceData; revision: string };
    assert.equal(saved.revision, "r2");
    assert.equal(saved.data.contracts[1].bonuses[0].label, "Changed elsewhere", "the new data keeps the change from elsewhere");
    assert.equal(saved.data.contracts[1].tariff, "Typed");
    assert.equal(root.querySelector("household-contracts-item-form") === null, true, "the form closed");
    const status = root.querySelector(".saved-message");
    assert.equal(status?.getAttribute("aria-live"), "polite");
    assert.match(text(status), /^service\.saved/);
    assert.equal(root.querySelector(".draft-bar") === null, true);
  } finally {
    mock.timers.reset();
  }
});

test("delete asks first in the danger tone and then saves at once (T-CFG-21)", async () => {
  const hass = hassFor(service("s1")).answer("validate", { valid: true, findings: [] });
  hass.answer("save", { saved: true, valid: true, findings: [], revision: "r2" });
  const element = await page(hass);
  const root = shadow(element);
  menuItem(root, "action.delete", "common.actions: kind.bonus").click();
  await settle(element as never);
  assert.equal(hass.calls("save").length, 0, "nothing is saved before the answer");
  const dialog = root.querySelector("household-contracts-dialog") as Element;
  assert.match(text(dialog), /delete\.question/);
  const confirm = button(dialog, "action.delete");
  assert.equal(confirm.classList.contains("danger"), true);
  confirm.click();
  await settle(element as never);
  const saved = hass.calls("save")[0] as { data: ServiceData };
  assert.equal(saved.data.contracts[1].bonuses.length, 0);
  assert.equal(root.querySelector("household-contracts-dialog") === null, true);
});

test("the expected balance is one line; a warning offers \"Abschlag ändern\" (CFG-20)", async () => {
  const balance = {
    balance: -120.4,
    balance_low: -200,
    balance_high: 60,
    warning: "shortfall",
    projection: "previous_year",
    period_start: "2026-03-01",
    period_end: "2027-02-28",
    advances: 880,
    consumption_drift: 12.5,
  };
  const data = service("s1");
  const hass = new FakeHass()
    .answer("overview", { services: [{ service_id: "s1", balance }] })
    .answer("service", () => serviceAnswer(data));
  const element = await page(hass);
  const root = shadow(element);
  const card = root.querySelector(".balance") as Element;
  assert.equal(text(card.querySelector("summary")), "billing.balance.warning_line.shortfall");
  assert.equal(card.querySelector("details")?.open, false);
  assert.match(text(card.querySelector("details p")), /^billing\.balance\.range_line/);
  button(card, "task.advance").click();
  await settle(element as never);
  assert.equal(root.querySelector("household-contracts-advance-task") !== null, true, "the task opens its form");
});
