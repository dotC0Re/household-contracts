import assert from "node:assert/strict";
import { test } from "node:test";

import { describeError, errorCode, errorMessage, errorTexts } from "../../src/core/api.ts";
import { commandError } from "../helpers/fake-hass.ts";

test("errors are told apart by their code, not their translation key (U-21)", () => {
  // The backend sends `not_loaded` with the translation key `hub_not_loaded`.
  assert.equal(errorCode(commandError("not_loaded", "hub_not_loaded")), "not_loaded");
  assert.equal(errorCode(commandError("stale")), "stale");
  assert.equal(errorCode({ message: "no code" }), "unknown_error");
  assert.equal(errorCode(null), "unknown_error");
  assert.equal(errorCode(3), "unknown_error");
  assert.equal(errorMessage(commandError("stale", "stale", "Changed elsewhere")), "Changed elsewhere");
});

test("a failed command is described in the user's language (U-28)", () => {
  const t = (key: string, values?: Record<string, string | number>) => (values ? `${key}(${JSON.stringify(values)})` : key);
  assert.equal(describeError(commandError("not_loaded", "hub_not_loaded"), t), "error.not_loaded");
  assert.equal(describeError({ code: "invalid_format", message: "Bad" }, t), 'error.other({"message":"Bad"})');
  const own = errorTexts("billing.error", ["not_loaded", "unknown_contract"]);
  assert.equal(describeError(commandError("not_loaded"), t, own), "billing.error.not_loaded");
  assert.equal(describeError(commandError("stale"), t, own), "error.stale");
  assert.equal(describeError(new Error("Lost"), t, own), 'billing.error.other({"message":"Lost"})');
});
