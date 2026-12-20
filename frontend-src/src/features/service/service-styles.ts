/**
 * The styles of the service page: the "Current" block with its lines, task
 * buttons and "Als Nächstes", the one-line balance, the collapsed History
 * and Advanced, the entry lists and the empty state. Shared parts (buttons,
 * tables and cards, page layout) are in `ui/styles`.
 *
 * Spec: CFG-10, CFG-20, CFG-30, CFG-35, CFG-36, CFG-39, D-132.
 */

import { css } from "lit";

export const servicePageStyles = css`
  :host {
    display: block;
  }
  .page {
    max-width: 1040px;
  }
  :host([narrow]) .page {
    padding: 8px;
  }
  .banner {
    border: 1px solid var(--warning-color);
    border-radius: 12px;
    padding: 12px 16px;
  }
  .banner.error {
    border-color: var(--error-color);
  }
  /* The announced "Gespeichert" line; empty, it takes no room. */
  .saved-message {
    margin: 0;
    color: var(--success-color, var(--primary-text-color));
  }
  .saved-message:empty {
    display: none;
  }
  h2 {
    margin: 0;
    font-size: 18px;
    font-weight: 500;
  }
  h3 {
    margin: 0;
    font-size: 16px;
    font-weight: 500;
  }
  h4 {
    margin: 0;
    font-size: 14px;
    font-weight: 500;
  }
  .current {
    display: grid;
    gap: 8px;
  }
  .current p {
    margin: 0;
  }
  .line1 {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 8px;
    align-items: baseline;
  }
  .line1 strong {
    font-size: 16px;
  }
  .line1 span,
  .line3 {
    color: var(--secondary-text-color);
  }
  .line2 {
    font-size: 15px;
  }
  .components {
    display: grid;
    gap: 4px;
    margin: 8px 0 4px;
    padding: 0;
    list-style: none;
  }
  .components li {
    display: flex;
    justify-content: space-between;
    gap: 16px;
  }
  .tasks {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 4px;
  }
  /* A summary: its text wraps, the chevron stays at the end of the first line (CFG-27). */
  details > summary {
    min-height: var(--hc-touch-min);
    display: flex;
    gap: 4px 12px;
    align-items: center;
  }
  details > summary > .muted,
  details > summary > .summary-text {
    flex: 1;
    min-width: 0;
  }
  .summary-text {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 12px;
    align-items: center;
  }
  details > summary > h2 {
    flex: none;
  }
  .entries,
  .price-detail {
    border-top: 1px solid var(--divider-color);
    padding-top: 4px;
  }
  .entry-lists {
    display: grid;
    gap: 12px;
    padding-top: 8px;
  }
  .entry-list {
    display: grid;
    gap: 4px;
  }
  .next {
    display: grid;
    gap: 4px;
    border-top: 1px solid var(--divider-color);
    padding-top: 8px;
  }
  .next-list {
    display: grid;
    gap: 4px;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .next-list li {
    display: grid;
    grid-template-columns: minmax(120px, auto) 1fr auto;
    gap: 4px 12px;
    align-items: center;
    padding: 4px 0;
  }
  :host([narrow]) .next-list li {
    grid-template-columns: 1fr auto;
  }
  :host([narrow]) .next-list .when {
    grid-column: 1 / -1;
  }
  .next-list li.later {
    color: var(--secondary-text-color);
  }
  .next-list .mark {
    color: var(--warning-color);
    font-weight: 500;
    margin-inline-end: 8px;
  }
  .next-list .mark svg {
    width: 16px;
    height: 16px;
    vertical-align: text-bottom;
    fill: currentColor;
  }
  /* Kind · relative time as one line of text that wraps like text (CFG-35). */
  .next-list .what {
    overflow-wrap: anywhere;
  }
  .next-list .row-actions {
    display: flex;
    gap: 4px;
    align-items: center;
  }
  /* The balance line, its task button and the info button on the first line; the info button never wraps (CFG-20). */
  .balance {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto auto;
    gap: 4px 8px;
    align-items: start;
  }
  .balance > details {
    grid-column: 1;
    display: grid;
    gap: 4px;
    min-width: 0;
  }
  .balance > .balance-task {
    grid-column: 2;
    grid-row: 1;
    align-self: center;
  }
  .balance > button.info {
    grid-column: 3;
    grid-row: 1;
  }
  .balance > .hint {
    grid-column: 1 / -1;
  }
  :host([narrow]) .balance > .balance-task {
    grid-column: 1 / -1;
    grid-row: 2;
    justify-self: start;
  }
  .warning-text {
    color: var(--warning-color);
  }
  .warning-text svg {
    width: 18px;
    height: 18px;
    fill: currentColor;
  }
  .contract-row {
    border-top: 1px solid var(--divider-color);
  }
  .contract-row .row-body {
    display: grid;
    gap: 8px;
    padding: 4px 0 12px;
  }
  .contract-row .row-head {
    display: flex;
    justify-content: flex-end;
  }
  .empty {
    display: grid;
    justify-items: center;
    gap: 12px;
    text-align: center;
    padding: 32px 16px;
  }
  .empty p {
    margin: 0;
  }
  button.link {
    border: 0;
    background: none;
    min-height: 0;
    padding: 0 4px;
    text-decoration: underline;
  }
  /* CFG-39: below PAR-27 one sticky "Erfassen" button at the bottom of the page. */
  .capture {
    position: sticky;
    bottom: 0;
    z-index: 2;
    display: flex;
    justify-content: center;
    padding: 8px 0 calc(8px + env(safe-area-inset-bottom, 0px));
    background: linear-gradient(to bottom, transparent, var(--primary-background-color) 40%);
  }
  .capture household-contracts-menu {
    width: 100%;
    max-width: 480px;
  }
`;
