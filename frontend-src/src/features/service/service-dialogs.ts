/**
 * The dialogs of the service page as one switch over its `DialogState`: an
 * entry's form, the bill form and comparison, the questions for delete,
 * discard and reload, the date questions, and the save preview. It renders
 * only; every action is a callback of the page (D-132).
 *
 * Spec: CFG-11, CFG-12, CFG-18, CFG-21, CFG-25, U-01.
 */

import { html, nothing, type TemplateResult } from "lit";

import type { Ws } from "../../core/api.ts";
import { formatDate } from "../../core/format.ts";
import type { Translate } from "../../core/i18n.ts";
import type { Bill, PricePeriod, ServiceData, ValidateResult } from "../../core/types.ts";
import { dependents, getItem, type ItemRef, refKey } from "../../draft/draft.ts";
import { findingsByField, type PlacedFindings } from "../../draft/findings.ts";
import type { FormContext } from "../../forms/item-form.ts";
import { confirmDialog } from "../../ui/dialog.ts";
import { renderBillFormDialog, renderCompareDialog } from "../billing/bill-dialogs.ts";
import { defaultEnd } from "../offer/offer.ts";
import type { OfferTake } from "../offer/offer-view.ts";
import { renderSavePreview } from "./save-preview.ts";
import { contractName, type DialogState, type SectionContext } from "./section-context.ts";
import "../../forms/item-form.ts";
import "../billing/bill-form.ts";
import "./date-dialog.ts";

/** What the dialogs read of the page and call back into. */
export interface DialogHost {
  t: Translate;
  locale: string;
  ws: Ws;
  serviceId: string;
  gasUnit: string | null;
  draft: ServiceData;
  saving: boolean;
  stale: boolean;
  formContext: (ref: ItemRef) => FormContext;
  describe: (ref: ItemRef) => string;
  close: () => void;
  formInput: (event: CustomEvent<{ item: never; problems: unknown[] }>) => void;
  formSubmit: (event: CustomEvent<{ item: never }>) => void;
  /** A date question was answered: the page closes it before acting. */
  dateDone: () => void;
  confirmDelete: (ref: ItemRef) => void;
  followUp: (contract: number, end: string) => void;
  copyPeriod: (ref: ItemRef, validFrom: string) => void;
  takeOffer: (take: OfferTake, end: string) => void;
  save: () => void;
  discard: () => void;
  reload: () => void;
}

