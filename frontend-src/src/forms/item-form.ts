/**
 * `household-contracts-item-form`: the form of one entry in its dialog, with
 * native date inputs, the limits of the flows, gross or net entry per price
 * component, and the findings of the draft at their fields. Its essential
 * fields are open, the rest in collapsible groups with a summary; a group
 * with a problem opens by itself. Help texts sit behind an info button. It
 * knows whether its input differs from what it was opened with, and asks
 * before a changed input is dropped.
 *
 * Spec: CFG-04, CFG-11, CFG-12, CFG-25, CFG-27, CFG-28, CFG-32.
 */

import { css, html, LitElement, nothing, type TemplateResult } from "lit";

import type { Translate } from "../core/i18n.ts";
import { define } from "../core/define.ts";
import { rateOn } from "../draft/contract-rules.ts";
import { type EntryMode, type Item, type ItemKind } from "../draft/draft.ts";
import { formatDecimal } from "../core/format.ts";
import {
  componentKindsFor,
  DATE_MAX,
  DATE_MIN,
  DEADLINE_KINDS,
  DURATION_UNITS,
  LEAD_DAYS_MAX,
} from "../core/domain.ts";
import {
  type FieldSpec,
  FORMS,
  fromFormValues,
  type FormValues,
  type LocalProblem,
  toFormValues,
} from "./field-specs.ts";
import {
  checkField,
  describedBy,
  durationField,
  fieldGroup,
  type FieldState,
  fieldMessages,
  GroupState,
  infoButton,
  inputField,
  isInvalid,
  selectField,
} from "./controls.ts";
import { type GroupId, GROUPS, groupSummary } from "./group-summary.ts";
import {
  amountProblem,
  type ComponentRow,
  newRow,
  rowBase,
  rowComponent,
  rowOf,
  switchMode,
} from "./component-entry.ts";
import { componentRows, type RowMessages } from "./components-editor.ts";
import { discardFormDialog } from "../ui/dialog.ts";
import { baseStyles } from "../ui/styles/base.ts";
import { formStyles } from "../ui/styles/form.ts";
import type { Component, Finding, PricePeriod, TaxPeriod } from "../core/types.ts";

export interface FormContext {
  category: string;
  taxPeriods: TaxPeriod[];
  /** Price periods of the contract, for the notice's `period_id`. */
  periods?: PricePeriod[];
  locale: string;
  decimalSign: string;
  /** The service's currency, for the line of a price component. */
  currency?: string;
}

/** Fields with a help text `help.<name>`, behind an info button (CFG-28). */
const HELP_FIELDS = new Set([
  "start",
  "end",
  "minimum_term",
  "first_term_end",
  "notice_period",
  "renewal_notice",
  "renewal_months",
  "billing_first_end",
  "billing_months",
  "outcome",
  "special_cancellation",
  "source_ref",
]);

/** Help that stays visible: the household must see it to enter correctly (CFG-05, CFG-28). */
const VISIBLE_HELP = new Set(["source_ref"]);

let formCounter = 0;

export class HcItemForm extends LitElement {
  static override properties = {
    kind: { attribute: false },
    item: { attribute: false },
    context: { attribute: false },
    findings: { attribute: false },
    t: { attribute: false },
    submitLabel: { attribute: false },
    heading: { attribute: false },
    wide: { attribute: false },
    openGroups: { attribute: false },
    values: { state: true },
    rows: { state: true },
    submitted: { state: true },
    asking: { state: true },
  };

  declare kind: ItemKind;
  declare item: Item;
  declare context: FormContext;
  declare findings: Map<string | null, Finding[]>;
  declare t: Translate;
  declare submitLabel: string;
  declare values: FormValues;
  declare rows: ComponentRow[];
  declare submitted: boolean;
  /** The dialog's title. */
  declare heading: string;
  declare wide: boolean;
  /** The groups open when the form opens, such as `billing` for "Edit billing" (CFG-20, CFG-27). */
  declare openGroups: GroupId[];
  /** Whether "Discard changes?" is asked (CFG-32). */
  declare asking: boolean;
  private readonly uid = `f${(formCounter += 1)}`;
  private initialized = false;
  /** The input as opened, to tell a changed form (CFG-32). */
  private opened = "";
  private reportedDirty = false;
  private groups = new GroupState();

  constructor() {
    super();
    this.findings = new Map();
    this.t = (key) => key;
    this.values = {};
    this.rows = [];
    this.submitted = false;
    this.submitLabel = "";
    this.heading = "";
    this.wide = false;
    this.openGroups = [];
    this.asking = false;
  }

  static override styles = [
    baseStyles,
    formStyles,
    css`
      .row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 8px;
      }
      .lead {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(min(100%, 150px), 1fr));
        gap: 8px;
      }
      .grid > .wide-field {
        grid-column: 1 / -1;
      }
      fieldset.components {
        display: grid;
        gap: 8px;
      }
    `,
  ];

