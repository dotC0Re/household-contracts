/**
 * The panel's one dialog shell: `household-contracts-dialog`, a modal on the
 * native `<dialog>` element with a header (title and close button), a body
 * that scrolls on its own and a footer that stays in place. Below PAR-27 it
 * fills the screen, except a `compact` dialog (a question), which stays a
 * small window there too; above, it is a centred window, small or wide. Escape, the
 * close button and the back gesture are one "cancel" that the element that
 * opened the dialog answers, so a changed form can ask first (CFG-32).
 * `confirmDialog` is the panel's question answered with two buttons.
 *
 * Spec: CFG-08, CFG-25, CFG-32, U-13, PAR-27, D-156, D-157.
 */

import { css, html, LitElement, type PropertyValues, type TemplateResult } from "lit";

import { define } from "../core/define.ts";
import type { Translate } from "../core/i18n.ts";
import { CLOSE_ICON, icon } from "./icons.ts";
import { baseStyles } from "./styles/base.ts";
import { NarrowController } from "./viewport.ts";

/** The body of a small and a wide dialog on a wide viewport (CFG-25). */
export const DIALOG_WIDTH = 560;
export const DIALOG_WIDTH_WIDE = 860;

export class HcDialog extends LitElement {
  static override properties = {
    heading: { type: String },
    open: { type: Boolean },
    wide: { type: Boolean, reflect: true },
    compact: { type: Boolean, reflect: true },
    t: { attribute: false },
  };

  declare heading: string;
  declare open: boolean;
  declare wide: boolean;
  /** A short question: never full screen, so it reads as a question over the form (D-156). */
  declare compact: boolean;
  declare t: Translate;
  private readonly viewport = new NarrowController(this);

  constructor() {
    super();
    this.heading = "";
    this.open = false;
    this.wide = false;
    this.compact = false;
    this.t = (key) => key;
  }

  static override styles = [
    baseStyles,
    css`
      dialog {
        background: var(--ha-dialog-surface-background, var(--card-background-color));
        color: var(--primary-text-color);
        border: 0;
        border-radius: var(--ha-dialog-border-radius, 24px);
        box-shadow: var(--ha-card-box-shadow, none);
        padding: 0;
        width: min(${DIALOG_WIDTH}px, calc(100vw - 32px));
        max-width: none;
        max-height: calc(100vh - 32px);
        max-height: calc(100dvh - 32px);
        overflow: hidden;
      }
      /* Only the window is widened: ":host([wide]) dialog" would outrank
         "dialog.full" and leave a wide dialog short of the screen's edge. */
      :host([wide]) dialog.window {
        width: min(${DIALOG_WIDTH_WIDE}px, calc(100vw - 32px));
      }
      dialog::backdrop {
        background: var(--mdc-dialog-scrim-color, rgba(0, 0, 0, 0.32));
      }
      .frame {
        display: flex;
        flex-direction: column;
        max-height: inherit;
      }
      header {
        display: flex;
        align-items: center;
        gap: 4px;
        padding: 8px 8px 8px 24px;
        border-bottom: 1px solid var(--divider-color);
        flex: none;
      }
      h2 {
        flex: 1;
        min-width: 0;
        font-size: var(--hc-font-xl);
        font-weight: 400;
        overflow-wrap: anywhere;
      }
      .body {
        flex: 1 1 auto;
        min-height: 0;
        overflow: auto;
        overscroll-behavior: contain;
        padding: 16px 24px;
      }
      footer {
        flex: none;
        display: flex;
        flex-wrap: wrap;
        justify-content: flex-end;
        align-items: center;
        gap: var(--hc-space);
        padding: 12px 24px;
        border-top: 1px solid var(--divider-color);
      }
      /* Below PAR-27: the whole screen, inside the safe area, 16 px padding (CFG-25). */
      dialog.full {
        width: 100vw;
        height: 100vh;
        height: 100dvh;
        max-height: none;
        margin: 0;
        border-radius: 0;
      }
      dialog.full .frame {
        height: 100%;
        padding: env(safe-area-inset-top, 0) env(safe-area-inset-right, 0) env(safe-area-inset-bottom, 0)
          env(safe-area-inset-left, 0);
      }
      dialog.full header {
        padding: 4px 4px 4px 16px;
      }
      dialog.full .body,
      dialog.full footer {
        padding-inline: 16px;
      }
      /* On a phone both actions share one row, the primary one on the right,
         and a long label wraps instead of pushing the other button up (D-157). */
      dialog.full footer {
        flex-wrap: nowrap;
      }
      dialog.full footer ::slotted(button) {
        flex: 1 1 0;
        min-width: 0;
        white-space: normal;
      }
    `,
  ];

  /** Whether the dialog fills the screen (PAR-27); a compact one never does. */
  get fullScreen(): boolean {
    return this.viewport.narrow && !this.compact;
  }

  protected override render() {
    return html`<dialog class=${this.fullScreen ? "full" : "window"} aria-labelledby="heading" @cancel=${this.onCancel}>
      <div class="frame">
        <header>
          <h2 id="heading">${this.heading}</h2>
          <button type="button" class="icon close" aria-label=${this.t("action.close")} @click=${this.cancel}>${icon(CLOSE_ICON)}</button>
        </header>
        <div class="body"><slot></slot></div>
        <footer><slot name="footer"></slot></footer>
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
    // Escape and the back gesture would close the native dialog at once; the
    // element that opened it closes it instead, so it can keep or drop what it holds.
    event.preventDefault();
    this.cancel();
  }

  private cancel(): void {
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
  /** A destructive answer (delete, discard) has the danger tone (CFG-25). */
  danger?: boolean;
  t?: Translate;
  onCancel: () => void;
  onConfirm: () => void;
}

/** A modal question; Escape, the close button and the cancel button all call `onCancel`. */
export function confirmDialog(confirm: Confirm): TemplateResult {
  return html`<household-contracts-dialog open compact .heading=${confirm.heading} .t=${confirm.t ?? ((key: string) => key)} @hc-dialog-cancel=${confirm.onCancel}>
    ${confirm.body}
    <button slot="footer" type="button" @click=${confirm.onCancel}>${confirm.cancel}</button>
    <button slot="footer" type="button" class=${confirm.danger ? "primary danger" : "primary"} @click=${confirm.onConfirm}>${confirm.confirm}</button>
  </household-contracts-dialog>`;
}

/**
 * The question before a changed form is dropped (CFG-32): "keep editing"
 * returns to the form with its input, "discard" drops it.
 */
export function discardFormDialog(t: Translate, onKeep: () => void, onDiscard: () => void): TemplateResult {
  return confirmDialog({
    heading: t("discard_form.title"),
    body: html`<p class="flush">${t("discard_form.question")}</p>`,
    cancel: t("action.keep_editing"),
    confirm: t("discard_form.confirm"),
    danger: true,
    t,
    onCancel: onKeep,
    onConfirm: onDiscard,
  });
}
