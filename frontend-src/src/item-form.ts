/**
 * `household-contracts-item-form`: the form of one entry (CFG-11) with native date inputs,
 * the limits of the flows, gross or net entry per price component (CFG-04),
 * and the findings of the draft at their fields (CFG-12).
 */

import { css, html, LitElement, nothing, type TemplateResult } from "lit";

import { define } from "./define.ts";
import { componentAmounts, componentFromEntry, entryText, type EntryMode, type Item, type ItemKind, rateOn } from "./draft.ts";
import { decimalPlaces, DECIMALS_MAX, displayDec, parseAmount } from "./decimal.ts";
import { formatDecimal } from "./format.ts";
import {
  basesFor,
  componentKindsFor,
  DATE_MAX,
  DATE_MIN,
  DEADLINE_KINDS,
  DURATION_UNITS,
  LABEL_MAX,
  LEAD_DAYS_MAX,
} from "./core/domain.ts";
import {
  type FieldSpec,
  FORMS,
  fromFormValues,
  type FormValues,
  type LocalProblem,
  toFormValues,
} from "./forms.ts";
import { baseStyles } from "./styles.ts";
import type { Component, Finding, PricePeriod, TaxPeriod } from "./types.ts";

type Translate = (key: string, values?: Record<string, string | number>) => string;

export interface FormContext {
  category: string;
  taxPeriods: TaxPeriod[];
  /** Price periods of the contract, for the notice's `period_id`. */
  periods?: PricePeriod[];
  locale: string;
  decimalSign: string;
}

interface ComponentRow {
  original: Component;
  kind: string;
  basis: string;
  taxed: boolean;
  label: string;
  mode: EntryMode;
  text: string;
  /** Whether the amount was typed; an untouched amount keeps its stored net (CFG-04). */
  edited: boolean;
}

/** Fields with a help text `help.<name>` under them. */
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

let formCounter = 0;

