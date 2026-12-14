import assert from "node:assert/strict";
import { test } from "node:test";

import { errorCode, errorMessage } from "../src/api.ts";
import { commandError } from "./helpers/fake-hass.ts";

test("errors are told apart by their code, not their translation key (U-21)", () => {
  // The backend sends `not_loaded` with the translation key `hub_not_loaded`.
  assert.equal(errorCode(commandError("not_loaded", "hub_not_loaded")), "not_loaded");
  assert.equal(errorCode(commandError("stale")), "stale");
  assert.equal(errorCode({ message: "no code" }), "unknown_error");
  assert.equal(errorCode(null), "unknown_error");
  assert.equal(errorCode(3), "unknown_error");
  assert.equal(errorMessage(commandError("stale", "stale", "Changed elsewhere")), "Changed elsewhere");
});
