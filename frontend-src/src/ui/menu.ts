/**
 * `household-contracts-menu`, the overflow menu (⋮) of a list row or card: one
 * icon button that opens a list of actions. An action that is not possible
 * stays in the list, marked disabled with its reason as visible text, so it is
 * reachable by touch and screen reader instead of in a tooltip (CFG-30).
 * Built on native buttons with the WAI-ARIA menu button pattern: Enter, Space
 * and the arrow keys open it, the arrow keys, Home and End move, Escape and
 * Tab close it. The list is placed at the button with fixed coordinates, in
 * the top layer where the browser has popovers, so a scrolling table does
 * not clip it.
 *
 * Spec: CFG-26, CFG-30, F-37.
 */

import { css, html, LitElement, nothing, type PropertyValues } from "lit";

import { define } from "../core/define.ts";
import { icon, MORE_ICON } from "./icons.ts";
import { baseStyles } from "./styles/base.ts";

/** One action of a menu. */
export interface MenuItem {
  label: string;
  run: () => void;
  disabled?: boolean;
  /** Why a disabled action is not possible; shown under it. */
  reason?: string;
  /** A destructive action, such as Delete. */
  danger?: boolean;
}

/** Space between the list and the edge of the viewport, in px. */
const EDGE = 8;

let counter = 0;

export class HcMenu extends LitElement {
  static override properties = {
    items: { attribute: false },
    label: { type: String },
    text: { type: String },
    open: { state: true },
  };

  declare items: MenuItem[];
  /** The accessible name of the button, such as "Actions: Bonus Welcome". */
  declare label: string;
  /** A visible text instead of the ⋮ icon, such as "Erfassen" (CFG-39). */
  declare text: string;
  declare open: boolean;
  private readonly uid = `m${(counter += 1)}`;
  /** Where focus goes once the list is open: the first or the last item. */
  private focusOnOpen: "first" | "last" = "first";
  private readonly onOutside = (event: Event): void => {
    if (!event.composedPath().includes(this)) this.close(false);
  };
  private readonly onViewport = (): void => this.close(false);

  constructor() {
    super();
    this.items = [];
    this.label = "";
    this.text = "";
    this.open = false;
  }

  static override styles = [
    baseStyles,
    css`
      :host {
        display: inline-block;
      }
      .trigger.primary {
        width: 100%;
      }
      .popup {
        position: fixed;
        inset: auto;
        margin: 0;
        z-index: 8;
        display: grid;
        min-width: 200px;
        max-width: min(320px, calc(100vw - ${2 * EDGE}px));
        padding: 4px 0;
        border: 1px solid var(--divider-color);
        border-radius: var(--ha-border-radius-sm, 4px);
        background: var(--card-background-color);
        color: var(--primary-text-color);
        box-shadow: var(--ha-card-box-shadow, 0 4px 16px rgba(0, 0, 0, 0.24));
        overflow: auto;
      }
      [role="menuitem"] {
        display: grid;
        justify-items: start;
        gap: 2px;
        width: 100%;
        border: 0;
        border-radius: 0;
        padding: 8px 16px;
        color: var(--primary-text-color);
        text-align: start;
      }
      [role="menuitem"]:hover:not([aria-disabled="true"]),
      [role="menuitem"]:focus-visible {
        background: var(--secondary-background-color);
        outline: none;
      }
      [role="menuitem"].danger {
        color: var(--error-color);
      }
      [role="menuitem"][aria-disabled="true"] {
        opacity: 1;
      }
      [role="menuitem"][aria-disabled="true"] .item-label {
        color: var(--disabled-text-color, var(--secondary-text-color));
      }
      .reason {
        font-size: var(--hc-font-s, 12px);
        color: var(--secondary-text-color);
        white-space: normal;
      }
    `,
  ];

