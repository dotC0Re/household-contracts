/**
 * `household-contracts-overview`: one card per service, grouped by category,
 * with its current price, next deadline and expected balance.
 *
 * Spec: CFG-09, IFC-14.
 */

import { css, html, LitElement, nothing, type TemplateResult } from "lit";

import type { Translate } from "../../core/i18n.ts";
import { define } from "../../core/define.ts";
import { describeError, fetchOverview, type Ws } from "../../core/api.ts";
import { balanceText, readBalance } from "../../core/balance.ts";
import { contractLabel, formatDate, formatMoney } from "../../core/format.ts";
import { CATEGORIES } from "../../core/domain.ts";
import { baseStyles } from "../../ui/styles/base.ts";
import { layoutStyles } from "../../ui/styles/layout.ts";
import type { OverviewResult, OverviewService } from "../../core/types.ts";

/** The integration page, where services are added (F-40). */
export const INTEGRATION_PAGE = "/config/integrations/integration/household_contracts";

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
        gap: 20px;
      }
      section > h2 {
        margin-bottom: 8px;
      }
      .grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
        gap: 12px;
      }
      a.card {
        display: grid;
        gap: 8px;
        color: inherit;
        text-decoration: none;
      }
      a.card:hover {
        border-color: var(--primary-color);
      }
      .name {
        display: flex;
        gap: 8px;
        align-items: baseline;
        justify-content: space-between;
      }
      dl {
        display: grid;
        grid-template-columns: auto 1fr;
        gap: 4px 12px;
        margin: 0;
        font-size: 13px;
      }
      dt {
        color: var(--secondary-text-color);
      }
      dd {
        margin: 0;
      }
      .badges {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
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

  protected override render() {
    const t = this.t;
    if (this.error) {
      return html`<div class="page"><div class="card error-text" role="alert">${describeError(this.error, t)}</div></div>`;
    }
    if (!this.result) return html`<div class="page"><p class="muted" role="status">${t("common.loading")}</p></div>`;
    const services = this.result.services ?? [];
    const groups = groupByCategory(services);
    return html`<div class="page">
      <div class="head">
        <p class="muted flush">${t("overview.intro")}</p>
        <a class="button" href=${integrationPage(this.result.entry_id)}>${t("overview.add_service")}</a>
      </div>
      ${services.length === 0 ? html`<p>${t("overview.no_services")}</p>` : nothing}
      ${groups.map(
        ([category, list]) => html`<section aria-labelledby="cat-${category}">
          <h2 id="cat-${category}">${t(`category.${category}`)}</h2>
          <div class="grid">${list.map((service) => this.renderCard(service))}</div>
        </section>`,
      )}
    </div>`;
  }

  private renderCard(service: OverviewService): TemplateResult {
    const t = this.t;
    const loc = this.locale;
    const currency = this.result?.currency ?? this.currency;
    const contract = service.contract;
    const deadline = service.next_deadline;
    const gaps = service.gaps?.length ?? 0;
    // Gap issues are counted as gaps already.
    const issues = (service.issues ?? []).filter((key) => key !== "period_gap" && key !== "contract_gap").length;
    const price = service.price;
    const unit = price?.unit ?? null;
    const balance = readBalance(service.balance);
    return html`<a class="card" href="${this.basePath}/${encodeURIComponent(service.service_id)}" @click=${(e: MouseEvent) => this.open(e, service)}>
      <div class="name">
        <h3>${service.name}</h3>
        ${service.meter ? html`<span class="badge">${t("overview.meter")}</span>` : nothing}
      </div>
      <div class="badges">
        ${service.readable === false
          ? html`<span class="badge error">${t("overview.unreadable")}</span>`
          : contract
            ? nothing
            : html`<span class="badge warning">${t("overview.no_contract")}</span>`}
        ${gaps > 0 ? html`<span class="badge error">${t("overview.gaps", { count: gaps })}</span>` : nothing}
        ${issues > 0 ? html`<span class="badge error">${t("overview.issues", { count: issues })}</span>` : nothing}
        ${service.open_deadlines ? html`<span class="badge">${t("overview.open_deadlines", { count: service.open_deadlines })}</span>` : nothing}
      </div>
      <dl>
        ${contract
          ? html`<dt>${t("overview.contract")}</dt>
              <dd>${contractLabel(contract.supplier, contract.tariff)}</dd>
              <dt>${t("overview.runs")}</dt>
              <dd>${formatDate(contract.start, loc)} – ${contract.end ? formatDate(contract.end, loc) : t("contract.open_ended")}</dd>
              ${contract.next_possible_end
                ? html`<dt>${t("overview.next_possible_end")}</dt><dd>${formatDate(contract.next_possible_end, loc)}</dd>`
                : nothing}
              ${contract.guarantee_until
                ? html`<dt>${t("contract.guarantee")}</dt><dd>${t("common.until_date", { date: formatDate(contract.guarantee_until, loc) })}</dd>`
                : nothing}`
          : nothing}
        ${deadline
          ? html`<dt>${t("overview.next_deadline")}</dt>
              <dd>${formatDate(deadline.date, loc)}, ${t(`deadline_kind.${deadline.kind}`)}
                ${deadline.overdue ? html`<span class="badge error">${t("deadline.overdue")}</span>` : nothing}</dd>`
          : nothing}
        ${typeof price?.gross_per_unit === "number"
          ? html`<dt>${t("overview.price_unit")}</dt><dd>${formatMoney(price.gross_per_unit, currency, loc, 4)}${unit ? ` / ${unit}` : ""}</dd>`
          : nothing}
        ${typeof price?.fixed_per_year === "number"
          ? html`<dt>${t("overview.price_year")}</dt><dd>${formatMoney(price.fixed_per_year, currency, loc)}</dd>`
          : nothing}
        ${balance
          ? html`<dt>${t("overview.balance")}</dt>
              <dd>
                ${balanceText(balance.balance, service.category, t, currency, loc)}
                ${balance.low !== null && balance.high !== null
                  ? html`<br /><span class="muted">${t("billing.balance.between", {
                      low: balanceText(balance.low, service.category, t, currency, loc),
                      high: balanceText(balance.high, service.category, t, currency, loc),
                    })}</span>`
                  : nothing}
                ${balance.warning ? html`<br /><span class="badge warning">${t(`billing.warning.${balance.warning}`)}</span>` : nothing}
              </dd>`
          : nothing}
      </dl>
    </a>`;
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

function groupByCategory(services: OverviewService[]): [string, OverviewService[]][] {
  const groups = new Map<string, OverviewService[]>();
  for (const service of services) {
    const list = groups.get(service.category) ?? [];
    list.push(service);
    groups.set(service.category, list);
  }
  const order = (category: string) => {
    const index = (CATEGORIES as readonly string[]).indexOf(category);
    return index < 0 ? CATEGORIES.length : index;
  };
  return [...groups.entries()]
    .sort(([a], [b]) => order(a) - order(b))
    .map(([category, list]) => [category, list.sort((x, y) => x.name.localeCompare(y.name))]);
}

define("household-contracts-overview", HcOverview);
