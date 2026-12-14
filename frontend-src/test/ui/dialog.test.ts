import "../helpers/dom.ts";

import assert from "node:assert/strict";
import { test } from "node:test";

import { html, render } from "lit";

import { confirmDialog } from "../../src/ui/dialog.ts";
import { button, mount, settle, shadow, text } from "../helpers/dom.ts";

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

test("a confirm dialog asks with two buttons; cancel, Escape and confirm reach their handlers (U-13)", async () => {
  const host = document.createElement("div");
  document.body.append(host);
  const calls: string[] = [];
  render(
    confirmDialog({
      heading: "Discard changes?",
      body: html`<p>All changes are lost.</p>`,
      cancel: "Keep editing",
      confirm: "Discard",
      onCancel: () => calls.push("cancel"),
      onConfirm: () => calls.push("confirm"),
    }),
    host,
  );
  const element = host.querySelector("household-contracts-dialog") as HTMLElement;
  await settle(element as never);
  assert.equal(text(shadow(element).querySelector("h2")), "Discard changes?");
  assert.equal(text(element.querySelector("p")), "All changes are lost.");
  assert.equal(button(element, "Discard").className, "primary");
  button(element, "Keep editing").click();
  button(element, "Discard").click();
  shadow(element).querySelector("dialog")?.dispatchEvent(new Event("cancel", { cancelable: true }));
  assert.deepEqual(calls, ["cancel", "confirm", "cancel"]);
  host.remove();
});
