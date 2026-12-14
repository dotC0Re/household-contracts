/**
 * `household-contracts-offer`: the offer comparison of one service (CFG-17).
 * The form and the result live in this element only: leaving the view drops
 * them, and nothing is stored (F-52, SEC-08, SEC-10). "Take as follow-up
 * contract" hands the offer's contract to the service page (CFG-18).
 */

import { css, html, LitElement, nothing, svg, type TemplateResult } from "lit";

import { compareOffer, errorCode, errorMessage, type Hass } from "./api.ts";
import { linePath } from "./costs.ts";
import { addDays, localToday } from "./dates.ts";
import { displayDec, parseAmount } from "./decimal.ts";
import { define } from "./define.ts";
import { componentAmounts, rateOn } from "./draft.ts";
import { formatDate, formatDecimal, formatDelta, formatMoney, formatQuantity } from "./format.ts";
import { basesFor, componentKindsFor, DURATION_UNITS, GUARANTEE_TYPES, type LocalProblem, RENEWALS } from "./forms.ts";
import {
  basisKey,
  type BonusEntry,
  type Comparison,
  comparisonMarks,
  componentEntry,
  type ComponentEntry,
  type DurationEntry,
  emptyOfferForm,
  hasUnitPrices,
  latestStart,
  OFFER_BONUSES_MAX,
  OFFER_MONTHS_MAX,
  type OfferForm,
  offerFindings,
  offerInput,
  readComparison,
  savingChart,
  savingTone,
  switchLines,
  termAfterBonuses,
} from "./offer.ts";
import { baseStyles } from "./styles.ts";
import type { Component, Contract, Finding, TaxPeriod } from "./types.ts";
import { DebouncedValidator } from "./validator.ts";

type Translate = (key: string, values?: Record<string, string | number>) => string;

interface Request {
  key: string;
  offer: Record<string, unknown>;
  consumption: number | null;
}

/** Known error codes of IFC-20 with a text of their own. */
const ERRORS = ["offer_not_possible", "meter_unreadable", "scale_not_possible", "calculation_failed", "unknown_service"];

/** The detail of `hc-offer-take`. */
export interface OfferTake {
  contract: Contract;
  contractKey: string | null;
  start: string;
}

let counter = 0;

export class HcOffer extends LitElement {
  static override properties = {
    hass: { attribute: false },
    serviceId: { attribute: false },
    category: { attribute: false },
    unit: { attribute: false },
    meter: { attribute: false },
    taxPeriods: { attribute: false },
    today: { attribute: false },
    currency: { attribute: false },
    t: { attribute: false },
    locale: { attribute: false },
    form: { state: true },
    touched: { state: true },
    result: { state: true },
    resultKey: { state: true },
    findings: { state: true },
    pending: { state: true },
    error: { state: true },
  };

  declare hass: Hass;
  declare serviceId: string;
  declare category: string;
  declare unit: string | null;
  declare meter: boolean;
  declare taxPeriods: TaxPeriod[];
  declare today: string | undefined;
  declare currency: string | undefined;
  declare t: Translate;
  declare locale: string;
  declare form: OfferForm;
  declare touched: Set<string>;
  declare result: Comparison | null;
  declare resultKey: string;
  declare findings: Map<string | null, Finding[]>;
  declare pending: boolean;
  declare error: string | null;
  private inputKey = "";
  /** The input of the last answer, valid or not: the same input is not sent again. */
  private answeredKey = "";
  private readonly uid = `o${(counter += 1)}`;
  private readonly comparer: DebouncedValidator<Request, unknown>;
  private requested: Request | null = null;

  constructor() {
    super();
    this.t = (key) => key;
    this.locale = "en";
    this.category = "other";
    this.unit = null;
    this.meter = false;
    this.taxPeriods = [];
    this.form = emptyOfferForm("other");
    this.touched = new Set();
    this.result = null;
    this.resultKey = "";
    this.findings = new Map();
    this.pending = false;
    this.error = null;
    this.comparer = new DebouncedValidator<Request, unknown>({
      validate: (request) => {
        this.requested = request;
        this.pending = true;
        return compareOffer(this.hass, this.serviceId, request.offer, request.consumption);
      },
      onResult: (value) => this.onResult(value),
      onError: (error) => {
        this.pending = false;
        const code = errorCode(error);
        this.error = ERRORS.includes(code) ? this.t(`offer.error.${code}`) : this.t("offer.error.other", { message: errorMessage(error) });
      },
    });
  }

