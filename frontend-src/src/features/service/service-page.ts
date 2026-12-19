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
import { captureMenu, renderCurrent, renderEmpty } from "./current-block.ts";
import {
  type AdvanceInput,
  bonusOf,
  buildAdvance,
  buildBill,
  buildBonusReceived,
  buildCancelled,
  buildNewContract,
  buildPriceChange,
  type NewContractInput,
  type PriceChangeInput,
} from "./tasks/builders.ts";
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

/** A new entry ID for the price period a price change adds; its notice links to it (D-193). */
function newId(): string {
  return globalThis.crypto?.randomUUID?.() ?? `p${Date.now().toString(36)}${Math.random().toString(36).slice(2)}`;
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
  /** The open task form's latest input, or the date question's value (CFG-37). */
  private taskInput: unknown = null;
  /** The open bill form's "Als Abschlag übernehmen" (CFG-37). */
  private billTake = false;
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
    this.taskInput = null;
    this.billTake = false;
    this.formStale = false;
    this.saveError = null;
    this.data.clearCheck();
    this.dialog = dialog;
  }

  private closeDialog(): void {
    this.dialog = null;
    this.input = null;
    this.taskInput = null;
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
   * A task form (CFG-37): opened for the deadline's contract, the contract it
   * was started on, or the contract in force today.
   */
  private startTask(task: TaskKind, origin: TaskOrigin = {}): void {
    const data = this.stored;
    if (!data) return;
    const today = this.today();
    const c = origin.contract ?? (origin.deadline ? contractOfDeadline(data, origin.deadline) : null) ?? contractInForce(data, today);
    const contract = c !== null ? data.contracts[c] : undefined;
    if (task === "bill") {
      if (c === null) return;
      this.openItem({ kind: "bill", contract: c, index: -1 }, true, { period_end: this.openBillingPeriod(c), total: "" } as Bill);
      return;
    }
    if (task !== "new_contract" && c === null) return;
    const dialog: DialogState = { type: "task", task, contract: c, contractId: contract?.contract_id, periodId: newId() };
    if (task === "cancelled") dialog.value = contract?.end ?? this.nextPossibleEnd(c) ?? "";
    if (task === "bonus_received" && contract) {
      const b = bonusOf(contract, origin.deadline?.date);
      if (b < 0) return;
      dialog.bonus = b;
      dialog.bonusId = contract.bonuses[b].bonus_id;
      dialog.value = today;
    }
    this.openDialog(dialog);
    // A date question has its candidate at once: its effect shows before any typing (CFG-12).
    if (dialog.value) this.data.check(this.candidate());
  }

  /** The latest billing period of contract `c` without a bill, else "" (CFG-37). */
  private openBillingPeriod(c: number): string {
    const id = this.stored?.contracts[c]?.contract_id;
    const open = (this.data.result?.billing_periods ?? []).filter((p) => p.contract_id === id && !p.bill_id).map((p) => p.end);
    return open.sort().at(-1) ?? "";
  }

  /** The next possible end of contract `c` from IFC-14, when it is the contract the overview names. */
  private nextPossibleEnd(c: number | null): string | null {
    const overview = this.data.overview?.contract;
    const contract = c !== null ? this.stored?.contracts[c] : undefined;
    if (!overview || !contract || (contract.contract_key && overview.contract_key !== contract.contract_key)) return null;
    return overview.next_possible_end ?? null;
  }

  /** The task's contract in `data`, by ID; null when it is gone. */
  private taskContract(data: ServiceData, dialog: Extract<DialogState, { type: "task" }>): number | null {
    if (dialog.contract === null) return null;
    if (!dialog.contractId) return data.contracts[dialog.contract] ? dialog.contract : null;
    const index = data.contracts.findIndex((contract) => contract.contract_id === dialog.contractId);
    return index < 0 ? null : index;
  }

  /** The task's candidate: its builder over the data and the form's input (CFG-37). */
  private taskCandidate(data: ServiceData, dialog: Extract<DialogState, { type: "task" }>): ServiceData | null {
    const c = this.taskContract(data, dialog);
    const input = this.taskInput;
    if (dialog.task === "new_contract") return input ? buildNewContract(data, this.today(), input as NewContractInput) : null;
    if (c === null) return null;
    switch (dialog.task) {
      case "price_change":
        return input ? buildPriceChange(data, c, input as PriceChangeInput, dialog.periodId) : null;
      case "advance":
        return input ? buildAdvance(data, c, input as AdvanceInput) : null;
      case "cancelled":
        return buildCancelled(data, c, (input as string | null) ?? dialog.value ?? "");
      case "bonus_received": {
        const bonuses = data.contracts[c].bonuses;
        const b = dialog.bonusId ? bonuses.findIndex((bonus) => bonus.bonus_id === dialog.bonusId) : (dialog.bonus ?? -1);
        return b < 0 ? null : buildBonusReceived(data, c, b, (input as string | null) ?? dialog.value ?? "");
      }
      default:
        return null;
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
      // A bill also writes its new advance when "Als Abschlag übernehmen" is checked (CFG-37).
      if (ref.kind === "bill" && ref.contract !== undefined) return buildBill(data, ref.contract, ref.index, item as Bill, this.billTake);
      return putItem(data, ref, item).data;
    }
    if (dialog.type === "delete") {
      const ref = resolve(data, dialog.anchor);
      return ref ? removeItem(data, ref) : null;
    }
    if (dialog.type === "task") return this.taskCandidate(data, dialog);
    return null;
  }

  private anchoredRef(): ItemRef | null {
    const data = this.stored;
    const dialog = this.dialog;
    if (!data || !dialog || (dialog.type !== "item" && dialog.type !== "delete")) return null;
    return resolve(data, dialog.anchor);
  }

  private onFormInput(event: CustomEvent<{ item: Item; problems: unknown[]; take?: boolean }>): void {
    if (this.dialog?.type !== "item") return;
    this.input = event.detail.item;
    this.billTake = event.detail.take ?? false;
    this.saveError = null;
    // A form with problems of its own has no candidate to check (CFG-12).
    this.data.check(event.detail.problems.length > 0 ? null : this.candidate());
  }

  private onFormSubmit(event: CustomEvent<{ item: Item; take?: boolean }>): void {
    if (this.dialog?.type !== "item") return;
    this.input = event.detail.item;
    this.billTake = event.detail.take ?? false;
    void this.commit();
  }

  /** A task form's input changed (CFG-37). */
  private onTaskInput(event: CustomEvent<{ input?: unknown; value?: string; problems?: unknown[] }>): void {
    if (this.dialog?.type !== "task") return;
    this.taskInput = event.detail.input ?? event.detail.value ?? null;
    this.saveError = null;
    this.data.check((event.detail.problems?.length ?? 0) > 0 ? null : this.candidate());
  }

  private onTaskSubmit(event: CustomEvent<{ input?: unknown; value?: string }>): void {
    if (this.dialog?.type !== "task") return;
    this.taskInput = event.detail.input ?? event.detail.value ?? null;
    void this.commit();
  }

  private onFormDirty(event: CustomEvent<{ dirty: boolean }>): void {
    this.formDirty = event.detail.dirty;
  }

  /** Save the open dialog's candidate (CFG-12). */
  private async commit(): Promise<void> {
    const candidate = this.candidate();
    if (!candidate) {
      if (this.dialog?.type !== "task") this.gone();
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
    const data = this.stored as ServiceData;
    const gone = dialog.type === "task" ? dialog.task !== "new_contract" && this.taskContract(data, dialog) === null : this.anchoredRef() === null;
    if (gone) {
      this.gone();
      return;
    }
    this.formStale = true;
    const typed = dialog.type === "task" ? this.taskInput !== null || Boolean(dialog.value) : this.input !== null || dialog.type === "delete";
    if (typed) this.data.check(this.candidate());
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
    return html`<div
      class="page"
      @hc-form-dirty=${this.onFormDirty}
      @hc-task-input=${this.onTaskInput}
      @hc-task-submit=${this.onTaskSubmit}
      @hc-date-input=${this.onTaskInput}
      @hc-date-submit=${this.onTaskSubmit}
    >
      <p class="saved-message" role="status" aria-live="polite">${this.message ?? ""}</p>
      ${renderFuture(ctx)}
      ${current !== null ? renderCurrent(ctx, data.contracts[current], current) : renderEmpty(ctx, () => this.showAdvanced())}
      ${current !== null && ctx.balance ? renderBalance(ctx, ctx.balance) : nothing}
      ${renderHistory(ctx)} ${renderAdvanced(ctx, this.advancedOpen, (open) => (this.advancedOpen = open))}
      ${current !== null && ctx.narrow ? captureMenu(ctx, current) : nothing}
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
      taskContract: this.dialog.type === "task" ? this.taskContract(data, this.dialog) : null,
      nextPossibleEnd: this.dialog.type === "task" ? this.nextPossibleEnd(this.taskContract(data, this.dialog)) : null,
      decimalSign: decimalSign(this.locale),
    });
  }
}

define("household-contracts-service", HcService);
