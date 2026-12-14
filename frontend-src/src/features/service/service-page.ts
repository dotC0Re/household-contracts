/**
 * `household-contracts-service`, the page of one service: it wires the
 * `DraftController`, the timeline, the sections and the dialogs. It keeps
 * what is shown (view, selected contract, open dialog, message); loading,
 * validating and saving the draft are the controller's.
 *
 * Spec: CFG-10, CFG-12, U-01.
 */

import { css, html, LitElement, nothing, type PropertyValues, type TemplateResult } from "lit";

import type { Translate } from "../../core/i18n.ts";
import { define } from "../../core/define.ts";
import { describeError, type Ws } from "../../core/api.ts";
import type { BalanceView } from "../../core/balance.ts";
import { defaultContract, currentIndex } from "../../draft/contract-rules.ts";
import {
  applyCopyPeriod,
  applyFollowUp,
  COLLECTION,
  dependents,
  followUpNeedsEnd,
  getItem,
  type Item,
  type ItemRef,
  putItem,
  refKey,
  removeItem,
} from "../../draft/draft.ts";
import { emptyItem } from "../../forms/field-specs.ts";
import { applyOffer, canCompare, defaultEnd, offerNeedsEnd, serviceUnit } from "../offer/offer.ts";
import type { OfferTake } from "../offer/offer-view.ts";
import { decimalSign, formatDate } from "../../core/format.ts";
import type { FormContext } from "../../forms/item-form.ts";
import type { GroupId } from "../../forms/group-summary.ts";
import { findingsByField, locate, type PlacedFindings, placeFindings } from "../../draft/findings.ts";
import { baseStyles } from "../../ui/styles/base.ts";
import { layoutStyles } from "../../ui/styles/layout.ts";
import { tableStyles } from "../../ui/styles/table.ts";
import { NarrowController } from "../../ui/viewport.ts";
import { buildTimeline } from "./timeline.ts";
import type {
  Advance,
  Bill,
  Bonus,
  Contract,
  ConversionPeriod,
  Notice,
  PricePeriod,
  ServiceData,
  ServiceResult,
  TaxPeriod,
  ValidateResult,
} from "../../core/types.ts";
import "../billing/bill-form.ts";
import { localPath } from "../../core/read.ts";
import { DraftController } from "../../draft/draft-controller.ts";
import { confirmDialog } from "../../ui/dialog.ts";
import {
  canCompareBill,
  compareOnRequest,
  renderBillFormDialog,
  renderCompareDialog,
  takeNewAdvance,
} from "../billing/bill-dialogs.ts";
import { renderContract } from "./contract-section.ts";
import { renderSavePreview } from "./save-preview.ts";
import { contractName, type DialogState, type SectionContext } from "./section-context.ts";
import { renderConversionPeriods, renderDeadlines, renderTaxPeriods } from "./service-sections.ts";
import "../../forms/item-form.ts";
import "../offer/offer-view.ts";
import "./date-dialog.ts";
import "./timeline-view.ts";

const EMPTY_PLACED: PlacedFindings = { byItem: new Map(), general: [] };

/** A service that does not exist has the page's own text. */
const LOAD_ERRORS = { codes: { not_found: "service.not_found", unknown_service: "service.not_found" } };

export class HcService extends LitElement {
  static override properties = {
    ws: { attribute: false },
    currency: { attribute: false },
    serviceId: { attribute: false },
    t: { attribute: false },
    locale: { attribute: false },
    narrow: { attribute: false },
    selected: { state: true },
    dialog: { state: true },
    message: { state: true },
    view: { state: true },
    formDirty: { state: true },
  };

  declare ws: Ws;
  /** Home Assistant's currency, used where an answer brings none. */
  declare currency: string | undefined;
  declare serviceId: string;
  declare t: Translate;
  declare locale: string;
  declare narrow: boolean;
  declare selected: number | null;
  declare dialog: DialogState | null;
  declare message: string | null;
  /** The sections of the service, or the offer comparison in their place (CFG-17). */
  declare view: "sections" | "offer";
  /** The open form's input differs from what it was opened with (CFG-32). */
  declare formDirty: boolean;

