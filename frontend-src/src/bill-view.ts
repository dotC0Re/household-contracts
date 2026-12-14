/**
 * The bill form (CFG-21) with its live comparison through IFC-25, and the
 * comparison table of a bill. The form edits one entry of the draft (CFG-12);
 * the comparison is held in memory only and dropped with the form (SEC-11).
 */

import { css, html, LitElement, nothing, type TemplateResult } from "lit";

import { compareBill, errorCode, errorMessage, type Hass } from "./api.ts";
import {
  type BillComparison,
  type BillContext,
  type BillForm,
  billFieldFindings,
  billFindings,
  billForm,
  billHasConsumption,
  billInput,
  comparisonMarks,
  comparisonRequest,
  comparisonRows,
  type Deviation,
  directionKey,
  offersUnitChoice,
  readBillComparison,
} from "./bill.ts";
import { addDays, localToday } from "./dates.ts";
import { define } from "./define.ts";
import { formatDate, formatDelta, formatMoney, formatPercent, formatQuantity } from "./format.ts";
import type { LocalProblem } from "./forms.ts";
import { baseStyles } from "./styles.ts";
import type { Bill, Finding } from "./types.ts";
import { DebouncedValidator } from "./validator.ts";

type Translate = (key: string, values?: Record<string, string | number>) => string;

/** Error codes of IFC-25 with their own text. */
export const BILL_ERRORS = ["unknown_contract", "meter_unreadable", "calculation_failed", "unknown_service", "not_loaded"];

/** Fields with a help text `billing.help.<name>`. */
const HELP = new Set(["period_end", "billed_to", "consumption", "total", "credits", "advances", "balance", "new_advance_from"]);

interface Request {
  key: string;
  bill: Record<string, unknown>;
}

let counter = 0;

const fieldStyles = css`
  .field {
    display: grid;
    gap: 4px;
    align-content: start;
  }
  label,
  legend {
    font-size: 13px;
    color: var(--secondary-text-color);
  }
  fieldset {
    border: 1px solid var(--divider-color);
    border-radius: 8px;
    padding: 8px 12px 12px;
    margin: 0;
    display: grid;
    gap: 8px;
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
    gap: 12px;
  }
  .row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
  }
  .messages {
    margin: 0;
    padding: 0;
    list-style: none;
    color: var(--error-color);
    font-size: 13px;
  }
  .hint {
    font-size: 12px;
    color: var(--secondary-text-color);
  }
  .table-wrap {
    overflow-x: auto;
  }
  .marks {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .effects {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 4px 12px;
    margin: 0;
    font-size: 14px;
  }
  .effects dt {
    color: var(--secondary-text-color);
  }
  .effects dd {
    margin: 0;
    font-variant-numeric: tabular-nums;
  }
  .outdated {
    opacity: 0.55;
  }
`;

/** `household-contracts-bill-comparison`: the comparison table of one bill (CFG-21). */
export class HcBillComparison extends LitElement {
  static override properties = {
    view: { attribute: false },
    category: { attribute: false },
    t: { attribute: false },
    locale: { attribute: false },
    currency: { attribute: false },
  };

  declare view: BillComparison | null;
  declare category: string;
  declare t: Translate;
  declare locale: string;
  declare currency: string | undefined;

  constructor() {
    super();
    this.view = null;
    this.category = "other";
    this.t = (key) => key;
    this.locale = "en";
  }

  static override styles = [
    baseStyles,
    fieldStyles,
    css`
      :host {
        display: grid;
        gap: 10px;
      }
    `,
  ];

  private money(value: number | null): string {
    return value === null ? "–" : formatMoney(value, this.view?.currency ?? this.currency, this.locale);
  }

  private signed(value: number | null): string {
    return formatDelta(value, this.view?.currency ?? this.currency, this.locale);
  }

  private quantity(value: number | null, unit: string | null, signed = false): string {
    if (value === null) return "–";
    const text = formatQuantity(Math.abs(value), unit, this.locale);
    if (!signed || Math.abs(value) < 1e-9) return value < 0 ? `−${text}` : text;
    return `${value > 0 ? "+" : "−"}${text}`;
  }

