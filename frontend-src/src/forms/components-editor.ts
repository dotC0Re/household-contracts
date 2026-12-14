/**
 * The price-component rows of the item form and the offer: kind, basis,
 * label, tax, entry mode and amount with the amount on the other side of the
 * tax. The element around it keeps the rows, the legend, its hints and the
 * add button; this renders the rows and reports changes.
 *
 * Spec: CFG-04, CFG-11, U-08.
 */

import { html, nothing, type TemplateResult } from "lit";

import { basesFor, LABEL_MAX } from "../core/domain.ts";
import type { Translate } from "../core/i18n.ts";
import { displayDec } from "../core/decimal.ts";
import type { EntryMode } from "../draft/draft.ts";
import { formatDecimal } from "../core/format.ts";
import type { Finding } from "../core/types.ts";
import { basisOptions, type ComponentRow, kindOptions, otherAmount } from "./component-entry.ts";
import { fieldMessages } from "./controls.ts";

export interface RowMessages {
  /** Translated own problems of the row (amount, label, kind). */
  own: string[];
  /** Findings of the row as a whole and of its fields. */
  found: Finding[];
  /** Whether the amount itself has a problem. */
  amountInvalid: boolean;
}

export interface ComponentsEditor {
  rows: ComponentRow[];
  category: string;
  rate: string | null;
  locale: string;
  t: Translate;
  /** The ID prefix of row `index`; controls are `<prefix>-kind`, `-basis`, `-label`, `-mode`, `-amount`. */
  idOf: (index: number) => string;
  messagesOf: (index: number) => RowMessages;
  onChange: (index: number, patch: Partial<ComponentRow>) => void;
  onMode: (index: number, mode: EntryMode) => void;
  onRemove: (index: number) => void;
}

/** One group per row; the messages of a row follow it. */
export function componentRows(editor: ComponentsEditor): TemplateResult[] {
  const t = editor.t;
  return editor.rows.map((row, index) => {
    const id = editor.idOf(index);
    const messages = editor.messagesOf(index);
    const other = otherAmount(row, editor.rate);
    const set = (patch: Partial<ComponentRow>) => editor.onChange(index, patch);
    return html`<div class="component" role="group" aria-label=${t("price.component_n", { n: index + 1 })}>
      <div class="component-grid">
        <div class="field">
          <label for="${id}-kind">${t("field.kind")}</label>
          <select
            id="${id}-kind"
            @change=${(e: Event) => {
              const kind = (e.target as HTMLSelectElement).value;
              const bases = basesFor(kind);
              set({ kind, basis: bases.includes(row.basis) ? row.basis : bases[0] });
            }}
          >
            ${kindOptions(editor.category, row.kind).map(
              (k) => html`<option value=${k} ?selected=${row.kind === k}>${t(`option.component_kind.${k}`)}</option>`,
            )}
          </select>
        </div>
        <div class="field">
          <label for="${id}-basis">${t("field.basis")}</label>
          <select id="${id}-basis" @change=${(e: Event) => set({ basis: (e.target as HTMLSelectElement).value })}>
            ${basisOptions(row.kind, row.basis).map(
              (b) => html`<option value=${b} ?selected=${row.basis === b}>${t(`option.basis.${b}`)}</option>`,
            )}
          </select>
        </div>
        ${row.kind === "other_fixed"
          ? html`<div class="field">
              <label for="${id}-label">${t("field.component_label")}</label>
              <input
                id="${id}-label"
                maxlength=${LABEL_MAX}
                .value=${row.label}
                @input=${(e: Event) => set({ label: (e.target as HTMLInputElement).value })}
              />
            </div>`
          : nothing}
        <label class="check"
          ><input
            type="checkbox"
            .checked=${row.taxed}
            @change=${(e: Event) => set({ taxed: (e.target as HTMLInputElement).checked })}
          />${t("field.taxed")}</label
        >
      </div>
      <div class="component-grid">
        <div class="field">
          <label for="${id}-mode">${t("field.entry_mode")}</label>
          <select
            id="${id}-mode"
            ?disabled=${!row.taxed}
            @change=${(e: Event) => editor.onMode(index, (e.target as HTMLSelectElement).value as EntryMode)}
          >
            <option value="gross" ?selected=${row.mode === "gross"}>${t("price.includes_tax")}</option>
            <option value="net" ?selected=${row.mode === "net"}>${t("price.excludes_tax")}</option>
          </select>
        </div>
        <div class="field">
          <label for="${id}-amount">${t("field.amount")} *</label>
          <input
            id="${id}-amount"
            inputmode="decimal"
            aria-required="true"
            aria-invalid=${messages.amountInvalid ? "true" : "false"}
            aria-describedby=${messages.amountInvalid ? `${id}-amount-msg` : `${id}-amount-other`}
            .value=${row.text}
            @input=${(e: Event) => set({ text: (e.target as HTMLInputElement).value, edited: true })}
          />
        </div>
        <div class="field">
          <span class="hint" id="${id}-amount-other" aria-live="polite"
            >${row.taxed
              ? html`${row.mode === "gross" ? t("price.net") : t("price.gross")}:
                ${other === null ? "–" : formatDecimal(displayDec(other), editor.locale)}`
              : t("price.untaxed")}</span
          >
          <button type="button" class="small danger" @click=${() => editor.onRemove(index)}>${t("action.remove_component")}</button>
        </div>
      </div>
      ${fieldMessages(`${id}-amount-msg`, messages.own, messages.found)}
    </div>`;
  });
}
