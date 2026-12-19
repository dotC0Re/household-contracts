/**
 * The entries of one contract as compact lists: price periods, notices,
 * bonuses, advances and bills, each with ⋮ "Bearbeiten" and "Löschen". The
 * "Current" block shows them under "Alle Einträge dieses Vertrags", and an
 * earlier contract shows the same lists when its row expands (D-167). Ended
 * price periods and advances are marked "beendet"; no contract key appears.
 *
 * Spec: CFG-30, CFG-35, CFG-36, D-167.
 */

import { html, nothing, type TemplateResult } from "lit";

import { formatDate, formatMoney } from "../../core/format.ts";
import { isAdvanceInactive, rateOn } from "../../draft/contract-rules.ts";
import type { ItemRef } from "../../draft/draft.ts";
import type { Advance, Bonus, Contract, Notice } from "../../core/types.ts";
import { renderBills } from "../billing/billing-section.ts";
import { actionsLabel, entryActions, listView, type ListEntry } from "./list-view.ts";
import { componentLabel, componentValue, isSuperseded } from "./price-lines.ts";
import { type SectionContext, sortedIndexes } from "./section-context.ts";

/** All entry lists of contract `c`; a list without entries is left out. */
export function renderEntryLists(ctx: SectionContext, contract: Contract, c: number): TemplateResult {
  return html`<div class="entry-lists">
    ${renderPricePeriods(ctx, contract, c)} ${renderNotices(ctx, contract, c)} ${renderBonuses(ctx, contract, c)}
    ${renderAdvances(ctx, contract, c)} ${renderBills(ctx, contract, c)}
  </div>`;
}

function listHead(id: string, title: string): TemplateResult {
  return html`<h4 id=${id}>${title}</h4>`;
}

function ended(ctx: SectionContext): TemplateResult {
  return html`<span class="badge">${ctx.t("common.ended")}</span>`;
}

export function renderPricePeriods(ctx: SectionContext, contract: Contract, c: number): TemplateResult | typeof nothing {
  const t = ctx.t;
  const loc = ctx.locale;
  const periods = contract.price_periods;
  if (periods.length === 0) return nothing;
  const starts = periods.map((p) => p.valid_from);
  const entries = sortedIndexes(periods, (p) => p.valid_from)
    .reverse()
    .map((i): ListEntry => {
      const period = periods[i];
      const ref: ItemRef = { kind: "price_period", contract: c, index: i };
      const inactive = isSuperseded(period.valid_from, starts, ctx.today, period.valid_to);
      const rate = rateOn(ctx.data.tax_periods, period.valid_from);
      const lines = period.components.map(
        (component) => `${componentLabel(component, t)} ${componentValue(component, rate, ctx.data.category, t, ctx.currency, loc)}`,
      );
      const from = t("common.from_date", { date: formatDate(period.valid_from, loc) });
      return {
        key: String(i),
        cls: inactive ? "inactive" : "",
        cells: [html`${from} ${inactive ? ended(ctx) : nothing}`, lines.join(" · ")],
        primary: html`${from} ${inactive ? ended(ctx) : nothing}`,
        secondary: lines.join(" · "),
        open: () => ctx.open(ref),
        actions: entryActions(ctx, ref),
        actionsLabel: actionsLabel(ctx, ref),
      };
    });
  const id = `pp-h-${c}`;
  return html`<div class="entry-list" role="region" aria-labelledby=${id}>
    ${listHead(id, t("section.price_periods"))}
    ${listView(ctx, [{ label: t("field.valid_from") }, { label: t("field.components") }], entries)}
  </div>`;
}

