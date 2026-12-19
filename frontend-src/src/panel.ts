/**
 * `household-contracts-panel`, the sidebar panel "Contracts". Home Assistant
 * sets `hass`, `narrow`, `route` and `panel`; the panel routes between the
 * overview, a service page and the costs, loads its texts from the
 * integration's translations, and asks before unsaved changes are left. It
 * keeps nothing after it is closed. Its pages get a narrow context instead of
 * `hass` (commands, language, locale, currency, translator), and the panel
 * renders again only when that context or its own state changes, not on
 * every state change of Home Assistant.
 *
 * Spec: ARC-07, CFG-08, CFG-12, SEC-08, U-23.
 */

import { css, html, LitElement, nothing, type PropertyValues } from "lit";

import { DOMAIN, type Hass, pageWs, type Ws } from "./core/api.ts";
import { define } from "./core/define.ts";
import { type LocalizeFunc, makeTranslator, needsTranslations, type Translate } from "./core/i18n.ts";
import { localeOf } from "./core/format.ts";
import { guardsLink, guardsRoute } from "./leave-guard.ts";
import { baseStyles } from "./ui/styles/base.ts";
import "./features/costs/costs-view.ts";
import { confirmDialog } from "./ui/dialog.ts";
import { BACK_ICON, icon, MENU_ICON } from "./ui/icons.ts";
import "./ui/menu.ts";
import "./features/overview/overview-view.ts";
import type { PageHead } from "./features/service/service-page.ts";
import "./features/service/service-page.ts";

/** The tabs of the panel's start page (CFG-14). */
export const TABS = ["contracts", "costs"] as const;
export type Tab = (typeof TABS)[number];

interface Route {
  prefix: string;
  path: string;
}

/**
 * The service of a route path, `/<service_id>`, or null for the overview.
 * A malformed escape (`%E0%A4%A`) also gives the overview: the route is set
 * from the address bar, and an exception here would break the panel.
 */
export function serviceOf(path: string | undefined): string | null {
  const part = (path ?? "").split("/").filter(Boolean)[0];
  if (!part) return null;
  try {
    return decodeURIComponent(part);
  } catch {
    return null;
  }
}

export class HouseholdContractsPanel extends LitElement {
  static override properties = {
    hass: { attribute: false },
    narrow: { attribute: false },
    route: { attribute: false },
    panel: { attribute: false },
    localize: { state: true },
    serviceId: { state: true },
    dirty: { state: true },
    pendingPath: { state: true },
    tab: { state: true },
    head: { state: true },
  };

  declare hass: Hass;
  declare narrow: boolean;
  declare route: Route | undefined;
  declare panel: unknown;
  declare localize: LocalizeFunc | null;
  declare serviceId: string | null;
  declare dirty: boolean;
  declare pendingPath: string | null;
  /** Kept while the panel is open only, nothing is stored (SEC-09). */
  declare tab: Tab;
  /** The service page's title and ⋮ links (CFG-10); null elsewhere. */
  declare head: PageHead | null;
  private loadedLanguage: string | null = null;
  private routeReady = false;
  /** The narrow context of the pages, read from `hass` (CFG-08). */
  private ws: Ws | null = null;
  private locale = "en";
  private currency: string | undefined = undefined;

  constructor() {
    super();
    this.narrow = false;
    this.localize = null;
    this.serviceId = null;
    this.dirty = false;
    this.pendingPath = null;
    this.tab = "contracts";
    this.head = null;
    this.onLinkClick = this.onLinkClick.bind(this);
    this.onBeforeUnload = this.onBeforeUnload.bind(this);
  }

  static override styles = [
    baseStyles,
    css`
      :host {
        display: block;
        min-height: 100vh;
        background: var(--primary-background-color);
      }
      header {
        position: sticky;
        top: 0;
        z-index: 2;
        display: flex;
        align-items: center;
        gap: 8px;
        height: var(--header-height, 56px);
        padding: 0 12px;
        background: var(--app-header-background-color);
        color: var(--app-header-text-color);
        border-bottom: 1px solid var(--divider-color);
      }
      header .head-menu {
        margin-left: auto;
      }
      header h1 {
        font-size: 20px;
        font-weight: 400;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .icon:focus-visible {
        outline-color: currentColor;
      }
      [role="tablist"] {
        display: flex;
        gap: 4px;
        padding: 0 16px;
        border-bottom: 1px solid var(--divider-color);
        background: var(--app-header-background-color);
      }
      [role="tab"] {
        border: 0;
        border-radius: 0;
        border-bottom: 2px solid transparent;
        min-height: 44px;
        padding: 0 16px;
        color: var(--app-header-text-color, var(--primary-text-color));
        opacity: 0.8;
      }
      [role="tab"][aria-selected="true"] {
        border-bottom-color: var(--app-header-text-color, var(--primary-color));
        opacity: 1;
        font-weight: 500;
      }
    `,
  ];

