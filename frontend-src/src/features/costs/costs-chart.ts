/**
 * The monthly bar chart of the cost overview, drawn as inline SVG without a
 * chart library at the width it is shown at. Colours come from the theme's
 * CSS variables; a hidden table is the text alternative.
 *
 * Spec: CFG-15, CFG-33, F-49.
 */

import { css, html, nothing, svg, type TemplateResult } from "lit";

import type { Translate } from "../../core/i18n.ts";
import { type ChartMonth, chartLayout } from "./costs.ts";
import { linePath } from "../../ui/chart.ts";
import { monthLabelStep } from "../../ui/chart-width.ts";
import { formatAxisMoney, formatMoney, monthNames } from "../../core/format.ts";

/** The colours of the cost series; axes, labels and legend are the shared chart styles. */
export const costsChartStyles = css`
  .chart .fixed {
    /* Not the theme's accent colour: many themes set it equal to the primary
       colour, and the two stacked parts of a bar would look the same (D-158). */
    fill: var(--hc-cost-fixed-color, color-mix(in srgb, var(--primary-color, #03a9f4) 40%, var(--card-background-color, #fff)));
  }
  .chart .consumption {
    fill: var(--hc-cost-consumption-color, var(--primary-color, #03a9f4));
  }
  .chart .income {
    fill: var(--hc-cost-income-color, var(--success-color, #43a047));
  }
  .chart .previous,
  .legend .previous {
    fill: none;
    stroke: var(--primary-text-color);
    stroke-width: 2;
    stroke-dasharray: 5 3;
  }
  .chart .previous-dot {
    fill: var(--primary-text-color);
  }
  .chart .incomplete,
  .legend .incomplete {
    fill: var(--warning-color, #ffa600);
  }
`;

/** One bar segment; projected months are drawn as stripes (mask). */
function rect(x: number, part: { y: number; height: number }, width: number, cls: string, hatched: boolean) {
  if (part.height <= 0) return nothing;
  return svg`<rect class=${cls} x=${x} y=${part.y} width=${width} height=${part.height} mask=${hatched ? "url(#hc-hatch)" : nothing}></rect>`;
}

function swatch(cls: string, hatched = false) {
  // The mask is defined once, in the chart's own SVG of the same shadow root.
  return html`<svg viewBox="0 0 18 12" aria-hidden="true">
    <rect class=${cls} x="0" y="0" width="18" height="12" mask=${hatched ? "url(#hc-hatch)" : nothing}></rect>
  </svg>`;
}

/** Diagonal stripes, the mark of projected values. */
function hatchMask() {
  return svg`<pattern id="hc-stripes" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="6" height="6" fill="#444"></rect>
      <rect width="3" height="6" fill="#fff"></rect>
    </pattern>
    <mask id="hc-hatch" maskContentUnits="userSpaceOnUse">
      <rect x="-10000" y="-10000" width="20000" height="20000" fill="url(#hc-stripes)"></rect>
    </mask>`;
}

export interface ChartOptions {
  months: ChartMonth[];
  t: Translate;
  locale: string;
  currency: string | undefined;
  /** What the chart shows: the household or a service name. */
  title: string;
  hasIncome: boolean;
  /** The chart's width in px (CFG-33); the 720-unit frame when not given. */
  width?: number;
}

/**
 * The chart with its legend and its hidden value table. The table sits in a
 * hidden wrapper: a table is never narrower than its content, so a hidden
 * table itself would widen a narrow page.
 */
