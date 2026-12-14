/**
 * A DOM for the element tests (ARC-15, F-75): a happy-dom window whose DOM
 * classes become globals before Lit and the panel's elements load. Import it
 * first in a test file; Node runs each test file in its own process, so the
 * globals never reach the logic tests.
 */

import { after } from "node:test";

import { Window } from "happy-dom";

export const window = new Window({ url: "http://ha.example.com:8123/household-contracts" });

const target = globalThis as unknown as Record<string, unknown>;
const source = window as unknown as Record<string, unknown>;
/**
 * Node has its own events and event targets; elements of happy-dom only
 * dispatch happy-dom's, so these replace Node's. Timers, URL, Blob and Intl
 * stay Node's, so `mock.timers` keeps working.
 */
const REPLACED = new Set([
  "Event",
  "EventTarget",
  "CustomEvent",
  "UIEvent",
  "KeyboardEvent",
  "MouseEvent",
  "FocusEvent",
  "InputEvent",
  "SubmitEvent",
]);

for (const key of Object.getOwnPropertyNames(window)) {
  if (key in target && !REPLACED.has(key)) continue;
  try {
    target[key] = source[key];
  } catch {
    // A read-only global of Node (e.g. `navigator`) stays as it is.
  }
}
target.window = window;

after(async () => {
  await window.happyDOM.abort();
  await window.happyDOM.close();
});

/**
 * Set the viewport width, as a phone (375) or a desktop (1280) would have it.
 * happy-dom evaluates media queries against it and fires their `change`
 * events; it computes no layout, so tests check the classes that drive it.
 */
export function viewport(width: number, height = 812): void {
  window.happyDOM.setViewport({ width, height });
}

/** Let pending promises and Lit's update cycles run. */
export async function settle(element?: Element & { updateComplete?: Promise<unknown> }): Promise<void> {
  for (let i = 0; i < 10; i += 1) {
    await Promise.resolve();
    if (element?.updateComplete) await element.updateComplete;
  }
}

/** Create `tag` with `properties`, add it to the document and wait for its first render. */
export async function mount<T extends HTMLElement>(tag: string, properties: Record<string, unknown> = {}): Promise<T> {
  const element = document.createElement(tag) as T;
  Object.assign(element, properties);
  document.body.appendChild(element);
  await settle(element as T & { updateComplete?: Promise<unknown> });
  return element;
}

/** The shadow root of an element, for queries. */
export function shadow(element: Element): ShadowRoot {
  const root = element.shadowRoot;
  if (!root) throw new Error(`${element.tagName} has no shadow root`);
  return root;
}

/** Type `value` into an input or select and fire its event (`input` or `change`). */
export function enter(control: Element | null, value: string, type: "input" | "change" = "input"): void {
  if (!control) throw new Error("no control");
  (control as HTMLInputElement).value = value;
  control.dispatchEvent(new Event(type, { bubbles: true, composed: true }));
}

/** The text of an element with white space collapsed. */
export function text(element: Element | ShadowRoot | null | undefined): string {
  return (element?.textContent ?? "").replace(/\s+/g, " ").trim();
}

/** The button of `root` whose text is `label` (texts are keys with the default translator). */
export function button(root: Element | ShadowRoot, label: string): HTMLButtonElement {
  const found = [...root.querySelectorAll("button")].find((b) => text(b) === label);
  if (!found) throw new Error(`no button "${label}" in ${[...root.querySelectorAll("button")].map((b) => text(b)).join(" | ")}`);
  return found as HTMLButtonElement;
}

/**
 * The action `label` of an overflow menu in `root` (CFG-30); with `menu`, of
 * the menu whose button name starts with it. Clicking it runs the action as
 * choosing it in the opened menu does.
 */
export function menuItem(root: Element | ShadowRoot, label: string, menu = ""): HTMLButtonElement {
  const menus = [...root.querySelectorAll("household-contracts-menu")].filter((m) =>
    (m.shadowRoot?.querySelector(".trigger")?.getAttribute("aria-label") ?? "").startsWith(menu),
  );
  for (const element of menus) {
    const found = [...(element.shadowRoot?.querySelectorAll('[role="menuitem"]') ?? [])].find((i) => text(i.querySelector(".item-label")) === label);
    if (found) return found as HTMLButtonElement;
  }
  throw new Error(`no menu action "${label}" in ${menus.length} menus`);
}

/** Submit a form as the browser does on Enter or a submit button. */
export function submit(form: Element | null): void {
  if (!form) throw new Error("no form");
  form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
}

// Never hand an element to assert.equal or deepEqual: on a failure Node prints
// its whole object graph, which in happy-dom does not end. Compare booleans or texts.
