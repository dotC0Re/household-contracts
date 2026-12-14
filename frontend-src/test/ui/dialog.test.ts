// The dialog shell as an element (T-CFG-13, CFG-25): full screen below
// PAR-27, a footer outside the scrolling body, and one "cancel" for Escape
// and the close button. The confirmations are one helper on it.
import "../helpers/dom.ts";

import assert from "node:assert/strict";
import { afterEach, test } from "node:test";

import { html, render } from "lit";

import { confirmDialog, DIALOG_WIDTH, DIALOG_WIDTH_WIDE, HcDialog } from "../../src/ui/dialog.ts";
import { NARROW_QUERY, NARROW_WIDTH, TOUCH_MIN, TOUCH_MIN_NARROW } from "../../src/ui/viewport.ts";
import { baseStyles } from "../../src/ui/styles/base.ts";
import { button, mount, settle, shadow, text, viewport } from "../helpers/dom.ts";

type Dialog = HTMLElement & { open: boolean; heading: string; fullScreen: boolean };

afterEach(() => viewport(1280));

test("the dialog opens modal with its heading and reports Escape and the close button instead of closing", async () => {
  const element = await mount<Dialog>("household-contracts-dialog", { heading: "Delete entry", open: true });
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
  (shadow(element).querySelector("header button.close") as HTMLButtonElement).click();
  assert.equal(cancelled, 2, "the close button is the same cancel");
  assert.equal(shadow(element).querySelector("header button.close")?.getAttribute("aria-label"), "action.close");
  assert.equal(dialog.open, true, "the owner decides whether it closes");
  element.open = false;
  await settle(element as never);
  assert.equal(dialog.open, false);
  element.remove();
});

test("below PAR-27 the dialog fills the screen; wider it is a centred window (CFG-25)", async () => {
  viewport(375);
  const element = await mount<Dialog>("household-contracts-dialog", { heading: "Narrow", open: true });
  const dialog = () => shadow(element).querySelector("dialog") as HTMLDialogElement;
  assert.equal(element.fullScreen, true);
  assert.equal(dialog().className, "full");
  viewport(NARROW_WIDTH);
  await settle(element as never);
  assert.equal(dialog().className, "window", "600 px is wide");
  viewport(NARROW_WIDTH - 1);
  await settle(element as never);
  assert.equal(dialog().className, "full");
  element.remove();
  // The style sheet holds what the classes stand for.
  const styles = String((HcDialog.styles as unknown[]).map(String).join("\n"));
  assert.match(styles, /dialog\.full \{[^}]*height: 100dvh/);
  assert.match(styles, /safe-area-inset-bottom/);
  assert.match(styles, new RegExp(`min\\(${DIALOG_WIDTH}px`));
  assert.match(styles, new RegExp(`min\\(${DIALOG_WIDTH_WIDE}px`));
  assert.equal(NARROW_QUERY, "(max-width: 599.98px)");
});

test("a compact question stays a window and a wide dialog fills a narrow screen (D-156)", async () => {
  viewport(375);
  const question = await mount<Dialog & { compact: boolean }>("household-contracts-dialog", { heading: "Discard?", open: true, compact: true });
  assert.equal(question.fullScreen, false);
  assert.equal((shadow(question).querySelector("dialog") as HTMLDialogElement).className, "window");
  question.remove();
  const styles = String((HcDialog.styles as unknown[]).map(String).join("\n"));
  // The wide width applies to the window only, so "dialog.full" keeps the whole screen.
  assert.match(styles, /:host\(\[wide\]\) dialog\.window \{/);
  assert.doesNotMatch(styles, /:host\(\[wide\]\) dialog \{/);
  assert.match(styles, /dialog\.full footer ::slotted\(button\) \{[^}]*flex: 1 1 0/);
});

test("the footer stays outside the scrolling body (CFG-25)", async () => {
  const host = document.createElement("div");
  document.body.append(host);
  render(
    html`<household-contracts-dialog open heading="Form">
      <p>Field</p>
      <button slot="footer">Cancel</button><button slot="footer" class="primary">Apply</button>
    </household-contracts-dialog>`,
    host,
  );
  const element = host.querySelector("household-contracts-dialog") as Dialog;
  await settle(element as never);
  const root = shadow(element);
  const body = root.querySelector(".body") as HTMLElement;
  const footer = root.querySelector("footer") as HTMLElement;
  assert.equal(body.contains(footer), false);
  assert.equal(body.querySelector("slot:not([name])") !== null, true);
  assert.equal(footer.querySelector('slot[name="footer"]') !== null, true);
  const slotted = (footer.querySelector("slot") as HTMLSlotElement).assignedElements().map((e) => text(e));
  assert.deepEqual(slotted, ["Cancel", "Apply"], "secondary on the left of primary");
  host.remove();
});

test("buttons are at least PAR-28 high, 44 px on a narrow viewport (CFG-26)", () => {
  const styles = String(baseStyles);
  assert.match(styles, new RegExp(`--hc-touch-min: ${TOUCH_MIN}px`));
  assert.match(styles, new RegExp(`@media \\(max-width: 599\\.98px\\) \\{\\s*:host \\{\\s*--hc-touch-min: ${TOUCH_MIN_NARROW}px`));
  assert.match(styles, /button,\s*\.button \{[^}]*min-height: var\(--hc-touch-min\)/);
  assert.match(styles, /button\.icon \{[^}]*min-width: 44px;\s*min-height: 44px/);
  // Theme variables give colours, radii and font sizes; every one has a fallback.
  for (const token of ["--ha-card-border-radius", "--ha-card-box-shadow", "--ha-font-size-m", "--primary-color"]) {
    assert.match(styles, new RegExp(token));
  }
  assert.doesNotMatch(styles.replace(/var\([^;]*\)/g, ""), /#[0-9a-f]{3,6}\b|rgb/i, "no fixed colour outside a fallback");
});

test("a confirm dialog asks with two buttons; cancel, close, Escape and confirm reach their handlers (U-13)", async () => {
  const host = document.createElement("div");
  document.body.append(host);
  const calls: string[] = [];
  render(
    confirmDialog({
      heading: "Discard changes?",
      body: html`<p>All changes are lost.</p>`,
      cancel: "Keep editing",
      confirm: "Discard",
      danger: true,
      onCancel: () => calls.push("cancel"),
      onConfirm: () => calls.push("confirm"),
    }),
    host,
  );
  const element = host.querySelector("household-contracts-dialog") as HTMLElement;
  await settle(element as never);
  assert.equal(text(shadow(element).querySelector("h2")), "Discard changes?");
  assert.equal(text(element.querySelector("p")), "All changes are lost.");
  assert.equal(button(element, "Discard").className, "primary danger", "a destructive answer has the danger tone");
  assert.equal(button(element, "Discard").slot, "footer");
  button(element, "Keep editing").click();
  button(element, "Discard").click();
  shadow(element).querySelector("dialog")?.dispatchEvent(new Event("cancel", { cancelable: true }));
  (shadow(element).querySelector("header button.close") as HTMLButtonElement).click();
  assert.deepEqual(calls, ["cancel", "confirm", "cancel", "cancel"]);
  host.remove();
});
