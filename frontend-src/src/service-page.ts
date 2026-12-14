/**
 * `household-contracts-service`: the page of one service (CFG-10) with its draft (CFG-12):
 * timeline, sections, item forms, findings, save preview and stale handling.
 */

import { css, html, LitElement, nothing, type PropertyValues, type TemplateResult } from "lit";

import { define } from "./define.ts";
import {
  compareBill,
  describeError,
  errorCode,
  errorTexts,
  fetchOverview,
  fetchService,
  type Hass,
  saveDraft,
  subscribeChanges,
  validateDraft,
} from "./api.ts";
import {
  balanceDirection,
  type BillComparison,
  billingRows,
  billRequest,
  contractInForce,
  contractOfDeadline,
  billCheckEnd,
  directionKey,
  hasBillingData,
  readBillComparison,
  takeAdvance,
} from "./bill.ts";
import { type BalanceView, readBalance } from "./core/balance.ts";
import { BILLING_MONTHS_DEFAULT, CUBIC_METRE, DATE_MAX, DATE_MIN } from "./core/domain.ts";
import { localToday } from "./dates.ts";
import { displayDec } from "./decimal.ts";
import {
  applyCopyPeriod,
  applyFollowUp,
  COLLECTION,
  componentAmounts,
  createDraft,
  defaultContract,
  dependents,
  followUpNeedsEnd,
  getItem,
  isAdvanceInactive,
  isAfterEnd,
  isDirty,
  type Item,
  type ItemRef,
  lastDay,
  putItem,
  rateOn,
  refKey,
  removeItem,
  toPayload,
} from "./draft.ts";
import { emptyItem } from "./forms.ts";
import { applyOffer, canCompare, currentIndex, defaultEnd, offerNeedsEnd, serviceUnit } from "./offer.ts";
import type { OfferTake } from "./offer-view.ts";
import { formatDate, formatDecimal, formatDelta, formatMoney, formatPercent } from "./format.ts";
import { RevisionTracker } from "./guard.ts";
import type { FormContext } from "./item-form.ts";
import { findingsByField, hasFindings, locate, type PlacedFindings, placeFindings } from "./paths.ts";
import { baseStyles } from "./styles.ts";
import { buildTimeline } from "./timeline.ts";
import type {
  Advance,
  Bill,
  Bonus,
  Contract,
  ConversionPeriod,
  Deadline,
  Finding,
  Notice,
  PricePeriod,
  ServiceData,
  ServiceResult,
  TaxPeriod,
  ValidateResult,
} from "./types.ts";
import { DebouncedValidator } from "./validator.ts";
import { BILL_ERRORS } from "./bill-view.ts";
import "./dialog.ts";
import "./item-form.ts";
import "./offer-view.ts";
import "./timeline-view.ts";

type Translate = (key: string, values?: Record<string, string | number>) => string;

type DialogState =
  | { type: "item"; ref: ItemRef; item: Item; isNew: boolean }
  | { type: "delete"; ref: ItemRef }
  | { type: "follow_up"; contract: number }
  | { type: "copy_period"; ref: ItemRef }
  | { type: "offer_end"; contract: number; take: OfferTake }
  | { type: "compare"; contract: number; index: number; result: BillComparison | null; findings?: Finding[]; error?: unknown }
  | { type: "preview"; result: ValidateResult | null; error?: unknown }
  | { type: "discard" }
  | { type: "reload" };

const EMPTY_PLACED: PlacedFindings = { byItem: new Map(), general: [] };

/** First and longest wait before a failed change subscription is retried (U-25). */
export const SUBSCRIBE_RETRY_MS = 30_000;
const SUBSCRIBE_RETRY_MAX_MS = 300_000;

/** A service that does not exist has the page's own text. */
const LOAD_ERRORS = { codes: { not_found: "service.not_found", unknown_service: "service.not_found" } };

export class HcService extends LitElement {
  static override properties = {
    hass: { attribute: false },
    serviceId: { attribute: false },
    t: { attribute: false },
    locale: { attribute: false },
    narrow: { attribute: false },
    result: { state: true },
    draft: { state: true },
    original: { state: true },
    validation: { state: true },
    validating: { state: true },
    selected: { state: true },
    dialog: { state: true },
    stale: { state: true },
    saving: { state: true },
    message: { state: true },
    loadError: { state: true },
    validateError: { state: true },
    view: { state: true },
    balance: { state: true },
  };

  declare hass: Hass;
  declare serviceId: string;
  declare t: Translate;
  declare locale: string;
  declare narrow: boolean;
  declare result: ServiceResult | null;
  declare draft: ServiceData | null;
  declare original: ServiceData | null;
  declare validation: ValidateResult | null;
  declare validating: boolean;
  declare selected: number | null;
  declare dialog: DialogState | null;
  declare stale: boolean;
  declare saving: boolean;
  declare message: string | null;
  /** Errors of the commands, described at render in the current language (U-28). */
  declare loadError: unknown;
  declare validateError: unknown;
  /** The sections of the service, or the offer comparison in their place (CFG-17). */
  declare view: "sections" | "offer";
  /** The expected balance of today with its range and warning (IFC-14, CFG-20). */
  declare balance: BalanceView | null;

  private tracker: RevisionTracker | null = null;
  private unsubscribe: (() => Promise<void> | void) | null = null;
  private subscribing = false;
  /**
   * A failed subscription waits for a timer or a reconnect (U-25) instead of
   * being repeated on every state change of Home Assistant.
   */
  private subscribeFailures = 0;
  private retryTimer: ReturnType<typeof setTimeout> | null = null;
  private readyConnection: Hass["connection"] | null = null;
  private readonly onReady = (): void => {
    if (this.unsubscribe || this.subscribing) return;
    this.clearRetry();
    void this.subscribe();
  };
  private loadedId: string | null = null;
  /**
   * Sequence numbers of the latest load and save preview (U-22, U-26): a
   * slower answer of an older request is dropped, never shown over a newer one.
   */
  private loadSequence = 0;
  private previewSequence = 0;
  private validator: DebouncedValidator<ServiceData, ValidateResult>;
  /** The candidate draft of an open item form, validated while typing. */
  private candidate: ServiceData | null = null;

  constructor() {
    super();
    this.t = (key) => key;
    this.locale = "en";
    this.narrow = false;
    this.result = null;
    this.draft = null;
    this.original = null;
    this.validation = null;
    this.validating = false;
    this.selected = null;
    this.dialog = null;
    this.stale = false;
    this.saving = false;
    this.message = null;
    this.loadError = null;
    this.validateError = null;
    this.view = "sections";
    this.balance = null;
    this.validator = new DebouncedValidator<ServiceData, ValidateResult>({
      validate: (draft) => {
        this.validating = true;
        return validateDraft(this.hass, this.serviceId, toPayload(draft));
      },
      onResult: (result) => {
        this.validating = false;
        this.validateError = null;
        this.validation = result;
      },
      onError: (error) => {
        this.validating = false;
        this.validateError = error ?? new Error("unknown");
      },
    });
  }

  static override styles = [
    baseStyles,
    css`
      :host {
        display: block;
      }
      .page {
        display: grid;
        gap: 16px;
        padding: 16px;
        max-width: 1200px;
        margin: 0 auto;
      }
      :host([narrow]) .page {
        padding: 8px;
      }
      .head {
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
        align-items: center;
        justify-content: space-between;
      }
      .title {
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .status {
        font-size: 13px;
      }
      .banner {
        border: 1px solid var(--warning-color);
        border-radius: 12px;
        padding: 12px 16px;
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
        align-items: center;
        justify-content: space-between;
      }
      .banner.error {
        border-color: var(--error-color);
      }
      .findings ul {
        margin: 8px 0 0;
        padding-inline-start: 18px;
      }
      .findings li {
        margin: 4px 0;
      }
      .section {
        display: grid;
        gap: 8px;
      }
      .section-head {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        align-items: center;
        justify-content: space-between;
      }
      .table-wrap {
        overflow-x: auto;
      }
      .terms {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
        gap: 8px 16px;
        margin: 0;
      }
      .terms dt {
        color: var(--secondary-text-color);
        font-size: 12px;
      }
      .terms dd {
        margin: 0;
      }
      .components {
        margin: 0;
        padding: 0;
        list-style: none;
      }
      .contract-grid {
        display: grid;
        gap: 16px;
      }
      .subsection {
        display: grid;
        gap: 8px;
        border-top: 1px solid var(--divider-color);
        padding-top: 8px;
      }
      h4 {
        margin: 0;
        font-size: 14px;
        font-weight: 500;
      }
      .preview ul {
        margin: 4px 0 12px;
        padding-inline-start: 18px;
      }
      .buttons {
        display: flex;
        justify-content: flex-end;
        flex-wrap: wrap;
        gap: 8px;
        padding-top: 12px;
      }
      .field {
        display: grid;
        gap: 4px;
      }
      label {
        font-size: 13px;
        color: var(--secondary-text-color);
      }
    `,
  ];

