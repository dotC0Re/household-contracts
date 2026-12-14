// The overflow menu as an element (T-CFG-16, CFG-26, CFG-30): one button
// that opens the row's actions, keyboard operation, and disabled actions
// with their reason as text.
import "../helpers/dom.ts";

import assert from "node:assert/strict";
import { test } from "node:test";

import "../../src/ui/menu.ts";
import type { MenuItem } from "../../src/ui/menu.ts";
import { mount, settle, shadow, text } from "../helpers/dom.ts";

type Menu = HTMLElement & { items: MenuItem[]; label: string; open: boolean };

async function menu(calls: string[]): Promise<Menu> {
  return mount<Menu>("household-contracts-menu", {
    label: "Actions: Bonus Welcome",
    items: [
      { label: "Edit", run: () => calls.push("edit") },
      { label: "Compare", run: () => calls.push("compare"), disabled: true, reason: "Save the contract first." },
      { label: "Delete", run: () => calls.push("delete"), danger: true },
    ],
  });
}

function key(target: Element, name: string): void {
  target.dispatchEvent(new KeyboardEvent("keydown", { key: name, bubbles: true, composed: true }));
}

test("the menu button opens the actions; a chosen action runs and closes it (CFG-30)", async () => {
  const calls: string[] = [];
  const element = await menu(calls);
  const root = shadow(element);
  const trigger = root.querySelector("button.trigger") as HTMLButtonElement;
  const popup = root.querySelector('[role="menu"]') as HTMLElement;
  assert.equal(trigger.getAttribute("aria-label"), "Actions: Bonus Welcome");
  assert.equal(trigger.getAttribute("aria-haspopup"), "menu");
  assert.equal(trigger.getAttribute("aria-expanded"), "false");
  assert.equal(popup.hidden, true);
  trigger.click();
  await settle(element as never);
  assert.equal(trigger.getAttribute("aria-expanded"), "true");
  assert.equal(popup.hidden, false);
  const items = [...root.querySelectorAll<HTMLButtonElement>('[role="menuitem"]')];
  assert.deepEqual(items.map((i) => text(i.querySelector(".item-label"))), ["Edit", "Compare", "Delete"]);
  assert.equal(root.activeElement === items[0], true, "focus on the first action");
  items[2].click();
  await settle(element as never);
  assert.deepEqual(calls, ["delete"]);
  assert.equal(popup.hidden, true);
  element.remove();
});

test("a disabled action shows its reason as text and does not run (CFG-30)", async () => {
  const calls: string[] = [];
  const element = await menu(calls);
  const root = shadow(element);
  (root.querySelector("button.trigger") as HTMLButtonElement).click();
  await settle(element as never);
  const compare = root.querySelectorAll<HTMLButtonElement>('[role="menuitem"]')[1];
  assert.equal(compare.getAttribute("aria-disabled"), "true");
  const reason = root.getElementById(compare.getAttribute("aria-describedby") ?? "");
  assert.equal(text(reason), "Save the contract first.");
  compare.click();
  await settle(element as never);
  assert.deepEqual(calls, []);
  assert.equal(element.open, true, "it stays open");
  element.remove();
});

test("the arrow keys open and move, Escape closes and returns to the button (CFG-08)", async () => {
  const element = await menu([]);
  const root = shadow(element);
  const trigger = root.querySelector("button.trigger") as HTMLButtonElement;
  key(trigger, "ArrowUp");
  await settle(element as never);
  const items = [...root.querySelectorAll<HTMLButtonElement>('[role="menuitem"]')];
  assert.equal(root.activeElement === items[2], true, "ArrowUp opens on the last action");
  key(items[2], "ArrowDown");
  assert.equal(root.activeElement === items[0], true, "wraps to the first");
  key(items[0], "End");
  assert.equal(root.activeElement === items[2], true);
  key(items[2], "Home");
  assert.equal(root.activeElement === items[0], true);
  key(items[0], "Escape");
  await settle(element as never);
  assert.equal(element.open, false);
  assert.equal(root.activeElement === trigger, true);
  // A press outside closes it.
  trigger.click();
  await settle(element as never);
  document.body.dispatchEvent(new Event("pointerdown", { bubbles: true, composed: true }));
  await settle(element as never);
  assert.equal(element.open, false);
  element.remove();
});
