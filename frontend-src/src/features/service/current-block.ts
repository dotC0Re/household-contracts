/**
 * The "Current" block of the service page: one card for the contract in
 * force today. Line 1 names it and its term, line 2 its price as on the
 * letter, line 3 how it runs; then the task buttons, "Als Nächstes" and the
 * entries of the contract. A service without a contract today shows one
 * empty state instead.
 *
 * Spec: CFG-10, CFG-35, CFG-37, CFG-39.
 */

import { html, nothing, type TemplateResult } from "lit";

import { formatDate, formatDecimal, formatMoney } from "../../core/format.ts";
import type { Translate } from "../../core/i18n.ts";
import type { Contract, Duration } from "../../core/types.ts";
import { rateOn } from "../../draft/contract-rules.ts";
import { advanceInForce } from "../billing/billing.ts";
import { fixedOnly, readMonthlyCost } from "../overview/overview.ts";
import { unitPriceText } from "../../core/price-units.ts";
import { renderEntryLists } from "./entry-lists.ts";
import type { MenuItem } from "../../ui/menu.ts";
import "../../ui/menu.ts";
import { chevron, syncExpanded } from "../../ui/disclosure.ts";
import { menu } from "./list-view.ts";
import { renderNext } from "./next-list.ts";
import { componentLabel, componentValue, fixedPerMonth, periodOn, unitPriceOf } from "./price-lines.ts";
import { contractName, type SectionContext, type TaskKind } from "./section-context.ts";

/** The four task buttons of the block (CFG-37). */
export const BLOCK_TASKS: TaskKind[] = ["price_change", "bill", "advance", "new_contract"];

export function durationText(value: Duration | null | undefined, t: Translate): string {
  if (!value) return "–";
  return `${value.number} ${t(value.number === 1 ? `unit_one.${value.unit}` : `unit.${value.unit}`)}`;
}

/** Line 1: supplier and tariff, since, open-ended or until (CFG-35). */
function line1(ctx: SectionContext, contract: Contract): TemplateResult {
  const t = ctx.t;
  const term = contract.end
    ? t("current.until", { date: formatDate(contract.end, ctx.locale) })
    : t("current.open_ended");
  return html`<p class="line1"><strong>${contractName(contract)}</strong>
    <span>${t("current.since", { date: formatDate(contract.start, ctx.locale) })}, ${term}</span></p>`;
}

/** Line 2: the unit price, "Grundkosten" and "Gutschriften", the advance and the monthly cost (CFG-35, F-103). */
function line2(ctx: SectionContext, contract: Contract): string[] {
  const t = ctx.t;
  const loc = ctx.locale;
  const parts: string[] = [];
  const period = periodOn(contract, ctx.today);
  if (period) {
    const rate = rateOn(ctx.data.tax_periods, period.valid_from);
    const unit = unitPriceOf(period, rate);
    if (unit !== null) parts.push(unitPriceText(unit, ctx.data.category, ctx.currency, loc));
    // Credits such as a grid-fee reduction apart, both without a sign (F-103).
    const fixed = fixedPerMonth(period, rate);
    if (fixed && fixed.costs !== null) parts.push(t("current.fixed", { amount: formatMoney(fixed.costs, ctx.currency, loc, 2) }));
    if (fixed && fixed.credits !== null) parts.push(t("current.credits", { amount: formatMoney(fixed.credits, ctx.currency, loc, 2) }));
  }
  const advance = advanceInForce(contract, ctx.today);
  if (advance) {
    const months = advance.interval_months ?? 1;
    const amount = formatMoney(advance.amount, ctx.currency, loc, 2);
    parts.push(months === 1 ? t("current.advance", { amount }) : t("current.advance_every", { amount, count: months }));
  }
  const cost = readMonthlyCost(ctx.overview?.monthly_cost);
  if (cost) {
    const amount = formatMoney(cost.amount, ctx.currency, loc, 0);
    parts.push(
      `${t(cost.income ? "overview.cost_income" : "overview.cost", { amount })}${fixedOnly(cost, ctx.data.category) ? ` (${t("overview.fixed_only")})` : ""}`,
    );
  }
  return parts;
}

/** Line 3: how the contract runs, from its renewal rules (CFG-35, DAT-06). */
export function line3(ctx: SectionContext, contract: Contract): string | null {
  const t = ctx.t;
  if (contract.end) return t("current.ends", { date: formatDate(contract.end, ctx.locale) });
  const overview = ctx.overview?.contract;
  const sameContract = overview && (!contract.contract_key || overview.contract_key === contract.contract_key);
  const nextEnd = sameContract ? overview?.next_possible_end ?? null : null;
  const parts: string[] = [];
  if (contract.renewal === "none") {
    if (nextEnd) parts.push(t("current.ends", { date: formatDate(nextEnd, ctx.locale) }));
  } else if (contract.notice_period) {
    const notice = durationText(contract.notice_period, t);
    parts.push(
      nextEnd
        ? t("current.cancellable", { notice, date: formatDate(nextEnd, ctx.locale) })
        : t("current.cancellable_notice", { notice }),
    );
  }
  if (contract.renewal === "fixed" && contract.renewal_months) {
    parts.push(contract.renewal_months === 1 ? t("current.renews_one") : t("current.renews", { count: contract.renewal_months }));
  }
  return parts.length ? parts.join(" · ") : null;
}

