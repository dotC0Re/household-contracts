/** U-28: every command error shows the panel's text for its code, never the English message. */
import "./helpers/dom.ts";

import assert from "node:assert/strict";
import { mock, test } from "node:test";

import "../src/features/costs/costs-view.ts";
import "../src/features/overview/overview-view.ts";
import "../src/features/service/service-page.ts";
import { electricity, serviceAnswer } from "./fixtures/service.ts";
import { button, enter, mount, settle, shadow, submit, text } from "./helpers/dom.ts";
import { commandError, FakeHass } from "./helpers/fake-hass.ts";

const notLoaded = commandError("not_loaded", "hub_not_loaded", "The household is not loaded.");

test("the overview shows the text of the error's code", async () => {
  const hass = new FakeHass().fail("overview", notLoaded);
  const element = await mount("household-contracts-overview", { ws: hass });
  assert.equal(text(shadow(element).querySelector("[role=alert]")), "error.not_loaded");
});

test("the costs show the text of the error's code", async () => {
  const hass = new FakeHass().fail("costs", commandError("year_out_of_range"));
  const element = await mount("household-contracts-costs", { ws: hass });
  assert.equal(text(shadow(element).querySelector("[role=alert]")), "error.year_out_of_range");
});

test("an unknown code shows the general text with the message", async () => {
  const hass = new FakeHass().fail("overview", { code: "home_assistant_error", message: "Boom" });
  const element = await mount("household-contracts-overview", { ws: hass });
  assert.equal(text(shadow(element).querySelector("[role=alert]")), "error.other");
});

test("loading a service shows the text of the error's code", async () => {
  const hass = new FakeHass().fail("service", notLoaded).answer("overview", { services: [] });
  const element = await mount("household-contracts-service", { ws: hass, serviceId: "s1" });
  assert.equal(text(shadow(element).querySelector("[role=alert]")), "error.not_loaded");
  const gone = new FakeHass().fail("service", commandError("unknown_service")).answer("overview", { services: [] });
  const other = await mount("household-contracts-service", { ws: gone, serviceId: "s1" });
  assert.equal(text(shadow(other).querySelector("[role=alert]")), "service.not_found");
});

test("checking and saving a form show the text of the error's code (CFG-12)", async () => {
  mock.timers.enable({ apis: ["setTimeout"] });
  try {
    const hass = new FakeHass()
      .answer("service", serviceAnswer(electricity()))
      .answer("overview", { services: [] })
      .fail("validate", notLoaded);
    const element = await mount("household-contracts-service", { ws: hass, serviceId: "s1" });
    const root = shadow(element);
    root.querySelector<HTMLDetailsElement>("#advanced")?.setAttribute("open", "");
    button(root.querySelector("#advanced") as Element, "action.add").click();
    await settle(element as never);
    const host = root.querySelector("household-contracts-item-form") as Element;
    const form = shadow(host);
    enter(form.querySelector("input[type=date]"), "2027-01-01");
    enter(form.querySelector("input[inputmode=decimal]"), "19");
    mock.timers.tick(500);
    await settle(element as never);
    await settle(host as never);
    assert.deepEqual(
      [...form.querySelectorAll(".form-notes [role=alert] li")].map((b) => text(b)),
      ["status.validate_failed: error.not_loaded"],
    );

    hass.answer("validate", { valid: true, findings: [] }).fail("save", notLoaded);
    submit(form.querySelector("form"));
    await settle(element as never);
    await settle(host as never);
    assert.deepEqual(
      [...form.querySelectorAll(".form-notes [role=alert] li")].map((b) => text(b)),
      ["error.not_loaded", "status.validate_failed: error.not_loaded"],
    );
  } finally {
    mock.timers.reset();
  }
});
