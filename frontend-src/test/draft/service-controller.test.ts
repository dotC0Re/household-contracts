// The service controller against a fake hass (T-ARC-10, U-01, CFG-12): load,
// the check race, save with its outcomes, a change message during a save,
// and a stale save that reads the service again.
import "../helpers/dom.ts";

import assert from "node:assert/strict";
import { mock, test } from "node:test";

import { ServiceController, type ServiceHost } from "../../src/draft/service-controller.ts";
import { VALIDATE_DELAY_MS } from "../../src/draft/latest-request.ts";
import type { ServiceData } from "../../src/core/types.ts";
import { electricity, serviceAnswer } from "../fixtures/service.ts";
import { settle } from "../helpers/dom.ts";
import { commandError, FakeHass } from "../helpers/fake-hass.ts";

const ID = electricity().service_id;

function host(hass: FakeHass): ServiceHost & { updates: number; changes: number } {
  return {
    ws: hass,
    serviceId: ID,
    isConnected: true,
    updates: 0,
    changes: 0,
    addController() {},
    removeController() {},
    requestUpdate() {
      this.updates += 1;
    },
    serviceChanged() {
      this.changes += 1;
    },
    updateComplete: Promise.resolve(true),
  };
}

function hassWith(revision = "r1"): FakeHass {
  return new FakeHass()
    .answer("service", () => serviceAnswer(electricity(), revision))
    .answer("overview", { services: [{ service_id: ID, balance: { balance: 12.5 } }] });
}

function renamed(data: ServiceData, name: string): ServiceData {
  return { ...data, contracts: data.contracts.map((c, i) => (i === 0 ? { ...c, tariff: name } : c)) };
}

async function loaded(hass: FakeHass, owner = host(hass)): Promise<ServiceController> {
  const controller = new ServiceController(owner);
  assert.equal(await controller.load(), true);
  return controller;
}

test("load reads the service with its revision, balance and overview entry", async () => {
  const controller = await loaded(hassWith());
  assert.equal(controller.data?.contracts.length, electricity().contracts.length);
  assert.equal(controller.revision, "r1");
  assert.equal(controller.balance?.balance, 12.5);
  assert.equal(controller.overview?.service_id, ID);
});

test("only the latest check is shown when answers come out of order; an unchanged candidate clears it (PAR-15)", async () => {
  mock.timers.enable({ apis: ["setTimeout"] });
  try {
    const hass = hassWith();
    const held = hass.hold("validate");
    const controller = await loaded(hass);
    const data = controller.data as ServiceData;
    controller.check(renamed(data, "First"));
    mock.timers.tick(VALIDATE_DELAY_MS);
    controller.check(renamed(data, "Second"));
    mock.timers.tick(VALIDATE_DELAY_MS);
    await settle();
    assert.equal(held.length, 2);
    held[1].resolve({ valid: true, findings: [{ code: "second" }] });
    await settle();
    held[0].resolve({ valid: true, findings: [{ code: "first" }] });
    await settle();
    assert.deepEqual(controller.validation?.findings, [{ code: "second" }]);
    assert.equal(controller.validating, false);
    controller.check(data);
    assert.equal(controller.validation, null, "the stored service has nothing to check");
  } finally {
    mock.timers.reset();
  }
});

test("a save stores the candidate with the shown revision, reads the service again and names the effect (IFC-17)", async () => {
  const effects = { added: [{ key: "k", kind: "cancel_by", date: "2027-01-31" }] };
  const hass = hassWith().answer("validate", { valid: true, findings: [], deadlines: effects });
  hass.answer("save", { saved: true, valid: true, findings: [], revision: "r2" });
  mock.timers.enable({ apis: ["setTimeout"] });
  try {
    const controller = await loaded(hass);
    const candidate = renamed(controller.data as ServiceData, "Saved");
    controller.check(candidate);
    mock.timers.tick(VALIDATE_DELAY_MS);
    await settle();
    mock.timers.reset();
    const outcome = await controller.save(candidate);
    assert.deepEqual(outcome, { kind: "saved", effects });
    assert.equal(hass.calls("save")[0].revision, "r1");
    assert.equal(hass.calls("service").length, 2, "read again after the save");
    assert.equal(controller.saving, false);
    assert.equal(controller.validation, null);
  } finally {
    mock.timers.reset();
  }
});

test("an unchanged candidate saves nothing (CFG-12)", async () => {
  const hass = hassWith();
  const controller = await loaded(hass);
  assert.deepEqual(await controller.save(controller.data as ServiceData), { kind: "unchanged" });
  assert.equal(hass.calls("save").length, 0);
});

test("a save the server finds invalid stores nothing and shows the findings (IFC-17)", async () => {
  const invalid = { saved: false, valid: false, findings: [{ code: "overlap", path: "contracts[0]" }] };
  const hass = hassWith().answer("save", invalid);
  const controller = await loaded(hass);
  const outcome = await controller.save(renamed(controller.data as ServiceData, "Bad"));
  assert.equal(outcome.kind, "invalid");
  assert.deepEqual(controller.validation, invalid);
  assert.equal(hass.calls("service").length, 1, "nothing read again");
});

test("a save rejected as stale reads the service again and tells the page (D-162)", async () => {
  const hass = hassWith().fail("save", commandError("stale"));
  const owner = host(hass);
  const controller = await loaded(hass, owner);
  assert.deepEqual(await controller.save(renamed(controller.data as ServiceData, "Late")), { kind: "stale" });
  assert.equal(hass.calls("service").length, 2);
  assert.equal(owner.changes, 1);
});

test("a change from elsewhere during a save is reported after it; the own save is not (CFG-12)", async () => {
  const hass = hassWith();
  const held = hass.hold("save");
  const owner = host(hass);
  const controller = new ServiceController(owner);
  controller.hostConnected();
  await controller.load();
  await settle();
  const saving = controller.save(renamed(controller.data as ServiceData, "Mine"));
  await settle();
  hass.emit(ID, "r-elsewhere");
  hass.emit(ID, "r2");
  assert.equal(owner.changes, 0, "messages wait for the save's answer");
  held[0].resolve({ saved: true, valid: true, findings: [], revision: "r2" });
  assert.equal((await saving).kind, "saved");
  assert.equal(owner.changes, 1);
  controller.hostDisconnected();
});

test("a change message from elsewhere reads the service again (IFC-18)", async () => {
  const hass = hassWith();
  const owner = host(hass);
  const controller = new ServiceController(owner);
  controller.hostConnected();
  await controller.load();
  await settle();
  hass.emit(ID, "r9");
  await settle();
  assert.equal(hass.calls("service").length, 2);
  assert.equal(owner.changes, 1);
  controller.hostDisconnected();
});
