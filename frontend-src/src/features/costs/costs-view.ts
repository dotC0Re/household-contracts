/**
 * `household-contracts-costs`, the tab "Costs": a year selector, the grouped
 * table with subtotals and the household total, the months of a selected
 * service, the monthly chart and the CSV download. Below PAR-27 the table is
 * one card per service and the months a list, with the marks as visible
 * notes; on the table a mark opens its text by touch or keyboard. It asks
 * only the costs command and stores nothing.
 *
 * Spec: CFG-14, CFG-15, CFG-30, CFG-33, SEC-09.
 */

import { css, html, LitElement, nothing, type TemplateResult } from "lit";
import { counted, type Translate } from "../../core/i18n.ts";

import { describeError, fetchCosts, type Ws } from "../../core/api.ts";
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
import { pricePerUnit } from "../../core/price-units.ts";
import { baseStyles } from "../../ui/styles/base.ts";
import { chartStyles } from "../../ui/styles/chart.ts";
import { layoutStyles } from "../../ui/styles/layout.ts";
import { tableStyles } from "../../ui/styles/table.ts";
import { NarrowController } from "../../ui/viewport.ts";
import { ChartWidthController } from "../../ui/chart-width.ts";

type Column = "fixed" | "consumption_costs" | "bonuses" | "total";

const COLUMNS: Column[] = ["fixed", "consumption_costs", "bonuses", "total"];
/** Codes of services left out of the overview (IFC-19 `errors`). */
export const ERROR_CODES = new Set(["unreadable", "meter_unreadable", "calculation_failed"]);

/** Whether a row has credits, so far or expected (F-104). */
function hasCredits(figures: YearFigures): boolean {
  return [figures.year, figures.soFar].some((value) => Math.abs(value?.credits ?? 0) > MONEY_TOLERANCE);
}

/** The credits of figures as the negative amount the sub-line shows (F-104). */
function creditAmount(value: Figures | null): number | null {
  return value?.credits === null || value?.credits === undefined ? null : -value.credits;
}

function columnValue(value: Figures | null, column: Column, basis: TotalsBasis): number | null {
  if (!value) return null;
  if (column === "fixed") return value.fixed;
  if (column === "consumption_costs") return value.consumptionCosts;
  if (column === "bonuses") return value.bonuses;
  return totalOf(value, basis);
}

export class HcCosts extends LitElement {
  static override properties = {
    ws: { attribute: false },
    currency: { attribute: false },
    t: { attribute: false },
    locale: { attribute: false },
    year: { state: true },
    result: { state: true },
    view: { state: true },
    error: { state: true },
    loading: { state: true },
    selected: { state: true },
    basis: { state: true },
  };

  declare ws: Ws;
  /** Home Assistant's currency, used where an answer brings none. */
  declare currency: string | undefined;
  declare t: Translate;
  declare locale: string;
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
  /** Below PAR-27 the table is one card per service and the months a list (CFG-30). */
  private readonly viewport = new NarrowController(this);
  /** The chart is laid out at its real width (CFG-33). */
  private readonly chartWidth = new ChartWidthController(this);

