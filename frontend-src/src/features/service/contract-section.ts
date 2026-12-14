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
import { actionsLabel, entryActions, listView, menu, type ListEntry } from "./list-view.ts";
import {
  contractName,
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
        ${menu(
          [
            { label: t("action.follow_up"), run: () => ctx.followUp(index) },
            { label: t("action.delete_contract"), run: () => ctx.ask({ type: "delete", ref }), danger: true },
          ],
          actionsLabel(ctx, ref),
        )}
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
  const loc = ctx.locale;
  const entries = sortedIndexes(contract.price_periods, (p) => p.valid_from).map((i): ListEntry => {
    const period = contract.price_periods[i];
    const ref: ItemRef = { kind: "price_period", contract: c, index: i };
    const inactive = isAfterEnd(contract, period.valid_from);
    const rate = rateOn(taxPeriods, period.valid_from);
    const inactiveBadge = inactive ? html`<span class="badge">${t("common.inactive")}</span>` : nothing;
    const lines = period.components.map((component) => {
      const amounts = componentAmounts(component, rate);
      const label = component.kind === "other_fixed" && component.label ? component.label : t(`option.component_kind.${component.kind}`);
      return {
        label: `${label}, ${t(`option.basis.${component.basis}`)}`,
        gross: amounts.gross === null ? "–" : formatDecimal(amounts.gross, loc),
        net: amounts.net === null ? "–" : formatDecimal(displayDec(amounts.net), loc),
        untaxed: component.taxed === false,
      };
    });
    const range = `${formatDate(period.valid_from, loc)} – ${period.valid_to ? formatDate(period.valid_to, loc) : "…"}`;
    return {
      key: String(i),
      cls: rowClass(ref, placed, inactive),
      cells: [
        html`${formatDate(period.valid_from, loc)} ${inactiveBadge}`,
        period.valid_to ? formatDate(period.valid_to, loc) : "–",
        html`<ul class="components">
          ${lines.map((line) => html`<li>${line.label}: ${t("price.gross")} ${line.gross} / ${t("price.net")} ${line.net}
            ${line.untaxed ? html`<span class="badge">${t("price.untaxed")}</span>` : nothing}</li>`)}
        </ul>`,
      ],
      primary: range,
      secondary: html`${lines.map((line, n) => html`${n ? html`<br />` : nothing}${line.label}: ${line.gross} ${t("price.gross_short")}${line.untaxed ? ` (${t("price.untaxed")})` : ""}`)}
        ${inactive ? html`<br />${inactiveBadge}` : nothing}`,
      open: () => ctx.open(ref),
      actions: entryActions(ctx, ref, [{ label: t("action.copy"), run: () => ctx.ask({ type: "copy_period", ref }) }]),
      actionsLabel: actionsLabel(ctx, ref),
    };
  });
  return html`<div class="section" role="region" aria-labelledby="pp-h">
    ${sectionHead(ctx, "pp-h", t("section.price_periods"), () => ctx.open({ kind: "price_period", contract: c, index: -1 }, true), t("action.add_price_period"))}
    ${entries.length === 0
      ? html`<p class="muted">${t("common.none")}</p>`
      : listView(ctx, [{ label: t("field.valid_from") }, { label: t("field.valid_to") }, { label: t("field.components") }], entries)}
  </div>`;
}

export function renderNotices(ctx: SectionContext, contract: Contract, c: number, placed: PlacedFindings): TemplateResult {
  const t = ctx.t;
  const loc = ctx.locale;
  const entries = sortedIndexes(contract.notices, (n) => n.effective).map((i): ListEntry => {
    const notice: Notice = contract.notices[i];
    const ref: ItemRef = { kind: "notice", contract: c, index: i };
    const special = notice.special_cancellation === true ? t("option.yes") : notice.special_cancellation === false ? t("option.no") : t("option.default");
    return {
      key: String(i),
      cls: rowClass(ref, placed),
      cells: [formatDate(notice.received, loc), formatDate(notice.effective, loc), t(`option.kind.${notice.kind}`), special],
      primary: `${t("field.effective")} ${formatDate(notice.effective, loc)}`,
      secondary: `${t("field.received")} ${formatDate(notice.received, loc)} · ${t(`option.kind.${notice.kind}`)} · ${t("field.special_cancellation")}: ${special}`,
      open: () => ctx.open(ref),
      actions: entryActions(ctx, ref),
      actionsLabel: actionsLabel(ctx, ref),
    };
  });
  return html`<div class="section" role="region" aria-labelledby="no-h">
    ${sectionHead(ctx, "no-h", t("section.notices"), () => ctx.open({ kind: "notice", contract: c, index: -1 }, true), t("action.add_notice"))}
    ${entries.length === 0
      ? html`<p class="muted">${t("common.none")}</p>`
      : listView(
          ctx,
          [{ label: t("field.received") }, { label: t("field.effective") }, { label: t("field.kind") }, { label: t("field.special_cancellation") }],
          entries,
        )}
  </div>`;
}