  /** Today in Home Assistant's time zone, else the browser's. */
  private today(): string {
    return this.result?.today ?? localToday();
  }

  /** Whether the draft has unsaved changes. */
  get dirty(): boolean {
    return isDirty(this.original, this.draft);
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (this.hass) void this.subscribe();
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.validator.cancel();
    const unsubscribe = this.unsubscribe;
    this.unsubscribe = null;
    this.subscribing = false;
    this.subscribeFailures = 0;
    this.clearRetry();
    this.readyConnection?.removeEventListener?.("ready", this.onReady);
    this.readyConnection = null;
    if (unsubscribe) void Promise.resolve(unsubscribe()).catch(() => undefined);
  }

  protected override willUpdate(changed: PropertyValues): void {
    if (changed.has("serviceId") && this.serviceId && this.serviceId !== this.loadedId) {
      this.reset();
      void this.load();
    }
    if (changed.has("hass") && this.hass && this.isConnected && this.retryTimer === null) void this.subscribe();
    if (changed.has("narrow")) this.toggleAttribute("narrow", this.narrow);
  }

  protected override updated(changed: PropertyValues): void {
    if (changed.has("draft") || changed.has("original")) {
      this.dispatchEvent(
        new CustomEvent("hc-dirty", { detail: { dirty: this.dirty }, bubbles: true, composed: true }),
      );
    }
  }

  /** Subscribe once per connection to the changes of IFC-18. */
  private async subscribe(): Promise<void> {
    if (this.subscribing || this.unsubscribe) return;
    this.listenForReconnect();
    this.subscribing = true;
    try {
      const unsubscribe = await subscribeChanges(this.hass, (message) => {
        if (message.service_id !== this.serviceId || !this.tracker) return;
        if (this.tracker.onMessage(message.revision)) this.stale = true;
      });
      if (this.isConnected && this.subscribing) {
        this.unsubscribe = unsubscribe;
        this.subscribeFailures = 0;
      } else void Promise.resolve(unsubscribe()).catch(() => undefined);
    } catch {
      // Until a retry works, a change from elsewhere shows at save (stale).
      if (this.isConnected && this.subscribing) this.scheduleRetry();
    } finally {
      this.subscribing = false;
    }
  }

  /** Retry a failed subscription after a delay that doubles up to a limit (U-25). */
  private scheduleRetry(): void {
    this.clearRetry();
    const delay = Math.min(SUBSCRIBE_RETRY_MS * 2 ** this.subscribeFailures, SUBSCRIBE_RETRY_MAX_MS);
    this.subscribeFailures += 1;
    this.retryTimer = setTimeout(() => {
      this.retryTimer = null;
      if (this.isConnected && this.hass) void this.subscribe();
    }, delay);
  }

  private clearRetry(): void {
    if (this.retryTimer !== null) clearTimeout(this.retryTimer);
    this.retryTimer = null;
  }

  /** A reconnect retries at once; Home Assistant renews working subscriptions itself. */
  private listenForReconnect(): void {
    const connection = this.hass?.connection;
    if (!connection || connection === this.readyConnection) return;
    this.readyConnection?.removeEventListener?.("ready", this.onReady);
    connection.addEventListener?.("ready", this.onReady);
    this.readyConnection = connection;
  }

  /**
   * Forget the shown service before another one loads (U-20): the panel
   * reuses this element when the route goes to another service, and its
   * selection, dialog, revision and draft belong to the old one.
   */
  private reset(): void {
    this.validator.cancel();
    this.view = "sections";
    this.result = null;
    this.draft = null;
    this.original = null;
    this.validation = null;
    this.validating = false;
    this.validateError = null;
    this.selected = null;
    this.dialog = null;
    this.stale = false;
    this.message = null;
    this.balance = null;
    this.tracker = null;
    this.candidate = null;
  }

  /** Load the service and start a new draft; drops the old draft. */
  async load(): Promise<void> {
    const serviceId = this.serviceId;
    const sequence = ++this.loadSequence;
    this.loadedId = serviceId;
    this.validator.cancel();
    this.loadError = null;
    this.message = null;
    try {
      // The balance of today comes with the overview (IFC-14); without it the section shows none.
      const [result, overview] = await Promise.all([
        fetchService(this.hass, serviceId),
        fetchOverview(this.hass).catch(() => null),
      ]);
      if (sequence !== this.loadSequence) return;
      this.result = result;
      this.balance = readBalance(overview?.services?.find((s) => s.service_id === serviceId)?.balance);
      this.original = createDraft(result.data);
      this.draft = this.original;
      this.validation = null;
      this.validateError = null;
      this.validating = false;
      this.stale = false;
      this.dialog = null;
      this.tracker = new RevisionTracker(result.revision);
      const today = this.today();
      if (this.selected === null || !this.draft.contracts[this.selected]) {
        this.selected = defaultContract(this.draft, today);
      }
    } catch (error) {
      if (sequence !== this.loadSequence) return;
      this.loadError = error ?? new Error("unknown");
    }
  }

  // --- Draft changes ---------------------------------------------------------------

  private setDraft(draft: ServiceData): void {
    this.draft = draft;
    this.candidate = null;
    this.message = null;
    if (isDirty(this.original, draft)) {
      this.validator.schedule(draft);
    } else {
      this.validator.cancel();
      this.validation = null;
      this.validating = false;
    }
  }

  private placed(): PlacedFindings {
    return this.validation ? placeFindings(this.validation.findings ?? []) : EMPTY_PLACED;
  }

  private openItem(ref: ItemRef, isNew = false, item?: Item): void {
    if (!this.draft) return;
    const today = this.today();
    let value = item ?? getItem(this.draft, ref);
    let target = ref;
    if (isNew) {
      const contract = ref.contract !== undefined ? this.draft.contracts[ref.contract] : undefined;
      value = item ?? emptyItem(ref.kind, { day: ref.kind === "contract" ? today : contract?.start ?? today });
      const list =
        ref.contract !== undefined
          ? (this.draft.contracts[ref.contract][COLLECTION[ref.kind]] as unknown[])
          : (this.draft[COLLECTION[ref.kind]] as unknown[]);
      target = { ...ref, index: list.length };
    }
    if (!value) return;
    this.dialog = { type: "item", ref: target, item: value, isNew };
  }

  private onFormInput(event: CustomEvent<{ item: Item; problems: unknown[] }>): void {
    const dialog = this.dialog;
    if (!this.draft || dialog?.type !== "item") return;
    if (event.detail.problems.length > 0) return;
    // Validate the draft with this entry while typing (CFG-12, PAR-15).
    this.candidate = putItem(this.draft, dialog.ref, event.detail.item).data;
    this.validator.schedule(this.candidate);
  }

  private onFormSubmit(event: CustomEvent<{ item: Item }>): void {
    const dialog = this.dialog;
    if (!this.draft || dialog?.type !== "item") return;
    const { data, ref } = putItem(this.draft, dialog.ref, event.detail.item);
    this.dialog = null;
    if (ref.kind === "contract") this.selected = ref.index;
    this.setDraft(data);
  }

  private closeDialog(): void {
    const hadCandidate = this.candidate !== null;
    this.dialog = null;
    this.candidate = null;
    // The findings shown were those of the dropped entry: check the draft again.
    if (hadCandidate && this.draft) {
      if (this.dirty) this.validator.schedule(this.draft);
      else {
        this.validator.cancel();
        this.validation = null;
        this.validating = false;
      }
    }
  }

  private confirmDelete(ref: ItemRef): void {
    if (!this.draft) return;
    const next = removeItem(this.draft, ref);
    this.dialog = null;
    if (ref.kind === "contract") {
      this.selected = next.contracts.length ? defaultContract(next, this.today()) : null;
    }
    this.setDraft(next);
  }

