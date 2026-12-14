/**
 * Charts drawn as inline SVG: axes, grid lines, labels and the legend below.
 * The series colours belong to each chart.
 *
 * Spec: F-49, U-12, CFG-33.
 */

import { css } from "lit";

export const chartStyles = css`
  figure {
    margin: 0;
  }
  .chart svg {
    display: block;
    width: 100%;
    height: auto;
    overflow: visible;
  }
  /* Charts are laid out at their real width, so this is the size shown (CFG-33). */
  .chart text {
    fill: var(--secondary-text-color);
    font-size: 12px;
  }
  .chart .grid {
    stroke: var(--divider-color);
    stroke-width: 1;
  }
  .chart .axis {
    stroke: var(--secondary-text-color);
    stroke-width: 1;
  }
  .legend {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 16px;
    margin: 8px 0 0;
    padding: 0;
    list-style: none;
    font-size: 12px;
    color: var(--secondary-text-color);
  }
  .legend li {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .legend svg {
    width: 18px;
    height: 12px;
  }
`;
