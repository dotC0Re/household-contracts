/**
 * The styles of the service page: its head, banners, findings, sections and
 * the draft bar. Shared parts (buttons, tables and cards, page layout) are in
 * `ui/styles`.
 *
 * Spec: CFG-10, CFG-30, CFG-31, D-132.
 */

import { css } from "lit";

export const servicePageStyles = css`
  :host {
    display: block;
  }
  :host([narrow]) .page {
    padding: 8px;
  }
  .title {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .title h1 {
    font-size: 22px;
  }
  .status {
    font-size: 13px;
  }
  .banner {
    border: 1px solid var(--warning-color);
    border-radius: 12px;
    padding: 12px 16px;
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    align-items: center;
    justify-content: space-between;
  }
  .banner.error {
    border-color: var(--error-color);
  }
  .findings ul {
    margin: 8px 0 0;
    padding-inline-start: 18px;
  }
  .findings li {
    margin: 4px 0;
  }
  .section {
    display: grid;
    gap: 8px;
  }
  .components {
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .contract-grid {
    display: grid;
    gap: 16px;
  }
  .subsection {
    display: grid;
    gap: 8px;
    border-top: 1px solid var(--divider-color);
    padding-top: 8px;
  }
  h4 {
    margin: 0;
    font-size: 14px;
    font-weight: 500;
  }
  .preview ul {
    margin: 4px 0 12px;
    padding-inline-start: 18px;
  }
  .draft-bar {
    position: sticky;
    bottom: 0;
    z-index: 2;
    display: flex;
    flex-wrap: wrap;
    gap: 8px 12px;
    align-items: center;
    justify-content: space-between;
    margin: 0 -16px -16px;
    padding: 8px 16px calc(8px + env(safe-area-inset-bottom, 0px));
    border-top: 1px solid var(--divider-color);
    background: var(--card-background-color);
  }
  :host([narrow]) .draft-bar {
    margin: 0 -8px -8px;
    padding-inline: 8px;
  }
  .draft-bar .actions {
    margin-inline-start: auto;
  }
`;