  private followUp(contract: number, end?: string): void {
    if (!this.draft) return;
    const { data, ref } = applyFollowUp(this.draft, contract, end);
    this.selected = ref.index;
    this.setDraft(data);
    // The new contract opens in its form, so its term can be checked.
    this.openItem(ref);
  }

  private startFollowUp(contract: number): void {
    if (!this.draft) return;
    if (followUpNeedsEnd(this.draft.contracts[contract])) {
      this.dialog = { type: "follow_up", contract };
    } else {
      this.followUp(contract);
    }
  }

  private copyPeriod(ref: ItemRef, validFrom: string): void {
    if (!this.draft || ref.contract === undefined) return;
    const { data, ref: copied } = applyCopyPeriod(this.draft, ref.contract, ref.index, validFrom);
    this.setDraft(data);
    this.openItem(copied);
  }

  /** "Take as follow-up contract" (CFG-18): asks for the current contract's end first if it has none. */
  private onOfferTake(event: CustomEvent<OfferTake>): void {
    if (!this.draft) return;
    const take = event.detail;
    const index = currentIndex(this.draft, take.contractKey);
    if (index !== null && offerNeedsEnd(this.draft, take.contractKey)) {
      this.dialog = { type: "offer_end", contract: index, take };
    } else {
      this.takeOffer(take);
    }
  }

  private takeOffer(take: OfferTake, end?: string): void {
    if (!this.draft) return;
    const { data, ref } = applyOffer(this.draft, take.contract, take.contractKey, end);
    this.view = "sections";
    this.selected = ref.index;
    this.setDraft(data);
    // The new contract opens in its form; nothing is stored until "Save" (CFG-12).
    this.openItem(ref);
  }

  // --- Save, discard, reload --------------------------------------------------------

  private async preview(): Promise<void> {
    if (!this.draft) return;
    const sequence = ++this.previewSequence;
    this.dialog = { type: "preview", result: null };
    const current = () => sequence === this.previewSequence && this.dialog?.type === "preview";
    try {
      const result = await this.validator.now(this.draft);
      this.validating = false;
      if (current()) this.dialog = { type: "preview", result };
    } catch (error) {
      this.validating = false;
      if (current()) this.dialog = { type: "preview", result: null, error: error ?? new Error("unknown") };
    }
  }

  private async save(): Promise<void> {
    if (!this.draft || !this.tracker || this.saving) return;
    this.saving = true;
    this.tracker.startSave();
    try {
      const result = await saveDraft(this.hass, this.serviceId, toPayload(this.draft), this.tracker.revision);
      if (!result.saved) {
        // Invalid after all: nothing was stored; show the findings (IFC-17).
        if (this.tracker.failed()) this.stale = true;
        this.validation = result;
        this.dialog = { type: "preview", result };
        return;
      }
      this.tracker.saved(result.revision);
      this.dialog = null;
      const stale = this.tracker.isStale;
      // Reload: the saved data has the IDs and keys the server gave.
      await this.load();
      if (stale) this.stale = true;
      this.message = this.t("service.saved");
    } catch (error) {
      if (errorCode(error) === "stale") {
        this.tracker.rejectedStale();
        this.stale = true;
        this.dialog = null;
      } else {
        if (this.tracker.failed()) this.stale = true;
        this.dialog = { type: "preview", result: null, error: error ?? new Error("unknown") };
        if (this.draft) this.validator.schedule(this.draft);
      }
    } finally {
      this.saving = false;
    }
  }

  private discard(): void {
    this.validator.cancel();
    this.validation = null;
    this.validating = false;
    this.dialog = null;
    this.draft = this.original;
  }

  // --- Rendering -------------------------------------------------------------------

  protected override render() {
    const t = this.t;
    if (this.loadError) {
      return html`<div class="page"><div class="banner error" role="alert">${describeError(this.loadError, t, LOAD_ERRORS)}</div></div>`;
    }
    if (!this.result || !this.draft) {
      return html`<div class="page"><p class="muted" role="status">${t("common.loading")}</p></div>`;
    }
    const placed = this.placed();
    const draft = this.draft;
    const contract = this.selected !== null ? draft.contracts[this.selected] : undefined;
    if (this.view === "offer") {
      const result = this.result;
      return html`<div class="page">
        ${this.renderHead()} ${this.renderBanners()}
        <household-contracts-offer
          .hass=${this.hass}
          .serviceId=${this.serviceId}
          .category=${draft.category}
          .unit=${serviceUnit(draft.category, result.gas_unit)}
          .meter=${Boolean(result.meter)}
          .taxPeriods=${draft.tax_periods}
          .today=${result.today}
          .currency=${this.currency()}
          .t=${t}
          .locale=${this.locale}
          @hc-offer-back=${() => (this.view = "sections")}
          @hc-offer-take=${this.onOfferTake}
        ></household-contracts-offer>
        ${this.renderDialog(placed)}
      </div>`;
    }
    return html`<div class="page">
      ${this.renderHead()} ${this.renderBanners()} ${this.renderFindings()}
      <section class="card section" aria-labelledby="timeline-h">
        <div class="section-head">
          <h2 id="timeline-h">${t("timeline.title")}</h2>
          <button @click=${() => this.openItem({ kind: "contract", index: -1 }, true)}>${t("action.add_contract")}</button>
        </div>
        <household-contracts-timeline
          .timeline=${buildTimeline(draft, this.result.deadlines ?? [], this.today())}
          .selected=${this.selected}
          .t=${t}
          .locale=${this.locale}
          @hc-select=${(e: CustomEvent<{ index: number }>) => (this.selected = e.detail.index)}
        ></household-contracts-timeline>
      </section>
      ${contract && this.selected !== null ? this.renderContract(contract, this.selected, placed) : nothing}
      ${this.renderTaxPeriods(placed)} ${this.renderConversionPeriods(placed)} ${this.renderDeadlines()}
      ${this.renderDialog(placed)}
    </div>`;
  }

  private renderHead(): TemplateResult {
    const t = this.t;
    const result = this.result as ServiceResult;
    const dirty = this.dirty;
    const findings = this.validation?.findings?.length ?? 0;
    let status: TemplateResult | string = "";
    if (this.saving) status = t("status.saving");
    else if (dirty && this.validating) status = t("status.checking");
    else if (dirty && findings > 0) status = html`<span class="error-text">${t("status.findings", { count: findings })}</span>`;
    else if (dirty) status = t("status.unsaved");
    else if (this.message) status = this.message;
    const name = result.name ?? this.serviceId;
    return html`<div class="head">
      <div class="title">
        <h1 style="font-size:22px">${name}</h1>
        <div class="actions">
          <span class="badge">${t(`category.${result.category ?? draft_category(this.draft)}`)}</span>
          ${result.link?.url ? html`<a href=${result.link.url}>${t("service.manage_link")}</a>` : nothing}
        </div>
      </div>
      <div class="actions">
        <span class="status muted" role="status" aria-live="polite">${status}</span>
        ${this.view === "sections" && canCompare(result.category ?? this.draft?.category)
          ? html`<button @click=${() => (this.view = "offer")}>${t("offer.action.open")}</button>`
          : nothing}
        <button ?disabled=${!dirty || this.saving} @click=${() => (this.dialog = { type: "discard" })}>${t("action.discard")}</button>
        <button class="primary" ?disabled=${!dirty || this.saving || this.stale} @click=${this.preview}>${t("action.save")}</button>
      </div>
    </div>`;
  }

  private renderBanners(): TemplateResult | typeof nothing {
    const t = this.t;
    const parts: TemplateResult[] = [];
    if (this.stale) {
      parts.push(html`<div class="banner" role="alert">
        <span>${this.dirty ? t("stale.with_draft") : t("stale.without_draft")}</span>
        <button class="primary" @click=${() => (this.dirty ? (this.dialog = { type: "reload" }) : this.load())}>${t("action.reload")}</button>
      </div>`);
    }
    if (this.validateError) {
      parts.push(html`<div class="banner error" role="alert">${t("status.validate_failed")}: ${describeError(this.validateError, t)}</div>`);
    }
    return parts.length ? html`${parts}` : nothing;
  }