  private initialized = false;

  override willUpdate(): void {
    if (!this.initialized && this.category) {
      this.initialized = true;
      this.form = emptyOfferForm(this.category);
    }
  }

  override disconnectedCallback(): void {
    // Leaving the view drops the offer (F-52): no request keeps running for it.
    this.comparer.cancel();
    super.disconnectedCallback();
  }

  static override styles = [
    baseStyles,
    css`
      :host {
        display: grid;
        gap: 16px;
      }
      .section {
        display: grid;
        gap: 12px;
      }
      .section-head {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        align-items: center;
        justify-content: space-between;
      }
      .grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
        gap: 12px;
        align-items: start;
      }
      .field {
        display: grid;
        gap: 4px;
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
        gap: 10px;
        min-width: 0;
      }
      .pair {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 8px;
      }
      .row {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
        gap: 8px;
        align-items: start;
        border-top: 1px solid var(--divider-color);
        padding-top: 10px;
      }
      .row:first-of-type {
        border-top: 0;
        padding-top: 0;
      }
      .check {
        display: flex;
        gap: 8px;
        align-items: center;
        color: var(--primary-text-color);
        font-size: 14px;
        min-height: 36px;
      }
      .hint {
        font-size: 12px;
        color: var(--secondary-text-color);
      }
      .messages {
        margin: 0;
        padding: 0;
        list-style: none;
        color: var(--error-color);
        font-size: 13px;
      }
      .outdated {
        opacity: 0.55;
      }
      .table-wrap {
        overflow-x: auto;
      }
      .marks {
        margin: 0;
        padding: 0;
        list-style: none;
        display: grid;
        gap: 4px;
      }
      .marks li {
        border-inline-start: 3px solid var(--info-color, var(--primary-color));
        padding: 2px 8px;
      }
      .marks li.warning {
        border-inline-start-color: var(--warning-color);
      }
      .terms {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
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
      .saving {
        font-size: 20px;
        font-weight: 500;
      }
      .better {
        color: var(--success-color);
      }
      .worse {
        color: var(--error-color);
      }
      .note {
        font-size: 12px;
        color: var(--secondary-text-color);
        margin: 0;
      }
      figure {
        margin: 0;
      }
      .chart svg {
        display: block;
        width: 100%;
        height: auto;
        overflow: visible;
      }
      .chart text {
        fill: var(--secondary-text-color);
        font-size: 11px;
      }
      .chart .grid {
        stroke: var(--divider-color);
      }
      .chart .axis {
        stroke: var(--secondary-text-color);
      }
      .chart .line {
        fill: none;
        stroke: var(--primary-color);
        stroke-width: 2;
      }
      .chart .bonus {
        stroke: var(--accent-color, #ff9800);
        stroke-dasharray: 3 3;
      }
      .chart .bonus-dot {
        fill: var(--accent-color, #ff9800);
      }
      .legend {
        display: flex;
        flex-wrap: wrap;
        gap: 4px 16px;
        margin: 8px 0 0;
        padding: 0;
        list-style: none;
        font-size: 12px;
        color: var(--secondary-text-color);
      }
      .legend li {
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }
      .legend svg {
        width: 18px;
        height: 12px;
      }
    `,
  ];

  // --- Input -----------------------------------------------------------------------

  private todayDate(): string {
    return this.today ?? localToday();
  }

  private change(patch: Partial<OfferForm>, field: string): void {
    this.form = { ...this.form, ...patch };
    if (!this.touched.has(field)) this.touched = new Set([...this.touched, field]);
    this.schedule();
  }

  /** Send the changed form at most once per PAR-15, when it has no own problems. */
  private schedule(): void {
    const { offer, consumption, problems } = offerInput(this.form, this.category);
    const key = JSON.stringify([offer, consumption]);
    this.inputKey = key;
    if (problems.length > 0) {
      this.comparer.cancel();
      this.pending = false;
      return;
    }
    if (key === this.answeredKey) {
      this.comparer.cancel();
      this.pending = false;
      return;
    }
    this.pending = true;
    this.error = null;
    this.comparer.schedule({ key, offer, consumption });
  }

