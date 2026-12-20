/**
 * `household-contracts-overview`: one card holding a list, one row per
 * service with its contract, its monthly cost and one "Next" entry, and a
 * total row. Below PAR-27 each service is a card of three lines.
 *
 * Spec: CFG-09, CAL-27, IFC-14, PAR-27, PAR-29, D-160, D-172.
 */

import { css, html, LitElement, nothing, type TemplateResult } from "lit";

import type { Translate } from "../../core/i18n.ts";
import { define } from "../../core/define.ts";
import { describeError, fetchOverview, type Ws } from "../../core/api.ts";
import { contractLabel, formatDate, formatMoney } from "../../core/format.ts";
import { baseStyles } from "../../ui/styles/base.ts";
import { layoutStyles } from "../../ui/styles/layout.ts";
import { CHEVRON_RIGHT_ICON, icon, WARNING_ICON } from "../../ui/icons.ts";
import { NarrowController } from "../../ui/viewport.ts";
import type { OverviewResult, OverviewService } from "../../core/types.ts";
import { fixedOnly, isProblem, listRows, nextEntry, type NextEntry, readMonthlyCost, totalOf } from "./overview.ts";

/** The integration page, where services are added (F-40). */
export const INTEGRATION_PAGE = "/config/integrations/integration/household_contracts";

/** PAR-29 `list_max_width`: the list's width at most, centred. */
export const LIST_MAX_WIDTH = 1040;

export class HcOverview extends LitElement {
  static override properties = {
    ws: { attribute: false },
    currency: { attribute: false },
    t: { attribute: false },
    locale: { attribute: false },
    basePath: { attribute: false },
    result: { state: true },
    error: { state: true },
  };

  declare ws: Ws;
  /** Home Assistant's currency, used where an answer brings none. */
  declare currency: string | undefined;
  declare t: Translate;
  declare locale: string;
  declare basePath: string;
  declare result: OverviewResult | null;
  /** The failed command's error, described at render in the current language. */
  declare error: unknown;
  private loading = false;
  /** Below PAR-27 the rows are cards of three lines (CFG-09). */
  private readonly viewport = new NarrowController(this);

  constructor() {
    super();
    this.t = (key) => key;
    this.locale = "en";
    this.basePath = "/household-contracts";
    this.result = null;
    this.error = null;
  }

