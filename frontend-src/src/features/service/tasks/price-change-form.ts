/**
 * `household-contracts-price-change`: the task form "Preisänderung" (CFG-37).
 * "Brief vom", "Neue Preise ab", one row per component of today's period
 * with "bisher <old amount>", and the kind as a segmented toggle preselected
 * from the direction of the amounts until the user picks one (D-161). Under
 * "Mehr": the special cancellation, net entry, adding or removing a
 * component.
 *
 * Spec: CFG-34, CFG-37, D-161, D-170.
 */

import { html, type TemplateResult } from "lit";

import { define } from "../../../core/define.ts";
import { NOTICE_KINDS } from "../../../core/domain.ts";
import { rateOn } from "../../../draft/contract-rules.ts";
import { fieldGroup, inputField, segmentedField, selectField } from "../../../forms/controls.ts";
import { periodOn } from "../price-lines.ts";
import { amountInputs, amountMore } from "./amount-rows.ts";
import { type AmountRow, newRow, type PriceChangeInput, preselectKind, priceChangeRows, rowEuros } from "./builders.ts";
import { TaskForm, type TaskProblem } from "./task-form.ts";

export interface PriceChangeState extends PriceChangeInput {
  /** The user picked the kind; the preselection stops (D-161). */
  kindChosen: boolean;
}

export class HcPriceChange extends TaskForm<PriceChangeState> {
  private rate(): string | null {
    const contract = this.data.contracts[this.contract ?? -1];
    const period = contract ? periodOn(contract, this.today) : null;
    return period ? rateOn(this.data.tax_periods, period.valid_from) : null;
  }

  protected override wide(): boolean {
    return true;
  }

  protected override initial(): PriceChangeState {
    return {
      received: this.today,
      effective: "",
      kind: "",
      kindChosen: false,
      special: "",
      net: false,
      rows: this.contract === null ? [] : priceChangeRows(this.data, this.contract, this.today, this.decimalSign),
      reshaped: false,
    };
  }

  protected override problems(input: PriceChangeState): TaskProblem[] {
    const problems: TaskProblem[] = [];
    if (!input.received) problems.push({ field: "received", code: "required" });
    if (!input.effective) problems.push({ field: "effective", code: "required" });
    if (!input.kind) problems.push({ field: "kind", code: "required" });
    input.rows.forEach((row, index) => {
      const { problem } = rowEuros(row, this.data.category);
      if (problem) problems.push({ field: `rows[${index}]`, code: problem });
    });
    return problems;
  }

  private setRows(rows: AmountRow[], reshaped = this.input.reshaped): void {
    const kind = this.input.kindChosen ? this.input.kind : preselectKind(rows, this.data.category, this.rate());
    this.set({ rows, reshaped, kind });
  }

  protected override renderFields(problems: TaskProblem[]): TemplateResult {
    const t = this.t;
    const input = this.input;
    const view = {
      rows: input.rows,
      category: this.data.category,
      t,
      locale: this.locale,
      currency: this.currency,
      idOf: (index: number) => `${this.uid}-row${index}`,
      problems,
      previous: true,
      net: input.net,
      onText: (index: number, text: string) => {
        const rows = input.rows.slice();
        rows[index] = { ...rows[index], text };
        this.setRows(rows);
      },
    };
    const kind = this.field("kind", t("field.kind"), problems, true);
    return html`<div class="grid">
        ${inputField({ ...this.field("received", t("task.letter_of"), problems, true), type: "date", value: input.received, onInput: (received) => this.set({ received }) })}
        ${inputField({ ...this.field("effective", t("task.new_prices_from"), problems, true), type: "date", value: input.effective, onInput: (effective) => this.set({ effective }) })}
      </div>
      ${amountInputs(view)}
      ${segmentedField({
        ...kind,
        value: input.kind,
        invalid: kind.own.length > 0,
        options: NOTICE_KINDS.map((k) => [k, t(`task.kind.${k}`)] as [string, string]),
        onChange: (value) => this.set({ kind: value, kindChosen: true }),
      })}
      ${fieldGroup({
        id: "more",
        title: t("group.more"),
        summary: input.special ? t(`option.${input.special}`) : t("option.default"),
        open: this.groups.isOpen("more", false),
        onToggle: (open) => {
          this.groups.set("more", open);
          this.requestUpdate();
        },
        content: html`${selectField({
            ...this.field("special", t("field.special_cancellation"), problems),
            value: input.special,
            options: [
              ["", t("option.default")],
              ["yes", t("option.yes")],
              ["no", t("option.no")],
            ],
            onChange: (special) => this.set({ special }),
          })}
          ${amountMore({
            view,
            uid: this.uid,
            onNet: (net) => this.set({ net }),
            onRemove: (index) => this.setRows(input.rows.filter((_, i) => i !== index), true),
            onAdd: (kindName) => this.setRows([...input.rows, newRow(kindName)], true),
          })}`,
      })}`;
  }
}

define("household-contracts-price-change", HcPriceChange);