  private deviation(value: Deviation | null, quantity: boolean, unit: string | null): string {
    if (!value || value.amount === null) return "–";
    const amount = quantity ? this.quantity(value.amount, unit, true) : this.signed(value.amount);
    return value.percent === null ? amount : `${amount} (${formatPercent(value.percent, this.locale)})`;
  }

  protected override render() {
    const view = this.view;
    const t = this.t;
    if (!view) return nothing;
    const unit = view.unit;
    const rows = comparisonRows(view, this.category);
    const marks = comparisonMarks(view);
    const loc = this.locale;
    const billConsumption = (): string => {
      if (view.bill.consumptionUnit === "kWh") {
        const kwh = this.quantity(view.bill.consumption, "kWh");
        return view.bill.consumptionInUnit === null ? kwh : `${kwh} = ${this.quantity(view.bill.consumptionInUnit, unit)}`;
      }
      return this.quantity(view.bill.consumption, unit);
    };
    return html`
      ${view.range
        ? html`<p class="hint" style="margin:0">
            ${t(view.range.billedDates ? "billing.compare.range_billed" : "billing.compare.range_period", {
              first: formatDate(view.range.first, loc),
              last: formatDate(view.range.last, loc),
            })}
            ${view.own.instalments !== null ? html` · ${t("billing.compare.instalments", { count: view.own.instalments })}` : nothing}
          </p>`
        : nothing}
      ${marks.length
        ? html`<div class="marks">${marks.map((mark) => html`<span class="badge warning">${t(`billing.mark.${mark.key}`, mark.values)}</span>`)}</div>`
        : nothing}
      <div class="table-wrap">
        <table>
          <caption class="visually-hidden">${t("billing.compare.title")}</caption>
          <thead>
            <tr>
              <th scope="col"><span class="visually-hidden">${t("billing.compare.figure")}</span></th>
              <th scope="col" class="num">${t("billing.compare.bill")}</th>
              <th scope="col" class="num">${t("billing.compare.own")}</th>
              <th scope="col" class="num">${t("billing.compare.deviation")}</th>
            </tr>
          </thead>
          <tbody>
            ${rows.map((row) => {
              const billText =
                row.key === "consumption"
                  ? billConsumption()
                  : row.key === "balance"
                    ? this.signed(row.bill)
                    : row.key === "costs_at_billed_consumption"
                      ? ""
                      : this.money(row.bill);
              const ownText = row.quantity
                ? view.bill.consumptionUnit === "kWh" && view.own.consumptionKwh !== null
                  ? `${this.quantity(row.own, unit)} = ${this.quantity(view.own.consumptionKwh, "kWh")}`
                  : this.quantity(row.own, unit)
                : row.key === "balance"
                  ? this.signed(row.own)
                  : this.money(row.own);
              return html`<tr>
                <th scope="row">${t(`billing.row.${row.key}`)}${row.key === "balance" && view.bill.balanceDerived ? html` <span class="badge">${t("billing.mark.derived_short")}</span>` : nothing}</th>
                <td class="num">${billText}</td>
                <td class="num">${ownText}</td>
                <td class="num">${row.key === "costs_at_billed_consumption" || row.key === "credits" ? "" : this.deviation(row.deviation, row.quantity, unit)}</td>
              </tr>`;
            })}
          </tbody>
        </table>
      </div>
      <dl class="effects">
        <dt>${t("billing.compare.consumption_effect")}</dt>
        <dd>${this.signed(view.deviation.consumptionEffect)}</dd>
        <dt>${t("billing.compare.price_effect")}</dt>
        <dd>${this.signed(view.deviation.priceEffect)}</dd>
      </dl>
      <p class="hint" style="margin:0">${t("billing.compare.note")}</p>
    `;
  }
}

