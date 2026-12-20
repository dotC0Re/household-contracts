/**
 * The parts every collapsible of the panel shares (CFG-27): a native
 * `<details>` whose summary ends in a chevron that turns while open, and
 * whose summary states `aria-expanded`. The native element keeps keyboard
 * operation (Enter and Space on the summary); `syncExpanded` keeps the
 * attribute in step however the element opens or closes. The rotation lives
 * in `styles/base.ts`.
 *
 * Spec: CFG-27, CFG-35, CFG-36.
 */

import { html, type TemplateResult } from "lit";

import { CHEVRON_ICON } from "./icons.ts";

/** The open/closed chevron at the end of a summary, turned while open. */
export function chevron(): TemplateResult {
  return html`<svg class="svg-icon chevron" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d=${CHEVRON_ICON}></path></svg>`;
}

/** `aria-expanded` of a summary for an open state. */
export function expanded(open: boolean): "true" | "false" {
  return open ? "true" : "false";
}

/** The `toggle` handler of a `<details>`: its summary's `aria-expanded` follows `open`. */
export function syncExpanded(event: Event): void {
  const details = event.currentTarget as HTMLDetailsElement | null;
  const summary = Array.from(details?.children ?? []).find((child) => child.tagName === "SUMMARY");
  summary?.setAttribute("aria-expanded", expanded(Boolean(details?.open)));
}