export function renderBonuses(ctx: SectionContext, contract: Contract, c: number, placed: PlacedFindings): TemplateResult {
  const t = ctx.t;
  const currency = ctx.currency;
  const loc = ctx.locale;
  const entries = sortedIndexes(contract.bonuses, (b) => b.expected).map((i): ListEntry => {
    const bonus: Bonus = contract.bonuses[i];
    const ref: ItemRef = { kind: "bonus", contract: c, index: i };
    const amount = formatMoney(bonus.amount, currency, loc, 6);
    const received = bonus.received ? formatDate(bonus.received, loc) : html`<span class="badge warning">${t("bonus.pending")}</span>`;
    return {
      key: String(i),
      cls: rowClass(ref, placed),
      cells: [bonus.label, amount, formatDate(bonus.expected, loc), received],
      primary: `${bonus.label} · ${amount}`,
      secondary: bonus.received
        ? `${t("field.expected")} ${formatDate(bonus.expected, loc)} · ${t("field.received")} ${formatDate(bonus.received, loc)}`
        : html`${t("field.expected")} ${formatDate(bonus.expected, loc)} ${received}`,
      open: () => ctx.open(ref),
      actions: entryActions(ctx, ref),
      actionsLabel: actionsLabel(ctx, ref),
    };
  });
  return html`<div class="section" role="region" aria-labelledby="bo-h">
    ${sectionHead(ctx, "bo-h", t("section.bonuses"), () => ctx.open({ kind: "bonus", contract: c, index: -1 }, true), t("action.add_bonus"))}
    ${entries.length === 0
      ? html`<p class="muted">${t("common.none")}</p>`
      : listView(
          ctx,
          [{ label: t("field.label") }, { label: t("field.amount"), num: true }, { label: t("field.expected") }, { label: t("field.received") }],
          entries,
        )}
  </div>`;
}

export function renderAdvances(ctx: SectionContext, contract: Contract, c: number, placed: PlacedFindings): TemplateResult {
  const t = ctx.t;
  const currency = ctx.currency;
  const loc = ctx.locale;
  const entries = sortedIndexes(contract.advances, (a) => a.valid_from).map((i): ListEntry => {
    const advance: Advance = contract.advances[i];
    const ref: ItemRef = { kind: "advance", contract: c, index: i };
    const inactive = isAdvanceInactive(contract, advance);
    const amount = formatMoney(advance.amount, currency, loc, 6);
    const interval = t(`option.interval_months.${advance.interval_months ?? 1}`);
    const badges = html`${advance.in_arrears ? html`<span class="badge">${t("advance.in_arrears")}</span>` : nothing}
      ${inactive ? html`<span class="badge">${t("common.inactive")}</span>` : nothing}`;
    return {
      key: String(i),
      cls: rowClass(ref, placed, inactive),
      cells: [formatDate(advance.valid_from, loc), amount, interval, badges],
      primary: `${t("common.from_date", { date: formatDate(advance.valid_from, loc) })} · ${amount}`,
      secondary: html`${interval} ${badges}`,
      open: () => ctx.open(ref),
      actions: entryActions(ctx, ref),
      actionsLabel: actionsLabel(ctx, ref),
    };
  });
  return html`<div class="section" role="region" aria-labelledby="ad-h">
    ${sectionHead(ctx, "ad-h", t("section.advances"), () => ctx.open({ kind: "advance", contract: c, index: -1 }, true), t("action.add_advance"))}
    ${entries.length === 0
      ? html`<p class="muted">${t("common.none")}</p>`
      : listView(
          ctx,
          [
            { label: t("field.first_instalment") },
            { label: t("field.amount"), num: true },
            { label: t("field.interval_months") },
            { label: t("common.state"), hidden: true },
          ],
          entries,
        )}
  </div>`;
}
