/**
 * Render functions of the form fields shared by the item form, the bill form
 * and the offer: label, control, help and messages wired with `aria-invalid`
 * and `aria-describedby` the same way everywhere. The elements keep their own
 * state and ID scheme; these only render.
 *
 * Spec: U-07, D-122.
 */

import { html, nothing, type TemplateResult } from "lit";
import type { Finding } from "../core/types.ts";

type Content = string | TemplateResult;

/** What every field shows besides its control. */
export interface FieldState {
  /** The control's ID; the help is `<id>-help`, the messages `<id>-msg`. */
  id: string;
  label: Content;
  required?: boolean;
  /** Translated texts of the form's own problems of this field. */
  own: string[];
  /** Findings of the server for this field. */
  found: Finding[];
  help?: Content;
}

/** The messages of a field: own problems first, then the server's findings (CFG-12). */
export function fieldMessages(id: string | undefined, own: string[], found: Finding[]): TemplateResult | typeof nothing {
  if (own.length === 0 && found.length === 0) return nothing;
  return html`<ul class="messages" id=${id ?? nothing} role="alert">
    ${own.map((text) => html`<li>${text}</li>`)} ${found.map((f) => html`<li>${f.message || f.code}</li>`)}
  </ul>`;
}

/** Whether the field shows a problem. */
export function isInvalid(state: FieldState): boolean {
  return state.own.length > 0 || state.found.length > 0;
}

/** The IDs that describe the control: its messages when invalid, and its help. */
export function describedBy(state: FieldState): string | typeof nothing {
  const ids = [isInvalid(state) ? `${state.id}-msg` : "", state.help ? `${state.id}-help` : ""].filter(Boolean);
  return ids.length ? ids.join(" ") : nothing;
}

function help(state: FieldState): TemplateResult | typeof nothing {
  return state.help ? html`<span class="hint" id="${state.id}-help">${state.help}</span>` : nothing;
}

function label(state: FieldState): TemplateResult {
  return html`<label for=${state.id}>${state.label}${state.required ? " *" : ""}</label>`;
}

/** A text input: plain text, a date, a whole number or an amount. */
export interface InputField extends FieldState {
  value: string;
  type: "text" | "date" | "integer" | "decimal";
  min?: string | number;
  max?: string | number;
  maxlength?: number;
  onInput: (value: string) => void;
}

/**
 * A single-line field. Whole numbers use a text input with a numeric
 * keyboard where the form reads them itself (`numberInput: false`), else a
 * number input.
 */
export function inputField(field: InputField & { numberInput?: boolean }): TemplateResult {
  const invalid = isInvalid(field);
  const numberInput = field.type === "integer" && field.numberInput !== false;
  return html`<div class="field">
    ${label(field)}
    <input
      id=${field.id}
      type=${field.type === "date" ? "date" : numberInput ? "number" : "text"}
      min=${field.min ?? nothing}
      max=${field.max ?? nothing}
      step=${numberInput ? "1" : nothing}
      maxlength=${field.maxlength ?? nothing}
      inputmode=${field.type === "decimal" ? "decimal" : field.type === "integer" ? "numeric" : nothing}
      ?required=${field.required}
      aria-required=${field.required ? "true" : "false"}
      aria-invalid=${invalid ? "true" : "false"}
      aria-describedby=${describedBy(field)}
      .value=${field.value}
      @input=${(e: Event) => field.onInput((e.target as HTMLInputElement).value)}
    />
    ${help(field)} ${fieldMessages(`${field.id}-msg`, field.own, field.found)}
  </div>`;
}

/** A select of `[value, text]` options; the current value is selected. */
export interface SelectField extends FieldState {
  value: string;
  options: [string, string][];
  onChange: (value: string) => void;
}

export function selectField(field: SelectField): TemplateResult {
  return html`<div class="field">
    ${label(field)}
    <select
      id=${field.id}
      aria-invalid=${isInvalid(field) ? "true" : "false"}
      aria-describedby=${describedBy(field)}
      @change=${(e: Event) => field.onChange((e.target as HTMLSelectElement).value)}
    >
      ${field.options.map(([value, text]) => html`<option value=${value} ?selected=${field.value === value}>${text}</option>`)}
    </select>
    ${help(field)} ${fieldMessages(`${field.id}-msg`, field.own, field.found)}
  </div>`;
}

/** A number and a unit, such as a notice period. */
export interface DurationField extends FieldState {
  number: string;
  unit: string;
  /** `[value, text]` of the units. */
  units: [string, string][];
  numberLabel: string;
  unitLabel: string;
  onChange: (value: { number: string; unit: string }) => void;
}

export function durationField(field: DurationField): TemplateResult {
  const invalid = isInvalid(field);
  const value = { number: field.number, unit: field.unit };
  return html`<fieldset aria-describedby=${describedBy(field)}>
    <legend>${field.label}${field.required ? " *" : ""}</legend>
    <div class="pair">
      <input
        id=${field.id}
        type="number"
        min="0"
        step="1"
        inputmode="numeric"
        aria-label=${field.numberLabel}
        aria-invalid=${invalid ? "true" : "false"}
        .value=${field.number}
        @input=${(e: Event) => field.onChange({ ...value, number: (e.target as HTMLInputElement).value })}
      />
      <select aria-label=${field.unitLabel} @change=${(e: Event) => field.onChange({ ...value, unit: (e.target as HTMLSelectElement).value })}>
        ${field.units.map(([unit, text]) => html`<option value=${unit} ?selected=${field.unit === unit}>${text}</option>`)}
      </select>
    </div>
    ${help(field)} ${fieldMessages(`${field.id}-msg`, field.own, field.found)}
  </fieldset>`;
}

/** A checkbox with its label to the right. */
export interface CheckField extends FieldState {
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export function checkField(field: CheckField): TemplateResult {
  return html`<div class="field">
    <label class="check"
      ><input
        type="checkbox"
        id=${field.id}
        .checked=${field.checked}
        aria-invalid=${isInvalid(field) ? "true" : "false"}
        aria-describedby=${describedBy(field)}
        @change=${(e: Event) => field.onChange((e.target as HTMLInputElement).checked)}
      />${field.label}</label
    >
    ${help(field)} ${fieldMessages(`${field.id}-msg`, field.own, field.found)}
  </div>`;
}