  private renderFindings(): TemplateResult | typeof nothing {
    const t = this.t;
    const findings = this.dirty ? this.validation?.findings ?? [] : [];
    if (findings.length === 0) return nothing;
    return html`<section class="card findings" aria-labelledby="findings-h" role="region">
      <h2 id="findings-h" class="error-text">${t("findings.title", { count: findings.length })}</h2>
      <ul>
        ${findings.map((finding) => {
          const { ref } = locate(finding.path ?? "");
          const where = ref ? this.describeRef(ref) : t("findings.service");
          return html`<li>
            <span>${where}: ${finding.message || finding.code}</span>
            ${ref && this.draft && getItem(this.draft, ref)
              ? html` <button class="small" @click=${() => this.showRef(ref)}>${t("action.show")}</button>`
              : nothing}
          </li>`;
        })}
      </ul>
    </section>`;
  }

  private showRef(ref: ItemRef): void {
    if (ref.contract !== undefined) this.selected = ref.contract;
    if (ref.kind === "contract") this.selected = ref.index;
    this.openItem(ref);
  }

  private describeRef(ref: ItemRef): string {
    const t = this.t;
    const draft = this.draft as ServiceData;
    const item = getItem(draft, ref) as Record<string, unknown> | undefined;
    const kind = t(`kind.${ref.kind}`);
    if (!item) return kind;
    switch (ref.kind) {
      case "contract":
        return `${kind} ${contractLabel(item as Contract)}`;
      case "tax_period":
      case "conversion_period":
      case "price_period":
      case "advance":
        return `${kind} ${t("common.from_date", { date: formatDate(item.valid_from as string, this.locale) })}`;
      case "notice":
        return `${kind} ${formatDate(item.effective as string, this.locale)}`;
      case "bonus":
        return `${kind} ${item.label as string}`;
      case "bill":
        return `${kind} ${formatDate(item.period_end as string, this.locale)}`;
    }
  }

  private rowClass(ref: ItemRef, placed: PlacedFindings, inactive = false): string {
    return [hasFindings(placed, ref) ? "has-findings" : "", inactive ? "inactive" : ""].join(" ").trim();
  }

  private rowActions(ref: ItemRef, extra: TemplateResult | typeof nothing = nothing): TemplateResult {
    const t = this.t;
    const label = this.describeRef(ref);
    return html`<td class="actions-cell">
      <div class="actions">
        <button class="small" aria-label="${t("action.edit")}: ${label}" @click=${() => this.openItem(ref)}>${t("action.edit")}</button>
        ${extra}
        <button class="small danger" aria-label="${t("action.delete")}: ${label}" @click=${() => (this.dialog = { type: "delete", ref })}>
          ${t("action.delete")}
        </button>
      </div>
    </td>`;
  }

  private renderContract(contract: Contract, index: number, placed: PlacedFindings): TemplateResult {
    const t = this.t;
    const ref: ItemRef = { kind: "contract", index };
    const loc = this.locale;
    const duration = (value: Contract["notice_period"]) =>
      value ? `${value.number} ${t(value.number === 1 ? `unit_one.${value.unit}` : `unit.${value.unit}`)}` : "–";
    const term = contract.first_term_end
      ? formatDate(contract.first_term_end, loc)
      : contract.minimum_term
        ? contract.minimum_term === 1
          ? t("contract.month_one")
          : t("contract.months", { count: contract.minimum_term })
        : "–";
    return html`<section class="card section contract-grid" aria-labelledby="contract-h">
      <div class="section-head">
        <div>
          <h2 id="contract-h">${contractLabel(contract)}</h2>
          <span class="muted">${contract.contract_key ?? t("contract.new_key")}</span>
          ${hasFindings(placed, ref) ? html` <span class="badge error">${t("findings.badge")}</span>` : nothing}
          ${contract.outcome ? html` <span class="badge">${t(`outcome.${contract.outcome}`)}</span>` : nothing}
        </div>
        <div class="actions">
          <button @click=${() => this.openItem(ref)}>${t("action.edit_contract")}</button>
          <button @click=${() => this.startFollowUp(index)}>${t("action.follow_up")}</button>
          <button class="danger" @click=${() => (this.dialog = { type: "delete", ref })}>${t("action.delete_contract")}</button>
        </div>
      </div>
      <dl class="terms">
        ${term_(t("field.start"), formatDate(contract.start, loc))}
        ${term_(t("field.end"), contract.end ? formatDate(contract.end, loc) : t("contract.open_ended"))}
        ${term_(t("field.renewal"), t(`option.renewal.${contract.renewal}`))}
        ${term_(t("contract.term"), term)}
        ${term_(t("field.notice_period"), duration(contract.notice_period))}
        ${contract.renewal === "indefinite" ? term_(t("field.renewal_notice"), duration(contract.renewal_notice)) : nothing}
        ${contract.renewal === "fixed" ? term_(t("field.renewal_months"), String(contract.renewal_months ?? "–")) : nothing}
        ${term_(
          t("contract.guarantee"),
          contract.guarantee_until
            ? `${contract.guarantee_type ? t(`option.guarantee_type.${contract.guarantee_type}`) + ", " : ""}${t("common.until_date", {
                date: formatDate(contract.guarantee_until, loc),
              })}`
            : "–",
        )}
        ${term_(t("field.special_preset"), contract.special_preset ? t(`option.special_preset.${contract.special_preset}`) : t("option.category_default"))}
        ${contract.source_ref ? term_(t("field.source_ref"), contract.source_ref) : nothing}
      </dl>
      ${this.renderPricePeriods(contract, index, placed)} ${this.renderNotices(contract, index, placed)}
      ${this.renderBonuses(contract, index, placed)} ${this.renderAdvances(contract, index, placed)}
      ${this.renderBilling(contract, index, placed)}
    </section>`;
  }

  private sectionHead(id: string, title: string, add?: () => void, addLabel?: string): TemplateResult {
    return html`<div class="section-head">
      <h3 id=${id}>${title}</h3>
      ${add ? html`<button class="small" @click=${add}>${addLabel ?? this.t("action.add")}</button>` : nothing}
    </div>`;
  }

  private renderPricePeriods(contract: Contract, c: number, placed: PlacedFindings): TemplateResult {
    const t = this.t;
    const taxPeriods = this.draft?.tax_periods ?? [];
    return html`<div class="section" role="region" aria-labelledby="pp-h">
      ${this.sectionHead("pp-h", t("section.price_periods"), () => this.openItem({ kind: "price_period", contract: c, index: -1 }, true), t("action.add_price_period"))}
      ${contract.price_periods.length === 0
        ? html`<p class="muted">${t("common.none")}</p>`
        : html`<div class="table-wrap"><table>
            <thead><tr>
              <th>${t("field.valid_from")}</th><th>${t("field.valid_to")}</th><th>${t("field.components")}</th><th><span class="visually-hidden">${t("common.actions")}</span></th>
            </tr></thead>
            <tbody>
              ${sortedIndexes(contract.price_periods, (p) => p.valid_from).map((i) => {
                const period = contract.price_periods[i];
                const ref: ItemRef = { kind: "price_period", contract: c, index: i };
                const inactive = isAfterEnd(contract, period.valid_from);
                const rate = rateOn(taxPeriods, period.valid_from);
                return html`<tr class=${this.rowClass(ref, placed, inactive)}>
                  <td>${formatDate(period.valid_from, this.locale)} ${inactive ? html`<span class="badge">${t("common.inactive")}</span>` : nothing}</td>
                  <td>${period.valid_to ? formatDate(period.valid_to, this.locale) : "–"}</td>
                  <td><ul class="components">
                    ${period.components.map((component) => {
                      const amounts = componentAmounts(component, rate);
                      const label = component.kind === "other_fixed" && component.label ? component.label : t(`option.component_kind.${component.kind}`);
                      return html`<li>${label}, ${t(`option.basis.${component.basis}`)}:
                        ${t("price.gross")} ${amounts.gross === null ? "–" : formatDecimal(amounts.gross, this.locale)} /
                        ${t("price.net")} ${amounts.net === null ? "–" : formatDecimal(displayDec(amounts.net), this.locale)}
                        ${component.taxed === false ? html`<span class="badge">${t("price.untaxed")}</span>` : nothing}</li>`;
                    })}
                  </ul></td>
                  ${this.rowActions(ref, html`<button class="small" aria-label="${t("action.copy")}: ${this.describeRef(ref)}" @click=${() => (this.dialog = { type: "copy_period", ref })}>${t("action.copy")}</button>`)}
                </tr>`;
              })}
            </tbody></table></div>`}
    </div>`;
  }

