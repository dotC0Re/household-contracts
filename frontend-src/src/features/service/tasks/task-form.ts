/**
 * The shell every task form shares (CFG-37): its dialog (full screen below
 * PAR-27, CFG-25), the input it keeps, its own problems shown after the
 * first submit, the dirty state of CFG-32, the lines above the footer and
 * "Speichern". Each input change is reported as `hc-task-input`, so the page
 * can check the candidate (CFG-12); "Speichern" reports `hc-task-submit`.
 *
 * Spec: CFG-12, CFG-25, CFG-27, CFG-32, CFG-37.
 */

import { css, html, LitElement, nothing, type PropertyValues, type TemplateResult } from "lit";

import type { Translate } from "../../../core/i18n.ts";
import type { ServiceData } from "../../../core/types.ts";
import { type FieldState, GroupState } from "../../../forms/controls.ts";
import { discardFormDialog } from "../../../ui/dialog.ts";
import { baseStyles } from "../../../ui/styles/base.ts";
import { formStyles } from "../../../ui/styles/form.ts";
import "../../../ui/dialog.ts";

/** A problem of the form's own: the field it belongs to and its text key under `problem.`. */
export interface TaskProblem {
  field: string;
  code: string;
}

let counter = 0;

export abstract class TaskForm<I extends object> extends LitElement {
  static override properties = {
    data: { attribute: false },
    contract: { attribute: false },
    today: { attribute: false },
    t: { attribute: false },
    locale: { attribute: false },
    currency: { attribute: false },
    decimalSign: { attribute: false },
    heading: { attribute: false },
    notes: { attribute: false },
    busy: { attribute: false },
    input: { state: true },
    submitted: { state: true },
    asking: { state: true },
  };

  /** The stored service the form starts from. */
  declare data: ServiceData;
  /** The contract the task is for, if any. */
  declare contract: number | null;
  declare today: string;
  declare t: Translate;
  declare locale: string;
  declare currency: string | undefined;
  declare decimalSign: string;
  declare heading: string;
  /** The lines above the footer: deadline effect, findings, stale notice (CFG-12). */
  declare notes: TemplateResult | typeof nothing;
  declare busy: boolean;
  declare input: I;
  declare submitted: boolean;
  declare asking: boolean;
  protected readonly uid = `task${(counter += 1)}`;
  protected groups = new GroupState();
  private opened = "";
  private reportedDirty = false;
  private initialized = false;

  constructor() {
    super();
    this.contract = null;
    this.t = (key) => key;
    this.locale = "en";
    this.decimalSign = ".";
    this.heading = "";
    this.notes = nothing;
    this.busy = false;
    this.submitted = false;
    this.asking = false;
  }

  static override styles = [
    baseStyles,
    formStyles,
    css`
      .rows {
        display: grid;
        gap: 8px;
      }
      .more-list {
        display: grid;
        gap: 8px;
        margin: 0;
        padding: 0;
        list-style: none;
      }
      .more-list li {
        display: flex;
        gap: 8px;
        align-items: center;
        justify-content: space-between;
      }
    `,
  ];

  /** The input the form opens with, from the stored data and the calendar. */
  protected abstract initial(): I;
  /** The form's own problems. */
  protected abstract problems(input: I): TaskProblem[];
  protected abstract renderFields(problems: TaskProblem[]): TemplateResult;
  /** Wide forms hold several columns of fields. */
  protected wide(): boolean {
    return false;
  }

  /** Read the input once: later changes of the data never overwrite typing (D-162). */
  protected override willUpdate(changed: PropertyValues): void {
    super.willUpdate(changed);
    if (this.initialized || !this.data) return;
    this.initialized = true;
    this.input = this.initial();
    this.opened = JSON.stringify(this.input);
  }

  get dirty(): boolean {
    return this.initialized && JSON.stringify(this.input) !== this.opened;
  }

  /** Change the input and report it. */
  protected set(patch: Partial<I>): void {
    this.input = { ...this.input, ...patch };
    this.report();
  }

  protected report(): void {
    const problems = this.problems(this.input);
    this.dispatchEvent(new CustomEvent("hc-task-input", { detail: { input: this.input, problems }, bubbles: true, composed: true }));
    const dirty = this.dirty;
    if (dirty !== this.reportedDirty) {
      this.reportedDirty = dirty;
      this.dispatchEvent(new CustomEvent("hc-form-dirty", { detail: { dirty }, bubbles: true, composed: true }));
    }
  }

  /** The shared state of a field: its ID, label and own problems. */
  protected field(name: string, label: string, problems: TaskProblem[], required = false): FieldState {
    return {
      id: `${this.uid}-${name.replace(/[^a-z0-9_-]/gi, "_")}`,
      label,
      required,
      own: problems.filter((p) => p.field === name).map((p) => this.t(`problem.${p.code}`)),
      found: [],
      helpLabel: this.t("action.help"),
    };
  }

  private submit(event: Event): void {
    event.preventDefault();
    if (this.busy) return;
    this.submitted = true;
    if (this.problems(this.input).length > 0) {
      void this.updateComplete.then(() => this.renderRoot.querySelector<HTMLElement>("[aria-invalid='true']")?.focus());
      return;
    }
    this.dispatchEvent(new CustomEvent("hc-task-submit", { detail: { input: this.input }, bubbles: true, composed: true }));
  }

  requestCancel(): void {
    if (this.dirty) this.asking = true;
    else this.cancel();
  }

  private cancel(): void {
    this.asking = false;
    this.dispatchEvent(new CustomEvent("hc-form-cancel", { bubbles: true, composed: true }));
  }

  protected override render() {
    if (!this.input) return nothing;
    const t = this.t;
    const formId = `${this.uid}-form`;
    const problems = this.submitted ? this.problems(this.input) : [];
    return html`<household-contracts-dialog open .heading=${this.heading} .t=${t} ?wide=${this.wide()} @hc-dialog-cancel=${this.requestCancel}>
        <form id=${formId} @submit=${this.submit} novalidate>${this.renderFields(problems)}</form>
        ${this.notes}
        <button slot="footer" type="button" @click=${this.requestCancel}>${t("action.cancel")}</button>
        <button slot="footer" type="submit" form=${formId} class="primary" ?disabled=${this.busy}>
          ${this.busy ? t("status.saving") : t("action.save")}
        </button>
      </household-contracts-dialog>
      ${this.asking ? discardFormDialog(t, () => (this.asking = false), () => this.cancel()) : nothing}`;
  }
}
