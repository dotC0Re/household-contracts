/**
 * The bill form in its dialog, with its live comparison. The form edits one
 * entry of the draft; the comparison is held in memory only and dropped with
 * the form. A changed form asks before it is dropped.
 *
 * Spec: CFG-12, CFG-21, CFG-25, CFG-32, IFC-25, SEC-11.
 */

import { css, html, LitElement, nothing, type TemplateResult } from "lit";

import type { Translate } from "../../core/i18n.ts";
import { compareBill, describeError, type Ws } from "../../core/api.ts";
import {
  type BillComparison,
  type BillContext,
  type BillForm,
  BILL_ERROR_TEXTS,
  billFieldFindings,
  billFindings,
  billForm,
  billInput,
  comparisonRequest,
  directionKey,
  offersUnitChoice,
  readBillComparison,
  billCompareLine,
  billCompareStatus,
} from "./billing.ts";
import { checkField, type FieldState, fieldGroup, fieldMessages, GroupState, infoButton, inputField, segmentedField } from "../../forms/controls.ts";
import { chevron, expanded, syncExpanded } from "../../ui/disclosure.ts";
import { DATE_MAX, DATE_MIN, hasUnitPrices } from "../../core/domain.ts";
import { addDays, localToday } from "../../core/dates.ts";
import { define } from "../../core/define.ts";
import type { LocalProblem } from "../../forms/field-specs.ts";
import { discardFormDialog } from "../../ui/dialog.ts";
import { baseStyles } from "../../ui/styles/base.ts";
import { formStyles } from "../../ui/styles/form.ts";
import type { Bill, Finding } from "../../core/types.ts";
import { LatestRequest } from "../../draft/latest-request.ts";
import "./bill-comparison.ts";

/** Error codes of IFC-25 with their own text. */

/** Fields with a help text `billing.help.<name>`, behind an info button (CFG-28). */
const HELP = new Set(["period_end", "billed_to", "consumption", "total", "credits", "advances", "balance", "new_advance_from"]);
/** Notes that stay visible: the household must see them to enter correctly (F-67, CFG-05, CFG-28). */
const VISIBLE_HELP = new Set(["total", "credits"]);

interface Request {
  key: string;
  bill: Record<string, unknown>;
}

let counter = 0;

/** What the bill form adds to the shared form styles. */
const billFormStyles = css`
  .field {
    align-content: start;
  }
  fieldset {
    display: grid;
    gap: 8px;
  }
  /* The comparison's one line at the end of the form (CFG-29). */
  .compare-line {
    border: 1px solid var(--divider-color);
    border-radius: var(--hc-field-radius, 4px);
    padding: 8px 12px;
  }
  .compare-line > summary {
    display: flex;
    align-items: center;
    gap: 8px;
    min-height: var(--hc-touch-min, 40px);
  }
  div.compare-line {
    flex-wrap: wrap;
    display: flex;
    gap: 4px 8px;
    align-items: baseline;
  }
  .compare-label {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-wrap: wrap;
    gap: 4px 8px;
    align-items: baseline;
  }
  .compare-title {
    font-weight: 500;
  }
  .compare-text {
    flex: 1;
    min-width: 0;
  }
  details.compare-line[open] > household-contracts-bill-comparison {
    margin-top: 8px;
  }
`;

/**
 * `household-contracts-bill-form`: the form of one bill. It reports the bill
 * as `hc-form-input` and `hc-form-submit` like the item form, and while it is
 * open sends a changed bill without own problems to IFC-25 at most once per
 * PAR-15 (CFG-21).
 */
export class HcBillForm extends LitElement {
  static override properties = {
    ws: { attribute: false },
    serviceId: { attribute: false },
    contractId: { attribute: false },
    item: { attribute: false },
    context: { attribute: false },
    findings: { attribute: false },
    t: { attribute: false },
    locale: { attribute: false },
    decimalSign: { attribute: false },
    currency: { attribute: false },
    unit: { attribute: false },
    today: { attribute: false },
    submitLabel: { attribute: false },
    heading: { attribute: false },
    notes: { attribute: false },
    busy: { attribute: false },
    take: { attribute: false },
    form: { state: true },
    asking: { state: true },
    touched: { state: true },
    submitted: { state: true },
    result: { state: true },
    resultKey: { state: true },
    compareFindings: { state: true },
    pending: { state: true },
    error: { state: true },
  };

