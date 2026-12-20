// The shared controls (T-CFG-14, CFG-26 to CFG-28): help behind an info
// button and still referenced, the segmented toggle on radio buttons, and
// the collapsible group with its summary.
import "../helpers/dom.ts";

import assert from "node:assert/strict";
import { test } from "node:test";

import { html, render } from "lit";

import { durationField, fieldGroup, GroupState, inputField, segmentedField } from "../../src/forms/controls.ts";
import { formStyles } from "../../src/ui/styles/form.ts";
import { settle, text } from "../helpers/dom.ts";

function host(): HTMLElement {
  const element = document.createElement("div");
  document.body.append(element);
  return element;
}

const plain = { own: [], found: [] };

test("a help text is hidden behind an info button and still describes its input (CFG-28)", () => {
  const root = host();
  render(inputField({ ...plain, id: "x-start", label: "Start", help: "First day.", helpLabel: "Help", type: "date", value: "", onInput: () => {} }), root);
  const input = root.querySelector("input") as HTMLInputElement;
  const helpText = root.querySelector("#x-start-help") as HTMLElement;
  const info = root.querySelector("button.info") as HTMLButtonElement;
  assert.equal(helpText.hidden, true);
  assert.equal(input.getAttribute("aria-describedby"), "x-start-help");
  assert.equal(info.getAttribute("aria-controls"), "x-start-help");
  assert.equal(info.getAttribute("aria-expanded"), "false");
  assert.equal(info.getAttribute("aria-label"), "Help");
  info.click();
  assert.equal(helpText.hidden, false);
  assert.equal(info.getAttribute("aria-expanded"), "true");
  // A re-render keeps what the button set.
  render(inputField({ ...plain, id: "x-start", label: "Start", help: "First day.", helpLabel: "Help", type: "date", value: "2026-01-01", onInput: () => {} }), root);
  assert.equal(helpText.hidden, false);
  info.click();
  assert.equal(helpText.hidden, true);
  root.remove();
});

test("a note the household must see stays visible without an info button (CFG-28)", () => {
  const root = host();
  render(inputField({ ...plain, id: "b-total", label: "Total", help: "All cost lines.", helpVisible: true, type: "decimal", value: "", onInput: () => {} }), root);
  assert.equal((root.querySelector("#b-total-help") as HTMLElement).hidden, false);
  assert.equal(root.querySelector("button.info"), null);
  root.remove();
});

test("a segmented toggle is a group of radio buttons; none is checked while empty (CFG-26)", () => {
  const root = host();
  const chosen: string[] = [];
  const draw = (value: string) =>
    render(
      segmentedField({
        ...plain,
        id: "b-direction",
        label: "Direction",
        value,
        options: [
          ["refund", "Refund"],
          ["back_payment", "Back-payment"],
        ],
        onChange: (next) => chosen.push(next),
      }),
      root,
    );
  draw("");
  const radios = [...root.querySelectorAll<HTMLInputElement>('input[type="radio"]')];
  assert.equal(text(root.querySelector("legend")), "Direction");
  assert.deepEqual(radios.map((r) => r.id), ["b-direction", "b-direction-1"]);
  assert.deepEqual(radios.map((r) => r.name), ["b-direction", "b-direction"]);
  assert.deepEqual(radios.map((r) => r.checked), [false, false]);
  assert.deepEqual([...root.querySelectorAll(".segment")].map((s) => text(s)), ["Refund", "Back-payment"]);
  radios[1].checked = true;
  radios[1].dispatchEvent(new Event("change", { bubbles: true }));
  assert.deepEqual(chosen, ["back_payment"]);
  draw("back_payment");
  assert.deepEqual(radios.map((r) => r.checked), [false, true]);
  root.remove();
});

test("a group shows its summary while closed and opens by itself on a new problem (CFG-27)", async () => {
  const root = host();
  const groups = new GroupState();
  const draw = (problem: boolean) =>
    render(
      fieldGroup({
        id: "term",
        title: "Term and cancellation",
        summary: "12 months · 1 month notice",
        open: groups.isOpen("term", problem),
        problem,
        onToggle: (open) => groups.set("term", open),
        content: html`<input id="x" />`,
      }),
      root,
    );
  draw(false);
  const details = root.querySelector("details") as HTMLDetailsElement;
  assert.equal(details.dataset.group, "term");
  assert.equal(details.open, false);
  assert.equal(text(root.querySelector(".group-summary")), "12 months · 1 month notice");
  assert.equal(text(root.querySelector(".group-title")), "Term and cancellation");
  draw(true);
  assert.equal(details.open, true, "a problem opens it");
  assert.equal(details.classList.contains("has-problem"), true);
  details.open = false;
  await settle();
  draw(true);
  assert.equal(details.open, false, "the same problem does not reopen a group the user closed");
  draw(false);
  draw(true);
  assert.equal(details.open, true, "a new problem opens it again");
  assert.equal(new GroupState(["billing"]).isOpen("billing"), true, "a group can start open");
  root.remove();
});

test("the unit select of a duration keeps the width of its longest option and wraps below the number (T-CFG-25)", () => {
  const root = host();
  const units: [string, string][] = [["days", "Tage"], ["weeks", "Wochen"], ["months", "Monate"]];
  render(
    durationField({ ...plain, id: "x-notice", label: "Kündigungsfrist", number: "3", unit: "weeks", units, numberLabel: "Zahl", unitLabel: "Einheit", onChange: () => {} }),
    root,
  );
  const pair = root.querySelector(".pair") as HTMLElement;
  assert.deepEqual([...pair.children].map((child) => child.tagName), ["INPUT", "SELECT"]);
  // happy-dom lays nothing out: the rules that keep the select uncut.
  const css = formStyles.cssText;
  assert.match(css, /\.pair\s*\{[^}]*display:\s*flex;[^}]*flex-wrap:\s*wrap/);
  assert.match(css, /\.pair > select\s*\{[^}]*flex:\s*0 0 auto;[^}]*width:\s*auto/);
  assert.match(css, /\.pair > input\s*\{[^}]*min-width:\s*0/);
  assert.doesNotMatch(css, /\.pair\s*\{[^}]*grid-template-columns:\s*1fr 1fr/);
});