  private renderNotices(contract: Contract, c: number, placed: PlacedFindings): TemplateResult {
    const t = this.t;
    return html`<div class="section" role="region" aria-labelledby="no-h">
      ${this.sectionHead("no-h", t("section.notices"), () => this.openItem({ kind: "notice", contract: c, index: -1 }, true), t("action.add_notice"))}
      ${contract.notices.length === 0
        ? html`<p class="muted">${t("common.none")}</p>`
        : html`<div class="table-wrap"><table>
            <thead><tr><th>${t("field.received")}</th><th>${t("field.effective")}</th><th>${t("field.kind")}</th><th>${t("field.special_cancellation")}</th><th><span class="visually-hidden">${t("common.actions")}</span></th></tr></thead>
            <tbody>
              ${sortedIndexes(contract.notices, (n) => n.effective).map((i) => {
                const notice: Notice = contract.notices[i];
                const ref: ItemRef = { kind: "notice", contract: c, index: i };
                const special = notice.special_cancellation === true ? t("option.yes") : notice.special_cancellation === false ? t("option.no") : t("option.default");
                return html`<tr class=${this.rowClass(ref, placed)}>
                  <td>${formatDate(notice.received, this.locale)}</td>
                  <td>${formatDate(notice.effective, this.locale)}</td>
                  <td>${t(`option.kind.${notice.kind}`)}</td>
                  <td>${special}</td>
                  ${this.rowActions(ref)}
                </tr>`;
              })}
            </tbody></table></div>`}
    </div>`;
  }

  private renderBonuses(contract: Contract, c: number, placed: PlacedFindings): TemplateResult {
    const t = this.t;
    const currency = this.currency();
    return html`<div class="section" role="region" aria-labelledby="bo-h">
      ${this.sectionHead("bo-h", t("section.bonuses"), () => this.openItem({ kind: "bonus", contract: c, index: -1 }, true), t("action.add_bonus"))}
      ${contract.bonuses.length === 0
        ? html`<p class="muted">${t("common.none")}</p>`
        : html`<div class="table-wrap"><table>
            <thead><tr><th>${t("field.label")}</th><th class="num">${t("field.amount")}</th><th>${t("field.expected")}</th><th>${t("field.received")}</th><th><span class="visually-hidden">${t("common.actions")}</span></th></tr></thead>
            <tbody>
              ${sortedIndexes(contract.bonuses, (b) => b.expected).map((i) => {
                const bonus: Bonus = contract.bonuses[i];
                const ref: ItemRef = { kind: "bonus", contract: c, index: i };
                return html`<tr class=${this.rowClass(ref, placed)}>
                  <td>${bonus.label}</td>
                  <td class="num">${formatMoney(bonus.amount, currency, this.locale, 6)}</td>
                  <td>${formatDate(bonus.expected, this.locale)}</td>
                  <td>${bonus.received ? formatDate(bonus.received, this.locale) : html`<span class="badge warning">${t("bonus.pending")}</span>`}</td>
                  ${this.rowActions(ref)}
                </tr>`;
              })}
            </tbody></table></div>`}
    </div>`;
  }

  private renderAdvances(contract: Contract, c: number, placed: PlacedFindings): TemplateResult {
    const t = this.t;
    const currency = this.currency();
    return html`<div class="section" role="region" aria-labelledby="ad-h">
      ${this.sectionHead("ad-h", t("section.advances"), () => this.openItem({ kind: "advance", contract: c, index: -1 }, true), t("action.add_advance"))}
      ${contract.advances.length === 0
        ? html`<p class="muted">${t("common.none")}</p>`
        : html`<div class="table-wrap"><table>
            <thead><tr><th>${t("field.first_instalment")}</th><th class="num">${t("field.amount")}</th><th>${t("field.interval_months")}</th><th><span class="visually-hidden">${t("common.state")}</span></th><th><span class="visually-hidden">${t("common.actions")}</span></th></tr></thead>
            <tbody>
              ${sortedIndexes(contract.advances, (a) => a.valid_from).map((i) => {
                const advance: Advance = contract.advances[i];
                const ref: ItemRef = { kind: "advance", contract: c, index: i };
                const inactive = isAdvanceInactive(contract, advance);
                return html`<tr class=${this.rowClass(ref, placed, inactive)}>
                  <td>${formatDate(advance.valid_from, this.locale)}</td>
                  <td class="num">${formatMoney(advance.amount, currency, this.locale, 6)}</td>
                  <td>${t(`option.interval_months.${advance.interval_months ?? 1}`)}</td>
                  <td>
                    ${advance.in_arrears ? html`<span class="badge">${t("advance.in_arrears")}</span>` : nothing}
                    ${inactive ? html`<span class="badge">${t("common.inactive")}</span>` : nothing}
                  </td>
                  ${this.rowActions(ref)}
                </tr>`;
              })}
            </tbody></table></div>`}
    </div>`;
  }

  private renderBilling(contract: Contract, index: number, placed: PlacedFindings): TemplateResult {
    const t = this.t;
    const inForce = this.draft ? contractInForce(this.draft, this.today()) === index : false;
    return html`<div class="section" role="region" aria-labelledby="bi-h">
      ${this.sectionHead("bi-h", t("section.billing"))}
      <dl class="terms">
        ${term_(t("field.billing_first_end"), contract.billing_first_end ? formatDate(contract.billing_first_end, this.locale) : t("billing.from_start"))}
        ${term_(t("field.billing_months"), String(contract.billing_months ?? BILLING_MONTHS_DEFAULT))}
        ${term_(t("billing.last_day"), lastDay(contract) ? formatDate(lastDay(contract), this.locale) : t("contract.open_ended"))}
      </dl>
      <div><button class="small" @click=${() => this.openItem({ kind: "contract", index })}>${t("action.edit_billing")}</button></div>
      ${inForce && this.balance ? this.renderBalance(this.balance) : nothing}
      ${this.renderBills(contract, index, placed)}
    </div>`;
  }

  /** The expected balance of the contract in force today, its range, drift and warning (CFG-20). */
  private renderBalance(view: BalanceView): TemplateResult {
    const t = this.t;
    const loc = this.locale;
    const currency = this.currency();
    const category = this.draft?.category ?? "other";
    const direction = directionKey(balanceDirection(view.balance), category);
    return html`<div class="subsection" role="group" aria-labelledby="bal-h">
      <div class="section-head">
        <h4 id="bal-h">${t("billing.balance.title")}</h4>
        ${view.warning ? html`<span class="badge warning">${t(`billing.warning.${view.warning}`)}</span>` : nothing}
      </div>
      <dl class="terms">
        ${term_(t("billing.balance.expected"), `${formatDelta(view.balance, currency, loc)}${direction ? ` (${t(`billing.direction.${direction}`)})` : ""}`)}
        ${term_(
          t("billing.balance.range"),
          view.low !== null && view.high !== null
            ? t("billing.balance.between", { low: formatDelta(view.low, currency, loc), high: formatDelta(view.high, currency, loc) })
            : t("billing.balance.no_range"),
        )}
        ${term_(t("billing.balance.period"), `${formatDate(view.periodStart, loc)} – ${formatDate(view.periodEnd, loc)}`)}
        ${term_(t("billing.balance.advances"), formatMoney(view.advances, currency, loc))}
        ${term_(t("billing.balance.threshold"), view.threshold === null ? t("billing.balance.warning_off") : formatMoney(view.threshold, currency, loc))}
        ${term_(t("billing.balance.drift"), view.drift === null ? t("billing.balance.no_drift") : formatPercent(view.drift, loc) || "0 %")}
        ${term_(
          t("billing.balance.projection"),
          `${t(`billing.projection.${view.projection ?? "unavailable"}`)}${view.assumedPrices ? `, ${t("billing.projection.assumed_prices")}` : ""}`,
        )}
      </dl>
      <p class="muted" style="margin:0;font-size:13px">${t("billing.balance.note")}</p>
    </div>`;
  }

