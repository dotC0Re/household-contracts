/**
 * The amount fields of the task forms "Preisänderung" and "Neuer Vertrag":
 * one input per price component, labelled with the component and its unit
 * as on the letter (ct/kWh, €/m³, €/month), with "bisher <old amount>" for a
 * price change. Under "Mehr": net entry instead of gross (D-170) and adding
 * or removing a component.
 *
 * Spec: CFG-34, CFG-37, D-170.
 */

import { html, type TemplateResult } from "lit";

import { componentKindsFor } from "../../../core/domain.ts";
import type { Translate } from "../../../core/i18n.ts";
import { inCents, priceUnit } from "../../../core/price-units.ts";
import { checkField, inputField } from "../../../forms/controls.ts";
import type { AmountRow } from "./builders.ts";
import type { TaskProblem } from "./task-form.ts";

/** The currency's symbol in the user's language, such as "€". */
export function currencySymbol(currency: string | undefined, locale: string): string {
  if (!currency) return "";
  const part = new Intl.NumberFormat(locale, { style: "currency", currency }).formatToParts(0).find((p) => p.type === "currency");
  return part?.value ?? currency;
}

/** The unit a row is typed in: "ct/kWh", "€/m³", "€/Monat" (CFG-34). */
export function rowUnit(row: AmountRow, category: string, t: Translate, currency: string | undefined, locale: string): string {
  const symbol = currencySymbol(currency, locale);
  if (inCents(category, row.kind)) return `ct/${priceUnit(category)}`;
  if (row.kind === "unit_price") return `${symbol}/${priceUnit(category) ?? ""}`;
  return `${symbol}${t(`per.${row.basis}`)}`;
}

function rowName(row: AmountRow, t: Translate): string {
  return row.kind === "other_fixed" && row.label ? row.label : t(`option.component_kind.${row.kind}`);
}

export interface AmountRowsView {
  rows: AmountRow[];
  category: string;
  t: Translate;
  locale: string;
  currency: string | undefined;
  idOf: (index: number) => string;
  problems: TaskProblem[];
  /** Show "bisher <old>" under each prefilled row (price change). */
  previous: boolean;
  net: boolean;
  onText: (index: number, text: string) => void;
}

/** The visible amount inputs, one per component (decimal keypad). */
export function amountInputs(view: AmountRowsView): TemplateResult {
  const t = view.t;
  return html`<div class="rows">
    ${view.rows.map((row, index) => {
      const unit = rowUnit(row, view.category, t, view.currency, view.locale);
      const id = view.idOf(index);
      return inputField({
        id,
        label: `${rowName(row, t)} (${unit}${view.net ? `, ${t("price.net_short")}` : ""})`,
        required: true,
        own: view.problems.filter((p) => p.field === `rows[${index}]`).map((p) => t(`problem.${p.code}`)),
        found: [],
        help: view.previous && row.oldText ? t("task.previous", { amount: `${row.oldText} ${unit}` }) : undefined,
        helpVisible: true,
        type: "decimal",
        value: row.text,
        onInput: (text) => view.onText(index, text),
      });
    })}
  </div>`;
}

export interface AmountRowsMore {
  view: AmountRowsView;
  uid: string;
  onNet: (net: boolean) => void;
  onRemove: (index: number) => void;
  onAdd: (kind: string) => void;
}

/** "Mehr" of the amounts: net entry, remove a component, add one (CFG-37, D-170). */
export function amountMore(more: AmountRowsMore): TemplateResult {
  const { view } = more;
  const t = view.t;
  const kinds = componentKindsFor(view.category);
  const addId = `${more.uid}-add-kind`;
  return html`${checkField({
      id: `${more.uid}-net`,
      label: t("task.net_entry"),
      own: [],
      found: [],
      checked: view.net,
      onChange: more.onNet,
    })}
    <ul class="more-list" aria-label=${t("field.components")}>
      ${view.rows.map(
        (row, index) => html`<li>
          <span>${rowName(row, t)}</span>
          <button type="button" class="small danger" @click=${() => more.onRemove(index)}>${t("action.remove_component")}</button>
        </li>`,
      )}
    </ul>
    <div class="field">
      <label for=${addId}>${t("action.add_component")}</label>
      <div class="actions">
        <select id=${addId}>
          ${kinds.map((kind) => html`<option value=${kind}>${t(`option.component_kind.${kind}`)}</option>`)}
        </select>
        <button
          type="button"
          class="small"
          @click=${(e: Event) => {
            const select = (e.currentTarget as HTMLElement).parentElement?.querySelector("select");
            more.onAdd(select?.value ?? kinds[0]);
          }}
        >${t("action.add")}</button>
      </div>
    </div>`;
}
