/**
 * Render functions of the form controls shared by the item form, the bill
 * form and the task forms: outlined fields with a top label and their error line,
 * a segmented toggle, a collapsible group with a summary, and the info button
 * that shows a field's help. Label, control, help and messages are wired with
 * `aria-invalid` and `aria-describedby` the same way everywhere. The elements
 * keep their own state and ID scheme; these only render. They are built on
 * native inputs, buttons and `<details>`, so labels and keyboard operation
 * stay the browser's (F-37).
 *
 * Spec: CFG-08, CFG-26, CFG-27, CFG-28, U-07, D-126.
 */

import { html, nothing, type TemplateResult } from "lit";

import type { Finding } from "../core/types.ts";
import { chevron, expanded, syncExpanded } from "../ui/disclosure.ts";
import { icon, INFO_ICON } from "../ui/icons.ts";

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
  /**
   * The help stays visible: a note the household must see to enter correctly
   * (CFG-28). Otherwise an info button next to the label shows and hides it.
   */
  helpVisible?: boolean;
  /** The accessible name of the info button. */
  helpLabel?: string;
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

/**
 * The help under a field. It is in the document whether shown or not, so
 * `aria-describedby` always finds it; a closed help is `hidden` (CFG-28).
 * `hidden` is a static attribute of the template, so a re-render keeps what
 * the info button set.
 */
function help(state: FieldState): TemplateResult | typeof nothing {
  if (!state.help) return nothing;
  return state.helpVisible
    ? html`<span class="hint" id="${state.id}-help">${state.help}</span>`
    : html`<span class="hint" id="${state.id}-help" hidden>${state.help}</span>`;
}

/**
 * Show or hide the help an info button controls. The state lives in the DOM:
 * it belongs to this one field and nothing else reads it.
 */
export function toggleHelp(event: Event): void {
  const button = event.currentTarget as HTMLElement;
  const root = button.getRootNode() as Document | ShadowRoot;
  const target = root.getElementById(button.getAttribute("aria-controls") ?? "");
  if (!target) return;
  const show = target.hidden;
  target.hidden = !show;
  button.setAttribute("aria-expanded", show ? "true" : "false");
}

/** The info button of a field whose help is hidden at first (CFG-28). */
export function infoButton(state: Pick<FieldState, "id" | "help" | "helpVisible" | "helpLabel">): TemplateResult | typeof nothing {
  if (!state.help || state.helpVisible) return nothing;
  return html`<button
    type="button"
    class="icon info"
    aria-label=${state.helpLabel ?? "?"}
    aria-expanded="false"
    aria-controls="${state.id}-help"
    @click=${toggleHelp}
  >${icon(INFO_ICON)}</button>`;
}

/**
 * An info button and the sentence it shows, outside a field, for a sentence
 * that used to be a paragraph on the page (CFG-28, CFG-40).
 */
export function infoNote(id: string, text: string, label: string): { button: TemplateResult | typeof nothing; text: TemplateResult } {
  return {
    button: infoButton({ id, help: text, helpLabel: label }),
    text: html`<p class="hint flush" id="${id}-help" hidden>${text}</p>`,
  };
}

function label(state: FieldState): TemplateResult {
  return html`<div class="label-row">
    <label for=${state.id}>${state.label}${state.required ? " *" : ""}</label>${infoButton(state)}
  </div>`;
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
    <legend><span class="label-row">${field.label}${field.required ? " *" : ""}${infoButton(field)}</span></legend>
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
    <div class="label-row"><label class="check"
      ><input
        type="checkbox"
        id=${field.id}
        .checked=${field.checked}
        aria-invalid=${isInvalid(field) ? "true" : "false"}
        aria-describedby=${describedBy(field)}
        @change=${(e: Event) => field.onChange((e.target as HTMLInputElement).checked)}
      />${field.label}</label
    >${infoButton(field)}</div>
    ${help(field)} ${fieldMessages(`${field.id}-msg`, field.own, field.found)}
  </div>`;
}

/**
 * A segmented toggle of two or three options, such as gross/net or
 * refund/back-payment: native radio buttons in a fieldset, so the arrow keys
 * move between the options and the legend names the group (CFG-26). The first
 * radio has the field's ID. No option is checked while the value is empty.
 */
export interface SegmentedField extends FieldState {
  value: string;
  /** `[value, text]` of the options. */
  options: [string, string][];
  disabled?: boolean;
  /** Show the legend; a toggle next to an amount may leave it to the row. */
  hideLegend?: boolean;
  /** Marked invalid by a problem shown elsewhere, such as the balance's missing direction. */
  invalid?: boolean;
  onChange: (value: string) => void;
}

export function segmentedField(field: SegmentedField): TemplateResult {
  const invalid = field.invalid ?? isInvalid(field);
  return html`<fieldset class="segmented-field" aria-describedby=${describedBy(field)}>
    <legend class=${field.hideLegend ? "visually-hidden" : ""}>
      <span class="label-row">${field.label}${field.required ? " *" : ""}${field.hideLegend ? nothing : infoButton(field)}</span>
    </legend>
    <div class="segmented">
      ${field.options.map(
        ([value, text], index) => html`<label class="segment">
          <input
            type="radio"
            id=${index === 0 ? field.id : `${field.id}-${index}`}
            name=${field.id}
            value=${value}
            ?disabled=${field.disabled}
            aria-invalid=${invalid ? "true" : "false"}
            .checked=${field.value === value}
            @change=${() => field.onChange(value)}
          /><span>${text}</span>
        </label>`,
      )}
    </div>
    ${help(field)} ${fieldMessages(`${field.id}-msg`, field.own, field.found)}
  </fieldset>`;
}

/**
 * A collapsible group of fields (CFG-27): a native `<details>` whose summary
 * line shows the title and, while closed, a one-line summary of the values.
 */
export interface FieldGroup {
  /** Stable name, such as `term`; the element is `details[data-group=<id>]`. */
  id: string;
  title: Content;
  summary: Content;
  open: boolean;
  /** A field of the group has a problem or a finding: marked, and opened by its owner. */
  problem?: boolean;
  onToggle: (open: boolean) => void;
  content: unknown;
}

export function fieldGroup(group: FieldGroup): TemplateResult {
  return html`<details
    class="group ${group.problem ? "has-problem" : ""}"
    data-group=${group.id}
    ?open=${group.open}
    @toggle=${(e: Event) => {
      syncExpanded(e);
      const open = (e.currentTarget as HTMLDetailsElement).open;
      if (open !== group.open) group.onToggle(open);
    }}
  >
    <summary aria-expanded=${expanded(group.open)}>
      <span class="group-text"
        ><span class="group-title">${group.title}</span><span class="group-summary">${group.summary}</span></span
      >${chevron()}
    </summary>
    <div class="group-body">${group.content}</div>
  </details>`;
}

/**
 * Which groups of a form are open. A group opens by itself when one of its
 * fields gets a problem or a finding (CFG-27); otherwise it keeps what the
 * user chose.
 */
export class GroupState {
  private readonly open = new Map<string, boolean>();
  private readonly withProblem = new Set<string>();

  constructor(initial: Iterable<string> = []) {
    for (const id of initial) this.open.set(id, true);
  }

  /** Whether group `id` is open; a new problem opens it. */
  isOpen(id: string, problem = false): boolean {
    if (problem && !this.withProblem.has(id)) {
      this.withProblem.add(id);
      this.open.set(id, true);
    } else if (!problem) {
      this.withProblem.delete(id);
    }
    return this.open.get(id) ?? false;
  }

  set(id: string, open: boolean): void {
    this.open.set(id, open);
  }
}