  static override styles = [
    baseStyles,
    layoutStyles,
    css`
      :host {
        display: block;
      }
      .page {
        max-width: ${LIST_MAX_WIDTH}px;
        gap: 12px;
      }
      .head {
        justify-content: flex-end;
      }
      .list {
        padding: 0;
        overflow: hidden;
      }
      ul {
        list-style: none;
        margin: 0;
        padding: 0;
      }
      li + li {
        border-top: 1px solid var(--divider-color);
      }
      .heading {
        padding: 12px 16px 4px;
        font-size: var(--hc-font-s, 12px);
        font-weight: 500;
        color: var(--secondary-text-color);
        text-transform: uppercase;
        letter-spacing: 0.05em;
      }
      a.row {
        display: grid;
        grid-template-columns: minmax(0, 2fr) minmax(0, 1fr) minmax(0, 2fr) 24px;
        gap: 4px 16px;
        align-items: center;
        min-height: 56px;
        max-height: 72px;
        padding: 8px 16px;
        color: inherit;
        text-decoration: none;
        box-sizing: border-box;
      }
      a.row:hover {
        background: var(--secondary-background-color);
      }
      .name {
        display: grid;
        min-width: 0;
      }
      .name strong {
        font-weight: 500;
      }
      .secondary,
      .none {
        color: var(--secondary-text-color);
        font-size: var(--ha-font-size-s, 13px);
      }
      .name > *,
      .next-text,
      .next-part {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .cost {
        text-align: end;
        white-space: nowrap;
      }
      .cost .secondary {
        display: block;
      }
      .next {
        display: flex;
        gap: 6px;
        align-items: center;
        min-width: 0;
      }
      /* A flex item keeps its text's width unless allowed to shrink; only
         then does the ellipsis show instead of a cut (T-CFG-25). */
      .next-text {
        min-width: 0;
      }
      /* A deadline wraps between date and kind when the cell is narrow, so
         the kind stays readable; each part ends in an ellipsis if needed. */
      .next-text.deadline {
        display: flex;
        flex-wrap: wrap;
        column-gap: 0.3em;
        white-space: normal;
      }
      .next-part {
        max-width: 100%;
      }
      .next.problem {
        color: var(--warning-color);
      }
      .next.unreadable {
        color: var(--error-color);
      }
      .next .svg-icon {
        width: 18px;
        height: 18px;
      }
      .chevron {
        color: var(--secondary-text-color);
      }
      .total {
        display: grid;
        grid-template-columns: minmax(0, 2fr) minmax(0, 1fr) minmax(0, 2fr) 24px;
        gap: 4px 16px;
        padding: 12px 16px;
        font-weight: 500;
        border-top: 1px solid var(--divider-color);
      }
      .total .amount {
        text-align: end;
        white-space: nowrap;
      }
      /* Below PAR-27: a card of three lines per service, the total last (CFG-09). */
      .narrow .list {
        background: none;
        border: 0;
        box-shadow: none;
        overflow: visible;
      }
      .narrow li + li {
        border-top: 0;
      }
      .narrow ul {
        display: grid;
        gap: 8px;
      }
      .narrow a.row,
      .narrow .total {
        grid-template-columns: minmax(0, 1fr) auto;
        max-height: none;
        border: 1px solid var(--divider-color);
        border-radius: var(--hc-radius, 12px);
        background: var(--ha-card-background, var(--card-background-color));
      }
      .narrow .total {
        margin-top: 8px;
      }
      .narrow .name {
        display: contents;
      }
      .narrow .name strong {
        grid-row: 1;
        grid-column: 1;
      }
      .narrow .cost {
        grid-row: 1;
        grid-column: 2;
      }
      .narrow .name .secondary {
        grid-row: 2;
        grid-column: 1 / -1;
      }
      .narrow .next {
        grid-row: 3;
        grid-column: 1 / -1;
      }
      .narrow .chevron {
        display: none;
      }
    `,
  ];

  override connectedCallback(): void {
    super.connectedCallback();
    if (this.ws && !this.result) void this.load();
  }

  protected override willUpdate(): void {
    if (this.ws && !this.result && !this.loading && !this.error) void this.load();
  }

  async load(): Promise<void> {
    this.loading = true;
    try {
      this.result = await fetchOverview(this.ws);
      this.error = null;
    } catch (error) {
      this.error = error ?? new Error("unknown");
    } finally {
      this.loading = false;
    }
  }

  private get shownCurrency(): string | undefined {
    return this.result?.currency ?? this.currency;
  }

  /** An amount per month rounded to whole units, for display only (CAL-27). */
  private perMonth(amount: number): string {
    return formatMoney(amount, this.shownCurrency, this.locale, 0);
  }

  protected override render() {
    const t = this.t;
    if (this.error) {
      return html`<div class="page"><div class="card error-text" role="alert">${describeError(this.error, t)}</div></div>`;
    }
    if (!this.result) return html`<div class="page"><p class="muted" role="status">${t("common.loading")}</p></div>`;
    const services = this.result.services ?? [];
    const total = totalOf(services);
    return html`<div class="page ${this.viewport.narrow ? "narrow" : ""}">
      <div class="head">
        <a class="button small" href=${integrationPage(this.result.entry_id)}>${t("overview.add")}</a>
      </div>
      ${services.length === 0
        ? html`<p>${t("overview.no_services")}</p>`
        : html`<div class="card list">
            <ul>
              ${listRows(services).map((row) =>
                row.type === "heading"
                  ? html`<li class="heading" id="cat-${row.category}">${t(`category.${row.category}`)}</li>`
                  : html`<li>${this.renderRow(row.service)}</li>`,
              )}
            </ul>
            ${total ? this.renderTotal(total.amount, total.without) : nothing}
          </div>`}
    </div>`;
  }

