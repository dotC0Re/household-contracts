/**
 * `household-contracts-service`, the page of one service: future contracts,
 * the "Current" block with "Als Nächstes", the expected balance, "Verlauf"
 * and "Erweitert". It wires the `ServiceController`, the sections and the
 * dialogs, and keeps what is shown (open dialog, message, focus). There is
 * no draft: each form builds a candidate of the whole service and saves it
 * at once (CFG-12).
 *
 * Spec: CFG-10, CFG-12, CFG-35, CFG-36, U-01, U-20.
 */

import { html, LitElement, nothing, type PropertyValues, type TemplateResult } from "lit";

import type { Translate } from "../../core/i18n.ts";
import { define } from "../../core/define.ts";
import { describeError, type Ws } from "../../core/api.ts";
import { decimalSign, formatDate } from "../../core/format.ts";
import { localPath } from "../../core/read.ts";
import type {
  Advance,
  Bill,
  Bonus,
  Contract,
  ConversionPeriod,
  Finding,
  Notice,
  PricePeriod,
  ServiceData,
  TaxPeriod,
} from "../../core/types.ts";
import { anchorOf, resolve } from "../../draft/anchor.ts";
import { contractInForce } from "../../draft/contract-rules.ts";
import { getItem, type Item, type ItemRef, putItem, refKey, removeItem } from "../../draft/draft.ts";
import { findingsByField, placeFindings } from "../../draft/findings.ts";
import { ServiceController } from "../../draft/service-controller.ts";
import { emptyItem } from "../../forms/field-specs.ts";
import type { GroupId } from "../../forms/group-summary.ts";
import type { FormContext } from "../../forms/item-form.ts";
import { baseStyles } from "../../ui/styles/base.ts";
import { layoutStyles } from "../../ui/styles/layout.ts";
import { tableStyles } from "../../ui/styles/table.ts";
import { NarrowController } from "../../ui/viewport.ts";
import { canCompareBill, compareOnRequest, takeNewAdvance } from "../billing/bill-dialogs.ts";
import { renderBalance } from "../billing/billing-section.ts";
import { contractOfDeadline } from "../billing/billing.ts";
import { renderCurrent, renderEmpty } from "./current-block.ts";
import { type FormStatus, formNotes, savedMessage } from "./form-status.ts";
import { renderServiceDialog } from "./service-dialogs.ts";
import { renderAdvanced, renderFuture, renderHistory } from "./service-sections.ts";
import { servicePageStyles } from "./service-styles.ts";
import { contractName, type DialogState, type SectionContext, type TaskKind, type TaskOrigin } from "./section-context.ts";

/** A service that does not exist has the page's own text. */
const LOAD_ERRORS = { codes: { not_found: "service.not_found", unknown_service: "service.not_found" } };

/** The header the panel shows for this page: "← <name>" and its ⋮ (CFG-10). */
export interface PageHead {
  title: string;
  actions: { label: string; href: string }[];
}

/** The lists and states a contract's form does not edit. */
const CONTRACT_LISTS = ["price_periods", "notices", "bonuses", "advances", "bills", "deadline_states"] as const;

/** `edited` with the lists of `stored`, the contract as it is now. */
function withListsOf(stored: Contract, edited: Contract): Contract {
  const merged: Record<string, unknown> = { ...edited };
  for (const key of CONTRACT_LISTS) {
    if (key in stored) merged[key] = stored[key];
  }
  return merged as unknown as Contract;
}

/** The element that has the focus, inside shadow roots. */
function deepActive(): HTMLElement | null {
  let element: Element | null = document.activeElement;
  while (element?.shadowRoot?.activeElement) element = element.shadowRoot.activeElement;
  return element as HTMLElement | null;
}

export class HcService extends LitElement {
  static override properties = {
    ws: { attribute: false },
    currency: { attribute: false },
    serviceId: { attribute: false },
    t: { attribute: false },
    locale: { attribute: false },
    narrow: { attribute: false },
    dialog: { state: true },
    message: { state: true },
    formDirty: { state: true },
    formStale: { state: true },
    saveError: { state: true },
    advancedOpen: { state: true },
  };

  declare ws: Ws;
  /** Home Assistant's currency, used where an answer brings none. */
  declare currency: string | undefined;
  declare serviceId: string;
  declare t: Translate;
  declare locale: string;
  declare narrow: boolean;
  declare dialog: DialogState | null;
  /** "Gespeichert" and the deadline effect, announced (CFG-12). */
  declare message: string | null;
  /** The open form's input differs from what it was opened with (CFG-32). */
  declare formDirty: boolean;
  /** The service was read again while the form was open (D-162). */
  declare formStale: boolean;
  declare saveError: unknown;
  declare advancedOpen: boolean;