  /** Texts of the panel in the user's language. */
  /**
   * One translator per loaded language: a new function on every render would
   * re-render every child on each state change of Home Assistant (U-23).
   */
  private get t(): Translate {
    if (this.translatorFor !== this.localize || !this.translator) {
      this.translatorFor = this.localize;
      this.translator = makeTranslator(this.localize);
    }
    return this.translator;
  }
  private translator: Translate | null = null;
  private translatorFor: LocalizeFunc | null = null;

  override connectedCallback(): void {
    super.connectedCallback();
    // Capture phase: runs before Home Assistant's own link handling.
    window.addEventListener("click", this.onLinkClick, true);
    window.addEventListener("beforeunload", this.onBeforeUnload);
  }

  override disconnectedCallback(): void {
    window.removeEventListener("click", this.onLinkClick, true);
    window.removeEventListener("beforeunload", this.onBeforeUnload);
    super.disconnectedCallback();
  }

  /**
   * A new `hass` updates the panel only when the pages' context changed: a
   * new connection, language, locale or currency (CFG-08, U-23).
   */
  protected override shouldUpdate(changed: PropertyValues): boolean {
    if (!changed.has("hass")) return true;
    const contextChanged = this.readContext();
    return contextChanged || changed.size > 1;
  }

  /** Read the pages' context from `hass`; true when any part of it changed. */
  private readContext(): boolean {
    const hass = this.hass;
    if (!hass) return false;
    const language = hass.language ?? localeOf(hass);
    if (needsTranslations(this.loadedLanguage, language)) {
      this.loadedLanguage = language;
      void this.loadTranslations(language);
    }
    let changed = false;
    // A new object only with a new connection or language: the pages
    // subscribe again on a new one (ServiceController).
    if (!this.ws || this.ws.connection !== hass.connection || this.ws.language !== hass.language) {
      this.ws = pageWs(() => this.hass);
      changed = true;
    }
    const locale = localeOf(hass);
    if (locale !== this.locale) {
      this.locale = locale;
      changed = true;
    }
    const currency = hass.config?.currency;
    if (currency !== this.currency) {
      this.currency = currency;
      changed = true;
    }
    return changed;
  }

  protected override willUpdate(changed: PropertyValues): void {
    if (changed.has("route")) this.applyRoute();
    // Another service, or the overview: the old page's title and ⋮ go (CFG-10).
    if (changed.has("serviceId")) this.head = null;
  }

  private async loadTranslations(language: string): Promise<void> {
    try {
      const localize = await this.hass.loadBackendTranslation?.("config_panel", DOMAIN);
      if (this.loadedLanguage !== language) return;
      this.localize = localize ?? this.hass.localize?.bind(this.hass) ?? null;
    } catch {
      this.localize = this.hass.localize?.bind(this.hass) ?? null;
    }
  }

  private basePath(): string {
    return this.route?.prefix ?? "/household-contracts";
  }

  private pathOf(serviceId: string | null): string {
    return serviceId ? `${this.basePath()}/${encodeURIComponent(serviceId)}` : this.basePath();
  }

  private applyRoute(): void {
    const target = serviceOf(this.route?.path);
    if (!this.routeReady) {
      this.routeReady = true;
      this.serviceId = target;
      return;
    }
    if (target === this.serviceId) return;
    if (guardsRoute(this.dirty, this.serviceId, target)) {
      // Back button or a link: keep the page and ask first. Home Assistant's
      // router has already followed the URL, so the old path is put back with
      // `replaceState` (no new history entry) and announced with
      // `location-changed`; the route that comes back is the current one,
      // which `applyRoute` then ignores.
      this.pendingPath = this.pathOf(target);
      navigate(this.pathOf(this.serviceId), true);
      return;
    }
    this.serviceId = target;
  }

  /** Go to `path` in Home Assistant, asking first with unsaved changes. */
  private go(path: string): void {
    const current = this.pathOf(this.serviceId);
    if (path !== current && this.dirty) {
      this.pendingPath = path;
      return;
    }
    navigate(path);
  }

  private leave(): void {
    const path = this.pendingPath;
    this.pendingPath = null;
    this.dirty = false;
    if (!path) return;
    if (path.startsWith(this.basePath())) {
      this.serviceId = serviceOf(path.slice(this.basePath().length));
    }
    navigate(path);
  }

