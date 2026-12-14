/**
 * The billing section of a contract: billing terms, the expected balance of
 * today, the bills by billing period with their check, and the actions on a
 * bill. The form and the comparison table are the elements of `bill-form.ts`
 * and `bill-comparison.ts`; the rules are in `billing.ts`.
 *
 * Spec: CFG-20 to CFG-22.
 */

import { html, nothing, type TemplateResult } from "lit";

import {
  balanceDirection,
  billingRows,
  billCheckEnd,
  contractOfDeadline,
  directionKey,
  hasBillingData,
  takeAdvance,
} from "./billing.ts";
import type { BalanceView } from "../../core/balance.ts";
import { BILLING_MONTHS_DEFAULT } from "../../core/domain.ts";
import { lastDay, contractInForce } from "../../draft/contract-rules.ts";
import { type ItemRef } from "../../draft/draft.ts";
import { formatDate, formatDelta, formatMoney, formatPercent } from "../../core/format.ts";
import type { PlacedFindings } from "../../draft/findings.ts";
import type { Bill, Contract, Deadline,} from "../../core/types.ts";
import {
  deadlineState,
  rowActions,
  rowClass,
  sectionHead,
  type SectionContext,
  termItem,
} from "../service/section-context.ts";

export function renderBilling(ctx: SectionContext, contract: Contract, index: number, placed: PlacedFindings): TemplateResult {
  const t = ctx.t;
  const inForce = ctx.draft ? contractInForce(ctx.draft, ctx.today) === index : false;
  return html`<div class="section" role="region" aria-labelledby="bi-h">
    ${sectionHead(ctx, "bi-h", t("section.billing"))}
    <dl class="terms">
      ${termItem(t("field.billing_first_end"), contract.billing_first_end ? formatDate(contract.billing_first_end, ctx.locale) : t("billing.from_start"))}
      ${termItem(t("field.billing_months"), String(contract.billing_months ?? BILLING_MONTHS_DEFAULT))}
      ${termItem(t("billing.last_day"), lastDay(contract) ? formatDate(lastDay(contract), ctx.locale) : t("contract.open_ended"))}
    </dl>
    <div><button class="small" @click=${() => ctx.open({ kind: "contract", index }, false, undefined, ["billing"])}>${t("action.edit_billing")}</button></div>
    ${inForce && ctx.balance ? renderBalance(ctx, ctx.balance) : nothing}
    ${renderBills(ctx, contract, index, placed)}
  </div>`;
}

/** The expected balance of the contract in force today, its range, drift and warning (CFG-20). */
export function renderBalance(ctx: SectionContext, view: BalanceView): TemplateResult {
  const t = ctx.t;
  const loc = ctx.locale;
  const currency = ctx.currency;
  const category = ctx.draft?.category ?? "other";
  const direction = directionKey(balanceDirection(view.balance), category);
  return html`<div class="subsection" role="group" aria-labelledby="bal-h">
    <div class="section-head">
      <h4 id="bal-h">${t("billing.balance.title")}</h4>
      ${view.warning ? html`<span class="badge warning">${t(`billing.warning.${view.warning}`)}</span>` : nothing}
    </div>
    <dl class="terms">
      ${termItem(t("billing.balance.expected"), `${formatDelta(view.balance, currency, loc)}${direction ? ` (${t(`billing.direction.${direction}`)})` : ""}`)}
      ${termItem(
        t("billing.balance.range"),
        view.low !== null && view.high !== null
          ? t("billing.balance.between", { low: formatDelta(view.low, currency, loc), high: formatDelta(view.high, currency, loc) })
          : t("billing.balance.no_range"),
      )}
      ${termItem(t("billing.balance.period"), `${formatDate(view.periodStart, loc)} – ${formatDate(view.periodEnd, loc)}`)}
      ${termItem(t("billing.balance.advances"), formatMoney(view.advances, currency, loc))}
      ${termItem(t("billing.balance.threshold"), view.threshold === null ? t("billing.balance.warning_off") : formatMoney(view.threshold, currency, loc))}
      ${termItem(t("billing.balance.drift"), view.drift === null ? t("billing.balance.no_drift") : formatPercent(view.drift, loc) || "0 %")}
      ${termItem(
        t("billing.balance.projection"),
        `${t(`billing.projection.${view.projection ?? "unavailable"}`)}${view.assumedPrices ? `, ${t("billing.projection.assumed_prices")}` : ""}`,
      )}
    </dl>
    <p class="muted fine-print">${t("billing.balance.note")}</p>
  </div>`;
}

