import "../helpers/dom.ts";

import assert from "node:assert/strict";
import { test } from "node:test";

import "../../src/dialog.ts";
import { mount, settle, shadow, text } from "../helpers/dom.ts";

test("the dialog opens modal with its heading and reports Escape instead of closing", async () => {
  const element = await mount<HTMLElement & { open: boolean; heading: string }>("household-contracts-dialog", {
    heading: "Delete entry",
    open: true,
  });
  element.textContent = "Body";
  const dialog = shadow(element).querySelector("dialog") as HTMLDialogElement;
  assert.equal(dialog.open, true);
  assert.equal(text(shadow(element).querySelector("h2")), "Delete entry");
  let cancelled = 0;
  element.addEventListener("hc-dialog-cancel", () => (cancelled += 1));
  const escape = new Event("cancel", { cancelable: true });
  dialog.dispatchEvent(escape);
  assert.equal(cancelled, 1);
  assert.equal(escape.defaultPrevented, true);
  assert.equal(dialog.open, true, "the owner decides whether it closes");
  element.open = false;
  await settle(element as never);
  assert.equal(dialog.open, false);
});
