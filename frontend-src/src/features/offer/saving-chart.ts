/**
 * The cumulative saving of an offer as an inline SVG line chart: month by
 * month, with the bonuses marked, a legend and a hidden table as the text
 * alternative.
 *
 * Spec: CFG-17, CFG-33, F-49.
 */

import { css, html, nothing, svg, type TemplateResult } from "lit";

import type { Translate } from "../../core/i18n.ts";
import { formatAxisMoney, formatDate, formatDelta, formatMoney } from "../../core/format.ts";
import { linePath } from "../../ui/chart.ts";
import { type OfferComparison, savingChart } from "./offer.ts";

/** The colours of the saving line and the bonuses; axes and legend are the shared chart styles. */
export const savingChartStyles = css`
  .chart .line,
  .legend .line {
    fill: none;
    stroke: var(--primary-color);
    stroke-width: 2;
  }
  .chart .bonus {
    stroke: var(--accent-color, #ff9800);
    stroke-dasharray: 3 3;
  }
  .chart .bonus-dot,
  .legend .bonus-dot {
    fill: var(--accent-color, #ff9800);
  }
`;

export interface SavingChartOptions {
  t: Translate;
  locale: string;
  currency: string | undefined;
  /** The chart's width in px (CFG-33); the 720-unit frame when not given. */
  width?: number;
}

export function renderSavingChart(view: OfferComparison, options: SavingChartOptions): TemplateResult | typeof nothing {
  if (!view.current || view.months.length === 0) return nothing;
  const { t, locale, currency } = options;
  const chart = savingChart(view, options.width);
  const money = (value: number | null) => formatMoney(value, currency, locale);
  const axisMoney = (value: number) => formatAxisMoney(value, currency, locale);
  const right = chart.left + chart.plotWidth;
  const bottom = chart.top + chart.plotHeight;
  return html`<figure class="chart">
    <figcaption><h3>${t("offer.chart.title")}</h3></figcaption>
    <svg viewBox="0 0 ${chart.width} ${chart.height}" aria-hidden="true" focusable="false">
      ${chart.ticks.map(
        (tick) => svg`<line class=${tick.value === 0 ? "axis" : "grid"} x1=${chart.left} x2=${right} y1=${tick.y} y2=${tick.y}></line>
          <text x=${chart.left - 6} y=${tick.y + 4} text-anchor="end">${axisMoney(tick.value)}</text>`,
      )}
      ${chart.bonuses.map((b) => svg`<line class="bonus" x1=${b.x} x2=${b.x} y1=${chart.top} y2=${bottom}></line>`)}
      <path class="line" d=${linePath(chart.points)}></path>
      ${chart.bonuses.map((b) => {
        const point = chart.points[view.months.findIndex((m) => m.month === b.month)];
        return point ? svg`<circle class="bonus-dot" cx=${point.x} cy=${point.y} r="3.5"></circle>` : nothing;
      })}
      ${chart.labels.map((l) => svg`<text x=${l.x} y=${chart.height - 6} text-anchor="middle">${l.month}</text>`)}
    </svg>
    <ul class="legend">
      <li>
        <svg viewBox="0 0 18 12" aria-hidden="true"><path class="line" d="M1 6H17"></path></svg>${t("offer.chart.line")}
      </li>
      ${chart.bonuses.length
        ? html`<li>
            <svg viewBox="0 0 18 12" aria-hidden="true"><circle class="bonus-dot" cx="9" cy="6" r="3.5"></circle></svg>${t("offer.chart.bonus")}
          </li>`
        : nothing}
      <li>${t("offer.chart.axis")}</li>
    </ul>
    <div class="visually-hidden">
      <table>
      <caption>${t("offer.chart.values")}</caption>
      <thead>
        <tr>
          <th scope="col">${t("offer.chart.month")}</th>
          <th scope="col">${t("offer.column.current")}</th>
          <th scope="col">${t("offer.column.offer")}</th>
          <th scope="col">${t("section.bonuses")}</th>
          <th scope="col">${t("offer.chart.cumulative")}</th>
        </tr>
      </thead>
      <tbody>
        ${view.months.map(
          (m) => html`<tr>
            <th scope="row">${m.last ? t("offer.result.month_ref", { month: m.month, date: formatDate(m.last, locale) }) : m.month}</th>
            <td>${money(m.current)}</td>
            <td>${money(m.offer)}</td>
            <td>${m.bonuses ? money(m.bonuses) : "–"}</td>
            <td>${formatDelta(m.cumulative, currency, locale)}</td>
          </tr>`,
        )}
      </tbody>
      </table>
    </div>
  </figure>`;
}