  /**
   * Reads `item` into the form once; later changes of `item` or `context` are
   * ignored, so typing is never overwritten by a re-render of the page. This
   * relies on a fresh element per entry: the service page closes one item
   * dialog before it opens the next, so Lit creates a new form (U-19).
   */
  override willUpdate(): void {
    if (this.initialized || !this.item || !this.kind) return;
    this.initialized = true;
    this.groups = new GroupState(this.openGroups);
    this.values = toFormValues(this.kind, this.item, this.context.decimalSign);
    if (this.kind === "price_period") {
      const rate = this.rate(this.values);
      this.rows = ((this.item as PricePeriod).components ?? []).map((component) =>
        rowOf(component, rate, this.context.decimalSign),
      );
    }
    this.opened = this.snapshot();
  }

  /** The typed input: what tells a changed form from an unchanged one. */
  private snapshot(): string {
    return JSON.stringify([this.values, this.rows.map((row) => [row.kind, row.basis, row.taxed, row.label, row.mode, row.text])]);
  }

  /** Whether the input differs from what the form was opened with (CFG-32). */
  get dirty(): boolean {
    return this.initialized && this.snapshot() !== this.opened;
  }

  private rate(values: FormValues): string | null {
    return rateOn(this.context.taxPeriods, (values.valid_from as string) || null);
  }

  private fieldId(name: string): string {
    return `${this.uid}-${name.replace(/[^a-z0-9_-]/gi, "_")}`;
  }

  /** The entry and the form's own problems. */
  build(): { item: Item; problems: LocalProblem[] } {
    const { item, problems } = fromFormValues(this.kind, this.item, this.values);
    if (this.kind === "price_period") {
      const rate = this.rate(this.values);
      const components: Component[] = [];
      this.rows.forEach((row, index) => {
        // An untouched amount keeps its stored net and has no problem of its own (CFG-04).
        const problem = row.edited === false ? null : amountProblem(row);
        if (problem) problems.push({ field: `components[${index}].amount`, code: problem });
        components.push(rowComponent(row, rate) ?? rowBase(row));
      });
      (item as PricePeriod).components = components;
    }
    return { item, problems };
  }

  private changed(): void {
    const { item, problems } = this.build();
    this.dispatchEvent(
      new CustomEvent("hc-form-input", { detail: { item, problems }, bubbles: true, composed: true }),
    );
    const dirty = this.dirty;
    if (dirty !== this.reportedDirty) {
      this.reportedDirty = dirty;
      // The leave guard counts a changed open form as unsaved (CFG-32).
      this.dispatchEvent(new CustomEvent("hc-form-dirty", { detail: { dirty }, bubbles: true, composed: true }));
    }
  }

  private setValue(name: string, value: FormValues[string]): void {
    this.values = { ...this.values, [name]: value };
    this.changed();
  }

  private submit(event: Event): void {
    event.preventDefault();
    this.submitted = true;
    const { item, problems } = this.build();
    if (problems.length > 0) {
      this.updateComplete.then(() => {
        const invalid = this.renderRoot.querySelector<HTMLElement>("[aria-invalid='true']");
        invalid?.focus();
      });
      return;
    }
    this.dispatchEvent(new CustomEvent("hc-form-submit", { detail: { item }, bubbles: true, composed: true }));
  }

  /**
   * Cancel, the close button, Escape and the back gesture (CFG-32): an
   * unchanged form closes at once, a changed one asks first.
   */
  requestCancel(): void {
    if (this.dirty) this.asking = true;
    else this.cancel();
  }

  private cancel(): void {
    this.asking = false;
    this.dispatchEvent(new CustomEvent("hc-form-cancel", { bubbles: true, composed: true }));
  }

  protected override render() {
    if (!this.kind) return nothing;
    const t = this.t;
    const local = this.submitted ? this.build().problems : [];
    const formId = `${this.uid}-form`;
    return html`<household-contracts-dialog open .heading=${this.heading} .t=${t} ?wide=${this.wide} @hc-dialog-cancel=${this.requestCancel}>
        <form id=${formId} @submit=${this.submit} novalidate>
          ${this.renderMessages(this.findings.get(null) ?? [], [])} ${this.renderFields(local)}
        </form>
        <p class="muted dialog-hint">${t("dialog.draft_hint")}</p>
        <button slot="footer" type="button" @click=${this.requestCancel}>${t("action.cancel")}</button>
        <button slot="footer" type="submit" form=${formId} class="primary">${this.submitLabel || t("action.apply")}</button>
      </household-contracts-dialog>
      ${this.asking ? discardFormDialog(t, () => (this.asking = false), () => this.cancel()) : nothing}`;
  }