  private onLinkClick(event: MouseEvent): void {
    if (!this.dirty || event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const anchor = event
      .composedPath()
      .find((node): node is HTMLAnchorElement => node instanceof HTMLAnchorElement && node.hasAttribute("href"));
    if (!anchor) return;
    const href = anchor.getAttribute("href");
    if (
      !guardsLink(href, {
        dirty: this.dirty,
        origin: window.location.origin,
        currentPath: window.location.pathname,
        target: anchor.target,
      })
    ) {
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    const url = new URL(href as string, window.location.origin);
    this.pendingPath = url.pathname + url.search + url.hash;
  }

  private onBeforeUnload(event: BeforeUnloadEvent): void {
    if (!this.dirty) return;
    event.preventDefault();
    event.returnValue = "";
  }

  /** Arrow keys move between the tabs (WAI-ARIA tabs pattern). */
  private onTabKey(event: KeyboardEvent): void {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const index = (TABS.indexOf(this.tab) + step + TABS.length) % TABS.length;
    this.tab = TABS[index];
    void this.updateComplete.then(() => (this.renderRoot.querySelector<HTMLElement>(`#tab-${this.tab}`))?.focus());
  }

  private renderStart(locale: string) {
    const t = this.t;
    return html`<div role="tablist" aria-label=${t("panel.title")} @keydown=${this.onTabKey}>
        ${TABS.map(
          (tab) => html`<button
            role="tab"
            id="tab-${tab}"
            aria-selected=${this.tab === tab ? "true" : "false"}
            aria-controls="tabpanel"
            tabindex=${this.tab === tab ? "0" : "-1"}
            @click=${() => (this.tab = tab)}
          >
            ${t(`tab.${tab}`)}
          </button>`,
        )}
      </div>
      <div role="tabpanel" id="tabpanel" aria-labelledby="tab-${this.tab}">
        ${this.tab === "costs"
          ? html`<household-contracts-costs .ws=${this.ws} .currency=${this.currency} .t=${t} .locale=${locale}></household-contracts-costs>`
          : html`<household-contracts-overview
              .ws=${this.ws}
              .currency=${this.currency}
              .t=${t}
              .locale=${locale}
              .basePath=${this.basePath()}
            ></household-contracts-overview>`}
      </div>`;
  }

  private toggleMenu(): void {
    this.dispatchEvent(new CustomEvent("hass-toggle-menu", { bubbles: true, composed: true }));
  }

  protected override render() {
    const t = this.t;
    const locale = this.locale;
    return html`
      <header>
        ${this.narrow
          ? html`<button class="icon" aria-label=${t("panel.menu")} @click=${this.toggleMenu}>${icon(MENU_ICON)}</button>`
          : nothing}
        ${this.serviceId
          ? html`<button class="icon" aria-label=${t("panel.back")} @click=${() => this.go(this.basePath())}>${icon(BACK_ICON)}</button>`
          : nothing}
        <h1>${this.serviceId && this.head ? this.head.title : t("panel.title")}</h1>
        ${this.serviceId && this.head?.actions.length
          ? html`<household-contracts-menu
              class="head-menu"
              label=${`${t("common.actions")}: ${this.head.title}`}
              .items=${this.head.actions.map((action) => ({ label: action.label, run: () => this.go(action.href) }))}
            ></household-contracts-menu>`
          : nothing}
      </header>
      <main @hc-navigate=${(e: CustomEvent<{ path: string }>) => this.go(e.detail.path)}>
        ${this.serviceId
          ? html`<household-contracts-service
              .ws=${this.ws}
              .currency=${this.currency}
              .serviceId=${this.serviceId}
              .t=${t}
              .locale=${locale}
              .narrow=${this.narrow}
              @hc-dirty=${(e: CustomEvent<{ dirty: boolean }>) => (this.dirty = e.detail.dirty)}
              @hc-page-head=${(e: CustomEvent<PageHead>) => (this.head = e.detail)}
            ></household-contracts-service>`
          : this.renderStart(locale)}
      </main>
      ${this.pendingPath
        ? confirmDialog({
            heading: t("leave.title"),
            body: html`<p>${t("leave.question")}</p>`,
            cancel: t("action.keep_editing"),
            confirm: t("action.leave"),
            danger: true,
            t,
            onCancel: () => (this.pendingPath = null),
            onConfirm: () => this.leave(),
          })
        : nothing}
    `;
  }
}

/** Navigate inside Home Assistant's frontend, as its own links do. */
export function navigate(path: string, replace = false): void {
  if (replace) window.history.replaceState(window.history.state, "", path);
  else window.history.pushState(null, "", path);
  window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace } }));
}

define("household-contracts-panel", HouseholdContractsPanel);
