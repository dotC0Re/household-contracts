/**
 * `household-contracts-dialog`: a modal dialog on the native `<dialog>` element, which keeps
 * the focus inside and closes on Escape (CFG-08 keyboard use).
 */

import { css, html, LitElement, type PropertyValues } from "lit";

import { define } from "./define.ts";
import { baseStyles } from "./styles.ts";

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
    // Escape: the owner decides, e.g. it may ask before dropping input.
    event.preventDefault();
    this.dispatchEvent(new CustomEvent("hc-dialog-cancel", { bubbles: true, composed: true }));
  }
}

define("household-contracts-dialog", HcDialog);