  /**
   * The open fields, grouped side by side where there is room, then the
   * collapsible groups (CFG-27). Hidden fields are left out; their values are
   * cleared on submit as before (CFG-11).
   */
  private renderFields(local: LocalProblem[]): TemplateResult {
    const t = this.t;
    const fields = FORMS[this.kind].filter((field) => !field.visible || field.visible(this.values));
    const open: TemplateResult[] = [];
    let row: TemplateResult[] = [];
    const flush = () => {
      if (row.length) open.push(html`<div class="grid">${row}</div>`);
      row = [];
    };
    for (const field of fields.filter((f) => !f.group)) {
      if (field.type === "components") {
        flush();
        open.push(this.renderField(field, local));
      } else {
        row.push(this.renderField(field, local));
      }
    }
    flush();
    const groups = GROUPS.filter((id) => fields.some((field) => field.group === id)).map((id) => {
      const members = fields.filter((field) => field.group === id);
      const problem = members.some((field) => this.hasMessages(field.name, local));
      return fieldGroup({
        id,
        title: t(`group.${id}`),
        summary: groupSummary(id, this.values, t, this.context.locale),
        open: this.groups.isOpen(id, problem),
        problem,
        onToggle: (isOpen) => {
          this.groups.set(id, isOpen);
          this.requestUpdate();
        },
        content: html`<div class="grid">${members.map((field) => this.renderField(field, local))}</div>`,
      });
    });
    return html`${open}${groups}`;
  }

  /** Whether a field shows a problem of its own or a finding, also of a part such as `lead_days.cancel_by`. */
  private hasMessages(name: string, local: LocalProblem[]): boolean {
    if (local.some((p) => p.field === name)) return true;
    for (const [field, list] of this.findings) {
      if (list.length && field !== null && (field === name || field.startsWith(`${name}.`) || field.startsWith(`${name}[`))) return true;
    }
    return false;
  }

  private messagesFor(name: string, local: LocalProblem[]): { server: Finding[]; own: LocalProblem[] } {
    return {
      server: this.findings.get(name) ?? [],
      own: local.filter((p) => p.field === name),
    };
  }

  private renderMessages(server: Finding[], own: LocalProblem[], id?: string): TemplateResult | typeof nothing {
    if (server.length === 0 && own.length === 0) return nothing;
    return html`<ul class="messages" id=${id ?? nothing} role="alert">
      ${own.map((p) => html`<li>${this.t(`problem.${p.code}`)}</li>`)}
      ${server.map((f) => html`<li>${f.message || f.code}</li>`)}
    </ul>`;
  }

  private renderField(field: FieldSpec, local: LocalProblem[]): TemplateResult {
    const t = this.t;
    const { server, own } = this.messagesFor(field.name, local);
    const state: FieldState = {
      id: this.fieldId(field.name),
      label: t(`field.${field.label ?? field.name}`),
      required: field.required,
      own: own.map((p) => t(`problem.${p.code}`)),
      found: server,
      help: HELP_FIELDS.has(field.name) ? t(`help.${field.name}`) : undefined,
      helpVisible: VISIBLE_HELP.has(field.name),
      helpLabel: t("action.help"),
    };
    const value = this.values[field.name];

    switch (field.type) {
      case "components":
        return this.renderComponents(local);
      case "boolean":
        return checkField({
          ...state,
          label: t(`field.${field.name}`),
          help: field.name === "in_arrears" ? t("help.in_arrears") : undefined,
          checked: value === true,
          onChange: (checked) => this.setValue(field.name, checked),
        });
      case "select":
      case "tristate":
        return selectField({
          ...state,
          value: String(value ?? ""),
          options: this.optionsFor(field),
          onChange: (next) => this.setValue(field.name, next),
        });
      case "duration": {
        const duration = (value ?? { number: "", unit: "months" }) as Record<string, string>;
        return durationField({
          ...state,
          number: duration.number ?? "",
          unit: duration.unit,
          units: DURATION_UNITS.map((u) => [u, t(`unit.${u}`)]),
          numberLabel: t("field.duration_number"),
          unitLabel: t("field.duration_unit"),
          onChange: (next) => this.setValue(field.name, { ...duration, ...next }),
        });
      }
      case "lead_days": {
        const lead = (value ?? {}) as Record<string, string>;
        const fieldset = { ...state, help: t("help.lead_days") };
        const invalid = isInvalid(fieldset) ? "true" : "false";
        return html`<fieldset class="wide-field" aria-describedby=${describedBy(fieldset)}>
          <legend><span class="label-row">${fieldset.label}${infoButton(fieldset)}</span></legend>
          <span class="hint" id="${fieldset.id}-help" hidden>${fieldset.help}</span>
          <div class="lead">
            ${DEADLINE_KINDS.map((kind) => {
              const leadId = this.fieldId(`lead_${kind}`);
              return html`<div class="field">
                <label for=${leadId}>${t(`deadline_kind.${kind}`)}</label>
                <input
                  id=${leadId}
                  type="number"
                  min="0"
                  max=${LEAD_DAYS_MAX}
                  step="1"
                  inputmode="numeric"
                  aria-invalid=${invalid}
                  .value=${lead[kind] ?? ""}
                  @input=${(e: Event) => this.setValue(field.name, { ...lead, [kind]: (e.target as HTMLInputElement).value })}
                />
              </div>`;
            })}
          </div>
          ${fieldMessages(`${fieldset.id}-msg`, fieldset.own, fieldset.found)}
        </fieldset>`;
      }
      default:
        return inputField({
          ...state,
          type: field.type === "date" || field.type === "integer" || field.type === "decimal" ? field.type : "text",
          value: String(value ?? ""),
          min: field.type === "date" ? DATE_MIN : field.type === "integer" ? field.min : undefined,
          max: field.type === "date" ? DATE_MAX : field.type === "integer" ? field.max : undefined,
          maxlength: field.type === "text" ? field.max : undefined,
          onInput: (next) => this.setValue(field.name, next),
        });
    }
  }

