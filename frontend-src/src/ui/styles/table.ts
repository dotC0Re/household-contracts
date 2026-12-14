/**
 * Lists: tables on a wide viewport (full width, rows with a divider, numbers
 * right-aligned) and cards below PAR-27 with a primary and a secondary line;
 * both end in the entry's overflow menu.
 *
 * Spec: U-12, CFG-30.
 */

import { css } from "lit";

export const tableStyles = css`
  table {
    border-collapse: collapse;
    width: 100%;
  }
  th,
  td {
    text-align: start;
    padding: 6px 8px;
    border-bottom: 1px solid var(--divider-color);
    vertical-align: top;
  }
  th {
    color: var(--secondary-text-color);
    font-weight: 500;
    font-size: 13px;
  }
  td.num,
  th.num {
    text-align: end;
    font-variant-numeric: tabular-nums;
  }
  tr.inactive td {
    color: var(--secondary-text-color);
  }
  tr.has-findings td:first-child {
    box-shadow: inset 3px 0 0 var(--error-color);
  }
  td.actions-cell {
    width: 1%;
    padding-block: 0;
    vertical-align: middle;
    text-align: end;
  }
  .table-wrap {
    overflow-x: auto;
  }
  ul.cards {
    display: grid;
    gap: 8px;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .list-card {
    display: flex;
    align-items: center;
    gap: 4px;
    border: 1px solid var(--divider-color);
    border-radius: var(--hc-field-radius, 8px);
    padding-inline-end: 4px;
  }
  .list-card.has-findings {
    box-shadow: inset 3px 0 0 var(--error-color);
  }
  .card-main {
    flex: 1;
    min-width: 0;
    display: grid;
    gap: 2px;
    justify-items: start;
    padding: 8px 12px;
    border: 0;
    background: none;
    color: inherit;
    font: inherit;
    text-align: start;
    min-height: var(--hc-touch-min, 44px);
  }
  button.card-main {
    border-radius: var(--hc-field-radius, 8px);
  }
  .card-primary {
    font-weight: 500;
    overflow-wrap: anywhere;
  }
  .card-secondary {
    color: var(--secondary-text-color);
    font-size: var(--hc-font-s, 12px);
    overflow-wrap: anywhere;
  }
  .list-card.inactive .card-primary {
    color: var(--secondary-text-color);
  }
`;