export function renderChart(options: ChartOptions): TemplateResult {
  const { months, t, locale, currency } = options;
  const layout = chartLayout(months, options.width);
  const names = monthNames(locale);
  const longNames = monthNames(locale, "long");
  const money = (value: number | null) => formatMoney(value, currency, locale);
  const axisMoney = (value: number) => formatAxisMoney(value, currency, locale);
  const hasPrevious = months.some((m) => m.previous !== null);
  const hasProjected = months.some((m) => m.kind !== "actual");
  const right = layout.left + layout.plotWidth;
  const slot = layout.plotWidth / 12;
  // Fewer month labels where they would overlap (CFG-33).
  const labelStep = monthLabelStep(slot);
  return html`<figure class="chart">
    <figcaption class="visually-hidden">${t("costs.chart.title", { name: options.title })}</figcaption>
    <svg viewBox="0 0 ${layout.width} ${layout.height}" aria-hidden="true" focusable="false">
      <defs>${hatchMask()}</defs>
      ${layout.ticks.map(
        (tick) => svg`<line class=${tick.value === 0 ? "axis" : "grid"} x1=${layout.left} x2=${right} y1=${tick.y} y2=${tick.y}></line>
          <text x=${layout.left - 6} y=${tick.y + 4} text-anchor="end">${axisMoney(tick.value)}</text>`,
      )}
      ${layout.bars.map(
        (bar, index) => svg`<g>
          ${rect(bar.x, bar.fixed, bar.width, "fixed", bar.hatched)}
          ${rect(bar.x, bar.consumption, bar.width, "consumption", bar.hatched)}
          ${rect(bar.x, bar.income, bar.width, "income", bar.hatched)}
          ${months[index].complete
            ? nothing
            : svg`<circle class="incomplete" cx=${bar.x + bar.width / 2} cy=${Math.min(bar.consumption.y, bar.fixed.y, layout.zero) - 6} r="3"></circle>`}
          ${index % labelStep === 0
            ? svg`<text x=${layout.left + index * slot + slot / 2} y=${layout.height - 6} text-anchor="middle">${names[index]}</text>`
            : nothing}
        </g>`,
      )}
      ${hasPrevious
        ? svg`<path class="previous" d=${linePath(layout.line)}></path>
          ${layout.line.map((point) => (point ? svg`<circle class="previous-dot" cx=${point.x} cy=${point.y} r="2.5"></circle>` : nothing))}`
        : nothing}
    </svg>
    <ul class="legend">
      <li>${swatch("fixed")}${t("costs.column.fixed")}</li>
      <li>${swatch("consumption")}${t("costs.column.consumption_costs")}</li>
      ${options.hasIncome ? html`<li>${swatch("income")}${t("costs.income")}</li>` : nothing}
      ${hasProjected ? html`<li>${swatch("consumption", true)}${t("costs.chart.projected")}</li>` : nothing}
      ${hasPrevious
        ? html`<li>
            <svg viewBox="0 0 18 12" aria-hidden="true"><path class="previous" d="M1 6H17"></path></svg>${t("costs.column.previous")}
          </li>`
        : nothing}
      ${months.some((m) => !m.complete)
        ? html`<li>
            <svg viewBox="0 0 18 12" aria-hidden="true"><circle class="incomplete" cx="9" cy="6" r="3"></circle></svg>${t("costs.incomplete")}
          </li>`
        : nothing}
    </ul>
    <div class="visually-hidden">
    <table>
      <caption>${t("costs.chart.values", { name: options.title })}</caption>
      <thead>
        <tr>
          <th scope="col">${t("costs.column.month")}</th>
          <th scope="col">${t("costs.column.fixed")}</th>
          <th scope="col">${t("costs.column.consumption_costs")}</th>
          ${options.hasIncome ? html`<th scope="col">${t("costs.income")}</th>` : nothing}
          <th scope="col">${t("costs.column.previous")}</th>
          <th scope="col">${t("costs.column.state")}</th>
        </tr>
      </thead>
      <tbody>
        ${months.map(
          (m, index) => html`<tr>
            <th scope="row">${longNames[index]}</th>
            <td>${money(m.fixed)}</td>
            <td>${money(m.consumption)}</td>
            ${options.hasIncome ? html`<td>${money(m.income)}</td>` : nothing}
            <td>${money(m.previous)}</td>
            <td>${[t(`costs.kind.${m.kind}`), m.complete ? "" : t("costs.incomplete")].filter(Boolean).join(", ")}</td>
          </tr>`,
        )}
      </tbody>
    </table>
    </div>
  </figure>`;
}