  private onResult(value: unknown): void {
    this.pending = false;
    this.error = null;
    const outcome = readComparison(value);
    const key = this.requested?.key ?? "";
    this.answeredKey = key;
    if (!outcome.valid) {
      // The shown result, if any, stays that of an earlier input (outdated).
      this.findings = offerFindings(outcome.findings);
      return;
    }
    this.findings = new Map();
    this.result = outcome;
    this.resultKey = key;
  }

  private setComponent(index: number, patch: Partial<ComponentEntry>): void {
    const components = this.form.components.slice();
    components[index] = { ...components[index], ...patch };
    this.change({ components }, `components[${index}].amount`);
  }

  private setBonus(index: number, patch: Partial<BonusEntry>, field: string): void {
    const bonuses = this.form.bonuses.slice();
    bonuses[index] = { ...bonuses[index], ...patch };
    this.change({ bonuses }, `bonuses[${index}].${field}`);
  }

  /** The tax rate on the offer's start (typed, else the earliest start, else tomorrow). */
  private rateDay(): string {
    return this.form.start || this.result?.switchDates.earliestStart || addDays(this.todayDate(), 1);
  }

  private take(): void {
    const result = this.result;
    if (!result?.contract) return;
    const detail: OfferTake = { contract: result.contract, contractKey: result.current?.contractKey ?? null, start: result.start };
    this.dispatchEvent(new CustomEvent("hc-offer-take", { detail, bubbles: true, composed: true }));
  }

  private back(): void {
    this.dispatchEvent(new CustomEvent("hc-offer-back", { bubbles: true, composed: true }));
  }

  // --- Form ------------------------------------------------------------------------

  private problems(): LocalProblem[] {
    return offerInput(this.form, this.category).problems.filter((p) => this.touched.has(p.field) || p.code !== "required");
  }

  private messages(field: string, local: LocalProblem[]): TemplateResult | typeof nothing {
    const own = local.filter((p) => p.field === field);
    const server = this.findings.get(field) ?? [];
    if (!own.length && !server.length) return nothing;
    return html`<ul class="messages" id="${this.uid}-${field}-msg" role="alert">
      ${own.map((p) => html`<li>${this.t(`problem.${p.code}`)}</li>`)}
      ${server.map((f) => html`<li>${f.message || f.code}</li>`)}
    </ul>`;
  }

  private invalid(field: string, local: LocalProblem[]): boolean {
    return local.some((p) => p.field === field) || (this.findings.get(field)?.length ?? 0) > 0;
  }

  private input(
    field: string,
    label: string,
    value: string,
    set: (value: string) => void,
    local: LocalProblem[],
    options: { type?: string; min?: string; max?: string; required?: boolean; help?: string | TemplateResult; numeric?: boolean; decimal?: boolean } = {},
  ): TemplateResult {
    const id = `${this.uid}-${field}`;
    const invalid = this.invalid(field, local);
    return html`<div class="field">
      <label for=${id}>${label}${options.required ? " *" : ""}</label>
      <input
        id=${id}
        type=${options.type ?? "text"}
        min=${options.min ?? nothing}
        max=${options.max ?? nothing}
        step=${options.numeric ? "1" : nothing}
        maxlength=${options.type === undefined && !options.decimal && !options.numeric ? "100" : nothing}
        inputmode=${options.decimal ? "decimal" : options.numeric ? "numeric" : nothing}
        aria-required=${options.required ? "true" : "false"}
        aria-invalid=${invalid ? "true" : "false"}
        aria-describedby=${invalid ? `${id}-msg` : nothing}
        .value=${value}
        @input=${(e: Event) => set((e.target as HTMLInputElement).value)}
      />
      ${options.help ? html`<span class="hint">${options.help}</span>` : nothing} ${this.messages(field, local)}
    </div>`;
  }

  private durationField(field: "notice_period" | "renewal_notice", local: LocalProblem[]): TemplateResult {
    const t = this.t;
    const value: DurationEntry = this.form[field];
    const invalid = this.invalid(field, local);
    return html`<fieldset>
      <legend>${t(`field.${field}`)}</legend>
      <div class="pair">
        <input
          type="number"
          min="0"
          step="1"
          inputmode="numeric"
          aria-label=${t("field.duration_number")}
          aria-invalid=${invalid ? "true" : "false"}
          .value=${value.number}
          @input=${(e: Event) => this.change({ [field]: { ...value, number: (e.target as HTMLInputElement).value } }, field)}
        />
        <select
          aria-label=${t("field.duration_unit")}
          @change=${(e: Event) => this.change({ [field]: { ...value, unit: (e.target as HTMLSelectElement).value } }, field)}
        >
          ${DURATION_UNITS.map((u) => html`<option value=${u} ?selected=${value.unit === u}>${t(`unit.${u}`)}</option>`)}
        </select>
      </div>
      ${this.messages(field, local)}
    </fieldset>`;
  }

