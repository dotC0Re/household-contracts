/**
 * `household-contracts-advance-task`: the task form "Abschlag ändern"
 * (CFG-37). "Betrag" and "ab", the latter on the next due day after today
 * with the due day of the entry in force; interval and "in arrears" are kept
 * from that entry and can be changed under "Mehr". Saving adds one advance
 * entry.
 *
 * Spec: CFG-37, DAT-15.
 */

import { html, type TemplateResult } from "lit";

import { define } from "../../../core/define.ts";
import { ADVANCE_INTERVALS } from "../../../core/domain.ts";
import { checkField, fieldGroup, inputField, selectField } from "../../../forms/controls.ts";
import { parseAmountField } from "../../../forms/parse.ts";
import { type AdvanceInput, advanceInput } from "./builders.ts";
import { currencySymbol } from "./amount-rows.ts";
import { TaskForm, type TaskProblem } from "./task-form.ts";

export class HcAdvanceTask extends TaskForm<AdvanceInput> {
  protected override initial(): AdvanceInput {
    return advanceInput(this.data.contracts[this.contract ?? -1], this.today);
  }

  protected override problems(input: AdvanceInput): TaskProblem[] {
    const problems: TaskProblem[] = [];
    if (!input.amount.trim()) problems.push({ field: "amount", code: "required" });
    else {
      const parsed = parseAmountField(input.amount, "min0");
      if (parsed.problem) problems.push({ field: "amount", code: parsed.problem });
    }
    if (!input.from) problems.push({ field: "from", code: "required" });
    return problems;
  }

  protected override renderFields(problems: TaskProblem[]): TemplateResult {
    const t = this.t;
    const input = this.input;
    const symbol = currencySymbol(this.currency, this.locale);
    return html`<div class="grid">
        ${inputField({
          ...this.field("amount", `${t("field.amount")} (${symbol})`, problems, true),
          type: "decimal",
          value: input.amount,
          onInput: (amount) => this.set({ amount }),
        })}
        ${inputField({ ...this.field("from", t("task.from"), problems, true), type: "date", value: input.from, onInput: (from) => this.set({ from }) })}
      </div>
      ${fieldGroup({
        id: "more",
        title: t("group.more"),
        summary: t(`option.interval_months.${input.interval}`),
        open: this.groups.isOpen("more", false),
        onToggle: (open) => {
          this.groups.set("more", open);
          this.requestUpdate();
        },
        content: html`${selectField({
            ...this.field("interval", t("field.interval_months"), problems),
            value: String(input.interval),
            options: ADVANCE_INTERVALS.map((n) => [String(n), t(`option.interval_months.${n}`)] as [string, string]),
            onChange: (value) => this.set({ interval: Number(value) }),
          })}
          ${checkField({
            ...this.field("in_arrears", t("field.in_arrears"), problems),
            checked: input.inArrears,
            onChange: (inArrears) => this.set({ inArrears }),
          })}`,
      })}`;
  }
}

define("household-contracts-advance-task", HcAdvanceTask);
