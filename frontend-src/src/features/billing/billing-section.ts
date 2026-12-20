/**
 * The billing parts of the service page: the expected balance as one line
 * (CFG-20), the bills of a contract by billing period with their check, and
 * the actions on a bill. The form and the comparison table are the elements
 * of `bill-form.ts` and `bill-comparison.ts`; the rules are in `billing.ts`.
 *
 * Spec: CFG-20 to CFG-22.
 */

import { html, nothing, type TemplateResult } from "lit";

import { billingRows, hasBillingData, takeAdvance } from "./billing.ts";
import { balanceText, type BalanceView } from "../../core/balance.ts";
import { type ItemRef } from "../../draft/draft.ts";
import { formatDate, formatMoney, formatPercent } from "../../core/format.ts";
import type { Bill, Contract } from "../../core/types.ts";
import { infoNote } from "../../forms/controls.ts";
import { chevron, syncExpanded } from "../../ui/disclosure.ts";
import { icon, WARNING_ICON } from "../../ui/icons.ts";
import type { MenuItem } from "../../ui/menu.ts";
import { actionsLabel, entryActions, listView, type ListEntry } from "../service/list-view.ts";
import type { SectionContext } from "../service/section-context.ts";

/**
 * The expected balance as one line (CFG-20): "Abrechnung <period>: ≈ <amount>
 * (<direction>) erwartet", or with a warning "⚠ ≈ <amount> Nachzahlung
 * erwartet" and "Abschlag ändern". Expanded, one sentence with the range and
 * the basis, then the advances of the period and the consumption drift.
 */
export function renderBalance(ctx: SectionContext, view: BalanceView): TemplateResult {
  const t = ctx.t;
  const loc = ctx.locale;
  const currency = ctx.currency;
  const category = ctx.data.category;
  const directed = (value: number | null) => balanceText(value, category, t, currency, loc, 0);
  const period = `${formatDate(view.periodStart, loc)} – ${formatDate(view.periodEnd, loc)}`;
  const amount = formatMoney(Math.abs(view.balance), currency, loc, 0);
  const line = view.warning
    ? t(`billing.balance.warning_line.${view.warning}`, { amount })
    : t("billing.balance.line", { period, amount: directed(view.balance) });
  const basis = `${t(`billing.projection.${view.projection ?? "unavailable"}`)}${view.assumedPrices ? `, ${t("billing.projection.assumed_prices")}` : ""}`;
  const range =
    view.low !== null && view.high !== null
      ? t("billing.balance.range_line", { low: directed(view.low), high: directed(view.high), basis })
      : basis;
  const facts = [
    view.advances !== null ? `${t("billing.balance.advances")}: ${formatMoney(view.advances, currency, loc)}` : null,
    view.drift !== null ? `${t("billing.balance.drift")}: ${formatPercent(view.drift, loc) || "0 %"}` : null,
  ].filter((fact): fact is string => fact !== null);
  const note = infoNote("balance-note", t("billing.balance.note"), t("action.help"));
  return html`<section class="card balance" aria-label=${t("billing.balance.title")}>
    <details @toggle=${syncExpanded}>
      <summary aria-expanded="false">
        <span class="summary-text">
          ${view.warning ? html`<span class="warning-text">${icon(WARNING_ICON)}</span>` : nothing}
          <span class="balance-line">${line}</span>
        </span>
        ${chevron()}
      </summary>
      <p class="flush">${range}</p>
      ${view.warning ? nothing : html`<p class="muted flush">${period}</p>`}
      ${facts.length ? html`<p class="muted flush">${facts.join(" · ")}</p>` : nothing}
    </details>
    ${view.warning ? html`<button class="small balance-task" @click=${() => ctx.task("advance")}>${t("task.advance")}</button>` : nothing}
    ${note.button} ${note.text}
  </section>`;
}