  private renderForm(local: LocalProblem[]): TemplateResult {
    const t = this.t;
    const form = this.form;
    const today = this.todayDate();
    const unitPrices = hasUnitPrices(this.category);
    const earliest = this.result?.switchDates.earliestStart;
    const general = this.findings.get(null) ?? [];
    return html`<form class="section" novalidate @submit=${(e: Event) => e.preventDefault()}>
      ${general.length
        ? html`<ul class="messages" role="alert">${general.map((f) => html`<li>${f.message || f.code}</li>`)}</ul>`
        : nothing}
      <div class="grid">
        ${this.input("supplier", t("field.supplier"), form.supplier, (v) => this.change({ supplier: v }, "supplier"), local, { required: true })}
        ${this.input("tariff", t("field.tariff"), form.tariff, (v) => this.change({ tariff: v }, "tariff"), local)}
        ${this.input("start", t("field.start"), form.start, (v) => this.change({ start: v }, "start"), local, {
          type: "date",
          min: addDays(today, 1),
          max: latestStart(today),
          help: earliest ? t("offer.help.start", { date: formatDate(earliest, this.locale) }) : t("offer.help.start_unknown"),
        })}
        ${unitPrices
          ? this.input(
              "consumption",
              t("offer.field.consumption", { unit: this.unit ?? "" }),
              form.consumption,
              (v) => this.change({ consumption: v }, "consumption"),
              local,
              { decimal: true, help: t(this.meter ? "offer.help.consumption_meter" : "offer.help.consumption_no_meter") },
            )
          : nothing}
      </div>
      ${this.renderComponents(local)}
      <div class="grid">
        ${this.input("minimum_term", t("offer.field.minimum_term"), form.minimum_term, (v) => this.change({ minimum_term: v }, "minimum_term"), local, {
          type: "number",
          min: "0",
          max: String(OFFER_MONTHS_MAX),
          numeric: true,
          help: t("offer.help.minimum_term"),
        })}
        <div class="field">
          <label for="${this.uid}-renewal">${t("field.renewal")}</label>
          <select id="${this.uid}-renewal" @change=${(e: Event) => this.change({ renewal: (e.target as HTMLSelectElement).value }, "renewal")}>
            ${RENEWALS.map((r) => html`<option value=${r} ?selected=${form.renewal === r}>${t(`option.renewal.${r}`)}</option>`)}
          </select>
          ${this.messages("renewal", local)}
        </div>
        ${this.durationField("notice_period", local)}
        ${form.renewal === "indefinite" ? this.durationField("renewal_notice", local) : nothing}
        ${form.renewal === "fixed"
          ? this.input("renewal_months", t("field.renewal_months"), form.renewal_months, (v) => this.change({ renewal_months: v }, "renewal_months"), local, {
              type: "number",
              min: "1",
              numeric: true,
            })
          : nothing}
        <div class="field">
          <label for="${this.uid}-gt">${t("field.guarantee_type")}</label>
          <select id="${this.uid}-gt" @change=${(e: Event) => this.change({ guarantee_type: (e.target as HTMLSelectElement).value }, "guarantee_type")}>
            <option value="" ?selected=${form.guarantee_type === ""}>${t("option.not_set")}</option>
            ${GUARANTEE_TYPES.map((g) => html`<option value=${g} ?selected=${form.guarantee_type === g}>${t(`option.guarantee_type.${g}`)}</option>`)}
          </select>
          ${this.messages("guarantee_type", local)}
        </div>
        ${this.input("guarantee_months", t("offer.field.guarantee_months"), form.guarantee_months, (v) => this.change({ guarantee_months: v }, "guarantee_months"), local, {
          type: "number",
          min: "0",
          max: String(OFFER_MONTHS_MAX),
          numeric: true,
        })}
      </div>
      ${this.renderBonuses(local)}
    </form>`;
  }

