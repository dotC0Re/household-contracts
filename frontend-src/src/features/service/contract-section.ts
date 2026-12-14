/**
 * The contract card of the service page: its terms, price periods, notices,
 * bonuses and advances, with the billing section at its end. Render functions
 * over a `SectionContext`; the page owns the state.
 *
 * Spec: CFG-10, CFG-11.
 */

import { html, nothing, type TemplateResult } from "lit";

import { displayDec } from "../../core/decimal.ts";
import { componentAmounts, isAdvanceInactive, isAfterEnd, rateOn } from "../../draft/contract-rules.ts";
import { type ItemRef } from "../../draft/draft.ts";
import { formatDate, formatDecimal, formatMoney } from "../../core/format.ts";
import { hasFindings, type PlacedFindings } from "../../draft/findings.ts";
import type { Advance, Bonus, Contract, Notice } from "../../core/types.ts";
import { renderBilling } from "../billing/billing-section.ts";
import {
  contractName,
  rowActions,
  rowClass,
  sectionHead,
  type SectionContext,
  sortedIndexes,
  termItem,
} from "./section-context.ts";

export function renderContract(ctx: SectionContext, contract: Contract, index: number, placed: PlacedFindings): TemplateResult {
  const t = ctx.t;
  const ref: ItemRef = { kind: "contract", index };
  const loc = ctx.locale;
  const duration = (value: Contract["notice_period"]) =>
    value ? `${value.number} ${t(value.number === 1 ? `unit_one.${value.unit}` : `unit.${value.unit}`)}` : "–";
  const term = contract.first_term_end
    ? formatDate(contract.first_term_end, loc)
    : contract.minimum_term
      ? contract.minimum_term === 1
        ? t("contract.month_one")
        : t("contract.months", { count: contract.minimum_term })
      : "–";
  return html`<section class="card section contract-grid" aria-labelledby="contract-h">
    <div class="section-head">
      <div>
        <h2 id="contract-h">${contractName(contract)}</h2>
        <span class="muted">${contract.contract_key ?? t("contract.new_key")}</span>
        ${hasFindings(placed, ref) ? html` <span class="badge error">${t("findings.badge")}</span>` : nothing}
        ${contract.outcome ? html` <span class="badge">${t(`outcome.${contract.outcome}`)}</span>` : nothing}
      </div>
      <div class="actions">
        <button @click=${() => ctx.open(ref)}>${t("action.edit_contract")}</button>
        <button @click=${() => ctx.followUp(index)}>${t("action.follow_up")}</button>
        <button class="danger" @click=${() => ctx.ask({ type: "delete", ref })}>${t("action.delete_contract")}</button>
      </div>
    </div>
    <dl class="terms">
      ${termItem(t("field.start"), formatDate(contract.start, loc))}
      ${termItem(t("field.end"), contract.end ? formatDate(contract.end, loc) : t("contract.open_ended"))}
      ${termItem(t("field.renewal"), t(`option.renewal.${contract.renewal}`))}
      ${termItem(t("contract.term"), term)}
      ${termItem(t("field.notice_period"), duration(contract.notice_period))}
      ${contract.renewal === "indefinite" ? termItem(t("field.renewal_notice"), duration(contract.renewal_notice)) : nothing}
      ${contract.renewal === "fixed" ? termItem(t("field.renewal_months"), String(contract.renewal_months ?? "–")) : nothing}
      ${termItem(
        t("contract.guarantee"),
        contract.guarantee_until
          ? `${contract.guarantee_type ? t(`option.guarantee_type.${contract.guarantee_type}`) + ", " : ""}${t("common.until_date", {
              date: formatDate(contract.guarantee_until, loc),
            })}`
          : "–",
      )}
      ${termItem(t("field.special_preset"), contract.special_preset ? t(`option.special_preset.${contract.special_preset}`) : t("option.category_default"))}
      ${contract.source_ref ? termItem(t("field.source_ref"), contract.source_ref) : nothing}
    </dl>
    ${renderPricePeriods(ctx, contract, index, placed)} ${renderNotices(ctx, contract, index, placed)}
    ${renderBonuses(ctx, contract, index, placed)} ${renderAdvances(ctx, contract, index, placed)}
    ${renderBilling(ctx, contract, index, placed)}
  </section>`;
}