/**
 * `household-contracts-bill-form`: the form of one bill. It reports the bill
 * as `hc-form-input` and `hc-form-submit` like the item form, and while it is
 * open sends a changed bill without own problems to IFC-25 at most once per
 * PAR-15 (CFG-21).
 */
export class HcBillForm extends LitElement {
  static override properties = {
    hass: { attribute: false },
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
    form: { state: true },
    touched: { state: true },
    submitted: { state: true },
    result: { state: true },
    resultKey: { state: true },
    compareFindings: { state: true },
    pending: { state: true },
    error: { state: true },
  };

  declare hass: Hass;
  declare serviceId: string;
  /** The stored contract's ID; null for a contract of the draft not yet saved. */
  declare contractId: string | null;
  declare item: Bill;
  declare context: BillContext;
  /** The draft's findings of this bill, by field name (paths.ts). */
  declare findings: Map<string | null, Finding[]>;
  declare t: Translate;
  declare locale: string;
  declare decimalSign: string;
  declare currency: string | undefined;
  declare unit: string | null;
  declare today: string | undefined;
  declare submitLabel: string;
  declare form: BillForm;
  declare touched: Set<string>;
  declare submitted: boolean;
  declare result: BillComparison | null;
  declare resultKey: string;
  declare compareFindings: Map<string | null, Finding[]>;
  declare pending: boolean;
  declare error: string | null;
  private inputKey = "";
  /** The input of the last answer, valid or not: the same input is not sent again. */
  private answeredKey = "";
  private requested: Request | null = null;
  private initialized = false;
  private readonly uid = `b${(counter += 1)}`;
  private readonly comparer: DebouncedValidator<Request, unknown>;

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
    this.form = billForm({ period_end: "", total: "" });
    this.touched = new Set();
    this.submitted = false;
    this.result = null;
    this.resultKey = "";
    this.compareFindings = new Map();
    this.pending = false;
    this.error = null;
    this.comparer = new DebouncedValidator<Request, unknown>({
      validate: (request) => {
        this.requested = request;
        this.pending = true;
        return compareBill(this.hass, this.serviceId, this.contractId as string, request.bill);
      },
      onResult: (value) => this.onResult(value),
      onError: (error) => {
        this.pending = false;
        this.answeredKey = this.requested?.key ?? "";
        const code = errorCode(error);
        this.error = BILL_ERRORS.includes(code)
          ? this.t(`billing.error.${code}`)
          : this.t("billing.error.other", { message: errorMessage(error) });
      },
    });
  }

  static override styles = [
    baseStyles,
    fieldStyles,
    css`
      form {
        display: grid;
        gap: 14px;
      }
      .buttons {
        display: flex;
        justify-content: flex-end;
        gap: 8px;
        padding-top: 8px;
      }
      section {
        display: grid;
        gap: 8px;
        border-top: 1px solid var(--divider-color);
        padding-top: 12px;
      }
      h3 {
        margin: 0;
        font-size: 15px;
      }
    `,
  ];

  override willUpdate(): void {
    if (this.initialized || !this.item) return;
    this.initialized = true;
    this.form = billForm(this.item, this.decimalSign);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.comparer.cancel();
  }

  private build(): { bill: Bill; problems: LocalProblem[] } {
    // parseAmount reads a decimal comma as well.
    return billInput(this.item, this.form, this.context);
  }

  private change(patch: Partial<BillForm>, field: string): void {
    this.form = { ...this.form, ...patch };
    if (!this.touched.has(field)) this.touched = new Set([...this.touched, field]);
    const { bill, problems } = this.build();
    this.dispatchEvent(new CustomEvent("hc-form-input", { detail: { item: bill, problems }, bubbles: true, composed: true }));
    this.schedule(bill, problems);
  }

  /** Send a changed bill without own problems, at most once per PAR-15 (CFG-21). */
  private schedule(bill: Bill, problems: LocalProblem[]): void {
    const { key, request } = comparisonRequest(bill, problems, this.contractId, this.answeredKey);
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
    this.answeredKey = key;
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
    this.submitted = true;
    const { bill, problems } = this.build();
    if (problems.length > 0) {
      void this.updateComplete.then(() => this.renderRoot.querySelector<HTMLElement>("[aria-invalid='true']")?.focus());
      return;
    }
    this.dispatchEvent(new CustomEvent("hc-form-submit", { detail: { item: bill }, bubbles: true, composed: true }));
  }

  private cancel(): void {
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

  private messages(field: string, local: LocalProblem[], server: Map<string | null, Finding[]>): TemplateResult | typeof nothing {
    const own = local.filter((p) => p.field === field);
    const found = dedupe(server.get(field) ?? []);
    if (!own.length && !found.length) return nothing;
    return html`<ul class="messages" id="${this.uid}-${field}-msg" role="alert">
      ${own.map((p) => html`<li>${this.t(p.code === "direction_required" ? "billing.problem.direction_required" : `problem.${p.code}`)}</li>`)}
      ${found.map((f) => html`<li>${f.message || f.code}</li>`)}
    </ul>`;
  }

  private invalid(field: string, local: LocalProblem[], server: Map<string | null, Finding[]>): boolean {
    return local.some((p) => p.field === field) || (server.get(field)?.length ?? 0) > 0;
  }

  private input(
    field: keyof BillForm & string,
    type: "date" | "decimal" | "text",
    local: LocalProblem[],
    server: Map<string | null, Finding[]>,
    options: { label?: string; required?: boolean; min?: string; max?: string } = {},
  ): TemplateResult {
    const t = this.t;
    const id = `${this.uid}-${field}`;
    const invalid = this.invalid(field, local, server);
    const help = HELP.has(field) ? html`<span class="hint" id="${id}-help">${t(`billing.help.${field}`)}</span>` : nothing;
    const described = [invalid ? `${id}-msg` : "", HELP.has(field) ? `${id}-help` : ""].filter(Boolean).join(" ");
    return html`<div class="field">
      <label for=${id}>${options.label ?? t(`billing.field.${field}`)}${options.required ? " *" : ""}</label>
      <input
        id=${id}
        type=${type === "date" ? "date" : "text"}
        inputmode=${type === "decimal" ? "decimal" : nothing}
        min=${type === "date" ? options.min ?? "2000-01-01" : nothing}
        max=${type === "date" ? options.max ?? "2099-12-31" : nothing}
        maxlength=${field === "source_ref" ? "200" : nothing}
        ?required=${options.required}
        aria-required=${options.required ? "true" : "false"}
        aria-invalid=${invalid ? "true" : "false"}
        aria-describedby=${described || nothing}
        .value=${String(this.form[field] ?? "")}
        @input=${(e: Event) => this.change({ [field]: (e.target as HTMLInputElement).value } as Partial<BillForm>, field)}
      />
      ${help} ${this.messages(field, local, server)}
    </div>`;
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
    const balanceId = `${this.uid}-balance`;
    const directionId = `${this.uid}-direction`;
    const balanceInvalid = this.invalid("balance", local, server);
    return html`<form @submit=${this.submit} novalidate>
      ${general.length ? html`<ul class="messages" role="alert">${general.map((f) => html`<li>${f.message || f.code}</li>`)}</ul>` : nothing}
      <p class="hint" style="margin:0">${t("billing.form.intro")}</p>
      <div class="grid">
        ${this.input("period_end", "date", local, server, { required: true, max: yesterday })}
        ${this.input("issued", "date", local, server)}
        ${this.input("billed_from", "date", local, server, { max: yesterday })}
        ${this.input("billed_to", "date", local, server, { max: yesterday })}
      </div>
      ${billHasConsumption(category)
        ? html`<div class="grid">
            ${this.input("consumption", "decimal", local, server, {
              label: consumptionUnit ? t("billing.field.consumption_in", { unit: consumptionUnit }) : t("billing.field.consumption"),
            })}
            ${unitChoice
              ? html`<div class="field">
                  <label for="${this.uid}-unit">${t("billing.field.consumption_unit")}</label>
                  <select
                    id="${this.uid}-unit"
                    aria-describedby="${this.uid}-unit-help"
                    @change=${(e: Event) => this.change({ consumption_unit: (e.target as HTMLSelectElement).value === "kWh" ? "kWh" : "m3" }, "consumption")}
                  >
                    <option value="m3" ?selected=${this.form.consumption_unit !== "kWh"}>m³</option>
                    <option value="kWh" ?selected=${this.form.consumption_unit === "kWh"}>kWh</option>
                  </select>
                  <span class="hint" id="${this.uid}-unit-help">${t("billing.help.consumption_unit")}</span>
                </div>`
              : nothing}
          </div>`
        : nothing}
      <div class="grid">
        ${this.input("total", "decimal", local, server, { required: true, label: t(feedIn ? "billing.field.total_feed_in" : "billing.field.total") })}
        ${this.input("credits", "decimal", local, server)}
        ${this.input("advances", "decimal", local, server, { label: t(feedIn ? "billing.field.advances_feed_in" : "billing.field.advances") })}
      </div>
      <fieldset aria-describedby="${this.uid}-balance-help${balanceInvalid ? ` ${this.uid}-balance-msg` : ""}">
        <legend>${t("billing.field.balance")}</legend>
        <div class="row">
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
          <div class="field">
            <label for=${directionId}>${t("billing.field.direction")}</label>
            <select
              id=${directionId}
              aria-invalid=${local.some((p) => p.code === "direction_required") ? "true" : "false"}
              @change=${(e: Event) => this.change({ direction: (e.target as HTMLSelectElement).value as BillForm["direction"] }, "balance")}
            >
              <option value="" ?selected=${this.form.direction === ""}>${t("option.not_set")}</option>
              <option value="refund" ?selected=${this.form.direction === "refund"}>${t(`billing.direction.${directionKey("refund", category)}`)}</option>
              <option value="back_payment" ?selected=${this.form.direction === "back_payment"}>
                ${t(`billing.direction.${directionKey("back_payment", category)}`)}
              </option>
            </select>
          </div>
        </div>
        <span class="hint" id="${this.uid}-balance-help">${t(feedIn ? "billing.help.balance_feed_in" : "billing.help.balance")}</span>
        ${this.messages("balance", local, server)}
      </fieldset>
      <div class="grid">
        ${this.input("new_advance", "decimal", local, server)}
        ${this.input("new_advance_from", "date", local, server)}
      </div>
      ${this.input("source_ref", "text", local, server, { label: t("field.source_ref") })}
      <span class="hint" style="margin-top:-10px">${t("help.source_ref")}</span>
      ${this.renderComparison()}
      <div class="buttons">
        <button type="button" @click=${this.cancel}>${t("action.cancel")}</button>
        <button type="submit" class="primary">${this.submitLabel || t("action.apply")}</button>
      </div>
    </form>`;
  }

  private renderComparison(): TemplateResult {
    const t = this.t;
    let status = "";
    if (!this.contractId) status = t("billing.status.contract_unsaved");
    else if (this.pending) status = t("billing.status.comparing");
    else if (this.result && this.resultKey !== this.inputKey) status = t("billing.status.outdated");
    else if (!this.result && !this.error) status = t("billing.status.waiting");
    return html`<section aria-labelledby="${this.uid}-cmp">
      <h3 id="${this.uid}-cmp">${t("billing.compare.title")}</h3>
      <p class="hint" role="status" aria-live="polite" style="margin:0">${status}</p>
      ${this.error ? html`<p class="error-text" role="alert" style="margin:0">${this.error}</p>` : nothing}
      ${this.result
        ? html`<household-contracts-bill-comparison
            class=${this.resultKey !== this.inputKey ? "outdated" : ""}
            .view=${this.result}
            .category=${this.context.category}
            .t=${t}
            .locale=${this.locale}
            .currency=${this.currency}
          ></household-contracts-bill-comparison>`
        : nothing}
    </section>`;
  }
}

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

define("household-contracts-bill-comparison", HcBillComparison);
define("household-contracts-bill-form", HcBillForm);