  private renderComponents(local: LocalProblem[]): TemplateResult {
    const t = this.t;
    const day = this.rateDay();
    const rate = rateOn(this.taxPeriods, day);
    const kinds = componentKindsFor(this.category);
    return html`<fieldset>
      <legend>${t("field.components")} *</legend>
      <span class="hint"
        >${rate === null
          ? t("offer.help.no_tax_rate", { date: formatDate(day, this.locale) })
          : t("offer.help.tax_rate", { date: formatDate(day, this.locale), rate: formatDecimal(rate, this.locale) })}</span
      >
      ${this.form.components.map((row, index) => {
        const prefix = `components[${index}]`;
        const id = `${this.uid}-c${index}`;
        const amountField = `${prefix}.amount`;
        const parsed = parseAmount(row.text);
        const entered: Component | null =
          parsed === null
            ? null
            : row.mode === "gross" && row.taxed
              ? { kind: row.kind, basis: row.basis, taxed: true, gross: parsed, includes_tax: true }
              : { kind: row.kind, basis: row.basis, taxed: row.taxed, net: parsed };
        const amounts = entered ? componentAmounts(entered, rate) : { net: null, gross: null };
        const other = row.mode === "gross" ? amounts.net : amounts.gross;
        const invalid = this.invalid(amountField, local);
        return html`<div class="row" role="group" aria-label=${t("price.component_n", { n: index + 1 })}>
          <div class="field">
            <label for="${id}-kind">${t("field.kind")}</label>
            <select
              id="${id}-kind"
              @change=${(e: Event) => {
                const kind = (e.target as HTMLSelectElement).value;
                const bases = basesFor(kind);
                this.setComponent(index, { kind, basis: bases.includes(row.basis) ? row.basis : bases[0] });
              }}
            >
              ${kinds.map((k) => html`<option value=${k} ?selected=${row.kind === k}>${t(`option.component_kind.${k}`)}</option>`)}
            </select>
          </div>
          <div class="field">
            <label for="${id}-basis">${t("field.basis")}</label>
            <select id="${id}-basis" @change=${(e: Event) => this.setComponent(index, { basis: (e.target as HTMLSelectElement).value })}>
              ${basesFor(row.kind).map((b) => html`<option value=${b} ?selected=${row.basis === b}>${t(`option.basis.${b}`)}</option>`)}
            </select>
          </div>
          ${row.kind === "other_fixed"
            ? html`<div class="field">
                <label for="${id}-label">${t("field.component_label")}</label>
                <input id="${id}-label" maxlength="100" .value=${row.label} @input=${(e: Event) => this.setComponent(index, { label: (e.target as HTMLInputElement).value })} />
              </div>`
            : nothing}
          <div class="field">
            <label for="${id}-mode">${t("field.entry_mode")}</label>
            <select
              id="${id}-mode"
              ?disabled=${!row.taxed}
              @change=${(e: Event) => {
                const mode = (e.target as HTMLSelectElement).value as ComponentEntry["mode"];
                // Show the same amount in the other mode, so switching changes nothing.
                const text = other === null ? row.text : displayDec(other).replace(".", this.decimalSign());
                this.setComponent(index, { mode, text });
              }}
            >
              <option value="gross" ?selected=${row.mode === "gross"}>${t("price.includes_tax")}</option>
              <option value="net" ?selected=${row.mode === "net"}>${t("price.excludes_tax")}</option>
            </select>
          </div>
          <div class="field">
            <label for="${id}-amount">${t("field.amount")} *</label>
            <input
              id="${id}-amount"
              inputmode="decimal"
              aria-required="true"
              aria-invalid=${invalid ? "true" : "false"}
              aria-describedby=${invalid ? `${this.uid}-${amountField}-msg` : `${id}-other`}
              .value=${row.text}
              @input=${(e: Event) => this.setComponent(index, { text: (e.target as HTMLInputElement).value })}
            />
            <span class="hint" id="${id}-other"
              >${row.taxed
                ? html`${row.mode === "gross" ? t("price.net") : t("price.gross")}:
                  ${other === null ? "–" : formatDecimal(displayDec(other), this.locale)}`
                : t("price.untaxed")}</span
            >
          </div>
          <div class="field">
            <label class="check"
              ><input
                type="checkbox"
                .checked=${row.taxed}
                @change=${(e: Event) => this.setComponent(index, { taxed: (e.target as HTMLInputElement).checked })}
              />${t("field.taxed")}</label
            >
            <button type="button" class="small danger" @click=${() => this.change({ components: this.form.components.filter((_, i) => i !== index) }, "components")}>
              ${t("action.remove_component")}
            </button>
          </div>
          ${this.messages(prefix, local)} ${this.messages(`${prefix}.label`, local)} ${this.messages(amountField, local)}
        </div>`;
      })}
      <div class="actions">
        <button type="button" class="small" @click=${() => this.change({ components: [...this.form.components, componentEntry(kinds[0])] }, "components")}>
          ${t("action.add_component")}
        </button>
      </div>
      ${this.messages("components", local)}
    </fieldset>`;
  }

