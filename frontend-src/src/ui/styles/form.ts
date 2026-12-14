/**
 * Forms: fields with their label, hint and messages, fieldsets, check boxes
 * and the rows of the price-component editor. Used by the item form, the bill
 * form and the offer.
 *
 * Spec: CFG-11, U-07, U-08, U-12.
 */

import { css } from "lit";

export const formStyles = css`
  form {
    display: grid;
    gap: 14px;
  }
  .field {
    display: grid;
    gap: 4px;
  }
  label,
  legend {
    font-size: 13px;
    color: var(--secondary-text-color);
  }
  fieldset {
    border: 1px solid var(--divider-color);
    border-radius: 8px;
    padding: 8px 12px 12px;
    margin: 0;
  }
  /* Two controls side by side, such as a number and its unit. */
  .pair {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
  }
  .check {
    display: flex;
    gap: 8px;
    align-items: center;
    color: var(--primary-text-color);
    font-size: 14px;
  }
  .hint {
    font-size: 12px;
    color: var(--secondary-text-color);
  }
  .messages {
    margin: 0;
    padding: 0;
    list-style: none;
    color: var(--error-color);
    font-size: 13px;
  }
  .component {
    display: grid;
    gap: 8px;
    border-top: 1px solid var(--divider-color);
    padding-top: 10px;
  }
  .component:first-of-type {
    border-top: 0;
  }
  .component-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
    gap: 8px;
    align-items: end;
  }
  .buttons {
    padding-top: 8px;
  }
`;