  declare ws: Ws;
  declare serviceId: string;
  /** The stored contract's ID; null for a contract of the draft not yet saved. */
  declare contractId: string | null;
  declare item: Bill;
  declare context: BillContext;
  /** The draft's findings of this bill, by field name (`findings.ts`). */
  declare findings: Map<string | null, Finding[]>;
  declare t: Translate;
  declare locale: string;
  declare decimalSign: string;
  declare currency: string | undefined;
  declare unit: string | null;
  declare today: string | undefined;
  declare submitLabel: string;
  /** The lines above the footer: deadline effect, findings elsewhere, stale notice (CFG-12). */
  declare notes: TemplateResult | typeof nothing;
  /** A save is running: the submit button waits (CFG-12). */
  declare busy: boolean;
  /** "Als Abschlag übernehmen", checked by default (CFG-37). */
  declare take: boolean;
  /** The dialog's title. */
  declare heading: string;
  /** Whether "Discard changes?" is asked (CFG-32). */
  declare asking: boolean;
  declare form: BillForm;
  declare touched: Set<string>;
  declare submitted: boolean;
  declare result: BillComparison | null;
  declare resultKey: string;
  declare compareFindings: Map<string | null, Finding[]>;
  declare pending: boolean;
  declare error: string | null;
  private inputKey = "";
  private requested: Request | null = null;
  private initialized = false;
  /** The input as opened, to tell a changed form (CFG-32). */
  private opened = "";
  private reportedDirty = false;
  private readonly groups = new GroupState();
  private readonly uid = `b${(counter += 1)}`;
  private readonly comparer: LatestRequest<Request, unknown>;

  constructor() {
    super();
    this.contractId = null;
    this.context = { category: "other" };
    this.findings = new Map();
    this.t = (key) => key;
    this.locale = "en";
    this.decimalSign = ".";
    this.unit = null;
    this.submitLabel = "";
    this.notes = nothing;
    this.busy = false;
    this.take = true;
    this.heading = "";
    this.asking = false;
    this.form = billForm({ period_end: "", total: "" });
    this.touched = new Set();
    this.submitted = false;
    this.result = null;
    this.resultKey = "";
    this.compareFindings = new Map();
    this.pending = false;
    this.error = null;
    this.comparer = new LatestRequest<Request, unknown>({
      request: (request) => {
        this.requested = request;
        this.pending = true;
        return compareBill(this.ws, this.serviceId, this.contractId as string, request.bill);
      },
      onResult: (value) => this.onResult(value),
      onError: (error) => {
        this.pending = false;
        this.error = describeError(error, this.t, BILL_ERROR_TEXTS);
      },
      keyOf: (request) => request.key,
    });
  }

  static override styles = [
    baseStyles,
    formStyles,
    billFormStyles,
  ];

  /**
   * Reads `item` into the form once, as the item form does: a fresh element
   * per bill, never an update of an open one (U-19).
   */
  override willUpdate(): void {
    if (this.initialized || !this.item) return;
    this.initialized = true;
    this.form = billForm(this.item, this.decimalSign);
    this.opened = JSON.stringify(this.form);
  }

  /** Whether the input differs from what the form was opened with (CFG-32). */
  get dirty(): boolean {
    return this.initialized && JSON.stringify(this.form) !== this.opened;
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.comparer.cancel();
  }

  /** Whether both "Neuer Abschlag" and "ab" are set, so the checkbox shows (CFG-37). */
  private offersTake(): boolean {
    return String(this.form.new_advance ?? "").trim() !== "" && String(this.form.new_advance_from ?? "").trim() !== "";
  }

  /** Whether saving also writes the advance entry (CFG-22, CFG-37). */
  private takes(): boolean {
    return this.offersTake() && this.take;
  }

  private setTake(take: boolean): void {
    this.take = take;
    const { bill, problems } = this.build();
    this.dispatchEvent(new CustomEvent("hc-form-input", { detail: { item: bill, problems, take: this.takes() }, bubbles: true, composed: true }));
  }

  private build(): { bill: Bill; problems: LocalProblem[] } {
    return billInput(this.item, this.form, this.context);
  }

