/**
 * The price-component rows of the forms. A row shows as one
 * line, "Unit price · per unit · 31.2 ct gross"; tapping it expands its
 * editor with kind, basis, the amount, the amount on the other side of the
 * tax, and "More" with the gross/net toggle (D-170), the tax flag and the
 * label. A new row, and a row with a problem, are expanded. The element
 * around it keeps the rows, the legend, its hints and the add button; this
 * renders the rows and reports changes.
 *
 * A kWh price is typed and shown in ct (CFG-34).
 *
 * Spec: CFG-04, CFG-11, CFG-27, CFG-34, D-170, U-08.
 */

import { html, nothing, type TemplateResult } from "lit";

import { basesFor, LABEL_MAX } from "../core/domain.ts";
import type { Translate } from "../core/i18n.ts";
import { displayDec } from "../core/decimal.ts";
import { componentAmounts } from "../draft/contract-rules.ts";
import type { EntryMode } from "../draft/draft.ts";
import { formatDecimal, formatMoney } from "../core/format.ts";
import { centsOf, CENT_DECIMALS_MAX, inCents, isFixedKind, moneyText, priceUnit } from "../core/price-units.ts";
import type { Finding } from "../core/types.ts";
import { chevron, expanded, syncExpanded } from "../ui/disclosure.ts";
import { basisOptions, type ComponentRow, kindOptions, otherAmount, rowComponent } from "./component-entry.ts";
import { fieldMessages, segmentedField } from "./controls.ts";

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
  currency?: string;
  t: Translate;
  /** The ID prefix of row `index`; controls are `<prefix>-kind`, `-basis`, `-label`, `-mode`, `-amount`. */
  idOf: (index: number) => string;
  messagesOf: (index: number) => RowMessages;
  onChange: (index: number, patch: Partial<ComponentRow>) => void;
  onMode: (index: number, mode: EntryMode) => void;
  onRemove: (index: number) => void;
}

/** The one line a collapsed row shows: kind, basis and the amount as typed, gross or net. */
export function componentLine(row: ComponentRow, rate: string | null, t: Translate, locale: string, currency?: string): string {
  const kind = row.kind === "other_fixed" && row.label.trim() ? row.label.trim() : t(`option.component_kind.${row.kind}`);
  const component = rowComponent(row, rate);
  let amount = "–";
  if (component) {
    const amounts = componentAmounts(component, rate);
    const value = row.mode === "net" || !row.taxed ? amounts.net : amounts.gross;
    const cents = row.cents && value !== null ? centsOf(value) : null;
    if (cents !== null) amount = `${formatDecimal(displayDec(cents, CENT_DECIMALS_MAX), locale)} ct`;
    else if (value !== null && isFixedKind(row.kind)) amount = formatMoney(moneyText(value), currency, locale, 2);
    else if (value !== null) amount = formatMoney(displayDec(value), currency, locale, 6);
  }
  const tax = row.taxed ? t(row.mode === "gross" ? "price.gross" : "price.net") : t("price.untaxed");
  return [kind, t(`option.basis.${row.basis}`), `${amount} ${tax}`].join(" · ");
}

/** The amount on the other side of the tax as shown: a fixed euro amount with 2 places (CFG-34). */
function otherText(row: ComponentRow, other: string): string {
  if (row.cents) return displayDec(other, CENT_DECIMALS_MAX);
  return isFixedKind(row.kind) ? moneyText(other) : displayDec(other);
}

/** One expandable group per row; the messages of a row follow its editor. */
export function componentRows(editor: ComponentsEditor): TemplateResult {
  const t = editor.t;
  return html`<div class="components-list">
    ${editor.rows.map((row, index) => {
      const id = editor.idOf(index);
      const messages = editor.messagesOf(index);
      const problem = messages.amountInvalid || messages.own.length > 0 || messages.found.length > 0;
      const open = Boolean(row.open) || problem;
      const other = otherAmount(row, editor.rate);
      const set = (patch: Partial<ComponentRow>) => editor.onChange(index, patch);
      return html`<details
        class="component ${problem ? "has-problem" : ""}"
        ?open=${open}
        @toggle=${(e: Event) => {
          syncExpanded(e);
          const now = (e.currentTarget as HTMLDetailsElement).open;
          if (now !== open) set({ open: now });
        }}
      >
        <summary aria-expanded=${expanded(open)}>
          <span class="component-line">${componentLine(row, editor.rate, t, editor.locale, editor.currency)}</span>${chevron()}
        </summary>
        <div class="component-body" role="group" aria-label=${t("price.component_n", { n: index + 1 })}>
          <div class="component-grid">
            <div class="field">
              <label for="${id}-kind">${t("field.kind")}</label>
              <select
                id="${id}-kind"
                @change=${(e: Event) => {
                  const kind = (e.target as HTMLSelectElement).value;
                  const bases = basesFor(kind);
                  set({ kind, basis: bases.includes(row.basis) ? row.basis : bases[0], cents: inCents(editor.category, kind) });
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
          </div>
          <div class="amount-row">
            <div class="field">
              <label for="${id}-amount">${row.cents ? `${t("field.amount")} (ct/${priceUnit(editor.category)})` : t("field.amount")} *</label>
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
          </div>
          <span class="hint" id="${id}-amount-other" aria-live="polite"
            >${row.taxed
              ? html`${row.mode === "gross" ? t("price.net") : t("price.gross")}:
                ${other === null ? "–" : formatDecimal(otherText(row, other), editor.locale)}`
              : t("price.untaxed")}</span
          >
          <details class="more" ?open=${row.kind === "other_fixed"} @toggle=${syncExpanded}>
            <summary aria-expanded=${expanded(row.kind === "other_fixed")}>${t("group.more")}${chevron()}</summary>
            <div>
              ${segmentedField({
                id: `${id}-mode`,
                label: t("field.entry_mode"),
                own: [],
                found: [],
                value: row.taxed ? row.mode : "",
                disabled: !row.taxed,
                options: [
                  ["gross", t("price.gross_short")],
                  ["net", t("price.net_short")],
                ],
                onChange: (mode) => editor.onMode(index, mode as EntryMode),
              })}
              <label class="check"
                ><input
                  type="checkbox"
                  id="${id}-taxed"
                  .checked=${row.taxed}
                  @change=${(e: Event) => set({ taxed: (e.target as HTMLInputElement).checked })}
                />${t("field.taxed")}</label
              >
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
            </div>
          </details>
          <div class="actions">
            <button type="button" class="small danger" @click=${() => editor.onRemove(index)}>${t("action.remove_component")}</button>
          </div>
          ${fieldMessages(`${id}-amount-msg`, messages.own, messages.found)}
        </div>
      </details>`;
    })}
  </div>`;
}