  /** The loaded service, its draft, validation and saving (U-01). */
  private readonly data = new DraftController(this);
  /** The viewport is narrower than PAR-27: lists are cards (CFG-30). */
  private readonly viewport = new NarrowController(this);
  /** The unsaved state of the last `hc-dirty` event. */
  private reported: boolean | null = null;

  constructor() {
    super();
    this.t = (key) => key;
    this.locale = "en";
    this.narrow = false;
    this.selected = null;
    this.dialog = null;
    this.message = null;
    this.view = "sections";
    this.formDirty = false;
  }

  static override styles = [
    baseStyles,
    tableStyles,
    layoutStyles,
    css`
      :host {
        display: block;
      }
      :host([narrow]) .page {
        padding: 8px;
      }
      .title {
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .title h1 {
        font-size: 22px;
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
      .draft-bar {
        position: sticky;
        bottom: 0;
        z-index: 2;
        display: flex;
        flex-wrap: wrap;
        gap: 8px 12px;
        align-items: center;
        justify-content: space-between;
        margin: 0 -16px -16px;
        padding: 8px 16px calc(8px + env(safe-area-inset-bottom, 0px));
        border-top: 1px solid var(--divider-color);
        background: var(--card-background-color);
      }
      :host([narrow]) .draft-bar {
        margin: 0 -8px -8px;
        padding-inline: 8px;
      }
      .draft-bar .actions {
        margin-inline-start: auto;
      }
    `,
  ];

  // The controller's state, read by the render code.
  private get result(): ServiceResult | null {
    return this.data.result;
  }
  private get draft(): ServiceData | null {
    return this.data.draft;
  }
  private get validation(): ValidateResult | null {
    return this.data.validation;
  }
  private get balance(): BalanceView | null {
    return this.data.balance;
  }

  private today(): string {
    return this.data.today();
  }

  /** Whether the draft has unsaved changes. */
  get dirty(): boolean {
    return this.data.dirty;
  }

  /** Whether anything would be lost by leaving: a changed draft or a changed open form (CFG-12, CFG-32). */
  get unsaved(): boolean {
    return this.data.dirty || this.formDirty;
  }

  protected override willUpdate(changed: PropertyValues): void {
    if (changed.has("serviceId") && this.serviceId && this.serviceId !== this.data.loadedId) {
      this.reset();
      void this.load();
    }
    if (changed.has("narrow")) this.toggleAttribute("narrow", this.narrow);
  }

  protected override updated(): void {
    const unsaved = this.unsaved;
    if (unsaved !== this.reported) {
      this.reported = unsaved;
      this.dispatchEvent(new CustomEvent("hc-dirty", { detail: { dirty: unsaved }, bubbles: true, composed: true }));
    }
  }

  /**
   * Forget the shown service before another one loads (U-20): the panel
   * reuses this element when the route goes to another service, and its
   * selection, dialog, revision and draft belong to the old one.
   */
  private reset(): void {
    this.data.reset();
    this.view = "sections";
    this.selected = null;
    this.dialog = null;
    this.formDirty = false;
    this.message = null;
  }

  /** Load the service and start a new draft; drops the old draft. */
  async load(): Promise<void> {
    this.message = null;
    if (!(await this.data.load()) || !this.draft) return;
    this.dialog = null;
    if (this.selected === null || !this.draft.contracts[this.selected]) {
      this.selected = defaultContract(this.draft, this.today());
    }
  }

  // --- Draft changes ---------------------------------------------------------------

  private setDraft(draft: ServiceData): void {
    this.message = null;
    this.data.setDraft(draft);
  }

  private placed(): PlacedFindings {
    return this.validation ? placeFindings(this.validation.findings ?? []) : EMPTY_PLACED;
  }