  /** The closed billing periods with their bill check and bill, and the unmatched bills (CFG-21). */
  private renderBills(contract: Contract, c: number, placed: PlacedFindings): TemplateResult | typeof nothing {
    const t = this.t;
    const draft = this.draft as ServiceData;
    const bills = contract.bills ?? [];
    if (!hasBillingData(contract) && bills.length === 0) return nothing;
    const rows = billingRows(draft, c, this.result?.billing_periods ?? [], this.result?.deadlines ?? []);
    const loc = this.locale;
    const currency = this.currency();
    const record = (end = "") =>
      this.openItem({ kind: "bill", contract: c, index: -1 }, true, { period_end: end, total: "" } as Bill);
    const billCells = (b: number): TemplateResult => {
      const bill = bills[b];
      const direction = directionKey(balanceDirection(bill.balance), draft.category);
      return html`<td class="num">${formatMoney(bill.total, currency, loc, 6)}</td>
        <td class="num">${bill.balance === null || bill.balance === undefined || bill.balance === ""
          ? "–"
          : html`${formatMoney(String(bill.balance).replace(/^-/, ""), currency, loc, 6)}${direction ? html`<br /><span class="muted">${t(`billing.direction.${direction}`)}</span>` : nothing}`}</td>
        ${this.billActions(c, b)}`;
    };
    return html`<div class="subsection" role="group" aria-labelledby="bills-h">
      <div class="section-head">
        <h4 id="bills-h">${t("billing.bills.title")}</h4>
        <button class="small" @click=${() => record()}>${t("billing.action.record")}</button>
      </div>
      ${rows.periods.length === 0 && rows.unmatched.length === 0
        ? html`<p class="muted" style="margin:0">${t("billing.bills.none")}</p>`
        : html`<div class="table-wrap"><table>
            <thead><tr>
              <th>${t("billing.bills.period")}</th><th>${t("billing.bills.check")}</th>
              <th class="num">${t("billing.bills.total")}</th><th class="num">${t("billing.bills.balance")}</th>
              <th><span class="visually-hidden">${t("common.actions")}</span></th>
            </tr></thead>
            <tbody>
              ${rows.periods.map((row) => {
                const ref: ItemRef | null = row.bill === null ? null : { kind: "bill", contract: c, index: row.bill };
                return html`<tr class=${ref ? this.rowClass(ref, placed) : ""}>
                  <td>${formatDate(row.start, loc)} – ${formatDate(row.end, loc)}</td>
                  <td>${row.check ? t(`deadline_state.${row.check}`) : "–"}</td>
                  ${row.bill === null
                    ? html`<td colspan="2" class="muted">${t("billing.bills.no_bill")}</td>
                        <td class="actions-cell"><div class="actions">
                          <button class="small" aria-label="${t("billing.action.record")}: ${formatDate(row.end, loc)}" @click=${() => record(row.end)}>${t("billing.action.record")}</button>
                        </div></td>`
                    : billCells(row.bill)}
                </tr>`;
              })}
              ${rows.unmatched.map((b) => html`<tr class=${this.rowClass({ kind: "bill", contract: c, index: b }, placed)}>
                <td>${t("billing.bills.ending", { date: formatDate(bills[b].period_end, loc) })} <span class="badge warning">${t("billing.bills.unmatched")}</span></td>
                <td>–</td>
                ${billCells(b)}
              </tr>`)}
            </tbody></table></div>`}
      ${rows.unmatched.length ? html`<p class="muted" style="margin:0;font-size:13px">${t("billing.bills.unmatched_hint")}</p>` : nothing}
    </div>`;
  }

  /** Edit, compare, take the new advance (CFG-22) and delete a bill. */
  private billActions(c: number, b: number): TemplateResult {
    const t = this.t;
    const draft = this.draft as ServiceData;
    const contract = draft.contracts[c];
    const bill = (contract.bills ?? [])[b];
    const ref: ItemRef = { kind: "bill", contract: c, index: b };
    const label = this.describeRef(ref);
    const take = takeAdvance(draft, c, bill);
    const compare = html`<button
      class="small"
      ?disabled=${!contract.contract_id}
      title=${contract.contract_id ? nothing : t("billing.status.contract_unsaved")}
      aria-label="${t("billing.action.compare")}: ${label}"
      @click=${() => this.compare(c, b)}
    >${t("billing.action.compare")}</button>`;
    const takeButton =
      take.state === "none"
        ? nothing
        : html`<button
              class="small"
              ?disabled=${take.state !== "ready"}
              title=${take.state === "no_contract" ? t("billing.take.no_contract") : nothing}
              aria-label="${t("billing.action.take")}: ${label}"
              @click=${() => this.takeNewAdvance(c, b)}
            >${t("billing.action.take")}</button>
            ${take.state === "taken" ? html`<span class="badge success">${t("billing.take.taken")}</span>` : nothing}
            ${take.state === "no_contract" ? html`<span class="badge">${t("billing.take.no_contract_short")}</span>` : nothing}`;
    return this.rowActions(ref, html`${compare}${takeButton}`);
  }

  /** "Take new advance" (CFG-22): the entry goes into the draft and opens in its form. */
  private takeNewAdvance(c: number, b: number): void {
    if (!this.draft) return;
    const bill = (this.draft.contracts[c].bills ?? [])[b];
    if (!bill) return;
    const take = takeAdvance(this.draft, c, bill);
    if (take.state !== "ready" || take.contract === null || !take.advance) return;
    const { data, ref } = putItem(this.draft, { kind: "advance", contract: take.contract, index: -1 }, take.advance);
    this.selected = take.contract;
    this.setDraft(data);
    this.openItem(ref);
  }

  /** The comparison of a bill on request (CFG-21), as it is in the draft. */
  private async compare(c: number, b: number): Promise<void> {
    if (!this.draft) return;
    const contract = this.draft.contracts[c];
    const bill = (contract.bills ?? [])[b];
    if (!contract.contract_id || !bill) return;
    this.dialog = { type: "compare", contract: c, index: b, result: null };
    const same = () => this.dialog?.type === "compare" && this.dialog.contract === c && this.dialog.index === b;
    try {
      const outcome = readBillComparison(await compareBill(this.hass, this.serviceId, contract.contract_id, billRequest(bill)));
      if (!same()) return;
      this.dialog = outcome.valid
        ? { type: "compare", contract: c, index: b, result: outcome }
        : { type: "compare", contract: c, index: b, result: null, findings: outcome.findings };
    } catch (error) {
      if (!same()) return;
      this.dialog = { type: "compare", contract: c, index: b, result: null, error: error ?? new Error("unknown") };
    }
  }

  private renderTaxPeriods(placed: PlacedFindings): TemplateResult {
    const t = this.t;
    const periods = this.draft?.tax_periods ?? [];
    return html`<section class="card section" aria-labelledby="tax-h">
      ${this.sectionHead("tax-h", t("section.tax_periods"), () => this.openItem({ kind: "tax_period", index: -1 }, true), t("action.add_tax_period"))}
      ${periods.length === 0
        ? html`<p class="muted">${t("common.none")}</p>`
        : html`<div class="table-wrap"><table>
            <thead><tr><th>${t("field.valid_from")}</th><th class="num">${t("field.rate")}</th><th><span class="visually-hidden">${t("common.actions")}</span></th></tr></thead>
            <tbody>
              ${sortedIndexes(periods, (p) => p.valid_from).map((i) => {
                const period: TaxPeriod = periods[i];
                const ref: ItemRef = { kind: "tax_period", index: i };
                return html`<tr class=${this.rowClass(ref, placed)}>
                  <td>${formatDate(period.valid_from, this.locale)}</td>
                  <td class="num">${formatDecimal(period.rate, this.locale)} %</td>
                  ${this.rowActions(ref)}
                </tr>`;
              })}
            </tbody></table></div>`}
    </section>`;
  }

  private renderConversionPeriods(placed: PlacedFindings): TemplateResult | typeof nothing {
    const t = this.t;
    const draft = this.draft as ServiceData;
    const periods = draft.conversion_periods ?? [];
    const gasUnit = this.result?.gas_unit ?? (draft.gas_unit as string | undefined);
    if (draft.category !== "gas" || (gasUnit !== CUBIC_METRE && periods.length === 0)) return nothing;
    return html`<section class="card section" aria-labelledby="conv-h">
      ${this.sectionHead("conv-h", t("section.conversion_periods"), () => this.openItem({ kind: "conversion_period", index: -1 }, true), t("action.add_conversion_period"))}
      ${periods.length === 0
        ? html`<p class="muted">${t("common.none")}</p>`
        : html`<div class="table-wrap"><table>
            <thead><tr><th>${t("field.valid_from")}</th><th class="num">${t("field.calorific_value")}</th><th class="num">${t("field.z_number")}</th><th><span class="visually-hidden">${t("common.actions")}</span></th></tr></thead>
            <tbody>
              ${sortedIndexes(periods, (p) => p.valid_from).map((i) => {
                const period: ConversionPeriod = periods[i];
                const ref: ItemRef = { kind: "conversion_period", index: i };
                return html`<tr class=${this.rowClass(ref, placed)}>
                  <td>${formatDate(period.valid_from, this.locale)}</td>
                  <td class="num">${formatDecimal(period.calorific_value, this.locale)}</td>
                  <td class="num">${formatDecimal(period.z_number, this.locale)}</td>
                  ${this.rowActions(ref)}
                </tr>`;
              })}
            </tbody></table></div>`}
    </section>`;
  }

