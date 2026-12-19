/**
 * The dialogs of the service page as one switch over its `DialogState`: an
 * entry's form, the bill form and comparison, and the question before a
 * delete. Each form saves its own change (CFG-12); the lines above its
 * footer come from `form-status.ts`. It renders only; every action is a
 * callback of the page (D-132).
 *
 * Spec: CFG-11, CFG-12, CFG-21, CFG-25, U-01.
 */

import { html, nothing, type TemplateResult } from "lit";

import type { Ws } from "../../core/api.ts";
import type { Translate } from "../../core/i18n.ts";
import type { Bill, Finding, ServiceData } from "../../core/types.ts";
import { dependents, type ItemRef } from "../../draft/draft.ts";
import type { FormContext } from "../../forms/item-form.ts";
import { confirmDialog } from "../../ui/dialog.ts";
import { renderBillFormDialog, renderCompareDialog } from "../billing/bill-dialogs.ts";
import { contractName, type DialogState, type SectionContext } from "./section-context.ts";
import "../../forms/item-form.ts";
import "../billing/bill-form.ts";
import "./date-dialog.ts";
import "./tasks/advance-form.ts";
import "./tasks/new-contract-form.ts";
import "./tasks/price-change-form.ts";

/** What the dialogs read of the page and call back into. */
export interface DialogHost {
  t: Translate;
  ws: Ws;
  serviceId: string;
  gasUnit: string | null;
  data: ServiceData;
  /** Where the open entry is now; null when it is gone. */
  ref: ItemRef | null;
  /** The open entry's own findings, by field. */
  findings: Map<string | null, Finding[]>;
  /** The lines above the footer (CFG-12). */
  notes: TemplateResult;
  saving: boolean;
  formContext: (ref: ItemRef) => FormContext;
  describe: (ref: ItemRef) => string;
  close: () => void;
  formInput: (event: CustomEvent<{ item: never; problems: unknown[] }>) => void;
  formSubmit: (event: CustomEvent<{ item: never }>) => void;
  confirmDelete: () => void;
  /** The open task's contract in the data, and its next possible end (CFG-37). */
  taskContract: number | null;
  nextPossibleEnd: string | null;
  decimalSign: string;
}

export function renderServiceDialog(dialog: DialogState, ctx: SectionContext, host: DialogHost): TemplateResult | typeof nothing {
  const t = host.t;
  switch (dialog.type) {
    case "item": {
      const ref = host.ref;
      if (!ref) return nothing;
      const heading = t(dialog.isNew ? `dialog.add.${ref.kind}` : `dialog.edit.${ref.kind}`);
      if (ref.kind === "bill") {
        return renderBillFormDialog(ctx, {
          ws: host.ws,
          serviceId: host.serviceId,
          gasUnit: host.gasUnit,
          decimalSign: host.formContext(ref).decimalSign,
          ref,
          item: dialog.item as Bill,
          heading,
          findings: host.findings,
          notes: host.notes,
          busy: host.saving,
          take: dialog.isNew,
          onInput: (event) => host.formInput(event as never),
          onSubmit: (event) => host.formSubmit(event as never),
          onClose: host.close,
        });
      }
      return html`<household-contracts-item-form
        .kind=${ref.kind}
        .item=${dialog.item}
        .context=${host.formContext(ref)}
        .findings=${host.findings}
        .t=${t}
        .heading=${heading}
        .openGroups=${dialog.groups ?? []}
        .wide=${ref.kind === "contract" || ref.kind === "price_period"}
        .submitLabel=${t("action.save")}
        .notes=${host.notes}
        .busy=${host.saving}
        @hc-form-input=${host.formInput}
        @hc-form-submit=${host.formSubmit}
        @hc-form-cancel=${host.close}
      ></household-contracts-item-form>`;
    }
    case "delete": {
      const ref = host.ref;
      if (!ref) return nothing;
      const deps = dependents(host.data, ref);
      const lines = Object.entries(deps)
        .filter(([, count]) => (count ?? 0) > 0)
        .map(([name, count]) => t(`delete.with.${name}`, { count: count ?? 0 }));
      return confirmDialog({
        heading: t("delete.title"),
        body: html`<p>${t("delete.question", { item: host.describe(ref) })}</p>
          ${lines.length ? html`<p>${t("delete.with_it")}</p><ul>${lines.map((line) => html`<li>${line}</li>`)}</ul>` : nothing}
          ${host.notes}`,
        cancel: t("action.cancel"),
        confirm: host.saving ? t("status.saving") : t("action.delete"),
        danger: true,
        t,
        onCancel: host.close,
        onConfirm: host.confirmDelete,
      });
    }
    case "compare":
      return renderCompareDialog(ctx, dialog.contract, dialog.index, dialog, host.close);
    case "task":
      return renderTask(dialog, ctx, host);
  }
}

/** A task form (CFG-37), or the date question of "Gekündigt …" and "Bonus erhalten". */
function renderTask(dialog: Extract<DialogState, { type: "task" }>, ctx: SectionContext, host: DialogHost): TemplateResult | typeof nothing {
  const t = host.t;
  const c = host.taskContract;
  const contract = c !== null ? host.data.contracts[c] : undefined;
  const heading = dialog.task === "new_contract" && !contract && c === null ? t("task.first_contract") : t(`task.${dialog.task}`);
  if (dialog.task === "cancelled" || dialog.task === "bonus_received") {
    if (!contract) return nothing;
    const cancelled = dialog.task === "cancelled";
    const bonus = dialog.bonus !== undefined ? contract.bonuses[dialog.bonus] : undefined;
    return html`<household-contracts-date-dialog
      .heading=${heading}
      .question=${cancelled ? contractName(contract) : (bonus?.label ?? "")}
      .label=${cancelled ? t("task.cancelled_end") : t("task.received_on")}
      .min=${contract.start}
      .value=${dialog.value ?? ""}
      .t=${t}
      .notes=${host.notes}
      .busy=${host.saving}
      @hc-form-cancel=${host.close}
    ></household-contracts-date-dialog>`;
  }
  const common = {
    data: host.data,
    contract: c,
    today: ctx.today,
    t,
    locale: ctx.locale,
    currency: ctx.currency,
    decimalSign: host.decimalSign,
    heading,
    notes: host.notes,
    busy: host.saving,
  };
  switch (dialog.task) {
    case "price_change":
      return html`<household-contracts-price-change .data=${common.data} .contract=${common.contract} .today=${common.today} .t=${t} .locale=${common.locale} .currency=${common.currency} .decimalSign=${common.decimalSign} .heading=${heading} .notes=${common.notes} .busy=${common.busy} @hc-form-cancel=${host.close}></household-contracts-price-change>`;
    case "advance":
      return html`<household-contracts-advance-task .data=${common.data} .contract=${common.contract} .today=${common.today} .t=${t} .locale=${common.locale} .currency=${common.currency} .decimalSign=${common.decimalSign} .heading=${heading} .notes=${common.notes} .busy=${common.busy} @hc-form-cancel=${host.close}></household-contracts-advance-task>`;
    case "new_contract":
      return html`<household-contracts-new-contract .data=${common.data} .contract=${common.contract} .today=${common.today} .t=${t} .locale=${common.locale} .currency=${common.currency} .decimalSign=${common.decimalSign} .heading=${heading} .notes=${common.notes} .busy=${common.busy} .nextPossibleEnd=${host.nextPossibleEnd} @hc-form-cancel=${host.close}></household-contracts-new-contract>`;
    default:
      return nothing;
  }
}