  protected override render() {
    const supportsPopover = typeof HTMLElement !== "undefined" && "showPopover" in HTMLElement.prototype;
    return html`<button
        type="button"
        class=${this.text ? "primary trigger" : "icon trigger"}
        aria-label=${this.text ? nothing : this.label}
        aria-haspopup="menu"
        aria-expanded=${this.open ? "true" : "false"}
        aria-controls="${this.uid}-menu"
        @click=${this.toggle}
        @keydown=${this.onTriggerKey}
      >${this.text || icon(MORE_ICON)}</button>
      <div
        id="${this.uid}-menu"
        class="popup"
        role="menu"
        aria-label=${this.label}
        popover=${supportsPopover ? "manual" : nothing}
        ?hidden=${!this.open}
        @keydown=${this.onMenuKey}
      >
        ${this.items.map((item, index) => {
          const reason = item.disabled && item.reason ? `${this.uid}-r${index}` : null;
          return html`<button
            type="button"
            role="menuitem"
            class=${item.danger ? "danger" : ""}
            tabindex="-1"
            aria-disabled=${item.disabled ? "true" : "false"}
            aria-describedby=${reason ?? nothing}
            @click=${() => this.choose(item)}
          >
            <span class="item-label">${item.label}</span>
            ${reason ? html`<span class="reason" id=${reason}>${item.reason}</span>` : nothing}
          </button>`;
        })}
      </div>`;
  }

  protected override updated(changed: PropertyValues): void {
    if (!changed.has("open")) return;
    const popup = this.popup();
    if (!popup) return;
    if (this.open) {
      if (popup.showPopover && !popup.matches(":popover-open")) popup.showPopover();
      this.place(popup);
      const items = this.menuItems();
      (this.focusOnOpen === "last" ? items[items.length - 1] : items[0])?.focus();
      window.addEventListener("pointerdown", this.onOutside, true);
      window.addEventListener("resize", this.onViewport);
      window.addEventListener("scroll", this.onViewport, true);
    } else {
      if (popup.hidePopover && popup.matches(":popover-open")) popup.hidePopover();
      this.unlisten();
    }
  }

  override disconnectedCallback(): void {
    this.unlisten();
    super.disconnectedCallback();
  }

  private unlisten(): void {
    window.removeEventListener("pointerdown", this.onOutside, true);
    window.removeEventListener("resize", this.onViewport);
    window.removeEventListener("scroll", this.onViewport, true);
  }

  private popup(): HTMLElement | null {
    return this.renderRoot.querySelector<HTMLElement>(".popup");
  }

  private trigger(): HTMLButtonElement | null {
    return this.renderRoot.querySelector<HTMLButtonElement>(".trigger");
  }

  private menuItems(): HTMLButtonElement[] {
    return [...this.renderRoot.querySelectorAll<HTMLButtonElement>('[role="menuitem"]')];
  }

  /** Below the button, its right edges aligned; above it when there is no room below. */
  private place(popup: HTMLElement): void {
    const anchor = this.trigger()?.getBoundingClientRect();
    if (!anchor) return;
    const width = popup.offsetWidth;
    const height = popup.offsetHeight;
    const left = Math.max(EDGE, Math.min(anchor.right - width, window.innerWidth - width - EDGE));
    const below = anchor.bottom + 4;
    const top = below + height > window.innerHeight - EDGE ? Math.max(EDGE, anchor.top - height - 4) : below;
    popup.style.left = `${Math.round(left)}px`;
    popup.style.top = `${Math.round(top)}px`;
  }

  private toggle(): void {
    if (this.open) this.close(true);
    else this.show("first");
  }

  private show(focus: "first" | "last"): void {
    this.focusOnOpen = focus;
    this.open = true;
  }

  private close(focusTrigger: boolean): void {
    if (!this.open) return;
    this.open = false;
    if (focusTrigger) this.trigger()?.focus();
  }

  private choose(item: MenuItem): void {
    if (item.disabled) return;
    this.close(true);
    item.run();
  }

  private onTriggerKey(event: KeyboardEvent): void {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      this.show(event.key === "ArrowUp" ? "last" : "first");
    }
  }

  private onMenuKey(event: KeyboardEvent): void {
    const items = this.menuItems();
    const current = items.indexOf(this.renderRoot.querySelector<HTMLButtonElement>('[role="menuitem"]:focus') as HTMLButtonElement);
    let next = -1;
    switch (event.key) {
      case "ArrowDown":
        next = (current + 1) % items.length;
        break;
      case "ArrowUp":
        next = (current - 1 + items.length) % items.length;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = items.length - 1;
        break;
      case "Escape":
        event.preventDefault();
        // A menu in a dialog closes, not the dialog.
        event.stopPropagation();
        this.close(true);
        return;
      case "Tab":
        this.close(false);
        return;
      default:
        return;
    }
    event.preventDefault();
    items[next]?.focus();
  }
}

define("household-contracts-menu", HcMenu);