export function renderNotices(ctx: SectionContext, contract: Contract, c: number): TemplateResult | typeof nothing {
  const t = ctx.t;
  const loc = ctx.locale;
  if (contract.notices.length === 0) return nothing;
  const entries = sortedIndexes(contract.notices, (n) => n.effective)
    .reverse()
    .map((i): ListEntry => {
      const notice: Notice = contract.notices[i];
      const ref: ItemRef = { kind: "notice", contract: c, index: i };
      const kind = t(`option.kind.${notice.kind}`);
      const letter = t("notice.letter", { date: formatDate(notice.received, loc) });
      const effective = t("common.from_date", { date: formatDate(notice.effective, loc) });
      return {
        key: String(i),
        cls: "",
        cells: [effective, kind, letter],
        primary: `${kind} ${effective}`,
        secondary: letter,
        open: () => ctx.open(ref),
        actions: entryActions(ctx, ref),
        actionsLabel: actionsLabel(ctx, ref),
      };
    });
  const id = `no-h-${c}`;
  return html`<div class="entry-list" role="region" aria-labelledby=${id}>
    ${listHead(id, t("section.notices"))}
    ${listView(ctx, [{ label: t("field.effective") }, { label: t("field.kind") }, { label: t("field.received") }], entries)}
  </div>`;
}

export function renderBonuses(ctx: SectionContext, contract: Contract, c: number): TemplateResult | typeof nothing {
  const t = ctx.t;
  const loc = ctx.locale;
  if (contract.bonuses.length === 0) return nothing;
  const entries = sortedIndexes(contract.bonuses, (b) => b.expected).map((i): ListEntry => {
    const bonus: Bonus = contract.bonuses[i];
    const ref: ItemRef = { kind: "bonus", contract: c, index: i };
    const amount = formatMoney(bonus.amount, ctx.currency, loc, 2);
    const state = bonus.received
      ? t("bonus.received_on", { date: formatDate(bonus.received, loc) })
      : t("bonus.expected_on", { date: formatDate(bonus.expected, loc) });
    return {
      key: String(i),
      cls: "",
      cells: [bonus.label, amount, state],
      primary: `${bonus.label} · ${amount}`,
      secondary: state,
      open: () => ctx.open(ref),
      actions: entryActions(ctx, ref),
      actionsLabel: actionsLabel(ctx, ref),
    };
  });
  const id = `bo-h-${c}`;
  return html`<div class="entry-list" role="region" aria-labelledby=${id}>
    ${listHead(id, t("section.bonuses"))}
    ${listView(ctx, [{ label: t("field.label") }, { label: t("field.amount"), num: true }, { label: t("common.state") }], entries)}
  </div>`;
}

export function renderAdvances(ctx: SectionContext, contract: Contract, c: number): TemplateResult | typeof nothing {
  const t = ctx.t;
  const loc = ctx.locale;
  if (contract.advances.length === 0) return nothing;
  const starts = contract.advances.map((a) => a.valid_from);
  const entries = sortedIndexes(contract.advances, (a) => a.valid_from)
    .reverse()
    .map((i): ListEntry => {
      const advance: Advance = contract.advances[i];
      const ref: ItemRef = { kind: "advance", contract: c, index: i };
      const inactive = isAdvanceInactive(contract, advance) || isSuperseded(advance.valid_from, starts, ctx.today);
      const amount = formatMoney(advance.amount, ctx.currency, loc, 2);
      const interval = t(`option.interval_months.${advance.interval_months ?? 1}`);
      const from = t("common.from_date", { date: formatDate(advance.valid_from, loc) });
      const badges = html`${advance.in_arrears ? html`<span class="badge">${t("advance.in_arrears")}</span>` : nothing}
        ${inactive ? ended(ctx) : nothing}`;
      return {
        key: String(i),
        cls: inactive ? "inactive" : "",
        cells: [html`${from} ${badges}`, amount, interval],
        primary: html`${from} · ${amount}`,
        secondary: html`${interval} ${badges}`,
        open: () => ctx.open(ref),
        actions: entryActions(ctx, ref),
        actionsLabel: actionsLabel(ctx, ref),
      };
    });
  const id = `ad-h-${c}`;
  return html`<div class="entry-list" role="region" aria-labelledby=${id}>
    ${listHead(id, t("section.advances"))}
    ${listView(
      ctx,
      [{ label: t("field.first_instalment") }, { label: t("field.amount"), num: true }, { label: t("field.interval_months") }],
      entries,
    )}
  </div>`;
}