  constructor() {
    super();
    this.t = (key) => key;
    this.locale = "en";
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
      /* The credits sub-line belongs to the row above it (F-104). */
      tr.with-credits > * {
        border-bottom: 0;
      }
      tr.credits td,
      tr.credits th {
        padding-top: 0;
        font-size: 12px;
        font-weight: 400;
        color: var(--secondary-text-color);
      }
      tr.credits th.name {
        padding-inline-start: 16px;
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
      details.mark {
        display: inline;
      }
      details.mark > summary {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 24px;
        min-height: 24px;
        vertical-align: middle;
        list-style: none;
        cursor: pointer;
        color: var(--warning-color);
        font-weight: 700;
        border-radius: 4px;
      }
      details.mark > summary::-webkit-details-marker {
        display: none;
      }
      details.mark > summary:focus-visible {
        outline: 2px solid var(--primary-color);
      }
      .mark-note {
        display: block;
        max-width: 240px;
        margin-inline-start: auto;
        white-space: normal;
        text-align: start;
        font-size: 12px;
        color: var(--secondary-text-color);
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
      .cost-cards {
        display: grid;
        gap: 8px;
        margin: 0;
        padding: 0;
        list-style: none;
      }
      .cost-cards h3 {
        margin: 8px 0 0;
        font-size: 14px;
        font-weight: 500;
      }
      .cost-card {
        display: grid;
        gap: 4px;
        border: 1px solid var(--divider-color);
        border-radius: var(--hc-field-radius, 8px);
        padding: 8px 12px;
      }
      .cost-card.selected {
        background: var(--secondary-background-color);
      }
      .cost-card.total {
        border-width: 2px;
      }
      .cost-card .card-main {
        padding: 0;
        min-height: var(--hc-touch-min, 44px);
      }
      .figures {
        display: grid;
        grid-template-columns: auto 1fr;
        gap: 2px 12px;
        margin: 0;
      }
      .figures dt {
        color: var(--secondary-text-color);
      }
      .figures dd {
        margin: 0;
        text-align: end;
        font-variant-numeric: tabular-nums;
      }
      .notes {
        margin: 0;
        padding: 0;
        list-style: none;
        font-size: var(--hc-font-s, 12px);
        color: var(--secondary-text-color);
      }
      .notes li::before {
        content: "! ";
        color: var(--warning-color);
        font-weight: 700;
      }
    `,
  ];

  protected override willUpdate(): void {
    if (this.ws && !this.result && !this.loading && !this.error) void this.load(this.year);
  }

  async load(year: number): Promise<void> {
    const request = ++this.request;
    this.loading = true;
    try {
      const result = await fetchCosts(this.ws, year);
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
    return formatMoney(value, this.view?.currency ?? this.currency, this.locale);
  }

  /** A projected amount, marked with a visible "≈" (CFG-38). */
  private approx(value: number | null): string {
    return value === null ? "–" : `≈ ${this.money(value)}`;
  }

  /**
   * A mark of missing days: a "!" that shows its text when chosen, by touch,
   * keyboard or screen reader, instead of a tooltip (CFG-33).
   */
  private mark(text: string): TemplateResult | typeof nothing {
    if (!text) return nothing;
    return html`<details class="mark"><summary aria-label=${text}>!</summary><span class="mark-note">${text}</span></details>`;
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
        ${this.viewport.narrow ? this.renderCards(view) : html`<div class="scroll">${this.renderTable(view)}</div>`}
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
          width: this.chartWidth.width,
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

  /**
   * The credits of a row as its own line below it, under "Fixed costs": the
   * negative fixed components, which the column leaves out (F-104).
   */
  private renderCreditsRow(view: CostsView, figures: YearFigures, cls: string): TemplateResult | typeof nothing {
    if (!hasCredits(figures)) return nothing;
    const t = this.t;
    const amount = view.current
      ? html`<span class="line">${this.money(creditAmount(figures.soFar))}</span>
          <span class="line expected">${t("costs.expected_amount", { amount: this.approx(creditAmount(figures.year)) })}</span>`
      : this.money(creditAmount(figures.year));
    return html`<tr class="credits ${cls}">
      <th class="name" scope="row">${t("costs.credits")}</th>
      <td class="num">${amount}</td>
      <td></td>
      <td></td>
      <td></td>
      <td></td>
      <td></td>
    </tr>`;
  }

  private renderServiceRow(view: CostsView, row: ServiceRow): TemplateResult {
    const t = this.t;
    const selected = this.selected === row.id;
    const consumption = view.current ? (row.soFar?.consumption ?? null) : row.consumption;
    const unitPrice = row.averageUnitPrice;
    const credits = hasCredits(row);
    return html`<tr class="${selected ? "selected" : ""} ${credits ? "with-credits" : ""}">
      <th class="name" scope="row">
        <button class="link" aria-expanded=${selected ? "true" : "false"} aria-controls="months" @click=${() => this.toggle(row)}>
          ${row.name}
        </button>
        ${row.meter && consumption !== null
          ? html`<span class="sub">
              ${formatQuantity(consumption, row.unit, this.locale)}${view.current ? ` ${t("costs.so_far")}` : ""}
              ${unitPrice !== null
                ? html` · ${t("costs.average_price", {
                    price: pricePerUnit(unitPrice, row.unit, view.currency, this.locale),
                    unit: row.unit ?? "",
                  })}`
                : nothing}
            </span>`
          : nothing}
        ${row.incompleteMonths ? html`<span class="sub">${counted(t, "costs.months.incomplete", row.incompleteMonths)}</span>` : nothing}
      </th>
      ${this.renderFigures(view, row, row.incompleteMonths, row.income)}
    </tr>
    ${credits ? this.renderCreditsRow(view, row, selected ? "selected" : "") : nothing}`;
  }

  private renderTotalRow(view: CostsView, label: string, figures: YearFigures, cls: string, income = false): TemplateResult {
    const credits = hasCredits(figures);
    return html`<tr class="${cls} ${credits ? "with-credits" : ""}">
        <th class="name" scope="row">${label}</th>
        ${this.renderFigures(view, figures, 0, income)}
      </tr>
      ${credits ? this.renderCreditsRow(view, figures, cls) : nothing}`;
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
              >${t(column === "bonuses" ? "costs.expected_bonuses" : "costs.expected_amount", { amount: column === "bonuses" ? this.money(expected) : this.approx(expected) })}${expectedMark}</span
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
        <span class="line sub expected">≈ ${this.renderDelta(year, income)}</span>
      </td>`;
  }

  /** A difference; more costs show as "up" (worse), more income as "down" (better). */
  private renderDelta(comparison: ReturnType<typeof compare>, income = false, marks = true): TemplateResult {
    const t = this.t;
    if (comparison.delta === null) return html`–`;
    const delta = income ? -comparison.delta : comparison.delta;
    const cls = delta > MONEY_TOLERANCE ? "up" : delta < -MONEY_TOLERANCE ? "down" : "";
    const percent = formatPercent(comparison.percent, this.locale);
    return html`<span class=${cls}>${formatDelta(comparison.delta, this.view?.currency, this.locale)}${percent ? ` (${percent})` : ""}</span>${comparison.complete || !marks
      ? nothing
      : this.mark(t("costs.comparison_incomplete"))}`;
  }

  // ------------------------------------------------------------ narrow (CFG-30)

  /** The year as cards: one per service, the subtotals and the household total. */
  private renderCards(view: CostsView): TemplateResult {
    const t = this.t;
    const block = (block: Block, heading: string, subtotal: string, income = false) => html`
      <li><h3>${heading}</h3></li>
      ${block.rows.map((row) => this.renderServiceCard(view, row))}
      ${block.rows.length > 1 ? this.renderTotalCard(view, subtotal, block, income) : nothing}`;
    return html`<ul class="cost-cards">
      ${view.blocks.map((b) => block(b, t(`costs.group.${b.key}`), t("costs.subtotal", { name: t(`costs.group.${b.key}`) })))}
      ${view.income ? block(view.income, t("costs.income"), t("costs.income_total"), true) : nothing}
      ${view.income ? this.renderTotalCard(view, t("costs.household_costs"), view.costs, false, "total") : nothing}
      ${view.income ? this.renderTotalCard(view, t("costs.income"), view.income, true, "total") : nothing}
      ${this.renderTotalCard(view, view.income ? t("costs.household_net") : t("costs.household_total"), view.net, false, "total")}
    </ul>`;
  }

  private renderServiceCard(view: CostsView, row: ServiceRow): TemplateResult {
    const t = this.t;
    const selected = this.selected === row.id;
    const consumption = view.current ? (row.soFar?.consumption ?? null) : row.consumption;
    const unitPrice = row.averageUnitPrice;
    const detail =
      row.meter && consumption !== null
        ? `${formatQuantity(consumption, row.unit, this.locale)}${view.current ? ` ${t("costs.so_far")}` : ""}${
            unitPrice !== null
              ? ` · ${t("costs.average_price", { price: pricePerUnit(unitPrice, row.unit, view.currency, this.locale), unit: row.unit ?? "" })}`
              : ""
          }`
        : "";
    return html`<li class="cost-card ${selected ? "selected" : ""}">
      <button type="button" class="card-main" aria-expanded=${selected ? "true" : "false"} aria-controls="months" @click=${() => this.toggle(row)}>
        <span class="card-primary">${row.name}</span>
        ${detail ? html`<span class="card-secondary">${detail}</span>` : nothing}
      </button>
      ${this.renderCardFigures(view, row, row.incompleteMonths, row.income)}
    </li>`;
  }

  private renderTotalCard(view: CostsView, label: string, figures: YearFigures, income: boolean, cls = ""): TemplateResult {
    return html`<li class="cost-card ${cls}">
      <span class="card-primary">${label}</span>
      ${this.renderCardFigures(view, figures, 0, income)}
    </li>`;
  }

  /** This year, the previous year and the difference, with the marks as notes. */
  private renderCardFigures(view: CostsView, figures: YearFigures, incompleteMonths: number, income: boolean): TemplateResult {
    const t = this.t;
    const basis = this.basis;
    const notes = new Set<string>();
    const note = (text: string) => text && notes.add(text);
    const item = (label: string, value: TemplateResult | string) => html`<dt>${label}</dt><dd>${value}</dd>`;
    const previousLabel = `${t("costs.column.previous")} (${view.year - 1})`;
    let lines: TemplateResult;
    if (!view.current) {
      const comparison = compare(figures.year, figures.previous, basis);
      note(missingText(t, figures.year, incompleteMonths));
      note(missingText(t, figures.previous));
      if (!comparison.complete && comparison.delta !== null) note(t("costs.comparison_incomplete"));
      lines = html`${item(t("costs.column.total"), this.money(totalOf(figures.year, basis)))}
        ${item(previousLabel, this.money(comparison.previous))}
        ${item(t("costs.column.difference"), this.renderDelta(comparison, income, false))}`;
    } else {
      const soFar = compare(figures.soFar, figures.previousSoFar, basis);
      const year = compare(figures.year, figures.previous, basis);
      note(missingText(t, figures.soFar, incompleteMonths));
      note(missingText(t, figures.year, incompleteMonths));
      note(missingText(t, figures.previousSoFar));
      note(missingText(t, figures.previous));
      if ((!soFar.complete && soFar.delta !== null) || (!year.complete && year.delta !== null)) note(t("costs.comparison_incomplete"));
      const expected = totalOf(figures.year, basis);
      lines = html`${item(`${t("costs.column.total")} ${t("costs.so_far")}`, this.money(totalOf(figures.soFar, basis)))}
        ${item(t("costs.expected_year_end"), html`<span class="expected">${this.approx(expected)}</span>`)}
        ${item(previousLabel, html`${this.money(soFar.previous)}<span class="sub">${t("costs.whole_year", { amount: this.money(year.previous) })}</span>`)}
        ${item(t("costs.column.difference"), html`${this.renderDelta(soFar, income, false)}<span class="sub expected">≈ ${this.renderDelta(year, income, false)}</span>`)}`;
    }
    const bonuses = view.current ? figures.expectedBonuses : 0;
    return html`<dl class="figures">${lines}
        ${bonuses ? item(t("costs.column.bonuses"), t("costs.expected_bonuses", { amount: this.money(bonuses) })) : nothing}</dl>
      ${notes.size ? html`<ul class="notes">${[...notes].map((text) => html`<li>${text}</li>`)}</ul>` : nothing}`;
  }

  /** A month as a card: total, previous year and difference, the parts below. */
  private renderMonthCard(service: ServiceRow, month: MonthRow, name: string): TemplateResult {
    const t = this.t;
    const basis = this.basis;
    const f = month.figures;
    const projected = month.kind !== "actual";
    const noProjection = month.kind === "projected" && (month.projection === "unavailable" || month.projection === null) && !f.complete;
    const comparison = compare(f, month.previous, basis);
    const notes = [missingText(t, f, 0, noProjection), missingText(t, month.previous), !comparison.complete && comparison.delta !== null ? t("costs.comparison_incomplete") : ""].filter(Boolean);
    const parts = [
      `${t("costs.column.fixed")} ${this.money(f.fixed)}`,
      ...(Math.abs(f.credits ?? 0) > MONEY_TOLERANCE ? [`${t("costs.credits")} ${this.money(creditAmount(f))}`] : []),
      `${t("costs.column.consumption_costs")} ${this.money(f.consumptionCosts)}`,
      ...(service.meter ? [`${t("costs.column.consumption")} ${formatQuantity(month.consumption, service.unit, this.locale)}`] : []),
      ...(f.bonuses ? [`${t("costs.column.bonuses")} ${this.money(f.bonuses)}`] : []),
    ];
    return html`<li class="cost-card">
      <span class="card-primary ${projected ? "expected" : ""}">${name}${projected ? ` (${t(`costs.kind.${month.kind}`)})` : ""} · ${projected ? this.approx(totalOf(f, basis)) : this.money(totalOf(f, basis))}</span>
      <span class="card-secondary">${parts.join(" · ")}</span>
      <dl class="figures">
        <dt>${t("costs.column.previous")}</dt><dd>${this.money(totalOf(month.previous, basis))}</dd>
        <dt>${t("costs.column.difference")}</dt><dd>${this.renderDelta(comparison, service.income, false)}</dd>
      </dl>
      ${notes.length ? html`<ul class="notes">${notes.map((text) => html`<li>${text}</li>`)}</ul>` : nothing}
    </li>`;
  }

  private renderMonths(view: CostsView, service: ServiceRow): TemplateResult {
    const t = this.t;
    const names = monthNames(this.locale, "long");
    return html`<section class="card" id="months" aria-labelledby="months-title">
      <div class="head">
        <h2 id="months-title">${t("costs.months_title", { name: service.name, year: view.year })}</h2>
        <button class="small" @click=${() => (this.selected = null)}>${t("costs.close_months")}</button>
      </div>
      ${this.viewport.narrow
        ? html`<ul class="cost-cards">${service.months.map((month) => this.renderMonthCard(service, month, names[month.month - 1]))}</ul>`
        : html`<div class="scroll">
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
      </div>`}
    </section>`;
  }

  private renderMonth(service: ServiceRow, month: MonthRow, name: string): TemplateResult {
    const t = this.t;
    const basis = this.basis;
    const f = month.figures;
    const projected = month.kind !== "actual";
    const cls = projected ? "num expected" : "num";
    const noProjection = month.kind === "projected" && (month.projection === "unavailable" || month.projection === null) && !f.complete;
    const amount = (value: number | null) => (projected ? this.approx(value) : this.money(value));
    return html`<tr>
      <th class="name" scope="row">
        ${name}
        ${projected ? html`<span class="sub expected">${t(`costs.kind.${month.kind}`)}</span>` : nothing}
      </th>
      <td class=${cls}>
        ${amount(f.fixed)}
        ${Math.abs(f.credits ?? 0) > MONEY_TOLERANCE ? html`<span class="sub">${t("costs.credits")} ${amount(creditAmount(f))}</span>` : nothing}
      </td>
      <td class=${cls}>${amount(f.consumptionCosts)}</td>
      ${service.meter ? html`<td class=${cls}>${projected ? "≈ " : ""}${formatQuantity(month.consumption, service.unit, this.locale)}</td>` : nothing}
      <td class=${cls}>${amount(f.bonuses)}</td>
      <td class=${cls}>${amount(totalOf(f, basis))}${this.mark(missingText(t, f, 0, noProjection))}</td>
      <td class="num">${this.money(totalOf(month.previous, basis))}${this.mark(missingText(t, month.previous))}</td>
      <td class="num">${this.renderDelta(compare(f, month.previous, basis), service.income)}</td>
    </tr>`;
  }
}

define("household-contracts-costs", HcCosts);
