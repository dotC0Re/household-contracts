import assert from "node:assert/strict";
import { test } from "node:test";

import { serviceOf } from "../src/panel.ts";

test("the service of a route path", () => {
  assert.equal(serviceOf("/s1"), "s1");
  assert.equal(serviceOf("/a%20b/"), "a b");
  assert.equal(serviceOf(""), null);
  assert.equal(serviceOf(undefined), null);
});

test("a malformed address opens the overview instead of breaking the panel (U-30)", () => {
  assert.equal(serviceOf("/%E0%A4%A"), null);
  assert.equal(serviceOf("/100%"), null);
});