  private openItem(ref: ItemRef, isNew = false, item?: Item, groups: GroupId[] = []): void {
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
      // The index after the last is where `putItem` appends the entry, so the
      // validation while typing places its findings on this dialog's entry.
      target = { ...ref, index: list.length };
    }
    if (!value) return;
    this.dialog = { type: "item", ref: target, item: value, isNew, groups };
  }

  private onFormInput(event: CustomEvent<{ item: Item; problems: unknown[] }>): void {
    const dialog = this.dialog;
    if (!this.draft || dialog?.type !== "item") return;
    if (event.detail.problems.length > 0) return;
    // Validate the draft with this entry while typing (CFG-12, PAR-15).
    this.data.check(putItem(this.draft, dialog.ref, event.detail.item).data);
  }

  private onFormSubmit(event: CustomEvent<{ item: Item }>): void {
    const dialog = this.dialog;
    if (!this.draft || dialog?.type !== "item") return;
    const { data, ref } = putItem(this.draft, dialog.ref, event.detail.item);
    this.dialog = null;
    this.formDirty = false;
    if (ref.kind === "contract") this.selected = ref.index;
    this.setDraft(data);
  }

  private onFormDirty(event: CustomEvent<{ dirty: boolean }>): void {
    this.formDirty = event.detail.dirty;
  }

  private closeDialog(): void {
    this.dialog = null;
    this.formDirty = false;
    this.data.dropCandidate();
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
    this.dialog = { type: "preview", result: null };
    const outcome = await this.data.preview();
    // A newer preview, or a closed dialog, keeps what it shows (U-22).
    if (outcome && this.dialog?.type === "preview") this.dialog = { type: "preview", ...outcome };
  }

  private async save(): Promise<void> {
    const outcome = await this.data.save();
    switch (outcome.kind) {
      case "invalid":
        this.dialog = { type: "preview", result: outcome.result };
        return;
      case "saved":
        this.dialog = null;
        // Reload: the saved data has the IDs and keys the server gave.
        await this.load();
        if (outcome.stale) this.data.markStale();
        this.message = this.t("service.saved");
        return;
      case "stale":
        this.dialog = null;
        return;
      case "failed":
        this.dialog = { type: "preview", result: null, error: outcome.error };
        return;
    }
  }

  private discard(): void {
    this.dialog = null;
    this.data.discard();
  }

  // --- Rendering -------------------------------------------------------------------

  protected override render() {
    const t = this.t;
    if (this.data.loadError) {
      return html`<div class="page"><div class="banner error" role="alert">${describeError(this.data.loadError, t, LOAD_ERRORS)}</div></div>`;
    }
    if (!this.result || !this.draft) {
      return html`<div class="page"><p class="muted" role="status">${t("common.loading")}</p></div>`;
    }
    const placed = this.placed();
    const draft = this.draft;
    const result = this.result;
    const contract = this.selected !== null ? draft.contracts[this.selected] : undefined;
    const ctx = this.sectionContext(draft);
    if (this.view === "offer") {
      return html`<div class="page" @hc-form-dirty=${this.onFormDirty}>
        ${this.renderHead(result)} ${this.renderBanners()}
        <household-contracts-offer
          .ws=${this.ws}
          .serviceId=${this.serviceId}
          .category=${draft.category}
          .unit=${serviceUnit(draft.category, result.gas_unit)}
          .meter=${Boolean(result.meter)}
          .taxPeriods=${draft.tax_periods}
          .today=${result.today}
          .currency=${this.shownCurrency()}
          .t=${t}
          .locale=${this.locale}
          @hc-offer-back=${() => (this.view = "sections")}
          @hc-offer-take=${this.onOfferTake}
        ></household-contracts-offer>
        ${this.renderDialog(placed, ctx)} ${this.renderDraftBar()}
      </div>`;
    }
    return html`<div class="page" @hc-form-dirty=${this.onFormDirty}>
      ${this.renderHead(result)} ${this.renderBanners()} ${this.renderFindings()}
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
      ${contract && this.selected !== null ? renderContract(ctx, contract, this.selected, placed) : nothing}
      ${renderTaxPeriods(ctx, placed)} ${renderConversionPeriods(ctx, placed)} ${renderDeadlines(ctx)}
      ${this.renderDialog(placed, ctx)} ${this.renderDraftBar()}
    </div>`;
  }

  /** Name, category, the link to the integration page and the offer comparison (CFG-31). */
  private renderHead(result: ServiceResult): TemplateResult {
    const t = this.t;
    const link = localPath(result.link?.url);
    const name = result.name ?? this.serviceId;
    return html`<div class="head">
      <div class="title">
        <h1>${name}</h1>
        <div class="actions">
          <span class="badge">${t(`category.${result.category ?? draftCategory(this.draft)}`)}</span>
          ${link ? html`<a href=${link}>${t("service.manage_link")}</a>` : nothing}
        </div>
      </div>
      <div class="actions">
        <span class="status muted" role="status" aria-live="polite">${this.dirty || this.data.saving ? "" : (this.message ?? "")}</span>
        ${this.view === "sections" && canCompare(result.category ?? this.draft?.category)
          ? html`<button @click=${() => (this.view = "offer")}>${t("offer.action.open")}</button>`
          : nothing}
      </div>
    </div>`;
  }

  /** The draft's state as the bar shows it: unsaved, checking, n findings or ready (CFG-31). */
  private draftState(): TemplateResult | string {
    const t = this.t;
    const findings = this.validation?.findings?.length ?? 0;
    if (this.data.saving) return t("status.saving");
    if (this.data.validating) return t("status.checking");
    if (findings > 0) return html`<span class="error-text">${t("status.findings", { count: findings })}</span>`;
    if (this.validation && !this.data.validateError) return t("status.ready");
    return t("status.unsaved");
  }

  /**
   * The bar at the bottom of the page while the draft differs from the stored
   * service: its state, Discard and Save. It is the page's last child and
   * sticks to the bottom of the view, so at the end of the page it sits below
   * the last section instead of covering it (CFG-31, F-83).
   */
  private renderDraftBar(): TemplateResult | typeof nothing {
    if (!this.dirty && !this.data.saving) return nothing;
    const t = this.t;
    return html`<div class="draft-bar" role="region" aria-label=${t("draft_bar.label")}>
      <span class="draft-state" role="status" aria-live="polite">${this.draftState()}</span>
      <div class="actions">
        <button ?disabled=${this.data.saving} @click=${() => (this.dialog = { type: "discard" })}>${t("action.discard")}</button>
        <button class="primary" ?disabled=${this.data.saving || this.data.stale} @click=${this.preview}>${t("action.save")}</button>
      </div>
    </div>`;
  }

  private renderBanners(): TemplateResult | typeof nothing {
    const t = this.t;
    const parts: TemplateResult[] = [];
    if (this.data.stale) {
      parts.push(html`<div class="banner" role="alert">
        <span>${this.dirty ? t("stale.with_draft") : t("stale.without_draft")}</span>
        <button class="primary" @click=${() => (this.dirty ? (this.dialog = { type: "reload" }) : this.load())}>${t("action.reload")}</button>
      </div>`);
    }
    if (this.data.validateError) {
      parts.push(html`<div class="banner error" role="alert">${t("status.validate_failed")}: ${describeError(this.data.validateError, t)}</div>`);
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
    const kind = t(`kind.${ref.kind}`);
    const item = this.draft ? getItem(this.draft, ref) : undefined;
    if (!item) return kind;
    // `ref.kind` says which entry type `item` is.
    switch (ref.kind) {
      case "contract":
        return `${kind} ${contractName(item as Contract)}`;
      case "tax_period":
      case "conversion_period":
      case "price_period":
      case "advance":
        return `${kind} ${t("common.from_date", { date: formatDate((item as TaxPeriod | ConversionPeriod | PricePeriod | Advance).valid_from, this.locale) })}`;
      case "notice":
        return `${kind} ${formatDate((item as Notice).effective, this.locale)}`;
      case "bonus":
        return `${kind} ${(item as Bonus).label}`;
      case "bill":
        return `${kind} ${formatDate((item as Bill).period_end, this.locale)}`;
    }
  }

  /** The sections' view of the page, built once per render. */
  private sectionContext(draft: ServiceData): SectionContext {
    return {
      t: this.t,
      locale: this.locale,
      today: this.today(),
      currency: this.shownCurrency(),
      draft,
      result: this.result,
      balance: this.balance,
      dirty: this.dirty,
      narrow: this.viewport.narrow,
      open: (ref, isNew, item, groups) => this.openItem(ref, isNew, item, groups),
      ask: (dialog) => (this.dialog = dialog),
      select: (contract) => (this.selected = contract),
      describe: (ref) => this.describeRef(ref),
      followUp: (contract) => this.startFollowUp(contract),
      compare: (contract, bill) => void this.compare(contract, bill),
      takeAdvance: (contract, bill) => this.takeNewAdvance(contract, bill),
    };
  }

  /** "Take new advance" (CFG-22): the entry goes into the draft and opens in its form. */
  private takeNewAdvance(c: number, b: number): void {
    const taken = this.draft ? takeNewAdvance(this.draft, c, b) : null;
    if (!taken) return;
    this.selected = taken.contract;
    this.setDraft(taken.data);
    this.openItem(taken.ref);
  }

  /** The comparison of a bill on request (CFG-21), as it is in the draft. */
  private async compare(c: number, b: number): Promise<void> {
    if (!this.draft || !canCompareBill(this.draft, c, b)) return;
    this.dialog = { type: "compare", contract: c, index: b, result: null };
    const state = await compareOnRequest(this.ws, this.serviceId, this.draft, c, b);
    // A closed dialog, or another bill's comparison, keeps what it shows.
    if (this.dialog?.type === "compare" && this.dialog.contract === c && this.dialog.index === b) {
      this.dialog = { type: "compare", contract: c, index: b, ...state };
    }
  }

  private shownCurrency(): string | undefined {
    return this.result?.currency ?? this.currency;
  }

  private formContext(draft: ServiceData, ref: ItemRef): FormContext {
    const sign = decimalSign(this.locale);
    return {
      category: draft.category,
      taxPeriods: draft.tax_periods,
      periods: ref.contract !== undefined ? draft.contracts[ref.contract]?.price_periods : undefined,
      locale: this.locale,
      decimalSign: sign,
      currency: this.shownCurrency(),
    };
  }

  private renderDialog(placed: PlacedFindings, ctx: SectionContext): TemplateResult | typeof nothing {
    const dialog = this.dialog;
    const t = this.t;
    if (!dialog || !this.draft) return nothing;
    switch (dialog.type) {
      case "item": {
        const findings = findingsByField(placed.byItem.get(refKey(dialog.ref)) ?? []);
        const heading = t(dialog.isNew ? `dialog.add.${dialog.ref.kind}` : `dialog.edit.${dialog.ref.kind}`);
        if (dialog.ref.kind === "bill") {
          return renderBillFormDialog(ctx, {
            ws: this.ws,
            serviceId: this.serviceId,
            gasUnit: this.result?.gas_unit ?? null,
            decimalSign: this.formContext(this.draft, dialog.ref).decimalSign,
            ref: dialog.ref,
            item: dialog.item as Bill,
            heading,
            findings,
            onInput: (event) => this.onFormInput(event),
            onSubmit: (event) => this.onFormSubmit(event),
            onClose: () => this.closeDialog(),
          });
        }
        return html`<household-contracts-item-form
          .kind=${dialog.ref.kind}
          .item=${dialog.item}
          .context=${this.formContext(this.draft, dialog.ref)}
          .findings=${findings}
          .t=${t}
          .heading=${heading}
          .openGroups=${dialog.groups ?? []}
          .wide=${dialog.ref.kind === "contract" || dialog.ref.kind === "price_period"}
          .submitLabel=${t("action.apply")}
          @hc-form-input=${this.onFormInput}
          @hc-form-submit=${this.onFormSubmit}
          @hc-form-cancel=${this.closeDialog}
        ></household-contracts-item-form>`;
      }
      case "delete": {
        const deps = dependents(this.draft, dialog.ref);
        const lines = Object.entries(deps)
          .filter(([, count]) => (count ?? 0) > 0)
          .map(([name, count]) => t(`delete.with.${name}`, { count: count ?? 0 }));
        return confirmDialog({
          heading: t("delete.title"),
          body: html`<p>${t("delete.question", { item: this.describeRef(dialog.ref) })}</p>
            ${lines.length ? html`<p>${t("delete.with_it")}</p><ul>${lines.map((line) => html`<li>${line}</li>`)}</ul>` : nothing}
            <p class="muted">${t("dialog.draft_hint")}</p>`,
          cancel: t("action.cancel"),
          confirm: t("action.delete"),
          danger: true,
          t,
          onCancel: () => this.closeDialog(),
          onConfirm: () => this.confirmDelete(dialog.ref),
        });
      }
      case "follow_up":
        return this.renderDateDialog(
          t("follow_up.title"),
          t("follow_up.question", { contract: contractName(this.draft.contracts[dialog.contract]) }),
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
          t("offer.end.question", { contract: contractName(this.draft.contracts[dialog.contract]) }),
          t("follow_up.end"),
          this.draft.contracts[dialog.contract].start,
          (value) => {
            this.dialog = null;
            this.takeOffer(dialog.take, value);
          },
          defaultEnd(dialog.take.start),
        );
      case "compare":
        return renderCompareDialog(ctx, dialog.contract, dialog.index, dialog, () => this.closeDialog());
      case "preview":
        return this.renderPreview(dialog.result, dialog.error);
      case "discard":
        return confirmDialog({
          heading: t("discard.title"),
          body: html`<p>${t("discard.question")}</p>`,
          cancel: t("action.keep_editing"),
          confirm: t("action.discard"),
          danger: true,
          t,
          onCancel: () => this.closeDialog(),
          onConfirm: () => this.discard(),
        });
      case "reload":
        return confirmDialog({
          heading: t("reload.title"),
          body: html`<p>${t("reload.question")}</p>`,
          cancel: t("action.cancel"),
          confirm: t("action.reload"),
          t,
          onCancel: () => this.closeDialog(),
          onConfirm: () => void this.load(),
        });
    }
  }

  private renderDateDialog(
    heading: string,
    question: string,
    label: string,
    min: string,
    done: (value: string) => void,
    value = "",
  ): TemplateResult {
    return html`<household-contracts-date-dialog
      .heading=${heading}
      .question=${question}
      .label=${label}
      .min=${min}
      .value=${value}
      .t=${this.t}
      @hc-date-submit=${(e: CustomEvent<{ value: string }>) => {
        this.formDirty = false;
        done(e.detail.value);
      }}
      @hc-form-cancel=${this.closeDialog}
    ></household-contracts-date-dialog>`;
  }

  private renderPreview(result: ValidateResult | null, error?: unknown): TemplateResult {
    const t = this.t;
    const valid = Boolean(result?.valid) && !error;
    return html`<household-contracts-dialog open wide .heading=${t("preview.title")} .t=${t} @hc-dialog-cancel=${this.closeDialog}>
      <div class="preview">${renderSavePreview(result, error, t, this.locale)}</div>
      <button slot="footer" @click=${this.closeDialog} ?disabled=${this.data.saving}>${t("action.back")}</button>
      <button slot="footer" class="primary" ?disabled=${!valid || this.data.saving || this.data.stale} @click=${this.save}>
        ${this.data.saving ? t("status.saving") : t("action.confirm_save")}
      </button>
    </household-contracts-dialog>`;
  }
}

function draftCategory(draft: ServiceData | null): string {
  return draft?.category ?? "other";
}

define("household-contracts-service", HcService);