  /** The loaded service, its check and saving (U-01). */
  private readonly data = new ServiceController(this);
  /** The viewport is narrower than PAR-27: lists are cards (CFG-30). */
  private readonly viewport = new NarrowController(this);
  /** The unsaved state of the last `hc-dirty` event. */
  private reported: boolean | null = null;
  /** The head of the last `hc-page-head` event. */
  private reportedHead = "";
  /** The open form's latest entry; null until the user types. */
  private input: Item | null = null;
  /** The button that opened the dialog; the focus returns there (CFG-12). */
  private opener: HTMLElement | null = null;

  constructor() {
    super();
    this.t = (key) => key;
    this.locale = "en";
    this.narrow = false;
    this.dialog = null;
    this.message = null;
    this.formDirty = false;
    this.formStale = false;
    this.saveError = null;
    this.advancedOpen = false;
  }

  static override styles = [baseStyles, tableStyles, layoutStyles, servicePageStyles];

  private get stored(): ServiceData | null {
    return this.data.data;
  }

  private today(): string {
    return this.data.today();
  }

  /** Whether anything would be lost by leaving: a changed open form (CFG-12, CFG-32). */
  get unsaved(): boolean {
    return this.formDirty;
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
    this.reportHead();
  }

  /** Tell the panel the page's title and the ⋮ links to the integration page (CFG-10). */
  private reportHead(): void {
    const result = this.data.result;
    if (!result) return;
    const t = this.t;
    const link = localPath(result.link?.url);
    const head: PageHead = {
      title: result.name ?? this.serviceId,
      actions: link
        ? ["rename", "meter", "delete"].map((action) => ({ label: t(`service.head.${action}`), href: link }))
        : [],
    };
    const key = JSON.stringify(head);
    if (key === this.reportedHead) return;
    this.reportedHead = key;
    this.dispatchEvent(new CustomEvent("hc-page-head", { detail: head, bubbles: true, composed: true }));
  }

  /**
   * Forget the shown service before another one loads (U-20): the panel
   * reuses this element when the route goes to another service.
   */
  private reset(): void {
    this.data.reset();
    this.dialog = null;
    this.input = null;
    this.formDirty = false;
    this.formStale = false;
    this.saveError = null;
    this.message = null;
    this.advancedOpen = false;
    this.reportedHead = "";
  }

  async load(): Promise<void> {
    await this.data.load();
  }

  // --- Dialogs ----------------------------------------------------------------------

  private openDialog(dialog: DialogState): void {
    this.opener = deepActive();
    this.message = null;
    this.input = null;
    this.formStale = false;
    this.saveError = null;
    this.data.clearCheck();
    this.dialog = dialog;
  }

  private closeDialog(): void {
    this.dialog = null;
    this.input = null;
    this.formDirty = false;
    this.formStale = false;
    this.saveError = null;
    this.data.clearCheck();
    this.restoreFocus();
  }

  /** The focus goes back to the button that opened the dialog (CFG-12, design review point 14). */
  private restoreFocus(): void {
    const opener = this.opener;
    this.opener = null;
    void this.updateComplete.then(() => {
      if (opener?.isConnected) opener.focus();
    });
  }

  private openItem(ref: ItemRef, isNew = false, item?: Item, groups: GroupId[] = []): void {
    const data = this.stored;
    if (!data) return;
    let value = item ?? getItem(data, ref);
    if (isNew) {
      const contract = ref.contract !== undefined ? data.contracts[ref.contract] : undefined;
      value = item ?? emptyItem(ref.kind, { day: ref.kind === "contract" ? this.today() : contract?.start ?? this.today() });
    }
    if (!value) return;
    const anchor = anchorOf(data, isNew ? { ...ref, index: -1 } : ref);
    this.openDialog({ type: "item", anchor, item: value, isNew, groups });
  }

  private askDelete(ref: ItemRef): void {
    const data = this.stored;
    if (!data || !getItem(data, ref)) return;
    this.openDialog({ type: "delete", anchor: anchorOf(data, ref) });
    // The effect of the delete shows before it is confirmed (CFG-12).
    this.data.check(this.candidate());
  }