export function renderServiceDialog(
  dialog: DialogState,
  placed: PlacedFindings,
  ctx: SectionContext,
  host: DialogHost,
): TemplateResult | typeof nothing {
  const t = host.t;
  const draft = host.draft;
  switch (dialog.type) {
    case "item": {
      const findings = findingsByField(placed.byItem.get(refKey(dialog.ref)) ?? []);
      const heading = t(dialog.isNew ? `dialog.add.${dialog.ref.kind}` : `dialog.edit.${dialog.ref.kind}`);
      if (dialog.ref.kind === "bill") {
        return renderBillFormDialog(ctx, {
          ws: host.ws,
          serviceId: host.serviceId,
          gasUnit: host.gasUnit,
          decimalSign: host.formContext(dialog.ref).decimalSign,
          ref: dialog.ref,
          item: dialog.item as Bill,
          heading,
          findings,
          onInput: (event) => host.formInput(event as never),
          onSubmit: (event) => host.formSubmit(event as never),
          onClose: host.close,
        });
      }
      return html`<household-contracts-item-form
        .kind=${dialog.ref.kind}
        .item=${dialog.item}
        .context=${host.formContext(dialog.ref)}
        .findings=${findings}
        .t=${t}
        .heading=${heading}
        .openGroups=${dialog.groups ?? []}
        .wide=${dialog.ref.kind === "contract" || dialog.ref.kind === "price_period"}
        .submitLabel=${t("action.apply")}
        @hc-form-input=${host.formInput}
        @hc-form-submit=${host.formSubmit}
        @hc-form-cancel=${host.close}
      ></household-contracts-item-form>`;
    }
    case "delete": {
      const deps = dependents(draft, dialog.ref);
      const lines = Object.entries(deps)
        .filter(([, count]) => (count ?? 0) > 0)
        .map(([name, count]) => t(`delete.with.${name}`, { count: count ?? 0 }));
      return confirmDialog({
        heading: t("delete.title"),
        body: html`<p>${t("delete.question", { item: host.describe(dialog.ref) })}</p>
          ${lines.length ? html`<p>${t("delete.with_it")}</p><ul>${lines.map((line) => html`<li>${line}</li>`)}</ul>` : nothing}
          <p class="muted">${t("dialog.draft_hint")}</p>`,
        cancel: t("action.cancel"),
        confirm: t("action.delete"),
        danger: true,
        t,
        onCancel: host.close,
        onConfirm: () => host.confirmDelete(dialog.ref),
      });
    }
    case "follow_up":
      return dateDialog(host, {
        heading: t("follow_up.title"),
        question: t("follow_up.question", { contract: contractName(draft.contracts[dialog.contract]) }),
        label: t("follow_up.end"),
        min: draft.contracts[dialog.contract].start,
        done: (value) => host.followUp(dialog.contract, value),
      });
    case "copy_period": {
      const period = getItem<PricePeriod>(draft, dialog.ref);
      return dateDialog(host, {
        heading: t("copy.title"),
        question: t("copy.question", { date: formatDate(period?.valid_from, host.locale) }),
        label: t("field.valid_from"),
        min: period?.valid_from ?? "",
        done: (value) => host.copyPeriod(dialog.ref, value),
      });
    }
    case "offer_end":
      return dateDialog(host, {
        heading: t("offer.end.title"),
        question: t("offer.end.question", { contract: contractName(draft.contracts[dialog.contract]) }),
        label: t("follow_up.end"),
        min: draft.contracts[dialog.contract].start,
        done: (value) => host.takeOffer(dialog.take, value),
        value: defaultEnd(dialog.take.start),
      });
    case "compare":
      return renderCompareDialog(ctx, dialog.contract, dialog.index, dialog, host.close);
    case "preview":
      return preview(host, dialog.result, dialog.error);
    case "discard":
      return confirmDialog({
        heading: t("discard.title"),
        body: html`<p>${t("discard.question")}</p>`,
        cancel: t("action.keep_editing"),
        confirm: t("action.discard"),
        danger: true,
        t,
        onCancel: host.close,
        onConfirm: host.discard,
      });
    case "reload":
      return confirmDialog({
        heading: t("reload.title"),
        body: html`<p>${t("reload.question")}</p>`,
        cancel: t("action.cancel"),
        confirm: t("action.reload"),
        t,
        onCancel: host.close,
        onConfirm: host.reload,
      });
  }
}

interface DateQuestion {
  heading: string;
  question: string;
  label: string;
  min: string;
  done: (value: string) => void;
  value?: string;
}

function dateDialog(host: DialogHost, question: DateQuestion): TemplateResult {
  return html`<household-contracts-date-dialog
    .heading=${question.heading}
    .question=${question.question}
    .label=${question.label}
    .min=${question.min}
    .value=${question.value ?? ""}
    .t=${host.t}
    @hc-date-submit=${(e: CustomEvent<{ value: string }>) => {
      host.dateDone();
      question.done(e.detail.value);
    }}
    @hc-form-cancel=${host.close}
  ></household-contracts-date-dialog>`;
}

/** The save preview (CFG-12): what saving would change, then Back or Save. */
function preview(host: DialogHost, result: ValidateResult | null, error?: unknown): TemplateResult {
  const t = host.t;
  const valid = Boolean(result?.valid) && !error;
  return html`<household-contracts-dialog open wide .heading=${t("preview.title")} .t=${t} @hc-dialog-cancel=${host.close}>
    <div class="preview">${renderSavePreview(result, error, t, host.locale)}</div>
    <button slot="footer" @click=${host.close} ?disabled=${host.saving}>${t("action.back")}</button>
    <button slot="footer" class="primary" ?disabled=${!valid || host.saving || host.stale} @click=${host.save}>
      ${host.saving ? t("status.saving") : t("action.confirm_save")}
    </button>
  </household-contracts-dialog>`;
}