  private renderBonuses(local: LocalProblem[]): TemplateResult {
    const t = this.t;
    const bonuses = this.form.bonuses;
    return html`<fieldset>
      <legend>${t("section.bonuses")}</legend>
      <span class="hint">${t("offer.help.bonuses")}</span>
      ${bonuses.map((bonus, index) => {
        const prefix = `bonuses[${index}]`;
        return html`<div class="row" role="group" aria-label=${t("offer.bonus_n", { n: index + 1 })}>
          ${this.input(`${prefix}.label`, t("field.label"), bonus.label, (v) => this.setBonus(index, { label: v }, "label"), local, { required: true })}
          ${this.input(`${prefix}.amount`, t("field.amount"), bonus.amount, (v) => this.setBonus(index, { amount: v }, "amount"), local, {
            required: true,
            decimal: true,
          })}
          ${this.input(`${prefix}.after_months`, t("offer.field.after_months"), bonus.after_months, (v) => this.setBonus(index, { after_months: v }, "after_months"), local, {
            type: "number",
            min: "0",
            max: String(OFFER_MONTHS_MAX),
            numeric: true,
            required: true,
          })}
          <div class="field">
            <button type="button" class="small danger" @click=${() => this.change({ bonuses: bonuses.filter((_, i) => i !== index) }, "bonuses")}>
              ${t("offer.action.remove_bonus")}
            </button>
          </div>
          ${this.messages(prefix, local)}
        </div>`;
      })}
      <div class="actions">
        <button
          type="button"
          class="small"
          ?disabled=${bonuses.length >= OFFER_BONUSES_MAX}
          @click=${() => this.change({ bonuses: [...bonuses, { label: "", amount: "", after_months: "0" }] }, "bonuses")}
        >
          ${t("offer.action.add_bonus")}
        </button>
      </div>
      ${this.messages("bonuses", local)}
    </fieldset>`;
  }

  private decimalSign(): string {
    return new Intl.NumberFormat(this.locale).formatToParts(1.5).find((p) => p.type === "decimal")?.value ?? ".";
  }

  // --- Result ----------------------------------------------------------------------

  private status(local: LocalProblem[]): string {
    const t = this.t;
    if (this.pending) return t("offer.status.computing");
    if (offerInput(this.form, this.category).problems.length > 0) {
      return local.length > 0 ? t("offer.status.findings") : t("offer.status.incomplete_form");
    }
    if (this.findings.size > 0) return t("offer.status.findings");
    if (this.result && this.resultKey !== this.inputKey) return t("offer.status.outdated");
    return "";
  }

  private money(value: number | null): string {
    return formatMoney(value, this.result?.currency ?? this.currency, this.locale);
  }

  private monthRef(ref: Comparison["breakEven"], horizon: number): string {
    const t = this.t;
    if (!ref) return t("offer.result.none_within", { count: horizon });
    return ref.last
      ? t("offer.result.month_ref", { month: ref.month, date: formatDate(ref.last, this.locale) })
      : t("offer.result.month_only", { month: ref.month });
  }