export class HcItemForm extends LitElement {
  static override properties = {
    kind: { attribute: false },
    item: { attribute: false },
    context: { attribute: false },
    findings: { attribute: false },
    t: { attribute: false },
    submitLabel: { attribute: false },
    values: { state: true },
    rows: { state: true },
    submitted: { state: true },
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
  private readonly uid = `f${(formCounter += 1)}`;
  private initialized = false;

  constructor() {
    super();
    this.findings = new Map();
    this.t = (key) => key;
    this.values = {};
    this.rows = [];
    this.submitted = false;
    this.submitLabel = "";
  }

  static override styles = [
    baseStyles,
    css`
      form {
        display: grid;
        gap: 14px;
      }
      .field {
        display: grid;
        gap: 4px;
      }
      label,
      legend {
        font-size: 13px;
        color: var(--secondary-text-color);
      }
      fieldset {
        border: 1px solid var(--divider-color);
        border-radius: 8px;
        padding: 8px 12px 12px;
        margin: 0;
      }
      .row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 8px;
      }
      .lead {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
        gap: 8px;
      }
      .check {
        display: flex;
        gap: 8px;
        align-items: center;
        color: var(--primary-text-color);
        font-size: 14px;
      }
      .messages {
        margin: 0;
        padding: 0;
        list-style: none;
        color: var(--error-color);
        font-size: 13px;
      }
      .hint {
        font-size: 12px;
        color: var(--secondary-text-color);
      }
      .component {
        display: grid;
        gap: 8px;
        border-top: 1px solid var(--divider-color);
        padding-top: 10px;
        margin-top: 10px;
      }
      .component:first-of-type {
        border-top: 0;
        margin-top: 0;
      }
      .component-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
        gap: 8px;
        align-items: end;
      }
      .buttons {
        display: flex;
        justify-content: flex-end;
        gap: 8px;
        padding-top: 8px;
      }
    `,
  ];

  override willUpdate(): void {
    if (this.initialized || !this.item || !this.kind) return;
    this.initialized = true;
    this.values = toFormValues(this.kind, this.item, this.context.decimalSign);
    if (this.kind === "price_period") {
      const rate = this.rate(this.values);
      this.rows = ((this.item as PricePeriod).components ?? []).map((component) => {
        // Default gross entry (CFG-11); without a tax rate the gross is unknown.
        const mode: EntryMode = rate === null && component.taxed !== false && !component.includes_tax ? "net" : "gross";
        return {
          original: component,
          kind: component.kind,
          basis: component.basis,
          taxed: component.taxed !== false,
          label: component.label ?? "",
          mode,
          text: this.local(entryText(component, mode, rate)),
          edited: false,
        };
      });
    }
  }

  private local(value: string): string {
    return value.replace(".", this.context.decimalSign);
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
        if (!row.edited) {
          components.push(this.candidate(row, rate) as Component);
          return;
        }
        const base: Component = {
          ...row.original,
          kind: row.kind,
          basis: row.basis,
          taxed: row.taxed,
          label: row.kind === "other_fixed" && row.label.trim() ? row.label.trim() : null,
        };
        const amount = parseAmount(row.text);
        if (amount === null) {
          problems.push({ field: `components[${index}].amount`, code: row.text.trim() ? "invalid_value" : "required" });
          components.push(base);
          return;
        }
        if (decimalPlaces(amount) > DECIMALS_MAX) {
          problems.push({ field: `components[${index}].amount`, code: "too_many_decimals" });
        }
        components.push(this.candidate(row, rate) ?? base);
      });
      (item as PricePeriod).components = components;
    }
    return { item, problems };
  }

  /** The component a row stands for, or null when its amount is no number. */
  private candidate(row: ComponentRow, rate: string | null): Component | null {
    const base: Component = {
      ...row.original,
      kind: row.kind,
      basis: row.basis,
      taxed: row.taxed,
      label: row.kind === "other_fixed" && row.label.trim() ? row.label.trim() : null,
    };
    if (!row.edited) return base;
    return componentFromEntry(base, row.mode, row.text, rate);
  }

  private changed(): void {
    const { item, problems } = this.build();
    this.dispatchEvent(
      new CustomEvent("hc-form-input", { detail: { item, problems }, bubbles: true, composed: true }),
    );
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

  private cancel(): void {
    this.dispatchEvent(new CustomEvent("hc-form-cancel", { bubbles: true, composed: true }));
  }

  protected override render() {
    if (!this.kind) return nothing;
    const local = this.submitted ? this.build().problems : [];
    return html`<form @submit=${this.submit} novalidate>
      ${this.renderMessages(this.findings.get(null) ?? [], [])}
      ${FORMS[this.kind].map((field) => (field.visible && !field.visible(this.values) ? nothing : this.renderField(field, local)))}
      <div class="buttons">
        <button type="button" @click=${this.cancel}>${this.t("action.cancel")}</button>
        <button type="submit" class="primary">${this.submitLabel || this.t("action.apply")}</button>
      </div>
    </form>`;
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
    const id = this.fieldId(field.name);
    const label = t(`field.${field.label ?? field.name}`) + (field.required ? " *" : "");
    const { server, own } = this.messagesFor(field.name, local);
    const invalid = server.length > 0 || own.length > 0 ? "true" : "false";
    const describedBy = invalid === "true" ? `${id}-msg` : nothing;
    const value = this.values[field.name];
    const help = HELP_FIELDS.has(field.name) ? html`<span class="hint">${t(`help.${field.name}`)}</span>` : nothing;
    const messages = this.renderMessages(server, own, `${id}-msg`);

    switch (field.type) {
      case "components":
        return this.renderComponents(local);
      case "boolean":
        return html`<div class="field">
          <label class="check"
            ><input
              type="checkbox"
              id=${id}
              .checked=${value === true}
              aria-invalid=${invalid}
              aria-describedby=${describedBy}
              @change=${(e: Event) => this.setValue(field.name, (e.target as HTMLInputElement).checked)}
            />${t(`field.${field.name}`)}</label
          >
          ${field.name === "in_arrears" ? html`<span class="hint">${t("help.in_arrears")}</span>` : nothing} ${messages}
        </div>`;
      case "select":
      case "tristate": {
        const options = this.optionsFor(field);
        return html`<div class="field">
          <label for=${id}>${label}</label>
          <select
            id=${id}
            aria-invalid=${invalid}
            aria-describedby=${describedBy}
            @change=${(e: Event) => this.setValue(field.name, (e.target as HTMLSelectElement).value)}
          >
            ${options.map(([v, text]) => html`<option value=${v} ?selected=${String(value ?? "") === v}>${text}</option>`)}
          </select>
          ${help} ${messages}
        </div>`;
      }
      case "duration": {
        const duration = (value ?? { number: "", unit: "months" }) as Record<string, string>;
        return html`<fieldset aria-describedby=${describedBy}>
          <legend>${label}</legend>
          <div class="row">
            <input
              type="number"
              min="0"
              step="1"
              inputmode="numeric"
              aria-label=${t("field.duration_number")}
              aria-invalid=${invalid}
              .value=${duration.number ?? ""}
              @input=${(e: Event) => this.setValue(field.name, { ...duration, number: (e.target as HTMLInputElement).value })}
            />
            <select
              aria-label=${t("field.duration_unit")}
              @change=${(e: Event) => this.setValue(field.name, { ...duration, unit: (e.target as HTMLSelectElement).value })}
            >
              ${DURATION_UNITS.map((u) => html`<option value=${u} ?selected=${duration.unit === u}>${t(`unit.${u}`)}</option>`)}
            </select>
          </div>
          ${help} ${messages}
        </fieldset>`;
      }
      case "lead_days": {
        const lead = (value ?? {}) as Record<string, string>;
        return html`<fieldset aria-describedby=${describedBy}>
          <legend>${t("field.lead_days")}</legend>
          <span class="hint">${t("help.lead_days")}</span>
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
          ${messages}
        </fieldset>`;
      }
      default: {
        const type = field.type === "date" ? "date" : field.type === "integer" ? "number" : "text";
        return html`<div class="field">
          <label for=${id}>${label}</label>
          <input
            id=${id}
            type=${type}
            min=${field.type === "date" ? DATE_MIN : field.type === "integer" && field.min !== undefined ? field.min : nothing}
            max=${field.type === "date" ? DATE_MAX : field.type === "integer" && field.max !== undefined ? field.max : nothing}
            step=${field.type === "integer" ? "1" : nothing}
            maxlength=${field.type === "text" && field.max ? field.max : nothing}
            inputmode=${field.type === "decimal" ? "decimal" : field.type === "integer" ? "numeric" : nothing}
            ?required=${field.required}
            aria-required=${field.required ? "true" : "false"}
            aria-invalid=${invalid}
            aria-describedby=${describedBy}
            .value=${String(value ?? "")}
            @input=${(e: Event) => this.setValue(field.name, (e.target as HTMLInputElement).value)}
          />
          ${help} ${messages}
        </div>`;
      }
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
    this.changed();
  }

  private switchMode(index: number, mode: EntryMode): void {
    const row = this.rows[index];
    if (row.mode === mode) return;
    // Show the same amount in the other mode, so switching changes nothing.
    const rate = this.rate(this.values);
    const current = this.candidate(row, rate);
    const text = current ? this.local(entryText(current, mode, rate)) : row.text;
    this.setRow(index, { mode, text });
  }

  private addComponent(): void {
    const kinds = componentKindsFor(this.context.category);
    const kind = kinds[0];
    this.rows = [
      ...this.rows,
      {
        original: { kind, basis: basesFor(kind)[0], taxed: true },
        kind,
        basis: basesFor(kind)[0],
        taxed: true,
        label: "",
        mode: "gross",
        text: "",
        edited: true,
      },
    ];
    this.changed();
  }

  private removeComponent(index: number): void {
    this.rows = this.rows.filter((_, i) => i !== index);
    this.changed();
  }

  private renderComponents(local: LocalProblem[]): TemplateResult {
    const t = this.t;
    const rate = this.rate(this.values);
    const { server, own } = this.messagesFor("components", local);
    return html`<fieldset>
      <legend>${t("field.components")}</legend>
      ${rate === null
        ? html`<p class="hint">${t("price.no_tax_rate")}</p>`
        : html`<p class="hint">${t("price.tax_rate", { rate: formatDecimal(rate, this.context.locale) })}</p>`}
      ${this.rows.map((row, index) => {
        const prefix = `components[${index}]`;
        const amountKey = `${prefix}.amount`;
        const amountMessages = this.messagesFor(amountKey, local);
        const otherMessages = ["kind", "basis", "label", "taxed"].flatMap((name) => this.findings.get(`${prefix}.${name}`) ?? []);
        const whole = this.findings.get(prefix) ?? [];
        const candidate = this.candidate(row, rate);
        const amounts = candidate ? componentAmounts(candidate, rate) : { net: null, gross: null };
        const other = row.mode === "gross" ? amounts.net : amounts.gross;
        const otherLabel = row.mode === "gross" ? t("price.net") : t("price.gross");
        const ids = {
          kind: this.fieldId(`${prefix}-kind`),
          basis: this.fieldId(`${prefix}-basis`),
          label: this.fieldId(`${prefix}-label`),
          amount: this.fieldId(`${prefix}-amount`),
          mode: this.fieldId(`${prefix}-mode`),
        };
        const amountInvalid = amountMessages.server.length + amountMessages.own.length > 0 ? "true" : "false";
        return html`<div class="component" role="group" aria-label=${t("price.component_n", { n: index + 1 })}>
          <div class="component-grid">
            <div class="field">
              <label for=${ids.kind}>${t("field.kind")}</label>
              <select
                id=${ids.kind}
                @change=${(e: Event) => {
                  const kind = (e.target as HTMLSelectElement).value;
                  const bases = basesFor(kind);
                  this.setRow(index, { kind, basis: bases.includes(row.basis) ? row.basis : bases[0] });
                }}
              >
                ${componentKindsFor(this.context.category)
                  .concat(componentKindsFor(this.context.category).includes(row.kind) ? [] : [row.kind])
                  .map((k) => html`<option value=${k} ?selected=${row.kind === k}>${t(`option.component_kind.${k}`)}</option>`)}
              </select>
            </div>
            <div class="field">
              <label for=${ids.basis}>${t("field.basis")}</label>
              <select id=${ids.basis} @change=${(e: Event) => this.setRow(index, { basis: (e.target as HTMLSelectElement).value })}>
                ${basesFor(row.kind)
                  .concat(basesFor(row.kind).includes(row.basis) ? [] : [row.basis])
                  .map((b) => html`<option value=${b} ?selected=${row.basis === b}>${t(`option.basis.${b}`)}</option>`)}
              </select>
            </div>
            ${row.kind === "other_fixed"
              ? html`<div class="field">
                  <label for=${ids.label}>${t("field.component_label")}</label>
                  <input
                    id=${ids.label}
                    maxlength=${LABEL_MAX}
                    .value=${row.label}
                    @input=${(e: Event) => this.setRow(index, { label: (e.target as HTMLInputElement).value })}
                  />
                </div>`
              : nothing}
            <label class="check"
              ><input
                type="checkbox"
                .checked=${row.taxed}
                @change=${(e: Event) => this.setRow(index, { taxed: (e.target as HTMLInputElement).checked })}
              />${t("field.taxed")}</label
            >
          </div>
          <div class="component-grid">
            <div class="field">
              <label for=${ids.mode}>${t("field.entry_mode")}</label>
              <select
                id=${ids.mode}
                ?disabled=${!row.taxed}
                @change=${(e: Event) => this.switchMode(index, (e.target as HTMLSelectElement).value as EntryMode)}
              >
                <option value="gross" ?selected=${row.mode === "gross"}>${t("price.includes_tax")}</option>
                <option value="net" ?selected=${row.mode === "net"}>${t("price.excludes_tax")}</option>
              </select>
            </div>
            <div class="field">
              <label for=${ids.amount}>${t("field.amount")} *</label>
              <input
                id=${ids.amount}
                inputmode="decimal"
                aria-invalid=${amountInvalid}
                aria-describedby=${amountInvalid === "true" ? `${ids.amount}-msg` : `${ids.amount}-other`}
                .value=${row.text}
                @input=${(e: Event) => this.setRow(index, { text: (e.target as HTMLInputElement).value, edited: true })}
              />
            </div>
            <div class="field">
              <span class="hint" id="${ids.amount}-other" aria-live="polite"
                >${row.taxed
                  ? html`${otherLabel}: ${other === null ? "–" : formatDecimal(displayDec(other), this.context.locale)}`
                  : t("price.untaxed")}</span
              >
              <button type="button" class="small danger" @click=${() => this.removeComponent(index)}>
                ${t("action.remove_component")}
              </button>
            </div>
          </div>
          ${this.renderMessages([...whole, ...otherMessages, ...amountMessages.server], amountMessages.own, `${ids.amount}-msg`)}
        </div>`;
      })}
      <div class="actions" style="margin-top:10px">
        <button type="button" class="small" @click=${this.addComponent}>${t("action.add_component")}</button>
      </div>
      ${this.renderMessages(server, own)}
    </fieldset>`;
  }
}

define("household-contracts-item-form", HcItemForm);