export function renderPricePeriods(ctx: SectionContext, contract: Contract, c: number, placed: PlacedFindings): TemplateResult {
  const t = ctx.t;
  const taxPeriods = ctx.draft?.tax_periods ?? [];
  return html`<div class="section" role="region" aria-labelledby="pp-h">
    ${sectionHead(ctx, "pp-h", t("section.price_periods"), () => ctx.open({ kind: "price_period", contract: c, index: -1 }, true), t("action.add_price_period"))}
    ${contract.price_periods.length === 0
      ? html`<p class="muted">${t("common.none")}</p>`
      : html`<div class="table-wrap"><table>
          <thead><tr>
            <th>${t("field.valid_from")}</th><th>${t("field.valid_to")}</th><th>${t("field.components")}</th><th><span class="visually-hidden">${t("common.actions")}</span></th>
          </tr></thead>
          <tbody>
            ${sortedIndexes(contract.price_periods, (p) => p.valid_from).map((i) => {
              const period = contract.price_periods[i];
              const ref: ItemRef = { kind: "price_period", contract: c, index: i };
              const inactive = isAfterEnd(contract, period.valid_from);
              const rate = rateOn(taxPeriods, period.valid_from);
              return html`<tr class=${rowClass(ref, placed, inactive)}>
                <td>${formatDate(period.valid_from, ctx.locale)} ${inactive ? html`<span class="badge">${t("common.inactive")}</span>` : nothing}</td>
                <td>${period.valid_to ? formatDate(period.valid_to, ctx.locale) : "–"}</td>
                <td><ul class="components">
                  ${period.components.map((component) => {
                    const amounts = componentAmounts(component, rate);
                    const label = component.kind === "other_fixed" && component.label ? component.label : t(`option.component_kind.${component.kind}`);
                    return html`<li>${label}, ${t(`option.basis.${component.basis}`)}:
                      ${t("price.gross")} ${amounts.gross === null ? "–" : formatDecimal(amounts.gross, ctx.locale)} /
                      ${t("price.net")} ${amounts.net === null ? "–" : formatDecimal(displayDec(amounts.net), ctx.locale)}
                      ${component.taxed === false ? html`<span class="badge">${t("price.untaxed")}</span>` : nothing}</li>`;
                  })}
                </ul></td>
                ${rowActions(ctx, ref, html`<button class="small" aria-label="${t("action.copy")}: ${ctx.describe(ref)}" @click=${() => ctx.ask({ type: "copy_period", ref })}>${t("action.copy")}</button>`)}
              </tr>`;
            })}
          </tbody></table></div>`}
  </div>`;
}

export function renderNotices(ctx: SectionContext, contract: Contract, c: number, placed: PlacedFindings): TemplateResult {
  const t = ctx.t;
  return html`<div class="section" role="region" aria-labelledby="no-h">
    ${sectionHead(ctx, "no-h", t("section.notices"), () => ctx.open({ kind: "notice", contract: c, index: -1 }, true), t("action.add_notice"))}
    ${contract.notices.length === 0
      ? html`<p class="muted">${t("common.none")}</p>`
      : html`<div class="table-wrap"><table>
          <thead><tr><th>${t("field.received")}</th><th>${t("field.effective")}</th><th>${t("field.kind")}</th><th>${t("field.special_cancellation")}</th><th><span class="visually-hidden">${t("common.actions")}</span></th></tr></thead>
          <tbody>
            ${sortedIndexes(contract.notices, (n) => n.effective).map((i) => {
              const notice: Notice = contract.notices[i];
              const ref: ItemRef = { kind: "notice", contract: c, index: i };
              const special = notice.special_cancellation === true ? t("option.yes") : notice.special_cancellation === false ? t("option.no") : t("option.default");
              return html`<tr class=${rowClass(ref, placed)}>
                <td>${formatDate(notice.received, ctx.locale)}</td>
                <td>${formatDate(notice.effective, ctx.locale)}</td>
                <td>${t(`option.kind.${notice.kind}`)}</td>
                <td>${special}</td>
                ${rowActions(ctx, ref)}
              </tr>`;
            })}
          </tbody></table></div>`}
  </div>`;
}