  private renderResult(view: Comparison): TemplateResult {
    const t = this.t;
    const loc = this.locale;
    const marks = comparisonMarks(view, this.category);
    const term = termAfterBonuses(view);
    const current = view.current;
    const cell = (value: number | null) => html`<td class="num">${this.money(value)}</td>`;
    const row = (key: string, a: number | null, b: number | null, strong = false) =>
      html`<tr>
        <th scope="row">${strong ? html`<strong>${t(key)}</strong>` : t(key)}</th>
        ${current ? cell(a) : html`<td class="num">–</td>`} ${cell(b)}
      </tr>`;
    const tone = (value: number | null) => savingTone(value);
    const savings = [
      ["offer.result.saving_per_year", view.savingPerYear, {}],
      ["offer.result.saving_over_term", view.savingOverTerm, { count: view.termMonths }],
    ] as const;
    const currency = view.currency ?? this.currency;
    return html`<div class="section ${this.resultKey !== this.inputKey ? "outdated" : ""}">
      ${marks.length
        ? html`<ul class="marks">
            ${marks.map(
              (m) => html`<li class=${m.level}>${t(m.key, { count: m.count ?? 0, date: m.date ? formatDate(m.date, loc) : "–" })}</li>`,
            )}
          </ul>`
        : nothing}
      ${current
        ? html`<dl class="terms">
            ${savings.map(([key, value, values]) => {
              const kind = tone(value);
              return html`<div>
                <dt>${t(key, values)}</dt>
                <dd class="saving ${kind}">${formatDelta(value, currency, loc)}</dd>
                <dd class="hint">${kind === "none" ? "–" : t(`offer.result.${kind}`)}</dd>
              </div>`;
            })}
            <div>
              <dt>${t("offer.result.break_even")}</dt>
              <dd>${this.monthRef(view.breakEven, view.horizonMonths)}</dd>
            </div>
            <div>
              <dt>${t("offer.result.advantage_ends")}</dt>
              <dd>${this.monthRef(view.advantageEnds, view.horizonMonths)}</dd>
            </div>
          </dl>`
        : nothing}
      <div class="table-wrap">
        <table>
          <caption class="hint" style="text-align:start;padding-bottom:4px">
            ${t("offer.result.first_year", { first: formatDate(view.firstYear.first, loc), last: formatDate(view.firstYear.last, loc) })}
            · ${t("offer.result.term", { count: view.termMonths })}
          </caption>
          <thead>
            <tr>
              <th scope="col"><span class="visually-hidden">${t("offer.column.item")}</span></th>
              <th scope="col" class="num">
                ${t("offer.column.current")}${current ? html`<br /><span class="hint">${contractName(current.supplier, current.tariff)}</span>` : nothing}
              </th>
              <th scope="col" class="num">${t("offer.column.offer")}<br /><span class="hint">${contractName(this.form.supplier.trim(), this.form.tariff.trim() || null)}</span></th>
            </tr>
          </thead>
          <tbody>
            ${row("offer.row.fixed", current?.fixed ?? null, view.offer.fixed)}
            ${row("offer.row.consumption_costs", current?.consumptionCosts ?? null, view.offer.consumptionCosts)}
            ${row("offer.row.total", current?.total ?? null, view.offer.total, true)}
            <tr>
              <th scope="row">${t("offer.row.bonuses")}</th>
              <td class="num">–</td>
              <td class="num">${this.money(view.bonusesInTerm)}</td>
            </tr>
            ${row("offer.row.term_costs", term.current, term.offer, true)}
          </tbody>
        </table>
      </div>
      <p>
        <strong>${t("offer.basis.label")}:</strong>
        ${t(basisKey(view, this.category), {
          count: view.basis.basisDays ?? 0,
          consumption: formatQuantity(view.basis.consumption, view.unit ?? this.unit, loc),
        })}
      </p>
      ${this.renderSwitch(view)} ${this.renderChart(view)}
      <p class="note">${t("offer.note")}</p>
      <div class="actions">
        <button class="primary" ?disabled=${!view.contract || this.resultKey !== this.inputKey} @click=${this.take}>${t("offer.action.take")}</button>
        <span class="hint">${t("offer.help.take")}</span>
      </div>
    </div>`;
  }

  private renderSwitch(view: Comparison): TemplateResult {
    const t = this.t;
    const lines = switchLines(view);
    const sentences = lines.filter((l) => l.date === undefined && l.count === undefined);
    const values = lines.filter((l) => l.date !== undefined || l.count !== undefined);
    return html`<div class="section">
      <h3>${t("offer.switch.title")}</h3>
      <dl class="terms">
        ${values.map(
          (line) => html`<div>
            <dt>${t(line.key)}</dt>
            <dd>${line.count !== undefined ? t("offer.switch.days", { count: line.count }) : formatDate(line.date, this.locale)}</dd>
          </div>`,
        )}
      </dl>
      ${sentences.map((line) => html`<p style="margin:0">${t(line.key)}</p>`)}
      <p class="note">${t("offer.switch.note")}</p>
    </div>`;
  }

