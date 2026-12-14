/**
 * The comparison table of one bill: the own figures beside the bill's, the
 * deviation with its consumption and price effects, and the marks that
 * qualify them. Used by the bill form and by the comparison on request.
 *
 * Spec: CFG-21, IFC-25.
 */

import { css, html, LitElement, nothing } from "lit";

import type { Translate } from "../../core/i18n.ts";
import { type BillComparison, billMarks, comparisonRows, type Deviation } from "./billing.ts";
import { QUANTITY_TOLERANCE } from "../../core/domain.ts";
import { define } from "../../core/define.ts";
import { formatDate, formatDelta, formatMoney, formatPercent, formatQuantity } from "../../core/format.ts";
import { baseStyles } from "../../ui/styles/base.ts";
import { formStyles } from "../../ui/styles/form.ts";
import { tableStyles } from "../../ui/styles/table.ts";

/** The term list of the effects and the marks under the comparison table. */
const comparisonStyles = css`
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
    tableStyles,
    formStyles,
    comparisonStyles,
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
    if (!signed || Math.abs(value) < QUANTITY_TOLERANCE) return value < 0 ? `−${text}` : text;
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
    const marks = billMarks(view);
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
        ? html`<p class="hint flush">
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
      <p class="hint flush">${t("billing.compare.note")}</p>
    `;
  }
}

define("household-contracts-bill-comparison", HcBillComparison);