export function renderBonuses(ctx: SectionContext, contract: Contract, c: number, placed: PlacedFindings): TemplateResult {
  const t = ctx.t;
  const currency = ctx.currency;
  return html`<div class="section" role="region" aria-labelledby="bo-h">
    ${sectionHead(ctx, "bo-h", t("section.bonuses"), () => ctx.open({ kind: "bonus", contract: c, index: -1 }, true), t("action.add_bonus"))}
    ${contract.bonuses.length === 0
      ? html`<p class="muted">${t("common.none")}</p>`
      : html`<div class="table-wrap"><table>
          <thead><tr><th>${t("field.label")}</th><th class="num">${t("field.amount")}</th><th>${t("field.expected")}</th><th>${t("field.received")}</th><th><span class="visually-hidden">${t("common.actions")}</span></th></tr></thead>
          <tbody>
            ${sortedIndexes(contract.bonuses, (b) => b.expected).map((i) => {
              const bonus: Bonus = contract.bonuses[i];
              const ref: ItemRef = { kind: "bonus", contract: c, index: i };
              return html`<tr class=${rowClass(ref, placed)}>
                <td>${bonus.label}</td>
                <td class="num">${formatMoney(bonus.amount, currency, ctx.locale, 6)}</td>
                <td>${formatDate(bonus.expected, ctx.locale)}</td>
                <td>${bonus.received ? formatDate(bonus.received, ctx.locale) : html`<span class="badge warning">${t("bonus.pending")}</span>`}</td>
                ${rowActions(ctx, ref)}
              </tr>`;
            })}
          </tbody></table></div>`}
  </div>`;
}

export function renderAdvances(ctx: SectionContext, contract: Contract, c: number, placed: PlacedFindings): TemplateResult {
  const t = ctx.t;
  const currency = ctx.currency;
  return html`<div class="section" role="region" aria-labelledby="ad-h">
    ${sectionHead(ctx, "ad-h", t("section.advances"), () => ctx.open({ kind: "advance", contract: c, index: -1 }, true), t("action.add_advance"))}
    ${contract.advances.length === 0
      ? html`<p class="muted">${t("common.none")}</p>`
      : html`<div class="table-wrap"><table>
          <thead><tr><th>${t("field.first_instalment")}</th><th class="num">${t("field.amount")}</th><th>${t("field.interval_months")}</th><th><span class="visually-hidden">${t("common.state")}</span></th><th><span class="visually-hidden">${t("common.actions")}</span></th></tr></thead>
          <tbody>
            ${sortedIndexes(contract.advances, (a) => a.valid_from).map((i) => {
              const advance: Advance = contract.advances[i];
              const ref: ItemRef = { kind: "advance", contract: c, index: i };
              const inactive = isAdvanceInactive(contract, advance);
              return html`<tr class=${rowClass(ref, placed, inactive)}>
                <td>${formatDate(advance.valid_from, ctx.locale)}</td>
                <td class="num">${formatMoney(advance.amount, currency, ctx.locale, 6)}</td>
                <td>${t(`option.interval_months.${advance.interval_months ?? 1}`)}</td>
                <td>
                  ${advance.in_arrears ? html`<span class="badge">${t("advance.in_arrears")}</span>` : nothing}
                  ${inactive ? html`<span class="badge">${t("common.inactive")}</span>` : nothing}
                </td>
                ${rowActions(ctx, ref)}
              </tr>`;
            })}
          </tbody></table></div>`}
  </div>`;
}
