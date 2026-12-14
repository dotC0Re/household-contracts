// The draft controller against a fake hass (T-ARC-10, U-01): load, the
// validation race, save with its outcomes, a change message during a save,
// and the preview sequence.
import "../helpers/dom.ts";

import assert from "node:assert/strict";
import { mock, test } from "node:test";

import { DraftController, type DraftHost } from "../../src/draft/draft-controller.ts";
import { VALIDATE_DELAY_MS } from "../../src/draft/latest-request.ts";
import type { ServiceData } from "../../src/core/types.ts";
import { electricity, serviceAnswer } from "../fixtures/service.ts";
import { settle } from "../helpers/dom.ts";
import { commandError, FakeHass } from "../helpers/fake-hass.ts";

const ID = electricity().service_id;

function host(hass: FakeHass): DraftHost & { updates: number } {
  return {
    ws: hass,
    serviceId: ID,
    isConnected: true,
    updates: 0,
    addController() {},
    removeController() {},
    requestUpdate() {
      this.updates += 1;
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

async function loaded(hass: FakeHass): Promise<DraftController> {
  const controller = new DraftController(host(hass));
  assert.equal(await controller.load(), true);
  return controller;
}

test("load starts a clean draft with its revision and balance", async () => {
  const hass = hassWith();
  const controller = await loaded(hass);
  assert.equal(controller.dirty, false);
  assert.equal(controller.draft?.contracts.length, electricity().contracts.length);
  assert.equal(controller.revision, "r1");
  assert.equal(controller.balance?.balance, 12.5);
  controller.setDraft(renamed(controller.draft as ServiceData, "Other"));
  assert.equal(controller.dirty, true, "dirty is computed when the draft changes (U-23)");
  controller.discard();
  assert.equal(controller.dirty, false);
});

test("only the latest validation is shown when answers come out of order (PAR-15)", async () => {
  mock.timers.enable({ apis: ["setTimeout"] });
  try {
    const hass = hassWith();
    const held = hass.hold("validate");
    const controller = await loaded(hass);
    controller.setDraft(renamed(controller.draft as ServiceData, "First"));
    mock.timers.tick(VALIDATE_DELAY_MS);
    controller.setDraft(renamed(controller.draft as ServiceData, "Second"));
    mock.timers.tick(VALIDATE_DELAY_MS);
    await settle();
    assert.equal(held.length, 2);
    held[1].resolve({ valid: true, findings: [{ code: "second" }] });
    await settle();
    held[0].resolve({ valid: true, findings: [{ code: "first" }] });
    await settle();
    assert.deepEqual(controller.validation?.findings, [{ code: "second" }]);
    assert.equal(controller.validating, false);
  } finally {
    mock.timers.reset();
  }
});

test("a save stores the draft and reports it; the page reloads (IFC-17)", async () => {
  const hass = hassWith().answer("save", { saved: true, valid: true, findings: [], revision: "r2" });
  const controller = await loaded(hass);
  controller.setDraft(renamed(controller.draft as ServiceData, "Saved"));
  const outcome = await controller.save();
  assert.deepEqual(outcome, { kind: "saved", stale: false });
  assert.equal(hass.calls("save")[0].revision, "r1");
  assert.equal(controller.saving, false);
});

test("a save the server finds invalid stores nothing and shows the findings (IFC-17)", async () => {
  const invalid = { saved: false, valid: false, findings: [{ code: "overlap", path: "contracts[0]" }] };
  const hass = hassWith().answer("save", invalid);
  const controller = await loaded(hass);
  controller.setDraft(renamed(controller.draft as ServiceData, "Bad"));
  const outcome = await controller.save();
  assert.equal(outcome.kind, "invalid");
  assert.deepEqual(controller.validation, invalid);
  assert.equal(controller.dirty, true, "the draft stays");
  assert.equal(hass.calls("service").length, 1, "nothing reloaded");
});

test("a save rejected as stale marks the page stale (CFG-12)", async () => {
  const hass = hassWith().fail("save", commandError("stale"));
  const controller = await loaded(hass);
  controller.setDraft(renamed(controller.draft as ServiceData, "Late"));
  assert.deepEqual(await controller.save(), { kind: "stale" });
  assert.equal(controller.stale, true);
});

test("a change from elsewhere during a save makes the page stale after it (CFG-12)", async () => {
  const hass = hassWith();
  const held = hass.hold("save");
  const controller = new DraftController(host(hass));
  controller.hostConnected();
  await controller.load();
  await settle();
  controller.setDraft(renamed(controller.draft as ServiceData, "Mine"));
  const saving = controller.save();
  await settle();
  hass.emit(ID, "r-elsewhere");
  hass.emit(ID, "r2");
  assert.equal(controller.stale, false, "messages wait for the save's answer");
  held[0].resolve({ saved: true, valid: true, findings: [], revision: "r2" });
  assert.deepEqual(await saving, { kind: "saved", stale: true });
  controller.hostDisconnected();
});

test("only the latest preview is answered (U-22)", async () => {
  const hass = hassWith();
  const held = hass.hold("validate");
  const controller = await loaded(hass);
  controller.setDraft(renamed(controller.draft as ServiceData, "One"));
  const first = controller.preview();
  controller.setDraft(renamed(controller.draft as ServiceData, "Two"));
  const second = controller.preview();
  await settle();
  held[1].resolve({ valid: true, findings: [{ code: "two" }] });
  held[0].resolve({ valid: true, findings: [{ code: "one" }] });
  assert.equal(await first, null, "the older preview is superseded");
  assert.deepEqual(await second, { result: { valid: true, findings: [{ code: "two" }] } });
});
