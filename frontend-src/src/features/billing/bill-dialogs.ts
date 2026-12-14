/**
 * The dialogs and actions on a bill (CFG-21, CFG-22): the bill form in its
 * dialog, the comparison of a bill on request, and "take new advance". The
 * page keeps which dialog is open; these functions render it or compute
 * what changes.
 */

import { html, type TemplateResult } from "lit";

import { compareBill, describeError, type Hass } from "../../api.ts";
import { type BillComparison, billRequest, BILL_ERROR_TEXTS, readBillComparison, takeAdvance } from "../../bill.ts";
import { type ItemRef, putItem } from "../../draft.ts";
import { serviceUnit } from "../../offer.ts";
import type { Bill, Finding, ServiceData } from "../../types.ts";
import type { SectionContext } from "../service/section-context.ts";

/** What a comparison on request ends in: the table, the server's findings, or an error. */
export type CompareState = { result: BillComparison | null; findings?: Finding[]; error?: unknown };

/** The draft with the bill's new advance in it, and where it went; null when there is nothing to take (CFG-22). */
export function takeNewAdvance(draft: ServiceData, c: number, b: number): { data: ServiceData; ref: ItemRef; contract: number } | null {
  const bill = (draft.contracts[c]?.bills ?? [])[b];
  if (!bill) return null;
  const take = takeAdvance(draft, c, bill);
  if (take.state !== "ready" || take.contract === null || !take.advance) return null;
  const { data, ref } = putItem(draft, { kind: "advance", contract: take.contract, index: -1 }, take.advance);
  return { data, ref, contract: take.contract };
}

/** Whether a bill can be compared: it exists and its contract was saved, so the server knows it. */
export function canCompareBill(draft: ServiceData, c: number, b: number): boolean {
  const contract = draft.contracts[c];
  return Boolean(contract?.contract_id && (contract.bills ?? [])[b]);
}

/** Compare a bill as it is in the draft (CFG-21); never throws. */
export async function compareOnRequest(hass: Hass, serviceId: string, draft: ServiceData, c: number, b: number): Promise<CompareState> {
  const contract = draft.contracts[c];
  const bill = (contract.bills ?? [])[b] as Bill;
  try {
    const outcome = readBillComparison(await compareBill(hass, serviceId, contract.contract_id as string, billRequest(bill)));
    return outcome.valid ? { result: outcome } : { result: null, findings: outcome.findings };
  } catch (error) {
    return { result: null, error: error ?? new Error("unknown") };
  }
}

export interface BillFormDialog {
  hass: Hass;
  serviceId: string;
  gasUnit: string | null;
  decimalSign: string;
  ref: ItemRef;
  item: Bill;
  heading: string;
  findings: Map<string | null, Finding[]>;
  onInput: (event: CustomEvent) => void;
  onSubmit: (event: CustomEvent) => void;
  onClose: () => void;
}

export function renderBillFormDialog(ctx: SectionContext, dialog: BillFormDialog): TemplateResult {
  const t = ctx.t;
  const draft = ctx.draft;
  const contract = draft.contracts[dialog.ref.contract ?? -1];
  return html`<household-contracts-dialog open wide .heading=${dialog.heading} @hc-dialog-cancel=${dialog.onClose}>
    <household-contracts-bill-form
      .hass=${dialog.hass}
      .serviceId=${dialog.serviceId}
      .contractId=${contract?.contract_id ?? null}
      .item=${dialog.item}
      .context=${{ category: draft.category, gasUnit: dialog.gasUnit }}
      .findings=${dialog.findings}
      .t=${t}
      .locale=${ctx.locale}
      .decimalSign=${dialog.decimalSign}
      .currency=${ctx.currency}
      .unit=${serviceUnit(draft.category, dialog.gasUnit)}
      .today=${ctx.today}
      .submitLabel=${t("action.apply")}
      @hc-form-input=${dialog.onInput}
      @hc-form-submit=${dialog.onSubmit}
      @hc-form-cancel=${dialog.onClose}
    ></household-contracts-bill-form>
    <p class="muted" style="margin:8px 0 0;font-size:12px">${t("dialog.draft_hint")}</p>
  </household-contracts-dialog>`;
}

export function renderCompareDialog(ctx: SectionContext, contract: number, index: number, state: CompareState, onClose: () => void): TemplateResult {
  const t = ctx.t;
  const ref: ItemRef = { kind: "bill", contract, index };
  const body = (): TemplateResult => {
    if (state.error) return html`<p class="error-text" role="alert">${describeError(state.error, t, BILL_ERROR_TEXTS)}</p>`;
    if (state.findings) {
      return html`<p class="error-text" role="alert">${t("billing.compare.invalid")}</p>
        <ul>${state.findings.map((f) => html`<li>${f.message || f.code}</li>`)}</ul>`;
    }
    if (!state.result) return html`<p class="muted" role="status">${t("billing.status.comparing")}</p>`;
    return html`<household-contracts-bill-comparison
      .view=${state.result}
      .category=${ctx.draft.category}
      .t=${t}
      .locale=${ctx.locale}
      .currency=${ctx.currency}
    ></household-contracts-bill-comparison>`;
  };
  return html`<household-contracts-dialog open wide .heading=${t("billing.compare.heading", { bill: ctx.describe(ref) })} @hc-dialog-cancel=${onClose}>
    ${body()}
    <div class="buttons">
      <button class="primary" @click=${onClose}>${t("billing.action.close")}</button>
    </div>
  </household-contracts-dialog>`;
}
