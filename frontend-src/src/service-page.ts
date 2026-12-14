/**
 * `household-contracts-service`: the page of one service (CFG-10) with its draft (CFG-12):
 * timeline, sections, item forms, findings, save preview and stale handling.
 */

import { css, html, LitElement, nothing, type PropertyValues, type TemplateResult } from "lit";

import type { Translate } from "./core/i18n.ts";
import { define } from "./define.ts";
import { compareBill, describeError, type Hass } from "./api.ts";
import { billRequest, BILL_ERROR_TEXTS, readBillComparison, takeAdvance } from "./bill.ts";
import type { BalanceView } from "./core/balance.ts";
import { DATE_MAX, DATE_MIN } from "./core/domain.ts";
import {
  applyCopyPeriod,
  applyFollowUp,
  COLLECTION,
  defaultContract,
  dependents,
  followUpNeedsEnd,
  getItem,
  type Item,
  type ItemRef,
  putItem,
  refKey,
  removeItem,
} from "./draft.ts";
import { emptyItem } from "./forms.ts";
import { applyOffer, canCompare, currentIndex, defaultEnd, offerNeedsEnd, serviceUnit } from "./offer.ts";
import type { OfferTake } from "./offer-view.ts";
import { decimalSign, formatDate } from "./format.ts";
import type { FormContext } from "./item-form.ts";
import { findingsByField, locate, type PlacedFindings, placeFindings } from "./paths.ts";
import { baseStyles } from "./styles.ts";
import { buildTimeline } from "./timeline.ts";
import type {
  Bill,
  Contract,
  Deadline,
  Finding,
  PricePeriod,
  ServiceData,
  ServiceResult,
  ValidateResult,
} from "./types.ts";
import "./bill-view.ts";
import { DraftController } from "./draft/draft-controller.ts";
import { confirmDialog } from "./ui/dialog.ts";
import { renderContract } from "./features/service/contract-section.ts";
import { contractName, type DialogState, type SectionContext } from "./features/service/section-context.ts";
import { renderConversionPeriods, renderDeadlines, renderTaxPeriods } from "./features/service/service-sections.ts";
import "./item-form.ts";
import "./offer-view.ts";
import "./timeline-view.ts";

const EMPTY_PLACED: PlacedFindings = { byItem: new Map(), general: [] };

/** A service that does not exist has the page's own text. */
const LOAD_ERRORS = { codes: { not_found: "service.not_found", unknown_service: "service.not_found" } };

export class HcService extends LitElement {
  static override properties = {
    hass: { attribute: false },
    serviceId: { attribute: false },
    t: { attribute: false },
    locale: { attribute: false },
    narrow: { attribute: false },
    selected: { state: true },
    dialog: { state: true },
    message: { state: true },
    view: { state: true },
  };

  declare hass: Hass;
  declare serviceId: string;
  declare t: Translate;
  declare locale: string;
  declare narrow: boolean;
  declare selected: number | null;
  declare dialog: DialogState | null;
  declare message: string | null;
  /** The sections of the service, or the offer comparison in their place (CFG-17). */
  declare view: "sections" | "offer";

  /** The loaded service, its draft, validation and saving (U-01). */
  private readonly data = new DraftController(this);
  /** The draft and original of the last `hc-dirty` event. */
  private reported: [ServiceData | null, ServiceData | null] = [null, null];