/** "Preis im Detail": each component of today's period with its basis; a negative one only here. */
function priceDetail(ctx: SectionContext, contract: Contract): TemplateResult | typeof nothing {
  const period = periodOn(contract, ctx.today);
  if (!period || period.components.length === 0) return nothing;
  const t = ctx.t;
  const rate = rateOn(ctx.data.tax_periods, period.valid_from);
  return html`<details class="price-detail" @toggle=${syncExpanded}>
    <summary aria-expanded="false"><span class="summary-text">${t("current.price_detail")}</span>${chevron()}</summary>
    <ul class="components">
      ${period.components.map(
        (component) => html`<li>
          <span>${componentLabel(component, t)}</span>
          <span class="num">${componentValue(component, rate, ctx.data.category, t, ctx.currency, ctx.locale)}</span>
        </li>`,
      )}
    </ul>
    <p class="muted flush">${t("common.from_date", { date: formatDate(period.valid_from, ctx.locale) })}</p>
  </details>`;
}

/** The block's ⋮ (CFG-35). */
function blockMenu(ctx: SectionContext, contract: Contract, c: number): TemplateResult | typeof nothing {
  const t = ctx.t;
  const period = periodOn(contract, ctx.today);
  const periodIndex = period ? contract.price_periods.indexOf(period) : -1;
  return menu(
    [
      { label: t("action.edit_contract"), run: () => ctx.open({ kind: "contract", index: c }) },
      {
        label: t("action.correct_price"),
        run: () => ctx.open({ kind: "price_period", contract: c, index: periodIndex }),
        disabled: periodIndex < 0,
      },
      { label: t("action.add_bonus"), run: () => ctx.open({ kind: "bonus", contract: c, index: -1 }, true) },
      { label: t("action.delete_contract"), run: () => ctx.remove({ kind: "contract", index: c }), danger: true },
    ],
    `${t("common.actions")}: ${contractName(contract)}`,
  );
}

/** Below PAR-27: one sticky "Erfassen" button with the four tasks as a menu (CFG-39). */
export function captureMenu(ctx: SectionContext, c: number): TemplateResult {
  const items: MenuItem[] = BLOCK_TASKS.map((task) => ({ label: ctx.t(`task.${task}`), run: () => ctx.task(task, { contract: c }) }));
  return html`<div class="capture">
    <household-contracts-menu .text=${ctx.t("task.capture")} .items=${items}></household-contracts-menu>
  </div>`;
}

/** The task buttons; below PAR-27 the sticky "Erfassen" button takes their place (CFG-39). */
export function taskButtons(ctx: SectionContext, c: number): TemplateResult | typeof nothing {
  if (ctx.narrow) return nothing;
  return html`<div class="tasks">
    ${BLOCK_TASKS.map(
      (task) => html`<button data-task=${task} @click=${() => ctx.task(task, { contract: c })}>${ctx.t(`task.${task}`)}</button>`,
    )}
  </div>`;
}

export function renderCurrent(ctx: SectionContext, contract: Contract, c: number): TemplateResult {
  const t = ctx.t;
  const price = line2(ctx, contract);
  const runs = line3(ctx, contract);
  return html`<section class="card current" aria-labelledby="current-h">
    <div class="section-head">
      <h2 id="current-h">${t("current.title")}</h2>
      ${blockMenu(ctx, contract, c)}
    </div>
    ${line1(ctx, contract)}
    ${price.length ? html`<p class="line2">${price.join(" · ")}</p>` : nothing}
    ${priceDetail(ctx, contract)}
    ${runs ? html`<p class="line3">${runs}</p>` : nothing}
    ${taskButtons(ctx, c)} ${renderNext(ctx)}
    <details class="entries" @toggle=${syncExpanded}>
      <summary aria-expanded="false"><span class="summary-text">${t("current.entries")}</span>${chevron()}</summary>
      ${renderEntryLists(ctx, contract, c)}
    </details>
  </section>`;
}

/** No contract today: "Noch kein Vertrag", "Vertrag erfassen" and the tax rate (CFG-10, F-102). */
export function renderEmpty(ctx: SectionContext, showAdvanced: () => void): TemplateResult {
  const t = ctx.t;
  const rate = rateOn(ctx.data.tax_periods, ctx.today);
  return html`<section class="card empty" aria-labelledby="empty-h">
    <h2 id="empty-h">${t("current.empty")}</h2>
    <button class="primary" @click=${() => ctx.task("new_contract")}>${t("task.first_contract")}</button>
    <p class="muted">
      ${rate === null ? t("advanced.no_rate") : t("advanced.rate", { rate: formatDecimal(rate, ctx.locale) })}
      <button class="link" @click=${showAdvanced}>${t("action.change")}</button>
    </p>
    ${renderNext(ctx)}
  </section>`;
}