  /**
   * A task form (CFG-37). Until each task has its own form, a task opens the
   * entry form it fills.
   */
  private startTask(task: TaskKind, origin: TaskOrigin = {}): void {
    const data = this.stored;
    if (!data) return;
    const today = this.today();
    const c = origin.contract ?? (origin.deadline ? contractOfDeadline(data, origin.deadline) : null) ?? contractInForce(data, today);
    switch (task) {
      case "new_contract":
        this.openItem({ kind: "contract", index: -1 }, true);
        return;
      case "price_change":
        if (c !== null) this.openItem({ kind: "price_period", contract: c, index: -1 }, true);
        return;
      case "advance":
        if (c !== null) this.openItem({ kind: "advance", contract: c, index: -1 }, true);
        return;
      case "bill":
        if (c !== null) this.openItem({ kind: "bill", contract: c, index: -1 }, true, { period_end: "", total: "" } as Bill);
        return;
      case "cancelled":
        if (c !== null) this.openItem({ kind: "contract", index: c }, false, undefined, ["term", "outcome"]);
        return;
      case "bonus_received": {
        if (c === null) return;
        const index = data.contracts[c].bonuses.findIndex((b) => !b.received);
        if (index >= 0) this.openItem({ kind: "bonus", contract: c, index });
        return;
      }
    }
  }

  /** The whole service as it would be saved from the open dialog; null when its entry is gone. */
  private candidate(): ServiceData | null {
    const data = this.stored;
    const dialog = this.dialog;
    if (!data || !dialog) return null;
    if (dialog.type === "item") {
      const ref = resolve(data, dialog.anchor);
      if (!ref) return null;
      let item = this.input ?? dialog.item;
      // A contract's form edits its own fields; its lists are those of the data read last (D-162).
      if (ref.kind === "contract" && !dialog.anchor.isNew) item = withListsOf(data.contracts[ref.index], item as Contract);
      return putItem(data, ref, item).data;
    }
    if (dialog.type === "delete") {
      const ref = resolve(data, dialog.anchor);
      return ref ? removeItem(data, ref) : null;
    }
    return null;
  }

  private anchoredRef(): ItemRef | null {
    const data = this.stored;
    const dialog = this.dialog;
    if (!data || !dialog || (dialog.type !== "item" && dialog.type !== "delete")) return null;
    return resolve(data, dialog.anchor);
  }

  private onFormInput(event: CustomEvent<{ item: Item; problems: unknown[] }>): void {
    if (this.dialog?.type !== "item") return;
    this.input = event.detail.item;
    this.saveError = null;
    // A form with problems of its own has no candidate to check (CFG-12).
    this.data.check(event.detail.problems.length > 0 ? null : this.candidate());
  }

  private onFormSubmit(event: CustomEvent<{ item: Item }>): void {
    if (this.dialog?.type !== "item") return;
    this.input = event.detail.item;
    void this.commit();
  }

  private onFormDirty(event: CustomEvent<{ dirty: boolean }>): void {
    this.formDirty = event.detail.dirty;
  }

  /** Save the open dialog's candidate (CFG-12). */
  private async commit(): Promise<void> {
    const candidate = this.candidate();
    if (!candidate) {
      this.gone();
      return;
    }
    this.saveError = null;
    const outcome = await this.data.save(candidate);
    switch (outcome.kind) {
      case "saved":
        this.closeDialog();
        this.message = savedMessage(outcome.effects, this.t, this.locale, this.shownCurrency());
        return;
      case "unchanged":
        this.closeDialog();
        return;
      case "invalid":
        // The form stays open; the check shows the findings.
        return;
      case "stale":
        // `serviceChanged` marked the form and checks its input on the new data (D-162).
        this.formStale = true;
        return;
      case "failed":
        this.saveError = outcome.error;
        return;
      case "skipped":
        return;
    }
  }

  /** The open entry is gone from the new data: the dialog closes and says so. */
  private gone(): void {
    this.closeDialog();
    this.message = this.t("form.gone");
  }

  /** The controller read the service again after a change elsewhere (IFC-18, D-162). */
  serviceChanged(): void {
    const dialog = this.dialog;
    if (!dialog || dialog.type === "compare") return;
    const candidate = this.candidate();
    if (!candidate) {
      this.gone();
      return;
    }
    this.formStale = true;
    if (this.input || dialog.type === "delete") this.data.check(candidate);
  }

  // --- Bills ------------------------------------------------------------------------

  /** "Take new advance" (CFG-22): the entry opens in its form, to be saved there. */
  private takeNewAdvance(c: number, b: number): void {
    const taken = this.stored ? takeNewAdvance(this.stored, c, b) : null;
    if (!taken) return;
    this.openItem({ kind: "advance", contract: taken.contract, index: -1 }, true, taken.advance);
  }

  /** The comparison of a stored bill on request (CFG-21). */
  private async compare(c: number, b: number): Promise<void> {
    const data = this.stored;
    if (!data || !canCompareBill(data, c, b)) return;
    this.openDialog({ type: "compare", contract: c, index: b, result: null });
    const state = await compareOnRequest(this.ws, this.serviceId, data, c, b);
    // A closed dialog, or another bill's comparison, keeps what it shows.
    if (this.dialog?.type === "compare" && this.dialog.contract === c && this.dialog.index === b) {
      this.dialog = { type: "compare", contract: c, index: b, ...state };
    }
  }