/** The closed billing periods with their bill check and bill, and the unmatched bills (CFG-21). */
export function renderBills(ctx: SectionContext, contract: Contract, c: number, placed: PlacedFindings): TemplateResult | typeof nothing {
  const t = ctx.t;
  const draft = ctx.draft;
  const bills = contract.bills ?? [];
  if (!hasBillingData(contract) && bills.length === 0) return nothing;
  const rows = billingRows(draft, c, ctx.result?.billing_periods ?? [], ctx.result?.deadlines ?? []);
  const loc = ctx.locale;
  const currency = ctx.currency;
  const record = (end = "") =>
    ctx.open({ kind: "bill", contract: c, index: -1 }, true, { period_end: end, total: "" } as Bill);
  const billCells = (b: number): TemplateResult => {
    const bill = bills[b];
    const direction = directionKey(balanceDirection(bill.balance), draft.category);
    return html`<td class="num">${formatMoney(bill.total, currency, loc, 6)}</td>
      <td class="num">${bill.balance === null || bill.balance === undefined || bill.balance === ""
        ? "–"
        : html`${formatMoney(String(bill.balance).replace(/^-/, ""), currency, loc, 6)}${direction ? html`<br /><span class="muted">${t(`billing.direction.${direction}`)}</span>` : nothing}`}</td>
      ${billActions(ctx, c, b)}`;
  };
  return html`<div class="subsection" role="group" aria-labelledby="bills-h">
    <div class="section-head">
      <h4 id="bills-h">${t("billing.bills.title")}</h4>
      <button class="small" @click=${() => record()}>${t("billing.action.record")}</button>
    </div>
    ${rows.periods.length === 0 && rows.unmatched.length === 0
      ? html`<p class="muted flush">${t("billing.bills.none")}</p>`
      : html`<div class="table-wrap"><table>
          <thead><tr>
            <th>${t("billing.bills.period")}</th><th>${t("billing.bills.check")}</th>
            <th class="num">${t("billing.bills.total")}</th><th class="num">${t("billing.bills.balance")}</th>
            <th><span class="visually-hidden">${t("common.actions")}</span></th>
          </tr></thead>
          <tbody>
            ${rows.periods.map((row) => {
              const ref: ItemRef | null = row.bill === null ? null : { kind: "bill", contract: c, index: row.bill };
              return html`<tr class=${ref ? rowClass(ref, placed) : ""}>
                <td>${formatDate(row.start, loc)} – ${formatDate(row.end, loc)}</td>
                <td>${row.check ? t(`deadline_state.${row.check}`) : "–"}</td>
                ${row.bill === null
                  ? html`<td colspan="2" class="muted">${t("billing.bills.no_bill")}</td>
                      <td class="actions-cell"><div class="actions">
                        <button class="small" aria-label="${t("billing.action.record")}: ${formatDate(row.end, loc)}" @click=${() => record(row.end)}>${t("billing.action.record")}</button>
                      </div></td>`
                  : billCells(row.bill)}
              </tr>`;
            })}
            ${rows.unmatched.map((b) => html`<tr class=${rowClass({ kind: "bill", contract: c, index: b }, placed)}>
              <td>${t("billing.bills.ending", { date: formatDate(bills[b].period_end, loc) })} <span class="badge warning">${t("billing.bills.unmatched")}</span></td>
              <td>–</td>
              ${billCells(b)}
            </tr>`)}
          </tbody></table></div>`}
    ${rows.unmatched.length ? html`<p class="muted fine-print">${t("billing.bills.unmatched_hint")}</p>` : nothing}
  </div>`;
}

/** Edit, compare, take the new advance (CFG-22) and delete a bill. */
export function billActions(ctx: SectionContext, c: number, b: number): TemplateResult {
  const t = ctx.t;
  const draft = ctx.draft;
  const contract = draft.contracts[c];
  const bill = (contract.bills ?? [])[b];
  const ref: ItemRef = { kind: "bill", contract: c, index: b };
  const label = ctx.describe(ref);
  const take = takeAdvance(draft, c, bill);
  const compare = html`<button
    class="small"
    ?disabled=${!contract.contract_id}
    title=${contract.contract_id ? nothing : t("billing.status.contract_unsaved")}
    aria-label="${t("billing.action.compare")}: ${label}"
    @click=${() => ctx.compare(c, b)}
  >${t("billing.action.compare")}</button>`;
  const takeButton =
    take.state === "none"
      ? nothing
      : html`<button
            class="small"
            ?disabled=${take.state !== "ready"}
            title=${take.state === "no_contract" ? t("billing.take.no_contract") : nothing}
            aria-label="${t("billing.action.take")}: ${label}"
            @click=${() => ctx.takeAdvance(c, b)}
          >${t("billing.action.take")}</button>
          ${take.state === "taken" ? html`<span class="badge success">${t("billing.take.taken")}</span>` : nothing}
          ${take.state === "no_contract" ? html`<span class="badge">${t("billing.take.no_contract_short")}</span>` : nothing}`;
  return rowActions(ctx, ref, html`${compare}${takeButton}`);
}

/** "Record bill" on an open `bill_check` row whose period has no bill in the draft (CFG-21). */
export function recordFromCheck(ctx: SectionContext, deadline: Deadline): TemplateResult | typeof nothing {
  if (deadline.kind !== "bill_check" || deadlineState(deadline) !== "open" || !ctx.draft) return nothing;
  const c = contractOfDeadline(ctx.draft, deadline);
  const end = billCheckEnd(deadline);
  if (c === null || !end || (ctx.draft.contracts[c].bills ?? []).some((b) => b.period_end === end)) return nothing;
  const t = ctx.t;
  return html`<button
    class="small"
    aria-label="${t("billing.action.record")}: ${formatDate(end, ctx.locale)}"
    @click=${() => {
      ctx.select(c);
      ctx.open({ kind: "bill", contract: c, index: -1 }, true, { period_end: end, total: "" } as Bill);
    }}
  >${t("billing.action.record")}</button>`;
}
