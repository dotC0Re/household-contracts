/**
 * `household-contracts-offer`, the offer comparison of one service. The form
 * and the result live in this element only: leaving the view drops them and
 * nothing is stored. Prices come first, with compact component rows; the
 * terms and the bonuses sit in groups with a summary; the result is one line
 * that expands to its table, switch dates and chart. "Take as follow-up
 * contract" hands the offer's contract to the service page.
 *
 * Spec: CFG-17, CFG-18, CFG-27, CFG-29, F-52, SEC-08, SEC-10.
 */

import { css, html, LitElement, nothing, type TemplateResult } from "lit";

import type { Translate } from "../../core/i18n.ts";
import { compareOffer, describeError, type Hass } from "../../core/api.ts";
import { addDays, localToday } from "../../core/dates.ts";
import { define } from "../../core/define.ts";
import { switchMode } from "../../forms/component-entry.ts";
import { componentRows, type RowMessages } from "../../forms/components-editor.ts";
import { durationField, type FieldState, fieldGroup, fieldMessages, GroupState, inputField } from "../../forms/controls.ts";
import { durationText } from "../../forms/group-summary.ts";
import { CHEVRON_ICON, icon } from "../../ui/icons.ts";
import { renderSavingChart, savingChartStyles } from "./saving-chart.ts";
import { ChartWidthController } from "../../ui/chart-width.ts";
import { rateOn } from "../../draft/contract-rules.ts";
import {
  contractLabel,
  decimalSign,
  formatDate,
  formatDecimal,
  formatDelta,
  formatMoney,
  formatQuantity,
} from "../../core/format.ts";
import {
  componentKindsFor,
  DURATION_UNITS,
  GUARANTEE_TYPES,
  hasUnitPrices,
  LABEL_MAX,
  RENEWALS,
} from "../../core/domain.ts";
import type { LocalProblem } from "../../forms/field-specs.ts";
import {
  basisKey,
  OFFER_ERROR_TEXTS,
  type BonusEntry,
  type OfferComparison,
  offerMarks,
  componentEntry,
  type ComponentEntry,
  type DurationEntry,
  emptyOfferForm,
  latestStart,
  OFFER_BONUSES_MAX,
  OFFER_MONTHS_MAX,
  type OfferForm,
  offerFindings,
  offerInput,
  readOfferComparison,
  savingTone,
  switchLines,
  termAfterBonuses,
  offerStatus,
} from "./offer.ts";
import { baseStyles } from "../../ui/styles/base.ts";
import { chartStyles } from "../../ui/styles/chart.ts";
import { formStyles } from "../../ui/styles/form.ts";
import { layoutStyles } from "../../ui/styles/layout.ts";
import { tableStyles } from "../../ui/styles/table.ts";
import type { Contract, Finding, TaxPeriod } from "../../core/types.ts";
import { LatestRequest } from "../../draft/latest-request.ts";

interface Request {
  key: string;
  offer: Record<string, unknown>;
  consumption: number | null;
}