  constructor() {
    super();
    this.t = (key) => key;
    this.locale = "en";
    this.narrow = false;
    this.selected = null;
    this.dialog = null;
    this.message = null;
    this.view = "sections";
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

  protected override willUpdate(changed: PropertyValues): void {
    if (changed.has("serviceId") && this.serviceId && this.serviceId !== this.data.loadedId) {
      this.reset();
      void this.load();
    }
    if (changed.has("narrow")) this.toggleAttribute("narrow", this.narrow);
  }

  protected override updated(): void {
    const [draft, original] = this.reported;
    if (draft !== this.data.draft || original !== this.data.original) {
      this.reported = [this.data.draft, this.data.original];
      this.dispatchEvent(new CustomEvent("hc-dirty", { detail: { dirty: this.dirty }, bubbles: true, composed: true }));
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
    this.data.check(putItem(this.draft, dialog.ref, event.detail.item).data);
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
    this.dialog = null;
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
    const contract = this.selected !== null ? draft.contracts[this.selected] : undefined;
    const ctx = this.sectionContext(draft);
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
      ${contract && this.selected !== null ? renderContract(ctx, contract, this.selected, placed) : nothing}
      ${renderTaxPeriods(ctx, placed)} ${renderConversionPeriods(ctx, placed)} ${renderDeadlines(ctx)}
      ${this.renderDialog(placed)}
    </div>`;
  }

  private renderHead(): TemplateResult {
    const t = this.t;
    const result = this.result as ServiceResult;
    const dirty = this.dirty;
    const findings = this.validation?.findings?.length ?? 0;
    let status: TemplateResult | string = "";
    if (this.data.saving) status = t("status.saving");
    else if (dirty && this.data.validating) status = t("status.checking");
    else if (dirty && findings > 0) status = html`<span class="error-text">${t("status.findings", { count: findings })}</span>`;
    else if (dirty) status = t("status.unsaved");
    else if (this.message) status = this.message;
    const name = result.name ?? this.serviceId;
    return html`<div class="head">
      <div class="title">
        <h1 style="font-size:22px">${name}</h1>
        <div class="actions">
          <span class="badge">${t(`category.${result.category ?? draftCategory(this.draft)}`)}</span>
          ${result.link?.url ? html`<a href=${result.link.url}>${t("service.manage_link")}</a>` : nothing}
        </div>
      </div>
      <div class="actions">
        <span class="status muted" role="status" aria-live="polite">${status}</span>
        ${this.view === "sections" && canCompare(result.category ?? this.draft?.category)
          ? html`<button @click=${() => (this.view = "offer")}>${t("offer.action.open")}</button>`
          : nothing}
        <button ?disabled=${!dirty || this.data.saving} @click=${() => (this.dialog = { type: "discard" })}>${t("action.discard")}</button>
        <button class="primary" ?disabled=${!dirty || this.data.saving || this.data.stale} @click=${this.preview}>${t("action.save")}</button>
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
    const draft = this.draft as ServiceData;
    const item = getItem(draft, ref) as Record<string, unknown> | undefined;
    const kind = t(`kind.${ref.kind}`);
    if (!item) return kind;
    switch (ref.kind) {
      case "contract":
        return `${kind} ${contractName(item as Contract)}`;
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

  /** The sections' view of the page, built once per render. */
  private sectionContext(draft: ServiceData): SectionContext {
    return {
      t: this.t,
      locale: this.locale,
      today: this.today(),
      currency: this.currency(),
      draft,
      result: this.result,
      balance: this.balance,
      dirty: this.dirty,
      open: (ref, isNew, item) => this.openItem(ref, isNew, item),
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

  private currency(): string | undefined {
    return (this.result?.currency as string | undefined) ?? this.hass?.config?.currency;
  }

  private formContext(ref: ItemRef): FormContext {
    const draft = this.draft as ServiceData;
    const sign = decimalSign(this.locale);
    return {
      category: draft.category,
      taxPeriods: draft.tax_periods,
      periods: ref.contract !== undefined ? draft.contracts[ref.contract]?.price_periods : undefined,
      locale: this.locale,
      decimalSign: sign,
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
        return confirmDialog({
          heading: t("delete.title"),
          body: html`<p>${t("delete.question", { item: this.describeRef(dialog.ref) })}</p>
            ${lines.length ? html`<p>${t("delete.with_it")}</p><ul>${lines.map((line) => html`<li>${line}</li>`)}</ul>` : nothing}
            <p class="muted">${t("dialog.draft_hint")}</p>`,
          cancel: t("action.cancel"),
          confirm: t("action.delete"),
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
        return this.renderCompare(dialog);
      case "preview":
        return this.renderPreview(dialog.result, dialog.error);
      case "discard":
        return confirmDialog({
          heading: t("discard.title"),
          body: html`<p>${t("discard.question")}</p>`,
          cancel: t("action.keep_editing"),
          confirm: t("action.discard"),
          onCancel: () => this.closeDialog(),
          onConfirm: () => this.discard(),
        });
      case "reload":
        return confirmDialog({
          heading: t("reload.title"),
          body: html`<p>${t("reload.question")}</p>`,
          cancel: t("action.cancel"),
          confirm: t("action.reload"),
          onCancel: () => this.closeDialog(),
          onConfirm: () => void this.load(),
        });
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
      if (dialog.error) return html`<p class="error-text" role="alert">${describeError(dialog.error, t, BILL_ERROR_TEXTS)}</p>`;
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
        <button @click=${this.closeDialog} ?disabled=${this.data.saving}>${t("action.back")}</button>
        <button class="primary" ?disabled=${!valid || this.data.saving || this.data.stale} @click=${this.save}>
          ${this.data.saving ? t("status.saving") : t("action.confirm_save")}
        </button>
      </div>
    </household-contracts-dialog>`;
  }
}

function draftCategory(draft: ServiceData | null): string {
  return draft?.category ?? "other";
}

define("household-contracts-service", HcService);
