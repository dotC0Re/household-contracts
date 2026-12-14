/**
 * `household-contracts-costs`: the tab "Costs" (CFG-14, CFG-15). A year
 * selector, the grouped table with subtotals and the household total, the
 * months of a selected service, the monthly chart and the CSV download.
 * It asks only `household_contracts/costs` and stores nothing (SEC-09).
 */

import { css, html, LitElement, nothing, type TemplateResult } from "lit";
import { counted, type Translate } from "../../core/i18n.ts";

import { describeError, fetchCosts, type Hass } from "../../core/api.ts";
import { costsChartStyles, renderChart } from "./costs-chart.ts";
import { costsCsv, csvFileName } from "./costs-csv.ts";
import {
  type TotalsBasis,
  type Block,
  type CostsResult,
  type CostsView,
  type Figures,
  type MonthRow,
  type ServiceRow,
  type YearFigures,
  chartMonths,
  compare,
  missingText,
  normalizeCosts,
  totalOf,
  yearRange,
} from "./costs.ts";
import { MONEY_TOLERANCE } from "../../core/domain.ts";
import { localToday } from "../../core/dates.ts";
import { define } from "../../core/define.ts";
import { formatDate, formatDelta, formatMoney, formatPercent, formatQuantity, monthNames } from "../../core/format.ts";
import { baseStyles } from "../../ui/styles/base.ts";
import { chartStyles } from "../../ui/styles/chart.ts";
import { layoutStyles } from "../../ui/styles/layout.ts";
import { tableStyles } from "../../ui/styles/table.ts";

type Column = "fixed" | "consumption_costs" | "bonuses" | "total";

const COLUMNS: Column[] = ["fixed", "consumption_costs", "bonuses", "total"];
/** Codes of services left out of the overview (IFC-19 `errors`). */
export const ERROR_CODES = new Set(["unreadable", "meter_unreadable", "calculation_failed"]);

function columnValue(value: Figures | null, column: Column, basis: TotalsBasis): number | null {
  if (!value) return null;
  if (column === "fixed") return value.fixed;
  if (column === "consumption_costs") return value.consumptionCosts;
  if (column === "bonuses") return value.bonuses;
  return totalOf(value, basis);
}

export class HcCosts extends LitElement {
  static override properties = {
    hass: { attribute: false },
    t: { attribute: false },
    locale: { attribute: false },
    narrow: { attribute: false },
    year: { state: true },
    result: { state: true },
    view: { state: true },
    error: { state: true },
    loading: { state: true },
    selected: { state: true },
    basis: { state: true },
  };

  declare hass: Hass;
  declare t: Translate;
  declare locale: string;
  declare narrow: boolean;
  declare year: number;
  declare result: CostsResult | null;
  declare view: CostsView | null;
  /** The failed command's error, described at render in the current language. */
  declare error: unknown;
  declare loading: boolean;
  declare selected: string | null;
  declare basis: TotalsBasis;
  /** The newest year: the current year of the first answer. */
  private currentYear: number;
  private request = 0;

  constructor() {
    super();
    this.t = (key) => key;
    this.locale = "en";
    this.narrow = false;
    this.currentYear = Number(localToday().slice(0, 4));
    this.year = this.currentYear;
    this.result = null;
    this.view = null;
    this.error = null;
    this.loading = false;
    this.selected = null;
    this.basis = "before";
  }