  private change(patch: Partial<BillForm>, field: string): void {
    this.form = { ...this.form, ...patch };
    if (!this.touched.has(field)) this.touched = new Set([...this.touched, field]);
    const { bill, problems } = this.build();
    this.dispatchEvent(new CustomEvent("hc-form-input", { detail: { item: bill, problems, take: this.takes() }, bubbles: true, composed: true }));
    this.schedule(bill, problems);
    const dirty = this.dirty;
    if (dirty !== this.reportedDirty) {
      this.reportedDirty = dirty;
      // The leave guard counts a changed open form as unsaved (CFG-32).
      this.dispatchEvent(new CustomEvent("hc-form-dirty", { detail: { dirty }, bubbles: true, composed: true }));
    }
  }

  /** Send a changed bill without own problems, at most once per PAR-15 (CFG-21). */
  private schedule(bill: Bill, problems: LocalProblem[]): void {
    const { key, request } = comparisonRequest(bill, problems, this.contractId, this.comparer.answeredKey);
    this.inputKey = key;
    if (request === null) {
      this.comparer.cancel();
      this.pending = false;
      return;
    }
    this.pending = true;
    this.error = null;
    this.comparer.schedule({ key, bill: request });
  }

  private onResult(value: unknown): void {
    this.pending = false;
    this.error = null;
    const outcome = readBillComparison(value);
    const key = this.requested?.key ?? "";
    if (!outcome.valid) {
      // The shown comparison, if any, stays that of an earlier input (outdated).
      this.compareFindings = billFindings(outcome.findings);
      return;
    }
    this.compareFindings = new Map();
    this.result = outcome;
    this.resultKey = key;
  }

  private submit(event: Event): void {
    event.preventDefault();
    if (this.busy) return;
    this.submitted = true;
    const { bill, problems } = this.build();
    if (problems.length > 0) {
      void this.updateComplete.then(() => this.renderRoot.querySelector<HTMLElement>("[aria-invalid='true']")?.focus());
      return;
    }
    this.dispatchEvent(new CustomEvent("hc-form-submit", { detail: { item: bill, take: this.takes() }, bubbles: true, composed: true }));
  }

  /**
   * Cancel, the close button, Escape and the back gesture (CFG-32): an
   * unchanged form closes at once, a changed one asks first.
   */
  requestCancel(): void {
    if (this.dirty) this.asking = true;
    else this.cancel();
  }

  private cancel(): void {
    this.asking = false;
    this.dispatchEvent(new CustomEvent("hc-form-cancel", { bubbles: true, composed: true }));
  }

  // --- Rendering -------------------------------------------------------------------

  private problems(): LocalProblem[] {
    const problems = this.build().problems;
    return this.submitted ? problems : problems.filter((p) => this.touched.has(p.field) || p.code !== "required");
  }

  private serverFindings(): Map<string | null, Finding[]> {
    const draft = billFieldFindings(this.findings);
    for (const [field, list] of this.compareFindings) draft.set(field, [...(draft.get(field) ?? []), ...list]);
    return draft;
  }

  /** The label, help and messages of a field; the bill's own problem texts first. */
  private state(field: string, local: LocalProblem[], server: Map<string | null, Finding[]>): FieldState {
    return {
      id: `${this.uid}-${field}`,
      label: this.t(`billing.field.${field}`),
      own: local
        .filter((p) => p.field === field)
        .map((p) => this.t(p.code === "direction_required" ? "billing.problem.direction_required" : `problem.${p.code}`)),
      found: dedupe(server.get(field) ?? []),
      help: HELP.has(field) ? this.t(`billing.help.${field}`) : undefined,
      helpVisible: VISIBLE_HELP.has(field),
      helpLabel: this.t("action.help"),
    };
  }

  private messages(field: string, local: LocalProblem[], server: Map<string | null, Finding[]>): TemplateResult | typeof nothing {
    const state = this.state(field, local, server);
    return fieldMessages(`${state.id}-msg`, state.own, state.found);
  }

  private invalid(field: string, local: LocalProblem[], server: Map<string | null, Finding[]>): boolean {
    return local.some((p) => p.field === field) || (server.get(field)?.length ?? 0) > 0;
  }

  private input(
    field: keyof BillForm & string,
    type: "date" | "decimal",
    local: LocalProblem[],
    server: Map<string | null, Finding[]>,
    options: { label?: string; required?: boolean; min?: string; max?: string } = {},
  ): TemplateResult {
    const state = this.state(field, local, server);
    return inputField({
      ...state,
      label: options.label ?? state.label,
      required: options.required,
      type,
      value: String(this.form[field] ?? ""),
      min: type === "date" ? options.min ?? DATE_MIN : undefined,
      max: type === "date" ? options.max ?? DATE_MAX : undefined,
      onInput: (value) => this.change({ [field]: value } as Partial<BillForm>, field),
    });
  }

