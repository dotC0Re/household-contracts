import assert from "node:assert/strict";
import { test } from "node:test";

import { guardsLink, guardsRoute } from "../src/leave-guard.ts";

const origin = "http://ha.example.com:8123";
const currentPath = "/household-contracts/service-1";

test("links ask first only with unsaved changes", () => {
  assert.equal(guardsLink("/config", { dirty: false, origin, currentPath }), false);
  assert.equal(guardsLink("/config", { dirty: true, origin, currentPath }), true);
});

test("links that stay on the service page or leave the site do not ask", () => {
  assert.equal(guardsLink("/household-contracts/service-1/", { dirty: true, origin, currentPath }), false);
  assert.equal(guardsLink("https://www.example.org/", { dirty: true, origin, currentPath }), false);
  assert.equal(guardsLink("/config", { dirty: true, origin, currentPath, target: "_blank" }), false);
  assert.equal(guardsLink(null, { dirty: true, origin, currentPath }), false);
  assert.equal(guardsLink("/household-contracts", { dirty: true, origin, currentPath }), true);
  assert.equal(guardsLink("/household-contracts/service-2", { dirty: true, origin, currentPath }), true);
});

test("route changes between services ask first with unsaved changes", () => {
  assert.equal(guardsRoute(true, "s1", null), true);
  assert.equal(guardsRoute(true, "s1", "s2"), true);
  assert.equal(guardsRoute(true, "s1", "s1"), false);
  assert.equal(guardsRoute(false, "s1", null), false);
  assert.equal(guardsRoute(true, null, "s1"), false);
});
