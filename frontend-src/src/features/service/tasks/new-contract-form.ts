/**
 * `household-contracts-new-contract`: the task form "Neuer Vertrag" (CFG-37),
 * also "Vertrag erfassen" without a contract today. The predecessor's end
 * (with a contract today), supplier with "gleicher Anbieter", tariff, start
 * (following the predecessor's end until changed), "Erstlaufzeit", notice
 * period, price guarantee, the components with empty amounts and the
 * advance. Under "Mehr": renewal, guarantee type, special-cancellation
 * preset, billing, net entry and the components' structure.
 *
 * Spec: CFG-11, CFG-34, CFG-37, D-168, D-170, D-171.
 */

import { html, nothing, type TemplateResult } from "lit";

import { define } from "../../../core/define.ts";
import { addDays } from "../../../core/dates.ts";
import { ADVANCE_INTERVALS, DURATION_UNITS, GUARANTEE_TYPES, PRESETS, RENEWALS } from "../../../core/domain.ts";
import { durationField, fieldGroup, inputField, segmentedField, selectField } from "../../../forms/controls.ts";
import { parseAmountField } from "../../../forms/parse.ts";
import { amountInputs, amountMore, currencySymbol } from "./amount-rows.ts";
import { type AmountRow, newContractInput, type NewContractInput, newRow, predecessorOf, rowEuros } from "./builders.ts";
import { TaskForm, type TaskProblem } from "./task-form.ts";

export interface NewContractState extends NewContractInput {
  /** The start or the advance's first instalment was changed by hand; they no longer follow. */
  startChosen: boolean;
  advanceFromChosen: boolean;
}

export class HcNewContract extends TaskForm<NewContractState> {
  static override properties = { ...TaskForm.properties, nextPossibleEnd: { attribute: false } };

  /** The predecessor's next possible end (IFC-01), for the prefill of its end. */
  declare nextPossibleEnd: string | null;

  constructor() {
    super();
    this.nextPossibleEnd = null;
  }

  protected override wide(): boolean {
    return true;
  }

  private predecessor(): number | null {
    return predecessorOf(this.data, this.today);
  }

  protected override initial(): NewContractState {
    return {
      ...newContractInput(this.data, this.today, this.nextPossibleEnd, this.decimalSign),
      startChosen: false,
      advanceFromChosen: false,
    };
  }

  protected override problems(input: NewContractState): TaskProblem[] {
    const problems: TaskProblem[] = [];
    if (this.predecessor() !== null && !input.predecessorEnd) problems.push({ field: "predecessor_end", code: "required" });
    if (!input.supplier.trim()) problems.push({ field: "supplier", code: "required" });
    if (!input.start) problems.push({ field: "start", code: "required" });
    if (input.termMode === "months" && input.term.trim() && !/^\d+$/.test(input.term.trim())) problems.push({ field: "term", code: "invalid_value" });
    input.rows.forEach((row, index) => {
      const { problem } = rowEuros(row, this.data.category);
      if (problem) problems.push({ field: `rows[${index}]`, code: problem });
    });
    if (input.advanceAmount.trim()) {
      const parsed = parseAmountField(input.advanceAmount, "min0");
      if (parsed.problem) problems.push({ field: "advance_amount", code: parsed.problem });
    }
    return problems;
  }

  /** A new predecessor end moves the start, and the start the first instalment, until chosen. */
  private setDates(patch: Partial<NewContractState>): void {
    const next = { ...this.input, ...patch };
    if (patch.predecessorEnd !== undefined && !next.startChosen && next.predecessorEnd) next.start = addDays(next.predecessorEnd, 1);
    if (!next.advanceFromChosen) next.advanceFrom = next.start;
    this.set(next);
  }

  private sameSupplier(): void {
    const c = this.predecessor();
    const model = c !== null ? this.data.contracts[c] : this.data.contracts.at(-1);
    if (model) this.set({ supplier: model.supplier, tariff: model.tariff ?? "" });
  }

  private setRows(rows: AmountRow[]): void {
    this.set({ rows });
  }