  // --- Rendering --------------------------------------------------------------------

  private shownCurrency(): string | undefined {
    return this.data.result?.currency ?? this.currency;
  }

  private describeRef(ref: ItemRef): string {
    const t = this.t;
    const kind = t(`kind.${ref.kind}`);
    const item = this.stored ? getItem(this.stored, ref) : undefined;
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

  private sectionContext(data: ServiceData): SectionContext {
    return {
      t: this.t,
      locale: this.locale,
      today: this.today(),
      currency: this.shownCurrency(),
      data,
      result: this.data.result,
      overview: this.data.overview,
      balance: this.data.balance,
      narrow: this.viewport.narrow,
      open: (ref, isNew, item, groups) => this.openItem(ref, isNew, item, groups),
      remove: (ref) => this.askDelete(ref),
      task: (task, origin) => this.startTask(task, origin),
      describe: (ref) => this.describeRef(ref),
      compare: (contract, bill) => void this.compare(contract, bill),
      takeAdvance: (contract, bill) => this.takeNewAdvance(contract, bill),
    };
  }

  private showAdvanced(): void {
    this.advancedOpen = true;
    void this.updateComplete.then(() => {
      const advanced = this.renderRoot.querySelector<HTMLElement>("#advanced summary");
      advanced?.scrollIntoView?.({ block: "start" });
      advanced?.focus();
    });
  }

  protected override render() {
    const t = this.t;
    if (this.data.loadError) {
      return html`<div class="page"><div class="banner error" role="alert">${describeError(this.data.loadError, t, LOAD_ERRORS)}</div></div>`;
    }
    const data = this.stored;
    if (!this.data.result || !data) {
      return html`<div class="page"><p class="muted" role="status">${t("common.loading")}</p></div>`;
    }
    const ctx = this.sectionContext(data);
    const current = contractInForce(data, ctx.today);
    return html`<div class="page" @hc-form-dirty=${this.onFormDirty}>
      <p class="saved-message" role="status" aria-live="polite">${this.message ?? ""}</p>
      ${renderFuture(ctx)}
      ${current !== null ? renderCurrent(ctx, data.contracts[current], current) : renderEmpty(ctx, () => this.showAdvanced())}
      ${current !== null && ctx.balance ? renderBalance(ctx, ctx.balance) : nothing}
      ${renderHistory(ctx)} ${renderAdvanced(ctx, this.advancedOpen, (open) => (this.advancedOpen = open))}
      ${this.renderDialog(ctx)}
    </div>`;
  }

  /** The open dialog's own findings and those elsewhere in the service (CFG-12). */
  private splitFindings(ref: ItemRef | null): { own: Map<string | null, Finding[]>; general: Finding[] } {
    const findings = this.data.validation?.findings ?? [];
    const placed = placeFindings(findings);
    const key = ref ? refKey(ref) : null;
    const own = key !== null && this.dialog?.type === "item" ? placed.byItem.get(key) ?? [] : [];
    const general = findings.filter((finding) => !own.includes(finding));
    return { own: findingsByField(own), general };
  }

  private formContext(data: ServiceData, ref: ItemRef): FormContext {
    return {
      category: data.category,
      taxPeriods: data.tax_periods,
      periods: ref.contract !== undefined ? data.contracts[ref.contract]?.price_periods : undefined,
      locale: this.locale,
      decimalSign: decimalSign(this.locale),
      currency: this.shownCurrency(),
    };
  }

  private renderDialog(ctx: SectionContext): TemplateResult | typeof nothing {
    const data = this.stored;
    if (!this.dialog || !data) return nothing;
    const ref = this.anchoredRef();
    const { own, general } = this.splitFindings(ref);
    const status: FormStatus = {
      validation: this.data.validation,
      validating: this.data.validating,
      validateError: this.data.validateError,
      stale: this.formStale,
      saveError: this.saveError,
      general,
    };
    return renderServiceDialog(this.dialog, ctx, {
      t: this.t,
      ws: this.ws,
      serviceId: this.serviceId,
      gasUnit: this.data.result?.gas_unit ?? null,
      data,
      ref,
      findings: own,
      notes: formNotes(status, this.t, this.locale, this.shownCurrency()),
      saving: this.data.saving,
      formContext: (target) => this.formContext(data, target),
      describe: (target) => this.describeRef(target),
      close: () => this.closeDialog(),
      formInput: (event) => this.onFormInput(event),
      formSubmit: (event) => this.onFormSubmit(event),
      confirmDelete: () => void this.commit(),
    });
  }
}

define("household-contracts-service", HcService);