  private renderDeadlines(): TemplateResult {
    const t = this.t;
    // The server sorts by date (null last), then key.
    const deadlines = this.result?.deadlines ?? [];
    return html`<section class="card section" aria-labelledby="dl-h">
      ${this.sectionHead("dl-h", t("section.deadlines"))}
      <p class="muted">${t("deadlines.read_only")}</p>
      ${this.dirty ? html`<p class="muted">${t("deadlines.saved_state")}</p>` : nothing}
      ${deadlines.length === 0
        ? html`<p class="muted">${t("common.none")}</p>`
        : html`<div class="table-wrap"><table>
            <thead><tr><th>${t("deadline.date")}</th><th>${t("deadline.kind")}</th><th>${t("deadline.contract")}</th><th>${t("deadline.remind_on")}</th><th>${t("deadline.state")}</th><th><span class="visually-hidden">${t("common.actions")}</span></th></tr></thead>
            <tbody>
              ${deadlines.map((deadline) => html`<tr class=${deadline.state && deadline.state !== "open" ? "inactive" : ""}>
                <td>${formatDate(deadline.date, this.locale)} ${deadline.overdue && deadlineState(deadline) === "open" ? html`<span class="badge error">${t("deadline.overdue")}</span>` : nothing}</td>
                <td>${t(`deadline_kind.${deadline.kind}`)}${advanceDirection(deadline)
                  ? html` <span class="badge warning">${t(`billing.warning.${advanceDirection(deadline)}`)}</span>`
                  : nothing}</td>
                <td>${deadline.contract_key ?? "–"}</td>
                <td>${deadline.remind_on ? formatDate(deadline.remind_on, this.locale) : "–"}</td>
                <td>${t(`deadline_state.${deadlineState(deadline)}`)}${deadline.decision ? html`, ${t(`outcome.${deadline.decision}`)}` : nothing}</td>
                <td class="actions-cell">${this.recordFromCheck(deadline)}</td>
              </tr>`)}
            </tbody></table></div>`}
    </section>`;
  }

  /** "Record bill" on an open `bill_check` row whose period has no bill in the draft (CFG-21). */
  private recordFromCheck(deadline: Deadline): TemplateResult | typeof nothing {
    if (deadline.kind !== "bill_check" || deadlineState(deadline) !== "open" || !this.draft) return nothing;
    const c = contractOfDeadline(this.draft, deadline);
    const end = billCheckEnd(deadline);
    if (c === null || !end || (this.draft.contracts[c].bills ?? []).some((b) => b.period_end === end)) return nothing;
    const t = this.t;
    return html`<button
      class="small"
      aria-label="${t("billing.action.record")}: ${formatDate(end, this.locale)}"
      @click=${() => {
        this.selected = c;
        this.openItem({ kind: "bill", contract: c, index: -1 }, true, { period_end: end, total: "" } as Bill);
      }}
    >${t("billing.action.record")}</button>`;
  }

  private currency(): string | undefined {
    return (this.result?.currency as string | undefined) ?? this.hass?.config?.currency;
  }

  private formContext(ref: ItemRef): FormContext {
    const draft = this.draft as ServiceData;
    const decimalSign =
      new Intl.NumberFormat(this.locale).formatToParts(1.5).find((p) => p.type === "decimal")?.value ?? ".";
    return {
      category: draft.category,
      taxPeriods: draft.tax_periods,
      periods: ref.contract !== undefined ? draft.contracts[ref.contract]?.price_periods : undefined,
      locale: this.locale,
      decimalSign,
    };
  }

  private renderDialog(placed: PlacedFindings): TemplateResult | typeof nothing {
    const dialog = this.dialog;
    const t = this.t;
    if (!dialog || !this.draft) return nothing;
    switch (dialog.type) {
      case "item": {
        const findings = findingsByField(placed.byItem.get(refKey(dialog.ref)) ?? []);
        const heading = t(dialog.isNew ? `dialog.add.${dialog.ref.kind}` : `dialog.edit.${dialog.ref.kind}`);
        if (dialog.ref.kind === "bill") return this.renderBillForm(dialog.ref, dialog.item as Bill, heading, findings);
        return html`<household-contracts-dialog
          open
          .heading=${heading}
          ?wide=${dialog.ref.kind === "contract" || dialog.ref.kind === "price_period"}
          @hc-dialog-cancel=${this.closeDialog}
        >
          <household-contracts-item-form
            .kind=${dialog.ref.kind}
            .item=${dialog.item}
            .context=${this.formContext(dialog.ref)}
            .findings=${findings}
            .t=${t}
            .submitLabel=${t("action.apply")}
            @hc-form-input=${this.onFormInput}
            @hc-form-submit=${this.onFormSubmit}
            @hc-form-cancel=${this.closeDialog}
          ></household-contracts-item-form>
          <p class="muted" style="margin:8px 0 0;font-size:12px">${t("dialog.draft_hint")}</p>
        </household-contracts-dialog>`;
      }
      case "delete": {
        const deps = dependents(this.draft, dialog.ref);
        const lines = Object.entries(deps)
          .filter(([, count]) => (count ?? 0) > 0)
          .map(([name, count]) => t(`delete.with.${name}`, { count: count ?? 0 }));
        return html`<household-contracts-dialog open .heading=${t("delete.title")} @hc-dialog-cancel=${this.closeDialog}>
          <p>${t("delete.question", { item: this.describeRef(dialog.ref) })}</p>
          ${lines.length ? html`<p>${t("delete.with_it")}</p><ul>${lines.map((line) => html`<li>${line}</li>`)}</ul>` : nothing}
          <p class="muted">${t("dialog.draft_hint")}</p>
          <div class="buttons">
            <button @click=${this.closeDialog}>${t("action.cancel")}</button>
            <button class="primary" @click=${() => this.confirmDelete(dialog.ref)}>${t("action.delete")}</button>
          </div>
        </household-contracts-dialog>`;
      }
      case "follow_up":
        return this.renderDateDialog(
          t("follow_up.title"),
          t("follow_up.question", { contract: contractLabel(this.draft.contracts[dialog.contract]) }),
          t("follow_up.end"),
          this.draft.contracts[dialog.contract].start,
          (value) => {
            this.dialog = null;
            this.followUp(dialog.contract, value);
          },
        );
      case "copy_period": {
        const period = getItem<PricePeriod>(this.draft, dialog.ref);
        return this.renderDateDialog(
          t("copy.title"),
          t("copy.question", { date: formatDate(period?.valid_from, this.locale) }),
          t("field.valid_from"),
          period?.valid_from ?? "",
          (value) => {
            this.dialog = null;
            this.copyPeriod(dialog.ref, value);
          },
        );
      }
      case "offer_end":
        return this.renderDateDialog(
          t("offer.end.title"),
          t("offer.end.question", { contract: contractLabel(this.draft.contracts[dialog.contract]) }),
          t("follow_up.end"),
          this.draft.contracts[dialog.contract].start,
          (value) => {
            this.dialog = null;
            this.takeOffer(dialog.take, value);
          },
          defaultEnd(dialog.take.start),
        );
      case "compare":
        return this.renderCompare(dialog);
      case "preview":
        return this.renderPreview(dialog.result, dialog.error);
      case "discard":
        return html`<household-contracts-dialog open .heading=${t("discard.title")} @hc-dialog-cancel=${this.closeDialog}>
          <p>${t("discard.question")}</p>
          <div class="buttons">
            <button @click=${this.closeDialog}>${t("action.keep_editing")}</button>
            <button class="primary" @click=${this.discard}>${t("action.discard")}</button>
          </div>
        </household-contracts-dialog>`;
      case "reload":
        return html`<household-contracts-dialog open .heading=${t("reload.title")} @hc-dialog-cancel=${this.closeDialog}>
          <p>${t("reload.question")}</p>
          <div class="buttons">
            <button @click=${this.closeDialog}>${t("action.cancel")}</button>
            <button class="primary" @click=${() => this.load()}>${t("action.reload")}</button>
          </div>
        </household-contracts-dialog>`;
    }
  }