  /** The cost cell: "≈ 79 €/month", with "fixed costs only" or as income (CFG-09, D-160). */
  private costText(service: OverviewService): { main: string; note: string | null } {
    const t = this.t;
    const cost = readMonthlyCost(service.monthly_cost);
    if (!cost) return { main: "–", note: null };
    const amount = this.perMonth(cost.amount);
    return {
      main: t(cost.income ? "overview.cost_income" : "overview.cost", { amount }),
      note: fixedOnly(cost, service.category) ? t("overview.fixed_only") : null,
    };
  }

  /** The "Next" entry as text (CFG-09, D-172). */
  private nextText(entry: NextEntry): string {
    const t = this.t;
    switch (entry.kind) {
      case "unreadable":
        return t("overview.unreadable");
      case "no_contract":
        return t("overview.no_contract");
      case "gaps":
        return t("overview.gaps", { count: entry.count });
      case "issues":
        return t("overview.issues", { count: entry.count });
      case "warning":
        return t(`overview.warning.${entry.direction}`, { amount: formatMoney(entry.amount, this.shownCurrency, this.locale, 0) });
      case "deadline":
        return `${formatDate(entry.deadline.date, this.locale)} ${t(`deadline_kind.${entry.deadline.kind}`)}`;
      case "none":
        return "–";
    }
  }

  /** The "Next" text; a deadline as date and kind, which may wrap apart. */
  private renderNext(entry: NextEntry, next: string): TemplateResult {
    if (entry.kind !== "deadline") return html`<span class="next-text">${next}</span>`;
    return html`<span class="next-text deadline"
      ><span class="next-part">${formatDate(entry.deadline.date, this.locale)}</span>
      <span class="next-part">${this.t(`deadline_kind.${entry.deadline.kind}`)}</span></span
    >`;
  }

  private renderRow(service: OverviewService): TemplateResult {
    const t = this.t;
    const contract = service.contract;
    const cost = this.costText(service);
    const entry = nextEntry(service);
    const next = this.nextText(entry);
    const problem = isProblem(entry);
    const costLabel = cost.note ? `${cost.main}, ${cost.note}` : cost.main;
    return html`<a
      class="row"
      href="${this.basePath}/${encodeURIComponent(service.service_id)}"
      aria-label=${t("overview.row_label", { name: service.name, cost: costLabel, next })}
      data-next=${entry.kind}
      @click=${(e: MouseEvent) => this.open(e, service)}
    >
      <span class="name">
        <strong>${service.name}</strong>
        <span class="secondary">${contract ? contractLabel(contract.supplier, contract.tariff) : "–"}</span>
      </span>
      <span class="cost">${cost.main} ${cost.note ? html`<span class="secondary">${cost.note}</span>` : nothing}</span>
      <span class="next ${problem ? "problem" : entry.kind === "none" ? "none" : ""} ${entry.kind === "unreadable" ? "unreadable" : ""}"
        >${problem ? icon(WARNING_ICON) : nothing}${this.renderNext(entry, next)}</span
      >
      <span class="chevron">${icon(CHEVRON_RIGHT_ICON)}</span>
    </a>`;
  }

  /** "Total ≈ 175 €/month", with the services left out (CFG-09, D-160). */
  private renderTotal(amount: number, without: number): TemplateResult {
    const t = this.t;
    return html`<div class="total" role="status">
      <span>${t("overview.total")}</span>
      <span class="amount">${t("overview.cost", { amount: this.perMonth(amount) })}</span>
      <span class="secondary">${without === 0 ? "" : t(without === 1 ? "overview.without_one" : "overview.without", { count: without })}</span>
    </div>`;
  }

  private open(event: MouseEvent, service: OverviewService): void {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    this.dispatchEvent(
      new CustomEvent("hc-navigate", {
        detail: { path: `${this.basePath}/${encodeURIComponent(service.service_id)}` },
        bubbles: true,
        composed: true,
      }),
    );
  }
}

/** The integration page, on the hub's entry when it is known. */
export function integrationPage(entryId?: string): string {
  return entryId ? `${INTEGRATION_PAGE}#config_entry=${encodeURIComponent(entryId)}` : INTEGRATION_PAGE;
}

define("household-contracts-overview", HcOverview);