  protected override render() {
    const t = this.t;
    const local = this.problems();
    const server = this.serverFindings();
    const category = this.context.category;
    const feedIn = category === "electricity_feed_in";
    const yesterday = addDays(this.today ?? localToday(), -1);
    const general = dedupe(server.get(null) ?? []);
    const unitChoice = offersUnitChoice(this.context);
    const consumptionUnit = unitChoice && this.form.consumption_unit === "kWh" ? "kWh" : this.unit;
    const formId = `${this.uid}-form`;
    const detailsProblem = DETAIL_FIELDS.some((field) => this.invalid(field, local, server));
    return html`<household-contracts-dialog open wide .heading=${this.heading} .t=${t} @hc-dialog-cancel=${this.requestCancel}>
      <form id=${formId} @submit=${this.submit} novalidate>
        ${general.length ? html`<ul class="messages" role="alert">${general.map((f) => html`<li>${f.message || f.code}</li>`)}</ul>` : nothing}
        <div class="grid">
          ${this.input("period_end", "date", local, server, { required: true, max: yesterday })}
          ${this.input("total", "decimal", local, server, { required: true, label: t(feedIn ? "billing.field.total_feed_in" : "billing.field.total") })}
        </div>
        ${this.renderBalance(local, server, feedIn)}
        ${hasUnitPrices(category)
          ? html`<div class="grid">
              ${this.input("consumption", "decimal", local, server, {
                label: consumptionUnit ? t("billing.field.consumption_in", { unit: consumptionUnit }) : t("billing.field.consumption"),
              })}
              ${unitChoice
                ? segmentedField({
                    id: `${this.uid}-unit`,
                    label: t("billing.field.consumption_unit"),
                    own: [],
                    found: [],
                    help: t("billing.help.consumption_unit"),
                    helpVisible: true,
                    value: this.form.consumption_unit === "kWh" ? "kWh" : "m3",
                    options: [
                      ["m3", "m³"],
                      ["kWh", "kWh"],
                    ],
                    onChange: (value) => this.change({ consumption_unit: value === "kWh" ? "kWh" : "m3" }, "consumption"),
                  })
                : nothing}
            </div>`
          : nothing}
        ${fieldGroup({
          id: "details",
          title: t("billing.group.details"),
          summary: this.detailsSummary(feedIn),
          open: this.groups.isOpen("details", detailsProblem),
          problem: detailsProblem,
          onToggle: (open) => {
            this.groups.set("details", open);
            this.requestUpdate();
          },
          content: html`<div class="grid">
              ${this.input("billed_from", "date", local, server, { max: yesterday })}
              ${this.input("billed_to", "date", local, server, { max: yesterday })}
              ${this.input("issued", "date", local, server)}
              ${this.input("credits", "decimal", local, server)}
              ${this.input("advances", "decimal", local, server, { label: t(feedIn ? "billing.field.advances_feed_in" : "billing.field.advances") })}
            </div>`,
        })}
        <div class="grid">
          ${this.input("new_advance", "decimal", local, server)}
          ${this.input("new_advance_from", "date", local, server, { label: t("task.from") })}
        </div>
        ${this.offersTake()
          ? checkField({
              id: `${this.uid}-take`,
              label: t("billing.field.take"),
              own: [],
              found: [],
              checked: this.take,
              onChange: (take) => this.setTake(take),
            })
          : nothing}
        ${this.renderComparison()}
      </form>
      ${this.notes}
      <button slot="footer" type="button" @click=${this.requestCancel}>${t("action.cancel")}</button>
      <button slot="footer" type="submit" form=${formId} class="primary" ?disabled=${this.busy}>
        ${this.busy ? t("status.saving") : this.submitLabel || t("action.save")}
      </button>
    </household-contracts-dialog>
    ${this.asking ? discardFormDialog(t, () => (this.asking = false), () => this.cancel()) : nothing}`;
  }