  private optionsFor(field: FieldSpec): [string, string][] {
    const t = this.t;
    if (field.type === "tristate") {
      return [
        ["", t("option.default")],
        ["yes", t("option.yes")],
        ["no", t("option.no")],
      ];
    }
    if (field.name === "period_id") {
      const periods = this.context.periods ?? [];
      return [
        ["", t("option.none")],
        ...periods
          .filter((p) => p.period_id)
          .map((p) => [p.period_id as string, t("notice.period_option", { from: p.valid_from })] as [string, string]),
      ];
    }
    const options: [string, string][] = (field.options ?? []).map((o) => [String(o), t(`option.${field.name}.${o}`)]);
    if (field.empty) {
      const emptyKey = field.name === "special_preset" ? "option.category_default" : "option.not_set";
      options.unshift(["", t(emptyKey)]);
    }
    return options;
  }

  private setRow(index: number, patch: Partial<ComponentRow>): void {
    const rows = this.rows.slice();
    rows[index] = { ...rows[index], ...patch };
    this.rows = rows;
    // Expanding or collapsing a row changes no input.
    if (Object.keys(patch).some((key) => key !== "open")) this.changed();
  }

  private switchMode(index: number, mode: EntryMode): void {
    this.setRow(index, switchMode(this.rows[index], mode, this.rate(this.values), this.context.decimalSign));
  }

  private addComponent(): void {
    this.rows = [...this.rows, newRow(componentKindsFor(this.context.category)[0])];
    this.changed();
  }

  private removeComponent(index: number): void {
    this.rows = this.rows.filter((_, i) => i !== index);
    this.changed();
  }

  /** Own problems of a row's amount; findings of the row and of each of its fields (CFG-12). */
  private rowMessages(index: number, local: LocalProblem[]): RowMessages {
    const prefix = `components[${index}]`;
    const amount = this.messagesFor(`${prefix}.amount`, local);
    const fields = ["kind", "basis", "label", "taxed"].flatMap((name) => this.findings.get(`${prefix}.${name}`) ?? []);
    return {
      own: amount.own.map((p) => this.t(`problem.${p.code}`)),
      found: [...(this.findings.get(prefix) ?? []), ...fields, ...amount.server],
      amountInvalid: amount.own.length + amount.server.length > 0,
    };
  }

  private renderComponents(local: LocalProblem[]): TemplateResult {
    const t = this.t;
    const rate = this.rate(this.values);
    const { server, own } = this.messagesFor("components", local);
    return html`<fieldset class="components">
      <legend>${t("field.components")}</legend>
      ${rate === null
        ? html`<p class="hint">${t("price.no_tax_rate")}</p>`
        : html`<p class="hint">${t("price.tax_rate", { rate: formatDecimal(rate, this.context.locale) })}</p>`}
      ${componentRows({
        rows: this.rows,
        category: this.context.category,
        rate,
        locale: this.context.locale,
        currency: this.context.currency,
        t,
        idOf: (index) => this.fieldId(`components[${index}]`),
        messagesOf: (index) => this.rowMessages(index, local),
        onChange: (index, patch) => this.setRow(index, patch),
        onMode: (index, mode) => this.switchMode(index, mode),
        onRemove: (index) => this.removeComponent(index),
      })}
      <div class="actions add-component">
        <button type="button" class="small" @click=${this.addComponent}>${t("action.add_component")}</button>
      </div>
      ${this.renderMessages(server, own)}
    </fieldset>`;
  }
}

define("household-contracts-item-form", HcItemForm);