/** The closed billing periods with their bill check and bill, and the unmatched bills (CFG-21). */
export function renderBills(ctx: SectionContext, contract: Contract, c: number): TemplateResult | typeof nothing {
  const t = ctx.t;
  const draft = ctx.data;
  const bills = contract.bills ?? [];
  if (!hasBillingData(contract) && bills.length === 0) return nothing;
  const rows = billingRows(draft, c, ctx.result?.billing_periods ?? [], ctx.result?.deadlines ?? []);
  const loc = ctx.locale;
  const currency = ctx.currency;
  const record = (end = "") =>
    ctx.open({ kind: "bill", contract: c, index: -1 }, true, { period_end: end, total: "" } as Bill);
  const billEntry = (b: number, period: string, check: string, unmatched: boolean): ListEntry => {
    const bill = bills[b];
    const ref: ItemRef = { kind: "bill", contract: c, index: b };
    const hasBalance = !(bill.balance === null || bill.balance === undefined || bill.balance === "");
    // One way everywhere: the amount without sign and its direction (CFG-33).
    const balance = balanceText(bill.balance, draft.category, t, currency, loc, 6);
    const total = formatMoney(bill.total, currency, loc, 6);
    const { items, badge } = billActions(ctx, c, b);
    const unmatchedBadge = unmatched ? html`<span class="badge warning">${t("billing.bills.unmatched")}</span>` : nothing;
    return {
      key: `b${b}`,
      cls: "",
      cells: [
        html`${period} ${unmatchedBadge}`,
        html`${check} ${badge}`,
        total,
        balance,
      ],
      primary: `${period} · ${total}`,
      secondary: html`${check}${hasBalance ? ` · ${t("billing.bills.balance")} ${balance}` : ""} ${unmatchedBadge} ${badge}`,
      open: () => ctx.open(ref),
      actions: items,
      actionsLabel: actionsLabel(ctx, ref),
    };
  };
  const entries: ListEntry[] = [
    ...rows.periods.map((row): ListEntry => {
      const period = `${formatDate(row.start, loc)} – ${formatDate(row.end, loc)}`;
      const check = row.check ? t(`deadline_state.${row.check}`) : "–";
      if (row.bill !== null) return billEntry(row.bill, period, check, false);
      const noBill = html`<span class="muted">${t("billing.bills.no_bill")}</span>`;
      return {
        key: `p${row.end}`,
        cls: "",
        cells: [period, check, noBill],
        span: 2,
        primary: period,
        secondary: html`${check} · ${noBill}`,
        actions: [{ label: t("billing.action.record"), run: () => record(row.end) }],
        actionsLabel: `${t("common.actions")}: ${period}`,
      };
    }),
    ...rows.unmatched.map((b) => billEntry(b, t("billing.bills.ending", { date: formatDate(bills[b].period_end, loc) }), "–", true)),
  ];
  if (entries.length === 0) return nothing;
  const id = `bills-h-${c}`;
  return html`<div class="entry-list" role="region" aria-labelledby=${id}>
    <h4 id=${id}>${t("billing.bills.title")}</h4>
    ${listView(
          ctx,
          [
            { label: t("billing.bills.period") },
            { label: t("billing.bills.check") },
            { label: t("billing.bills.total"), num: true },
            { label: t("billing.bills.balance"), num: true },
          ],
          entries,
        )}
    ${rows.unmatched.length ? unmatchedNote(ctx, c) : nothing}
  </div>`;
}

/**
 * Edit, compare, take the new advance (CFG-22) and delete a bill; an action
 * that is not possible stays in the menu with its reason (CFG-30). The badge
 * says what became of the new advance.
 */
export function billActions(ctx: SectionContext, c: number, b: number): { items: MenuItem[]; badge: TemplateResult | typeof nothing } {
  const t = ctx.t;
  const draft = ctx.data;
  const contract = draft.contracts[c];
  const bill = (contract.bills ?? [])[b];
  const ref: ItemRef = { kind: "bill", contract: c, index: b };
  const take = takeAdvance(draft, c, bill);
  const extra: MenuItem[] = [
    {
      label: t("billing.action.compare"),
      run: () => ctx.compare(c, b),
      disabled: !contract.contract_id,
      reason: contract.contract_id ? undefined : t("billing.status.contract_unsaved"),
    },
  ];
  if (take.state !== "none") {
    extra.push({
      label: t("billing.action.take"),
      run: () => ctx.takeAdvance(c, b),
      disabled: take.state !== "ready",
      reason: take.state === "no_contract" ? t("billing.take.no_contract") : take.state === "taken" ? t("billing.take.taken") : undefined,
    });
  }
  const badge =
    take.state === "taken"
      ? html`<span class="badge success">${t("billing.take.taken")}</span>`
      : take.state === "no_contract"
        ? html`<span class="badge">${t("billing.take.no_contract_short")}</span>`
        : nothing;
  return { items: entryActions(ctx, ref, extra), badge };
}

/** Why a bill is unmatched, behind an info button (CFG-40). */
function unmatchedNote(ctx: SectionContext, c: number): TemplateResult {
  const note = infoNote(`unmatched-${c}`, ctx.t("billing.bills.unmatched_hint"), ctx.t("action.help"));
  return html`<div class="unmatched-note">${note.button} ${note.text}</div>`;
}