  /** The balance: its amount and a segmented toggle of its direction (CFG-26, CFG-29). */
  private renderBalance(local: LocalProblem[], server: Map<string | null, Finding[]>, feedIn: boolean): TemplateResult {
    const t = this.t;
    const category = this.context.category;
    const state = this.state("balance", local, server);
    const balanceId = `${this.uid}-balance`;
    const balanceInvalid = this.invalid("balance", local, server);
    const fieldset = { ...state, help: t(feedIn ? "billing.help.balance_feed_in" : "billing.help.balance") };
    return html`<fieldset aria-describedby="${this.uid}-balance-help${balanceInvalid ? ` ${this.uid}-balance-msg` : ""}">
      <legend><span class="label-row">${t("billing.field.balance")}${infoButton(fieldset)}</span></legend>
      <div class="amount-row">
        <div class="field">
          <label for=${balanceId}>${t("billing.field.balance_amount")}</label>
          <input
            id=${balanceId}
            inputmode="decimal"
            aria-invalid=${balanceInvalid ? "true" : "false"}
            .value=${this.form.balance}
            @input=${(e: Event) => this.change({ balance: (e.target as HTMLInputElement).value }, "balance")}
          />
        </div>
        ${segmentedField({
          id: `${this.uid}-direction`,
          label: t("billing.field.direction"),
          own: [],
          found: [],
          invalid: local.some((p) => p.code === "direction_required"),
          value: this.form.direction,
          options: [
            ["refund", t(`billing.direction.${directionKey("refund", category)}`)],
            ["back_payment", t(`billing.direction.${directionKey("back_payment", category)}`)],
          ],
          onChange: (value) => this.change({ direction: value as BillForm["direction"] }, "balance"),
        })}
      </div>
      <span class="hint" id="${this.uid}-balance-help" hidden>${fieldset.help}</span>
      ${this.messages("balance", local, server)}
    </fieldset>`;
  }

  /** The summary of "More details": the fields that hold a value, or "None" (CFG-27). */
  private detailsSummary(feedIn: boolean): string {
    const t = this.t;
    const label = (field: string) =>
      field === "advances" && feedIn ? t("billing.field.advances_feed_in") : t(`billing.field.${field}`);
    const filled = DETAIL_FIELDS.filter((field) => String(this.form[field] ?? "").trim() !== "").map(label);
    return filled.length ? filled.join(" · ") : t("summary.none");
  }

  /**
   * The comparison as one line at the end of the form (CFG-29): the balance
   * deviation, or the state, with the consumption deviation where there is
   * one. With a result it expands to the full table; a result of an earlier
   * input is dimmed.
   */
  private renderComparison(): TemplateResult {
    const t = this.t;
    const state = billCompareStatus({
      contractSaved: Boolean(this.contractId),
      pending: this.pending,
      shown: Boolean(this.result),
      current: this.resultKey === this.inputKey,
      failed: Boolean(this.error),
    });
    const outdated = Boolean(this.result) && this.resultKey !== this.inputKey;
    const line = billCompareLine(this.result, t, this.locale, this.currency);
    const status = state ? t(`billing.status.${state}`) : "";
    const label = html`<span class="compare-title">${t("billing.compare.short")}</span>
      <span class="compare-text">${line ?? status}</span>
      ${line && status ? html`<span class="hint">${status}</span>` : nothing}`;
    if (!this.result) {
      return html`<div class="compare-line" role="status" aria-live="polite">
        ${label} ${this.error ? html`<span class="error-text" role="alert">${this.error}</span>` : nothing}
      </div>`;
    }
    // The live region inside the summary, so the summary keeps its expanded state (CFG-27).
    return html`<details class="compare-line ${outdated ? "outdated" : ""}" @toggle=${syncExpanded}>
      <summary aria-expanded=${expanded(false)}>
        <span class="compare-label" role="status" aria-live="polite">${label}</span>${chevron()}
      </summary>
      ${this.error ? html`<p class="error-text flush" role="alert">${this.error}</p>` : nothing}
      <household-contracts-bill-comparison
        class=${outdated ? "outdated" : ""}
        .view=${this.result}
        .category=${this.context.category}
        .t=${t}
        .locale=${this.locale}
        .currency=${this.currency}
      ></household-contracts-bill-comparison>
    </details>`;
  }
}

/** The fields of "More details" (CFG-29). */
const DETAIL_FIELDS = ["billed_from", "billed_to", "issued", "credits", "advances"] as const;

/** One finding per code and message: the draft and IFC-25 may report the same. */
function dedupe(findings: Finding[]): Finding[] {
  const seen = new Set<string>();
  return findings.filter((f) => {
    const key = `${f.code}|${f.message ?? ""}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

define("household-contracts-bill-form", HcBillForm);
