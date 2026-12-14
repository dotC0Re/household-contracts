/**
 * What the sections of the service page render from and call back into: the
 * draft and the loaded service, the user's language, and the page's actions
 * (open a form, ask in a dialog, select a contract). The sections render
 * only; every change goes through these callbacks to the page.
 *
 * Spec: U-01, U-02.
 */

import { html, nothing, type TemplateResult } from "lit";

import type { BillComparison } from "../billing/billing.ts";
import type { BalanceView } from "../../core/balance.ts";
import type { Translate } from "../../core/i18n.ts";
import type { Item, ItemRef } from "../../draft/draft.ts";
import type { GroupId } from "../../forms/group-summary.ts";
import { contractLabel } from "../../core/format.ts";
import type { OfferTake } from "../offer/offer-view.ts";
import { hasFindings, type PlacedFindings } from "../../draft/findings.ts";
import type { Contract, Deadline, Finding, ServiceData, ServiceResult, ValidateResult } from "../../core/types.ts";

/** The dialogs of the service page; one is open at a time. */
export type DialogState =
  | { type: "item"; ref: ItemRef; item: Item; isNew: boolean; groups?: GroupId[] }
  | { type: "delete"; ref: ItemRef }
  | { type: "follow_up"; contract: number }
  | { type: "copy_period"; ref: ItemRef }
  | { type: "offer_end"; contract: number; take: OfferTake }
  | { type: "compare"; contract: number; index: number; result: BillComparison | null; findings?: Finding[]; error?: unknown }
  | { type: "preview"; result: ValidateResult | null; error?: unknown }
  | { type: "discard" }
  | { type: "reload" };

export interface SectionContext {
  t: Translate;
  locale: string;
  /** Today in Home Assistant's time zone. */
  today: string;
  currency: string | undefined;
  draft: ServiceData;
  result: ServiceResult | null;
  balance: BalanceView | null;
  dirty: boolean;
  /** Open an entry in its form; `isNew` adds it at the end of its list; `groups` open with it (CFG-27). */
  open: (ref: ItemRef, isNew?: boolean, item?: Item, groups?: GroupId[]) => void;
  /** Open one of the page's dialogs. */
  ask: (dialog: DialogState) => void;
  select: (contract: number) => void;
  /** An entry as the user names it, e.g. "Price period from 1 Jan 2026". */
  describe: (ref: ItemRef) => string;
  followUp: (contract: number) => void;
  /** Compare a bill on request (CFG-21). */
  compare: (contract: number, bill: number) => void;
  /** Take a bill's new advance into the draft (CFG-22). */
  takeAdvance: (contract: number, bill: number) => void;
}

export function contractName(contract: Contract): string {
  return contractLabel(contract.supplier, contract.tariff);
}

/** The state of a deadline; older answers carry only `completed`. */
export function deadlineState(deadline: Deadline): string {
  if (deadline.state) return deadline.state;
  if (deadline.completed) return "completed";
  return "open";
}

export function termItem(label: string, value: string): TemplateResult {
  return html`<div><dt>${label}</dt><dd>${value}</dd></div>`;
}

/** The indexes of `items` ordered by `key`, equal keys in list order. */
export function sortedIndexes<T>(items: T[], key: (item: T) => string | null | undefined): number[] {
  return items
    .map((item, index) => ({ key: key(item) ?? "", index }))
    .sort((a, b) => (a.key < b.key ? -1 : a.key > b.key ? 1 : a.index - b.index))
    .map((entry) => entry.index);
}

/** A table row's class: marked when the server found something in it, dimmed when inactive. */
export function rowClass(ref: ItemRef, placed: PlacedFindings, inactive = false): string {
  return [hasFindings(placed, ref) ? "has-findings" : "", inactive ? "inactive" : ""].join(" ").trim();
}

/** Edit and delete, with room for more actions between them. */
export function rowActions(ctx: SectionContext, ref: ItemRef, extra: TemplateResult | typeof nothing = nothing): TemplateResult {
  const t = ctx.t;
  const label = ctx.describe(ref);
  return html`<td class="actions-cell">
    <div class="actions">
      <button class="small" aria-label="${t("action.edit")}: ${label}" @click=${() => ctx.open(ref)}>${t("action.edit")}</button>
      ${extra}
      <button class="small danger" aria-label="${t("action.delete")}: ${label}" @click=${() => ctx.ask({ type: "delete", ref })}>
        ${t("action.delete")}
      </button>
    </div>
  </td>`;
}

export function sectionHead(ctx: SectionContext, id: string, title: string, add?: () => void, addLabel?: string): TemplateResult {
  return html`<div class="section-head">
    <h3 id=${id}>${title}</h3>
    ${add ? html`<button class="small" @click=${add}>${addLabel ?? ctx.t("action.add")}</button>` : nothing}
  </div>`;
}