  static override styles = [
    baseStyles,
    tableStyles,
    layoutStyles,
    chartStyles,
    costsChartStyles,
    css`
      :host {
        display: block;
      }
      .page {
        grid-template-columns: minmax(0, 1fr);
      }
      .toolbar {
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
        align-items: end;
      }
      .toolbar label {
        display: grid;
        gap: 4px;
        font-size: 13px;
        color: var(--secondary-text-color);
      }
      .toolbar select {
        width: auto;
        min-width: 120px;
      }
      .toolbar .spacer {
        flex: 1;
      }
      table {
        min-width: 720px;
      }
      td,
      th {
        white-space: nowrap;
      }
      td.name,
      th.name {
        white-space: normal;
        min-width: 160px;
      }
      tbody th[colspan] {
        padding-top: 16px;
        color: var(--primary-text-color);
        font-size: 14px;
      }
      tr.subtotal td,
      tr.subtotal th {
        font-weight: 500;
      }
      tfoot td,
      tfoot th {
        font-weight: 500;
        border-bottom: 0;
        border-top: 2px solid var(--divider-color);
        color: var(--primary-text-color);
      }
      tfoot tr + tr td,
      tfoot tr + tr th {
        border-top: 0;
      }
      tr.selected td,
      tr.selected th {
        background: var(--secondary-background-color);
      }
      button.link {
        border: 0;
        padding: 0;
        min-height: 0;
        border-radius: 0;
        text-align: start;
        color: var(--primary-color);
        font-weight: 500;
      }
      .line {
        display: block;
      }
      .sub {
        display: block;
        font-size: 12px;
        color: var(--secondary-text-color);
      }
      .expected {
        font-style: italic;
      }
      .mark {
        color: var(--warning-color);
        font-weight: 700;
        margin-inline-start: 2px;
        cursor: help;
      }
      .up {
        color: var(--error-color);
      }
      .down {
        color: var(--success-color);
      }
      h2 {
        margin-bottom: 8px;
      }
      .head {
        gap: 8px;
        align-items: baseline;
      }
      .error-heading {
        margin: 0 0 4px;
      }
    `,
  ];

  protected override willUpdate(): void {
    if (this.hass && !this.result && !this.loading && !this.error) void this.load(this.year);
  }

  async load(year: number): Promise<void> {
    const request = ++this.request;
    this.loading = true;
    try {
      const result = await fetchCosts(this.hass, year);
      if (request !== this.request) return;
      this.result = result;
      this.view = normalizeCosts(result);
      if (this.view.current) this.currentYear = this.view.year;
      if (this.selected && !this.view.services.some((s) => s.id === this.selected)) this.selected = null;
      this.error = null;
    } catch (error) {
      if (request !== this.request) return;
      this.error = error ?? new Error("unknown");
    } finally {
      if (request === this.request) this.loading = false;
    }
  }

  private selectYear(event: Event): void {
    this.year = Number((event.target as HTMLSelectElement).value);
    void this.load(this.year);
  }

  private toggle(service: ServiceRow): void {
    this.selected = this.selected === service.id ? null : service.id;
  }

  /**
   * Save the year's table as a CSV file made in the browser (CFG-15). Not
   * while an error is shown: the result is then still the previous year's.
   */
  private download(): void {
    if (!this.result || this.error) return;
    const blob = new Blob([costsCsv(this.result, this.locale)], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = csvFileName(this.result.year);
    anchor.style.display = "none";
    this.renderRoot.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 0);
  }

  private money(value: number | null): string {
    return formatMoney(value, this.view?.currency ?? this.hass?.config?.currency, this.locale);
  }

  private mark(text: string): TemplateResult | typeof nothing {
    if (!text) return nothing;
    return html`<span class="mark" title=${text} aria-label=${text} role="img">!</span>`;
  }