  protected override renderFields(problems: TaskProblem[]): TemplateResult {
    const t = this.t;
    const input = this.input;
    const predecessor = this.predecessor();
    const units = DURATION_UNITS.map((u) => [u, t(`unit.${u}`)] as [string, string]);
    const view = {
      rows: input.rows,
      category: this.data.category,
      t,
      locale: this.locale,
      currency: this.currency,
      idOf: (index: number) => `${this.uid}-row${index}`,
      problems,
      previous: false,
      net: input.net,
      onText: (index: number, text: string) => {
        const rows = input.rows.slice();
        rows[index] = { ...rows[index], text };
        this.setRows(rows);
      },
    };
    const term = this.field("term", t("field.initial_term"), problems);
    return html`${predecessor !== null
        ? inputField({
            ...this.field("predecessor_end", t("task.predecessor_end"), problems, true),
            type: "date",
            value: input.predecessorEnd,
            onInput: (predecessorEnd) => this.setDates({ predecessorEnd }),
          })
        : nothing}
      <div class="grid">
        ${inputField({ ...this.field("supplier", t("field.supplier"), problems, true), type: "text", value: input.supplier, onInput: (supplier) => this.set({ supplier }) })}
        ${inputField({ ...this.field("tariff", t("field.tariff"), problems), type: "text", value: input.tariff, onInput: (tariff) => this.set({ tariff }) })}
      </div>
      ${this.data.contracts.length
        ? html`<div><button type="button" class="link small" @click=${() => this.sameSupplier()}>${t("task.same_supplier")}</button></div>`
        : nothing}
      <div class="grid">
        ${inputField({
          ...this.field("start", t("field.start"), problems, true),
          type: "date",
          value: input.start,
          onInput: (start) => this.setDates({ start, startChosen: true }),
        })}
        ${inputField({ ...this.field("guarantee_until", t("field.guarantee_until"), problems), type: "date", value: input.guaranteeUntil, onInput: (guaranteeUntil) => this.set({ guaranteeUntil }) })}
      </div>
      <div class="grid">
        <div>
          ${segmentedField({
            ...term,
            id: `${term.id}-mode`,
            value: input.termMode,
            options: [
              ["months", t("option.term_mode.months")],
              ["date", t("option.term_mode.date")],
            ],
            onChange: (mode) => this.set({ termMode: mode === "date" ? "date" : "months", term: "" }),
          })}
          ${inputField({
            ...term,
            label: input.termMode === "date" ? t("option.term_mode.date") : t("option.term_mode.months"),
            type: input.termMode === "date" ? "date" : "integer",
            numberInput: false,
            value: input.term,
            onInput: (value) => this.set({ term: value }),
          })}
        </div>
        ${durationField({
          ...this.field("notice", t("field.notice_period"), problems),
          number: input.notice.number,
          unit: input.notice.unit,
          units,
          numberLabel: t("field.duration_number"),
          unitLabel: t("field.duration_unit"),
          onChange: (next) => this.set({ notice: { ...input.notice, ...next } }),
        })}
      </div>
      <fieldset class="rows">
        <legend>${t("field.components")}</legend>
        ${amountInputs(view)}
      </fieldset>
      <div class="grid">
        ${inputField({
          ...this.field("advance_amount", `${t("task.advance_amount")} (${currencySymbol(this.currency, this.locale)})`, problems),
          type: "decimal",
          value: input.advanceAmount,
          onInput: (advanceAmount) => this.set({ advanceAmount }),
        })}
        ${inputField({
          ...this.field("advance_from", t("field.first_instalment"), problems),
          type: "date",
          value: input.advanceFrom,
          onInput: (advanceFrom) => this.set({ advanceFrom, advanceFromChosen: true }),
        })}
        ${selectField({
          ...this.field("advance_interval", t("field.interval_months"), problems),
          value: String(input.advanceInterval),
          options: ADVANCE_INTERVALS.map((n) => [String(n), t(`option.interval_months.${n}`)] as [string, string]),
          onChange: (value) => this.set({ advanceInterval: Number(value) }),
        })}
      </div>
      ${fieldGroup({
        id: "more",
        title: t("group.more"),
        summary: t(`option.renewal.${input.renewal}`),
        open: this.groups.isOpen("more", false),
        onToggle: (open) => {
          this.groups.set("more", open);
          this.requestUpdate();
        },
        content: html`<div class="grid">
            ${selectField({
              ...this.field("renewal", t("field.renewal"), problems),
              value: input.renewal,
              options: RENEWALS.map((r) => [r, t(`option.renewal.${r}`)] as [string, string]),
              onChange: (renewal) => this.set({ renewal }),
            })}
            ${input.renewal === "indefinite"
              ? durationField({
                  ...this.field("renewal_notice", t("field.renewal_notice"), problems),
                  number: input.renewalNotice.number,
                  unit: input.renewalNotice.unit,
                  units,
                  numberLabel: t("field.duration_number"),
                  unitLabel: t("field.duration_unit"),
                  onChange: (next) => this.set({ renewalNotice: { ...input.renewalNotice, ...next } }),
                })
              : nothing}
            ${input.renewal === "fixed"
              ? inputField({
                  ...this.field("renewal_months", t("field.renewal_months"), problems),
                  type: "integer",
                  numberInput: false,
                  value: input.renewalMonths,
                  onInput: (renewalMonths) => this.set({ renewalMonths }),
                })
              : nothing}
            ${selectField({
              ...this.field("guarantee_type", t("field.guarantee_type"), problems),
              value: input.guaranteeType,
              options: [["", t("option.not_set")], ...GUARANTEE_TYPES.map((g) => [g, t(`option.guarantee_type.${g}`)] as [string, string])],
              onChange: (guaranteeType) => this.set({ guaranteeType }),
            })}
            ${selectField({
              ...this.field("special_preset", t("field.special_preset"), problems),
              value: input.specialPreset,
              options: [["", t("option.category_default")], ...PRESETS.map((p) => [p, t(`option.special_preset.${p}`)] as [string, string])],
              onChange: (specialPreset) => this.set({ specialPreset }),
            })}
            ${inputField({
              ...this.field("billing_months", t("field.billing_months"), problems),
              type: "integer",
              numberInput: false,
              value: input.billingMonths,
              onInput: (billingMonths) => this.set({ billingMonths }),
            })}
          </div>
          ${amountMore({
            view,
            uid: this.uid,
            onNet: (net) => this.set({ net }),
            onRemove: (index) => this.setRows(input.rows.filter((_, i) => i !== index)),
            onAdd: (kind) => this.setRows([...input.rows, newRow(kind)]),
          })}`,
      })}
`;
  }
}

define("household-contracts-new-contract", HcNewContract);