/** The fields of the group "Terms" (CFG-29). */
const TERM_FIELDS = ["minimum_term", "renewal", "notice_period", "renewal_notice", "renewal_months", "guarantee_type", "guarantee_months"] as const;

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
  declare result: OfferComparison | null;
  declare resultKey: string;
  declare findings: Map<string | null, Finding[]>;
  declare pending: boolean;
  declare error: string | null;
  private inputKey = "";
  private readonly uid = `o${(counter += 1)}`;
  private readonly groups = new GroupState();
  /** The saving chart is laid out at its real width (CFG-33). */
  private readonly chartWidth = new ChartWidthController(this);
  private readonly comparer: LatestRequest<Request, unknown>;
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
    this.comparer = new LatestRequest<Request, unknown>({
      request: (request) => {
        this.requested = request;
        this.pending = true;
        return compareOffer(this.hass, this.serviceId, request.offer, request.consumption);
      },
      onResult: (value) => this.onResult(value),
      onError: (error) => {
        this.pending = false;
        this.error = describeError(error, this.t, OFFER_ERROR_TEXTS);
      },
      keyOf: (request) => request.key,
    });
  }

  private initialized = false;

  /**
   * Starts the form for the service's category once; the view lives as long
   * as the offer, and a later category change cannot happen while it is open
   * (the category is immutable, DAT-02) (U-19).
   */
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
    tableStyles,
    layoutStyles,
    formStyles,
    chartStyles,
    savingChartStyles,
    css`
      :host {
        display: grid;
        gap: 16px;
      }
      .section {
        display: grid;
        gap: 12px;
      }
      .grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
        gap: 12px;
        align-items: start;
      }
      fieldset {
        display: grid;
        gap: 10px;
        min-width: 0;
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
      .component:first-of-type {
        padding-top: 0;
      }
      .component-grid {
        grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
      }
      .check {
        min-height: 36px;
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
      .bonuses {
        display: grid;
        gap: 10px;
      }
      .result-line {
        border: 1px solid var(--divider-color);
        border-radius: var(--hc-field-radius, 4px);
      }
      .result-line > summary {
        display: flex;
        align-items: center;
        gap: 8px;
        min-height: var(--hc-touch-min, 40px);
        padding: 8px 12px;
        font-weight: 500;
      }
      .result-line > summary > span {
        flex: 1;
        min-width: 0;
      }
      .result-body {
        display: grid;
        gap: 12px;
        padding: 0 12px 12px;
      }
      .marks li.warning {
        border-inline-start-color: var(--warning-color);
      }
      .terms {
        grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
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
      caption.hint {
        text-align: start;
        padding-bottom: 4px;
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
    if (key === this.comparer.answeredKey) {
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
    const outcome = readOfferComparison(value);
    const key = this.requested?.key ?? "";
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
    // Expanding or collapsing a row changes no input and touches no field.
    if (Object.keys(patch).every((key) => key === "open")) this.form = { ...this.form, components };
    else this.change({ components }, `components[${index}].amount`);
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

  /** The ID and messages of a field (CFG-17: findings at their fields as in CFG-12). */
  private state(field: string, label: string, local: LocalProblem[]): FieldState {
    return {
      id: `${this.uid}-${field}`,
      label,
      own: local.filter((p) => p.field === field).map((p) => this.t(`problem.${p.code}`)),
      found: this.findings.get(field) ?? [],
      helpLabel: this.t("action.help"),
    };
  }

  private messages(field: string, local: LocalProblem[]): TemplateResult | typeof nothing {
    const state = this.state(field, "", local);
    return fieldMessages(`${state.id}-msg`, state.own, state.found);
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
    const type = options.type === "date" ? "date" : options.decimal ? "decimal" : options.numeric ? "integer" : "text";
    return inputField({
      ...this.state(field, label, local),
      required: options.required,
      help: options.help,
      type,
      numberInput: options.type === "number",
      value,
      min: options.min,
      max: options.max,
      maxlength: type === "text" ? LABEL_MAX : undefined,
      onInput: set,
    });
  }

  private durationField(field: "notice_period" | "renewal_notice", local: LocalProblem[]): TemplateResult {
    const t = this.t;
    const value: DurationEntry = this.form[field];
    return durationField({
      ...this.state(field, t(`field.${field}`), local),
      number: value.number,
      unit: value.unit,
      units: DURATION_UNITS.map((u) => [u, t(`unit.${u}`)]),
      numberLabel: t("field.duration_number"),
      unitLabel: t("field.duration_unit"),
      onChange: (next) => this.change({ [field]: next }, field),
    });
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
      ${this.group("terms", t("offer.group.terms"), this.termsSummary(), TERM_FIELDS, local, html`<div class="grid">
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
      </div>`)}
      ${this.group("bonuses", t("section.bonuses"), this.bonusesSummary(), ["bonuses"], local, this.renderBonuses(local))}
    </form>`;
  }

  /** Own problems and findings of a component row and its label and amount (CFG-17). */
  private rowMessages(index: number, local: LocalProblem[]): RowMessages {
    const prefix = `components[${index}]`;
    const fields = [prefix, `${prefix}.label`, `${prefix}.amount`];
    return {
      own: local.filter((p) => fields.includes(p.field)).map((p) => this.t(`problem.${p.code}`)),
      found: fields.flatMap((field) => this.findings.get(field) ?? []),
      amountInvalid: this.invalid(`${prefix}.amount`, local),
    };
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
      ${componentRows({
        rows: this.form.components,
        category: this.category,
        rate,
        locale: this.locale,
        t,
        idOf: (index) => `${this.uid}-c${index}`,
        messagesOf: (index) => this.rowMessages(index, local),
        onChange: (index, patch) => this.setComponent(index, patch),
        onMode: (index, mode) =>
          this.setComponent(index, switchMode(this.form.components[index], mode, rate, decimalSign(this.locale))),
        onRemove: (index) => this.change({ components: this.form.components.filter((_, i) => i !== index) }, "components"),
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
    return html`<div class="bonuses">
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
    </div>`;
  }

  /**
   * A collapsible group of the offer form (CFG-27, CFG-29); it opens by itself
   * when one of its fields (or a part, such as `bonuses[0].amount`) has a problem.
   */
  private group(id: string, title: string, summary: string, fields: readonly string[], local: LocalProblem[], content: unknown): TemplateResult {
    const owns = (field: string | null) => field !== null && fields.some((name) => field === name || field.startsWith(`${name}[`) || field.startsWith(`${name}.`));
    const problem = local.some((p) => owns(p.field)) || [...this.findings].some(([field, list]) => list.length > 0 && owns(field));
    return fieldGroup({
      id,
      title,
      summary,
      open: this.groups.isOpen(id, problem),
      problem,
      onToggle: (open) => {
        this.groups.set(id, open);
        this.requestUpdate();
      },
      content,
    });
  }

  /** The terms in one line; an untouched form shows the defaults of DAT-17. */
  private termsSummary(): string {
    const t = this.t;
    const form = this.form;
    const parts = [t(`option.renewal.${form.renewal}`)];
    const term = form.minimum_term.trim();
    parts.push(term === "" || /^0+$/.test(term) ? t("offer.summary.no_minimum_term") : term === "1" ? t("contract.month_one") : t("contract.months", { count: term }));
    const notice = durationText(t, form.notice_period as unknown as { [key: string]: string });
    if (notice) parts.push(t("summary.notice", { period: notice }));
    const guarantee = form.guarantee_months.trim();
    if (guarantee && !/^0+$/.test(guarantee)) {
      parts.push(t("offer.summary.guarantee", { period: guarantee === "1" ? t("contract.month_one") : t("contract.months", { count: guarantee }) }));
    }
    return parts.join(" · ");
  }

  private bonusesSummary(): string {
    const labels = this.form.bonuses.map((bonus) => bonus.label.trim()).filter(Boolean);
    if (this.form.bonuses.length === 0) return this.t("summary.none");
    return labels.length ? labels.join(" · ") : this.t("offer.summary.bonuses", { count: this.form.bonuses.length });
  }

  // --- Result ----------------------------------------------------------------------

  private status(local: LocalProblem[]): string {
    const state = offerStatus({
      pending: this.pending,
      inputProblems: offerInput(this.form, this.category).problems.length,
      ownProblems: local.length,
      findings: this.findings.size,
      shown: Boolean(this.result),
      current: this.resultKey === this.inputKey,
    });
    return state ? this.t(`offer.status.${state}`) : "";
  }

  private money(value: number | null): string {
    return formatMoney(value, this.result?.currency ?? this.currency, this.locale);
  }

  private monthRef(ref: OfferComparison["breakEven"], horizon: number): string {
    const t = this.t;
    if (!ref) return t("offer.result.none_within", { count: horizon });
    return ref.last
      ? t("offer.result.month_ref", { month: ref.month, date: formatDate(ref.last, this.locale) })
      : t("offer.result.month_only", { month: ref.month });
  }

  private renderResult(view: OfferComparison): TemplateResult {
    const t = this.t;
    const loc = this.locale;
    const marks = offerMarks(view, this.category);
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
    const outdated = this.resultKey !== this.inputKey;
    return html`<div class="section ${outdated ? "outdated" : ""}">
      ${marks.length
        ? html`<ul class="marks">
            ${marks.map(
              (m) => html`<li class=${m.level}>${t(m.key, { count: m.count ?? 0, date: m.date ? formatDate(m.date, loc) : "–" })}</li>`,
            )}
          </ul>`
        : nothing}
      <details class="result-line">
        <summary><span>${this.resultLine(view)}</span>${icon(CHEVRON_ICON)}</summary>
        <div class="result-body">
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
              <caption class="hint">
                ${t("offer.result.first_year", { first: formatDate(view.firstYear.first, loc), last: formatDate(view.firstYear.last, loc) })}
                · ${t("offer.result.term", { count: view.termMonths })}
              </caption>
              <thead>
                <tr>
                  <th scope="col"><span class="visually-hidden">${t("offer.column.item")}</span></th>
                  <th scope="col" class="num">
                    ${t("offer.column.current")}${current ? html`<br /><span class="hint">${contractLabel(current.supplier, current.tariff)}</span>` : nothing}
                  </th>
                  <th scope="col" class="num">${t("offer.column.offer")}<br /><span class="hint">${contractLabel(this.form.supplier.trim(), this.form.tariff.trim())}</span></th>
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
          <p class="flush">
            <strong>${t("offer.basis.label")}:</strong>
            ${t(basisKey(view, this.category), {
              count: view.basis.basisDays ?? 0,
              consumption: formatQuantity(view.basis.consumption, view.unit ?? this.unit, loc),
            })}
          </p>
          ${this.renderSwitch(view)} ${renderSavingChart(view, { t: this.t, locale: this.locale, currency: view.currency ?? this.currency, width: this.chartWidth.width })}
          <p class="note">${t("offer.note")}</p>
        </div>
      </details>
      <div class="actions">
        <button class="primary" ?disabled=${!view.contract || outdated} @click=${this.take}>${t("offer.action.take")}</button>
        <span class="hint">${t("offer.help.take")}</span>
      </div>
    </div>`;
  }

  /**
   * The result in one line (CFG-29): the saving per year and the break-even
   * month; without a current contract, the offer's costs of the first year.
   */
  private resultLine(view: OfferComparison): string {
    const t = this.t;
    const currency = view.currency ?? this.currency;
    if (!view.current) return `${t("offer.row.total")}: ${this.money(view.offer.total)}`;
    return [
      `${t("offer.result.saving_per_year")}: ${formatDelta(view.savingPerYear, currency, this.locale)}`,
      `${t("offer.result.break_even")}: ${this.monthRef(view.breakEven, view.horizonMonths)}`,
    ].join(" · ");
  }

  private renderSwitch(view: OfferComparison): TemplateResult {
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
      ${sentences.map((line) => html`<p class="flush">${t(line.key)}</p>`)}
      <p class="note">${t("offer.switch.note")}</p>
    </div>`;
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
        <p class="muted flush">${t("offer.intro")}</p>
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


define("household-contracts-offer", HcOffer);