  protected override render() {
    const t = this.t;
    const view = this.view;
    const years = yearRange(view?.firstYear ?? this.year, Math.max(this.currentYear, this.year));
    return html`<div class="page">
      <div class="toolbar">
        <label>
          ${t("costs.year")}
          <select @change=${this.selectYear} .value=${String(this.year)}>
            ${years.map((year) => html`<option value=${year} ?selected=${year === this.year}>${year}</option>`)}
          </select>
        </label>
        <label>
          ${t("costs.basis")}
          <select @change=${(e: Event) => (this.basis = (e.target as HTMLSelectElement).value as TotalsBasis)}>
            <option value="before" ?selected=${this.basis === "before"}>${t("costs.basis_before")}</option>
            <option value="after" ?selected=${this.basis === "after"}>${t("costs.basis_after")}</option>
          </select>
        </label>
        <span class="spacer"></span>
        <button @click=${this.download} ?disabled=${!this.result || this.loading || Boolean(this.error)}>${t("costs.download")}</button>
      </div>
      ${this.loading ? html`<p class="muted flush" role="status">${t("common.loading")}</p>` : nothing}
      ${this.error ? html`<div class="card error-text" role="alert">${describeError(this.error, t)}</div>` : nothing}
      ${view && !this.error ? this.renderYear(view) : nothing}
    </div>`;
  }

  private renderYear(view: CostsView): TemplateResult {
    const t = this.t;
    if (!view.services.length && !view.errors.length) return html`<p>${t("costs.no_services")}</p>`;
    const selected = view.services.find((s) => s.id === this.selected) ?? null;
    return html`
      ${view.errors.length
        ? html`<div class="card" role="alert">
            <p class="error-heading">${t("costs.error.heading")}</p>
            <ul class="flush">
              ${view.errors.map((error) => {
                const key = ERROR_CODES.has(error.code) ? error.code : "other";
                return html`<li>${t(`costs.error.${key}`, { name: error.name })}</li>`;
              })}
            </ul>
          </div>`
        : nothing}
      ${view.current
        ? html`<p class="muted flush">
            ${t("costs.current_note", { date: formatDate(view.today, this.locale) })}
          </p>`
        : nothing}
      <section class="card" aria-labelledby="table-title">
        <h2 id="table-title">${t("costs.table_title", { year: view.year })}</h2>
        <div class="scroll">${this.renderTable(view)}</div>
      </section>
      ${selected ? this.renderMonths(view, selected) : nothing}
      <section class="card" aria-labelledby="chart-title">
        <div class="head">
          <h2 id="chart-title">${selected ? t("costs.chart.service", { name: selected.name }) : t("costs.chart.household")}</h2>
          ${selected ? html`<button class="small" @click=${() => (this.selected = null)}>${t("costs.chart.show_household")}</button>` : nothing}
        </div>
        ${renderChart({
          months: chartMonths(view, selected?.id ?? null),
          t,
          locale: this.locale,
          currency: view.currency,
          title: selected?.name ?? t("costs.household"),
          hasIncome: selected ? selected.income : Boolean(view.income),
        })}
      </section>
    `;
  }

  private renderTable(view: CostsView): TemplateResult {
    const t = this.t;
    const current = view.current;
    return html`<table>
      <thead>
        <tr>
          <th class="name" scope="col">${t("costs.column.service")}</th>
          ${COLUMNS.map(
            (column) => html`<th class="num" scope="col">
              ${t(`costs.column.${column}`)}
              ${column === "total" && current ? html`<span class="sub">${t("costs.so_far")} / ${t("costs.expected_year_end")}</span>` : nothing}
            </th>`,
          )}
          <th class="num" scope="col">${t("costs.column.previous")} (${view.year - 1})</th>
          <th class="num" scope="col">${t("costs.column.difference")}</th>
        </tr>
      </thead>
      ${view.blocks.map((block) => this.renderBlock(view, block, t(`costs.group.${block.key}`), t("costs.subtotal", { name: t(`costs.group.${block.key}`) })))}
      ${view.income ? this.renderBlock(view, view.income, t("costs.income"), t("costs.income_total"), true) : nothing}
      <tfoot>
        ${view.income ? this.renderTotalRow(view, t("costs.household_costs"), view.costs, "") : nothing}
        ${view.income ? this.renderTotalRow(view, t("costs.income"), view.income, "", true) : nothing}
        ${this.renderTotalRow(view, view.income ? t("costs.household_net") : t("costs.household_total"), view.net, "")}
      </tfoot>
    </table>`;
  }

