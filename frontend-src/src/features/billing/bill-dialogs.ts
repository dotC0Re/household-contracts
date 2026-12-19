/**
 * The dialogs and actions on a bill: the bill form in its dialog, the
 * comparison of a bill on request, and "take new advance". The page keeps
 * which dialog is open; these functions render it or compute what changes.
 *
 * Spec: CFG-21, CFG-22.
 */

import { html, nothing, type TemplateResult } from "lit";

import { compareBill, describeError, type Ws } from "../../core/api.ts";
import { type BillComparison, billRequest, BILL_ERROR_TEXTS, readBillComparison, takeAdvance } from "./billing.ts";
import type { ItemRef } from "../../draft/draft.ts";
import { serviceUnit } from "../../core/domain.ts";
import type { Advance, Bill, Finding, ServiceData } from "../../core/types.ts";
import type { SectionContext } from "../service/section-context.ts";

/** What a comparison on request ends in: the table, the server's findings, or an error. */
export type CompareState = { result: BillComparison | null; findings?: Finding[]; error?: unknown };

/** The advance entry a bill's new advance becomes, and its contract; null when there is nothing to take (CFG-22). */
export function takeNewAdvance(data: ServiceData, c: number, b: number): { advance: Advance; contract: number } | null {
  const bill = (data.contracts[c]?.bills ?? [])[b];
  if (!bill) return null;
  const take = takeAdvance(data, c, bill);
  if (take.state !== "ready" || take.contract === null || !take.advance) return null;
  return { advance: take.advance, contract: take.contract };
}

/** Whether a bill can be compared: it exists and its contract was saved, so the server knows it. */
export function canCompareBill(data: ServiceData, c: number, b: number): boolean {
  const contract = data.contracts[c];
  return Boolean(contract?.contract_id && (contract.bills ?? [])[b]);
}

/** Compare a stored bill (CFG-21); never throws. */
export async function compareOnRequest(ws: Ws, serviceId: string, data: ServiceData, c: number, b: number): Promise<CompareState> {
  const contract = data.contracts[c];
  const bill = (contract.bills ?? [])[b] as Bill;
  try {
    const outcome = readBillComparison(await compareBill(ws, serviceId, contract.contract_id as string, billRequest(bill)));
    return outcome.valid ? { result: outcome } : { result: null, findings: outcome.findings };
  } catch (error) {
    return { result: null, error: error ?? new Error("unknown") };
  }
}

export interface BillFormDialog {
  ws: Ws;
  serviceId: string;
  gasUnit: string | null;
  decimalSign: string;
  ref: ItemRef;
  item: Bill;
  heading: string;
  findings: Map<string | null, Finding[]>;
  notes?: TemplateResult;
  busy?: boolean;
  /** "Als Abschlag übernehmen" starts checked: for a new bill (CFG-37). */
  take?: boolean;
  onInput: (event: CustomEvent) => void;
  onSubmit: (event: CustomEvent) => void;
  onClose: () => void;
}

export function renderBillFormDialog(ctx: SectionContext, dialog: BillFormDialog): TemplateResult {
  const t = ctx.t;
  const data = ctx.data;
  const contract = data.contracts[dialog.ref.contract ?? -1];
  return html`<household-contracts-bill-form
    .ws=${dialog.ws}
    .serviceId=${dialog.serviceId}
    .contractId=${contract?.contract_id ?? null}
    .item=${dialog.item}
    .context=${{ category: data.category, gasUnit: dialog.gasUnit }}
    .findings=${dialog.findings}
    .t=${t}
    .locale=${ctx.locale}
    .decimalSign=${dialog.decimalSign}
    .currency=${ctx.currency}
    .unit=${serviceUnit(data.category, dialog.gasUnit)}
    .today=${ctx.today}
    .heading=${dialog.heading}
    .submitLabel=${t("action.save")}
    .notes=${dialog.notes ?? nothing}
    .busy=${dialog.busy ?? false}
    .take=${dialog.take ?? false}
    @hc-form-input=${dialog.onInput}
    @hc-form-submit=${dialog.onSubmit}
    @hc-form-cancel=${dialog.onClose}
  ></household-contracts-bill-form>`;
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
      .category=${ctx.data.category}
      .t=${t}
      .locale=${ctx.locale}
      .currency=${ctx.currency}
    ></household-contracts-bill-comparison>`;
  };
  return html`<household-contracts-dialog open wide .heading=${t("billing.compare.heading", { bill: ctx.describe(ref) })} .t=${t} @hc-dialog-cancel=${onClose}>
    ${body()}
    <button slot="footer" class="primary" @click=${onClose}>${t("billing.action.close")}</button>
  </household-contracts-dialog>`;
}
