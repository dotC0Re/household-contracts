/**
 * `household-contracts-date-dialog`: the question for one date before an
 * action of the service page (the end of a contract before its follow-up or
 * before taking an offer, the start of a copied price period). It reports
 * the date or the cancel; a typed date that would be dropped is asked about
 * first, as in every form.
 *
 * Spec: CFG-18, CFG-25, CFG-32.
 */

import { html, LitElement, nothing } from "lit";

import { define } from "../../core/define.ts";
import { DATE_MAX, DATE_MIN } from "../../core/domain.ts";
import type { Translate } from "../../core/i18n.ts";
import { discardFormDialog } from "../../ui/dialog.ts";
import { baseStyles } from "../../ui/styles/base.ts";
import { formStyles } from "../../ui/styles/form.ts";

let counter = 0;

export class HcDateDialog extends LitElement {
  static override properties = {
    heading: { attribute: false },
    question: { attribute: false },
    label: { attribute: false },
    min: { attribute: false },
    value: { attribute: false },
    t: { attribute: false },
    typed: { state: true },
    invalid: { state: true },
    asking: { state: true },
  };

  declare heading: string;
  declare question: string;
  declare label: string;
  /** The earliest date; empty for the panel's lower limit. */
  declare min: string;
  /** The date the field opens with. */
  declare value: string;
  declare t: Translate;
  declare typed: string | null;
  declare invalid: boolean;
  declare asking: boolean;
  private readonly uid = `d${(counter += 1)}`;
  private reportedDirty = false;

  constructor() {
    super();
    this.heading = "";
    this.question = "";
    this.label = "";
    this.min = "";
    this.value = "";
    this.t = (key) => key;
    this.typed = null;
    this.invalid = false;
    this.asking = false;
  }

  static override styles = [baseStyles, formStyles];

  /** Whether the date differs from the one the dialog opened with (CFG-32). */
  get dirty(): boolean {
    return this.typed !== null && this.typed !== this.value;
  }

  private onInput(event: Event): void {
    this.typed = (event.target as HTMLInputElement).value;
    this.invalid = false;
    const dirty = this.dirty;
    if (dirty !== this.reportedDirty) {
      this.reportedDirty = dirty;
      this.dispatchEvent(new CustomEvent("hc-form-dirty", { detail: { dirty }, bubbles: true, composed: true }));
    }
  }

  private submit(event: Event): void {
    event.preventDefault();
    const value = this.typed ?? this.value;
    if (!value) {
      this.invalid = true;
      void this.updateComplete.then(() => this.renderRoot.querySelector<HTMLInputElement>("input")?.focus());
      return;
    }
    this.dispatchEvent(new CustomEvent("hc-date-submit", { detail: { value }, bubbles: true, composed: true }));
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
    const t = this.t;
    const formId = `${this.uid}-form`;
    const inputId = `${this.uid}-date`;
    return html`<household-contracts-dialog open .heading=${this.heading} .t=${t} @hc-dialog-cancel=${this.requestCancel}>
        <form id=${formId} @submit=${this.submit} novalidate>
          <p class="flush">${this.question}</p>
          <div class="field">
            <label for=${inputId}>${this.label} *</label>
            <input
              id=${inputId}
              type="date"
              required
              aria-required="true"
              aria-invalid=${this.invalid ? "true" : "false"}
              min=${this.min || DATE_MIN}
              max=${DATE_MAX}
              .value=${this.typed ?? this.value}
              @input=${this.onInput}
            />
          </div>
        </form>
        <button slot="footer" type="button" @click=${this.requestCancel}>${t("action.cancel")}</button>
        <button slot="footer" type="submit" form=${formId} class="primary">${t("action.continue")}</button>
      </household-contracts-dialog>
      ${this.asking ? discardFormDialog(t, () => (this.asking = false), () => this.cancel()) : nothing}`;
  }
}

define("household-contracts-date-dialog", HcDateDialog);