  private renderBillForm(ref: ItemRef, item: Bill, heading: string, findings: Map<string | null, Finding[]>): TemplateResult {
    const t = this.t;
    const draft = this.draft as ServiceData;
    const result = this.result as ServiceResult;
    const contract = draft.contracts[ref.contract ?? -1];
    return html`<household-contracts-dialog open wide .heading=${heading} @hc-dialog-cancel=${this.closeDialog}>
      <household-contracts-bill-form
        .hass=${this.hass}
        .serviceId=${this.serviceId}
        .contractId=${contract?.contract_id ?? null}
        .item=${item}
        .context=${{ category: draft.category, gasUnit: result.gas_unit ?? null }}
        .findings=${findings}
        .t=${t}
        .locale=${this.locale}
        .decimalSign=${this.formContext(ref).decimalSign}
        .currency=${this.currency()}
        .unit=${serviceUnit(draft.category, result.gas_unit)}
        .today=${this.today()}
        .submitLabel=${t("action.apply")}
        @hc-form-input=${this.onFormInput}
        @hc-form-submit=${this.onFormSubmit}
        @hc-form-cancel=${this.closeDialog}
      ></household-contracts-bill-form>
      <p class="muted" style="margin:8px 0 0;font-size:12px">${t("dialog.draft_hint")}</p>
    </household-contracts-dialog>`;
  }

  private renderCompare(dialog: Extract<DialogState, { type: "compare" }>): TemplateResult {
    const t = this.t;
    const draft = this.draft as ServiceData;
    const ref: ItemRef = { kind: "bill", contract: dialog.contract, index: dialog.index };
    const body = (): TemplateResult => {
      if (dialog.error) return html`<p class="error-text" role="alert">${describeError(dialog.error, t, errorTexts("billing.error", BILL_ERRORS))}</p>`;
      if (dialog.findings) {
        return html`<p class="error-text" role="alert">${t("billing.compare.invalid")}</p>
          <ul>${dialog.findings.map((f) => html`<li>${f.message || f.code}</li>`)}</ul>`;
      }
      if (!dialog.result) return html`<p class="muted" role="status">${t("billing.status.comparing")}</p>`;
      return html`<household-contracts-bill-comparison
        .view=${dialog.result}
        .category=${draft.category}
        .t=${t}
        .locale=${this.locale}
        .currency=${this.currency()}
      ></household-contracts-bill-comparison>`;
    };
    return html`<household-contracts-dialog open wide .heading=${t("billing.compare.heading", { bill: this.describeRef(ref) })} @hc-dialog-cancel=${this.closeDialog}>
      ${body()}
      <div class="buttons">
        <button class="primary" @click=${this.closeDialog}>${t("billing.action.close")}</button>
      </div>
    </household-contracts-dialog>`;
  }

  private renderDateDialog(
    heading: string,
    question: string,
    label: string,
    min: string,
    done: (value: string) => void,
    value = "",
  ): TemplateResult {
    const t = this.t;
    const submit = (event: Event) => {
      event.preventDefault();
      const input = (event.target as HTMLFormElement).querySelector("input") as HTMLInputElement;
      if (!input.value) {
        input.setAttribute("aria-invalid", "true");
        input.focus();
        return;
      }
      done(input.value);
    };
    return html`<household-contracts-dialog open .heading=${heading} @hc-dialog-cancel=${this.closeDialog}>
      <form @submit=${submit} novalidate>
        <p>${question}</p>
        <div class="field">
          <label for="date-input">${label} *</label>
          <input id="date-input" type="date" required aria-required="true" min=${min || DATE_MIN} max=${DATE_MAX} .value=${value} />
        </div>
        <div class="buttons">
          <button type="button" @click=${this.closeDialog}>${t("action.cancel")}</button>
          <button type="submit" class="primary">${t("action.continue")}</button>
        </div>
      </form>
    </household-contracts-dialog>`;
  }

  private renderPreview(result: ValidateResult | null, error?: unknown): TemplateResult {
    const t = this.t;
    const loc = this.locale;
    const body = (): TemplateResult => {
      if (error) return html`<p class="error-text" role="alert">${describeError(error, t)}</p>`;
      if (!result) return html`<p class="muted" role="status">${t("status.checking")}</p>`;
      const findings: Finding[] = result.findings ?? [];
      const changes = result.changes ?? [];
      const deadlines = result.deadlines ?? {};
      const gaps = result.gaps ?? [];
      const deadlineList = (title: string, list: Deadline[] | undefined) =>
        list && list.length
          ? html`<h3>${title}</h3><ul>${list.map((d) => html`<li>${formatDate(d.date, loc)}: ${d.title ?? t(`deadline_kind.${d.kind}`)}</li>`)}</ul>`
          : nothing;
      return html`
        ${findings.length
          ? html`<p class="error-text" role="alert">${t("preview.invalid", { count: findings.length })}</p>
              <ul>${findings.map((f) => html`<li>${f.message || f.code}</li>`)}</ul>`
          : nothing}
        <h3>${t("preview.changes")}</h3>
        ${changes.length
          ? html`<ul>${changes.map(
              (change) => html`<li>${t(`change.${change.change}`)}: ${t(`kind.${change.type}`)}
                ${change.type === "contract" ? change.id : change.contract_key ? `(${change.contract_key})` : change.type === "tax_period" || change.type === "conversion_period" ? formatDate(change.id, loc) : ""}</li>`,
            )}</ul>`
          : html`<p class="muted">${t("preview.no_changes")}</p>`}
        ${deadlineList(t("preview.deadlines_added"), deadlines.added)}
        ${deadlineList(t("preview.deadlines_changed"), deadlines.changed)}
        ${deadlineList(t("preview.deadlines_removed"), deadlines.removed)}
        ${gaps.length
          ? html`<h3>${t("preview.gaps")}</h3><ul>${gaps.map(
              (gap) => html`<li>${t(`gap.${gap.kind}`)}: ${formatDate(gap.first, loc)} – ${gap.last ? formatDate(gap.last, loc) : t("contract.open_ended")}</li>`,
            )}</ul>`
          : nothing}
      `;
    };
    const valid = Boolean(result?.valid) && !error;
    return html`<household-contracts-dialog open wide .heading=${t("preview.title")} @hc-dialog-cancel=${this.closeDialog}>
      <div class="preview">${body()}</div>
      <div class="buttons">
        <button @click=${this.closeDialog} ?disabled=${this.saving}>${t("action.back")}</button>
        <button class="primary" ?disabled=${!valid || this.saving || this.stale} @click=${this.save}>
          ${this.saving ? t("status.saving") : t("action.confirm_save")}
        </button>
      </div>
    </household-contracts-dialog>`;
  }
}

function contractLabel(contract: Contract): string {
  return contract.tariff ? `${contract.supplier} ${contract.tariff}` : contract.supplier || "–";
}

function draft_category(draft: ServiceData | null): string {
  return draft?.category ?? "other";
}

/** The direction of an `advance_check` (DLN-11): `shortfall` or `surplus`, else null. */
function advanceDirection(deadline: Deadline): string | null {
  const direction = deadline.balance_direction;
  return deadline.kind === "advance_check" && (direction === "shortfall" || direction === "surplus") ? direction : null;
}

function deadlineState(deadline: Deadline): string {
  if (deadline.state) return deadline.state;
  if (deadline.completed) return "completed";
  return "open";
}

function term_(label: string, value: string): TemplateResult {
  return html`<div><dt>${label}</dt><dd>${value}</dd></div>`;
}

function sortedIndexes<T>(items: T[], key: (item: T) => string | null | undefined): number[] {
  return items
    .map((item, index) => ({ key: key(item) ?? "", index }))
    .sort((a, b) => (a.key < b.key ? -1 : a.key > b.key ? 1 : a.index - b.index))
    .map((entry) => entry.index);
}

define("household-contracts-service", HcService);
