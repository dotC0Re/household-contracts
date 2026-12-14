/**
 * The panel's one place for dialogs: `household-contracts-dialog`, a modal on the native
 * `<dialog>` element, which keeps the focus inside and reports Escape (CFG-08 keyboard
 * use), and `confirmDialog` for the questions answered with two buttons (U-13).
 */

import { css, html, LitElement, type PropertyValues, type TemplateResult } from "lit";

import { define } from "../core/define.ts";
import { baseStyles } from "./styles/base.ts";

export class HcDialog extends LitElement {
  static override properties = {
    heading: { type: String },
    open: { type: Boolean },
    wide: { type: Boolean, reflect: true },
  };

  declare heading: string;
  declare open: boolean;
  declare wide: boolean;

  constructor() {
    super();
    this.heading = "";
    this.open = false;
    this.wide = false;
  }

  static override styles = [
    baseStyles,
    css`
      dialog {
        background: var(--card-background-color);
        color: var(--primary-text-color);
        border: 1px solid var(--divider-color);
        border-radius: 16px;
        padding: 0;
        width: min(560px, calc(100vw - 16px));
        max-height: calc(100vh - 32px);
      }
      :host([wide]) dialog {
        width: min(860px, calc(100vw - 16px));
      }
      dialog::backdrop {
        background: rgba(0, 0, 0, 0.4);
      }
      .frame {
        display: flex;
        flex-direction: column;
        max-height: calc(100vh - 34px);
      }
      h2 {
        padding: 20px 24px 8px;
      }
      .content {
        padding: 8px 24px 16px;
        overflow: auto;
      }
    `,
  ];

  protected override render() {
    return html`<dialog aria-labelledby="heading" @cancel=${this.onCancel}>
      <div class="frame">
        <h2 id="heading">${this.heading}</h2>
        <div class="content"><slot></slot></div>
      </div>
    </dialog>`;
  }

  protected override updated(changed: PropertyValues): void {
    if (!changed.has("open")) return;
    const dialog = this.renderRoot.querySelector("dialog");
    if (!dialog) return;
    if (this.open && !dialog.open) dialog.showModal();
    if (!this.open && dialog.open) dialog.close();
  }

  override disconnectedCallback(): void {
    this.renderRoot.querySelector("dialog")?.close();
    super.disconnectedCallback();
  }

  private onCancel(event: Event): void {
    // Escape (and Android's back gesture) would close the native dialog at once; the
    // element that opened it closes it instead, so it can keep or drop what it holds.
    event.preventDefault();
    this.dispatchEvent(new CustomEvent("hc-dialog-cancel", { bubbles: true, composed: true }));
  }
}

define("household-contracts-dialog", HcDialog);

/** A question answered with "cancel" or a confirming action. */
export interface Confirm {
  heading: string;
  /** The question and anything it lists. */
  body: TemplateResult;
  cancel: string;
  confirm: string;
  onCancel: () => void;
  onConfirm: () => void;
}

/** A modal question; Escape and the cancel button both call `onCancel`. */
export function confirmDialog(confirm: Confirm): TemplateResult {
  return html`<household-contracts-dialog open .heading=${confirm.heading} @hc-dialog-cancel=${confirm.onCancel}>
    ${confirm.body}
    <div class="buttons">
      <button @click=${confirm.onCancel}>${confirm.cancel}</button>
      <button class="primary" @click=${confirm.onConfirm}>${confirm.confirm}</button>
    </div>
  </household-contracts-dialog>`;
}