  private renderBlock(view: CostsView, block: Block, heading: string, subtotal: string, income = false): TemplateResult {
    return html`<tbody>
      <tr>
        <th colspan="7" scope="colgroup">${heading}</th>
      </tr>
      ${block.rows.map((row) => this.renderServiceRow(view, row))}
      ${block.rows.length > 1 ? this.renderTotalRow(view, subtotal, block, "subtotal", income) : nothing}
    </tbody>`;
  }

  private renderServiceRow(view: CostsView, row: ServiceRow): TemplateResult {
    const t = this.t;
    const selected = this.selected === row.id;
    const consumption = view.current ? (row.soFar?.consumption ?? null) : row.consumption;
    const unitPrice = row.averageUnitPrice;
    return html`<tr class=${selected ? "selected" : ""}>
      <th class="name" scope="row">
        <button class="link" aria-expanded=${selected ? "true" : "false"} aria-controls="months" @click=${() => this.toggle(row)}>
          ${row.name}
        </button>
        ${row.meter && consumption !== null
          ? html`<span class="sub">
              ${formatQuantity(consumption, row.unit, this.locale)}${view.current ? ` ${t("costs.so_far")}` : ""}
              ${unitPrice !== null
                ? html` · ${t("costs.average_price", {
                    price: formatMoney(unitPrice, view.currency, this.locale, 4),
                    unit: row.unit ?? "",
                  })}`
                : nothing}
            </span>`
          : nothing}
        ${row.incompleteMonths ? html`<span class="sub">${counted(t, "costs.months.incomplete", row.incompleteMonths)}</span>` : nothing}
      </th>
      ${this.renderFigures(view, row, row.incompleteMonths, row.income)}
    </tr>`;
  }

  private renderTotalRow(view: CostsView, label: string, figures: YearFigures, cls: string, income = false): TemplateResult {
    return html`<tr class=${cls}>
      <th class="name" scope="row">${label}</th>
      ${this.renderFigures(view, figures, 0, income)}
    </tr>`;
  }

  /** The amount, previous-year and difference cells of a row. */
  private renderFigures(view: CostsView, figures: YearFigures, incompleteMonths: number, income: boolean): TemplateResult {
    const t = this.t;
    const basis = this.basis;
    const cells = COLUMNS.map((column) => {
      const mark = column === "total" ? this.mark(missingText(t, view.current ? figures.soFar : figures.year, incompleteMonths)) : nothing;
      if (!view.current) {
        return html`<td class="num">${this.money(columnValue(figures.year, column, basis))}${mark}</td>`;
      }
      const expectedMark = column === "total" ? this.mark(missingText(t, figures.year, incompleteMonths)) : nothing;
      // Bonuses: those expected later are listed, never added (CAL-16, F-28).
      const expected = column === "bonuses" ? (figures.expectedBonuses || null) : columnValue(figures.year, column, basis);
      const second =
        expected === null
          ? column === "bonuses"
            ? nothing
            : html`<span class="line sub expected">–</span>`
          : html`<span class="line sub expected"
              >${t(column === "bonuses" ? "costs.expected_bonuses" : "costs.expected_amount", { amount: this.money(expected) })}${expectedMark}</span
            >`;
      return html`<td class="num">
        <span class="line">${this.money(columnValue(figures.soFar, column, basis))}${mark}</span>
        ${second}
      </td>`;
    });
    if (!view.current) {
      const comparison = compare(figures.year, figures.previous, basis);
      return html`${cells}
        <td class="num">${this.money(comparison.previous)}${this.mark(missingText(t, figures.previous))}</td>
        <td class="num">${this.renderDelta(comparison, income)}</td>`;
    }
    // CAL-17: the same days of the previous year, and the year against the previous year.
    const soFar = compare(figures.soFar, figures.previousSoFar, basis);
    const year = compare(figures.year, figures.previous, basis);
    return html`${cells}
      <td class="num">
        <span class="line">${this.money(soFar.previous)}${this.mark(missingText(t, figures.previousSoFar))}</span>
        <span class="line sub">${t("costs.whole_year", { amount: this.money(year.previous) })}${this.mark(missingText(t, figures.previous))}</span>
      </td>
      <td class="num">
        <span class="line">${this.renderDelta(soFar, income)}</span>
        <span class="line sub expected">${this.renderDelta(year, income)}</span>
      </td>`;
  }