  private renderChart(view: Comparison): TemplateResult | typeof nothing {
    if (!view.current || view.months.length === 0) return nothing;
    const t = this.t;
    const chart = savingChart(view);
    const currency = view.currency ?? this.currency;
    const axisMoney = (value: number) => formatMoney(value, currency, this.locale, 0).replace(/[.,]00(?=\D*$)/, "");
    const right = chart.left + chart.plotWidth;
    const bottom = chart.top + chart.plotHeight;
    return html`<figure class="chart">
      <figcaption><h3>${t("offer.chart.title")}</h3></figcaption>
      <svg viewBox="0 0 ${chart.width} ${chart.height}" aria-hidden="true" focusable="false">
        ${chart.ticks.map(
          (tick) => svg`<line class=${tick.value === 0 ? "axis" : "grid"} x1=${chart.left} x2=${right} y1=${tick.y} y2=${tick.y}></line>
            <text x=${chart.left - 6} y=${tick.y + 4} text-anchor="end">${axisMoney(tick.value)}</text>`,
        )}
        ${chart.bonuses.map((b) => svg`<line class="bonus" x1=${b.x} x2=${b.x} y1=${chart.top} y2=${bottom}></line>`)}
        <path class="line" d=${linePath(chart.points)}></path>
        ${chart.bonuses.map((b) => {
          const point = chart.points[view.months.findIndex((m) => m.month === b.month)];
          return point ? svg`<circle class="bonus-dot" cx=${point.x} cy=${point.y} r="3.5"></circle>` : nothing;
        })}
        ${chart.labels.map((l) => svg`<text x=${l.x} y=${chart.height - 6} text-anchor="middle">${l.month}</text>`)}
      </svg>
      <ul class="legend">
        <li>
          <svg viewBox="0 0 18 12" aria-hidden="true"><path d="M1 6H17" style="stroke:var(--primary-color);stroke-width:2;fill:none"></path></svg>${t("offer.chart.line")}
        </li>
        ${chart.bonuses.length
          ? html`<li>
              <svg viewBox="0 0 18 12" aria-hidden="true"><circle cx="9" cy="6" r="3.5" style="fill:var(--accent-color, #ff9800)"></circle></svg>${t("offer.chart.bonus")}
            </li>`
          : nothing}
        <li>${t("offer.chart.axis")}</li>
      </ul>
      <div class="visually-hidden">
        <table>
        <caption>${t("offer.chart.values")}</caption>
        <thead>
          <tr>
            <th scope="col">${t("offer.chart.month")}</th>
            <th scope="col">${t("offer.column.current")}</th>
            <th scope="col">${t("offer.column.offer")}</th>
            <th scope="col">${t("section.bonuses")}</th>
            <th scope="col">${t("offer.chart.cumulative")}</th>
          </tr>
        </thead>
        <tbody>
          ${view.months.map(
            (m) => html`<tr>
              <th scope="row">${m.last ? t("offer.result.month_ref", { month: m.month, date: formatDate(m.last, this.locale) }) : m.month}</th>
              <td>${this.money(m.current)}</td>
              <td>${this.money(m.offer)}</td>
              <td>${m.bonuses ? this.money(m.bonuses) : "–"}</td>
              <td>${formatDelta(m.cumulative, currency, this.locale)}</td>
            </tr>`,
          )}
        </tbody>
        </table>
      </div>
    </figure>`;
  }

  protected override render() {
    const t = this.t;
    const local = this.problems();
    const status = this.status(local);
    return html`<section class="card section" aria-labelledby="${this.uid}-h">
        <div class="section-head">
          <h2 id="${this.uid}-h">${t("offer.title")}</h2>
          <button @click=${this.back}>${t("action.back")}</button>
        </div>
        <p class="muted" style="margin:0">${t("offer.intro")}</p>
        ${this.renderForm(local)}
      </section>
      <section class="card section" aria-labelledby="${this.uid}-r">
        <div class="section-head">
          <h2 id="${this.uid}-r">${t("offer.result.title")}</h2>
          <span class="muted" role="status" aria-live="polite">${status}</span>
        </div>
        ${this.error ? html`<p class="error-text" role="alert">${this.error}</p>` : nothing}
        ${this.result ? this.renderResult(this.result) : html`<p class="muted">${t("offer.result.empty")}</p>`}
      </section>`;
  }
}

function contractName(supplier: string, tariff: string | null): string {
  return [supplier, tariff].filter(Boolean).join(" ") || "–";
}

define("household-contracts-offer", HcOffer);
