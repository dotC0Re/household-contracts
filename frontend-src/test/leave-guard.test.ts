import assert from "node:assert/strict";
import { test } from "node:test";

import { guardsLink, guardsRoute, RevisionTracker } from "../src/leave-guard.ts";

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

test("a change from elsewhere makes the page stale", () => {
  const tracker = new RevisionTracker("r1");
  assert.equal(tracker.onMessage("r1"), false);
  assert.equal(tracker.onMessage("r2"), true);
  assert.equal(tracker.isStale, true);
});

test("the page's own save is not a change from elsewhere", () => {
  // The change message arrives before the save returns.
  const early = new RevisionTracker("r1");
  early.startSave();
  assert.equal(early.onMessage("r2"), false);
  assert.equal(early.saved("r2"), false);
  assert.equal(early.revision, "r2");
  // The change message arrives after the save returned.
  const late = new RevisionTracker("r1");
  late.startSave();
  assert.equal(late.saved("r2"), false);
  assert.equal(late.onMessage("r2"), false);
  assert.equal(late.onMessage("r3"), true);
});

test("a change from elsewhere during the save is detected", () => {
  const tracker = new RevisionTracker("r1");
  tracker.startSave();
  tracker.onMessage("r2");
  tracker.onMessage("r9");
  assert.equal(tracker.saved("r2"), true);
});

test("a failed save checks the messages that arrived meanwhile", () => {
  const quiet = new RevisionTracker("r1");
  quiet.startSave();
  assert.equal(quiet.failed(), false);
  const busy = new RevisionTracker("r1");
  busy.startSave();
  busy.onMessage("r5");
  assert.equal(busy.failed(), true);
  const rejected = new RevisionTracker("r1");
  rejected.startSave();
  rejected.rejectedStale();
  assert.equal(rejected.isStale, true);
});