  /** A difference; more costs show as "up" (worse), more income as "down" (better). */
  private renderDelta(comparison: ReturnType<typeof compare>, income = false): TemplateResult {
    const t = this.t;
    if (comparison.delta === null) return html`–`;
    const delta = income ? -comparison.delta : comparison.delta;
    const cls = delta > MONEY_TOLERANCE ? "up" : delta < -MONEY_TOLERANCE ? "down" : "";
    const percent = formatPercent(comparison.percent, this.locale);
    return html`<span class=${cls}>${formatDelta(comparison.delta, this.view?.currency, this.locale)}${percent ? ` (${percent})` : ""}</span>${comparison.complete
      ? nothing
      : this.mark(t("costs.comparison_incomplete"))}`;
  }

  private renderMonths(view: CostsView, service: ServiceRow): TemplateResult {
    const t = this.t;
    const names = monthNames(this.locale, "long");
    return html`<section class="card" id="months" aria-labelledby="months-title">
      <div class="head">
        <h2 id="months-title">${t("costs.months_title", { name: service.name, year: view.year })}</h2>
        <button class="small" @click=${() => (this.selected = null)}>${t("costs.close_months")}</button>
      </div>
      <div class="scroll">
        <table>
          <thead>
            <tr>
              <th class="name" scope="col">${t("costs.column.month")}</th>
              <th class="num" scope="col">${t("costs.column.fixed")}</th>
              <th class="num" scope="col">${t("costs.column.consumption_costs")}</th>
              ${service.meter ? html`<th class="num" scope="col">${t("costs.column.consumption")}</th>` : nothing}
              <th class="num" scope="col">${t("costs.column.bonuses")}</th>
              <th class="num" scope="col">${t("costs.column.total")}</th>
              <th class="num" scope="col">${t("costs.column.previous")} (${view.year - 1})</th>
              <th class="num" scope="col">${t("costs.column.difference")}</th>
            </tr>
          </thead>
          <tbody>
            ${service.months.map((month) => this.renderMonth(service, month, names[month.month - 1]))}
          </tbody>
        </table>
      </div>
    </section>`;
  }

  private renderMonth(service: ServiceRow, month: MonthRow, name: string): TemplateResult {
    const t = this.t;
    const basis = this.basis;
    const f = month.figures;
    const projected = month.kind !== "actual";
    const cls = projected ? "num expected" : "num";
    const noProjection = month.kind === "projected" && (month.projection === "unavailable" || month.projection === null) && !f.complete;
    return html`<tr>
      <th class="name" scope="row">
        ${name}
        ${projected ? html`<span class="sub expected">${t(`costs.kind.${month.kind}`)}</span>` : nothing}
      </th>
      <td class=${cls}>${this.money(f.fixed)}</td>
      <td class=${cls}>${this.money(f.consumptionCosts)}</td>
      ${service.meter ? html`<td class=${cls}>${formatQuantity(month.consumption, service.unit, this.locale)}</td>` : nothing}
      <td class=${cls}>${this.money(f.bonuses)}</td>
      <td class=${cls}>${this.money(totalOf(f, basis))}${this.mark(missingText(t, f, 0, noProjection))}</td>
      <td class="num">${this.money(totalOf(month.previous, basis))}${this.mark(missingText(t, month.previous))}</td>
      <td class="num">${this.renderDelta(compare(f, month.previous, basis), service.income)}</td>
    </tr>`;
  }
}

define("household-contracts-costs", HcCosts);
