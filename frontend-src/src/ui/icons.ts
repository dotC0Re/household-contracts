/**
 * The panel's icons as inline SVG paths of the Material Design Icons (Apache
 * 2.0), drawn in the text colour. Inline, because the panel loads nothing from
 * outside (SEC-08).
 *
 * Spec: CFG-26, SEC-08.
 */

import { html, type TemplateResult } from "lit";

/** mdi:menu. */
export const MENU_ICON = "M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z";
/** mdi:arrow-left. */
export const BACK_ICON = "M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z";
/** mdi:close. */
export const CLOSE_ICON =
  "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z";
/** mdi:dots-vertical, the overflow menu. */
export const MORE_ICON =
  "M12,16A2,2 0 0,1 14,18A2,2 0 0,1 12,20A2,2 0 0,1 10,18A2,2 0 0,1 12,16M12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12A2,2 0 0,1 12,10M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8A2,2 0 0,1 10,6A2,2 0 0,1 12,4Z";
/** mdi:information-outline, the help and explanation buttons. */
export const INFO_ICON =
  "M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z";
/** mdi:chevron-down, an open or closed group. */
export const CHEVRON_ICON = "M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z";

/** mdi:chevron-right, a row that opens a page. */
export const CHEVRON_RIGHT_ICON = "M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z";
/** mdi:alert-outline, a problem or a deadline that is due (with a word, never alone). */
export const WARNING_ICON = "M12,2L1,21H23M12,6L19.53,19H4.47M11,10V14H13V10M11,16V18H13V16";

/** An icon of 24 × 24 units; its button carries the accessible name. */
export function icon(path: string): TemplateResult {
  return html`<svg class="svg-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d=${path}></path></svg>`;
}
