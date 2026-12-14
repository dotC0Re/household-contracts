/**
 * The sections of a service outside its contracts: tax periods, conversion
 * periods of a gas meter in m³, and the deadlines as the server computed
 * them.
 *
 * Spec: CFG-10, CFG-11.
 */

import { html, nothing, type TemplateResult } from "lit";

import { CUBIC_METRE } from "../../core/domain.ts";
import { type ItemRef } from "../../draft/draft.ts";
import { formatDate, formatDecimal } from "../../core/format.ts";
import type { PlacedFindings } from "../../draft/findings.ts";
import type { ConversionPeriod, Deadline, TaxPeriod } from "../../core/types.ts";
import { recordFromCheck } from "../billing/billing-section.ts";
import {
  deadlineState,
  rowActions,
  rowClass,
  sectionHead,
  type SectionContext,
  sortedIndexes,
} from "./section-context.ts";

export function renderTaxPeriods(ctx: SectionContext, placed: PlacedFindings): TemplateResult {
  const t = ctx.t;
  const periods = ctx.draft?.tax_periods ?? [];
  return html`<section class="card section" aria-labelledby="tax-h">
    ${sectionHead(ctx, "tax-h", t("section.tax_periods"), () => ctx.open({ kind: "tax_period", index: -1 }, true), t("action.add_tax_period"))}
    ${periods.length === 0
      ? html`<p class="muted">${t("common.none")}</p>`
      : html`<div class="table-wrap"><table>
          <thead><tr><th>${t("field.valid_from")}</th><th class="num">${t("field.rate")}</th><th><span class="visually-hidden">${t("common.actions")}</span></th></tr></thead>
          <tbody>
            ${sortedIndexes(periods, (p) => p.valid_from).map((i) => {
              const period: TaxPeriod = periods[i];
              const ref: ItemRef = { kind: "tax_period", index: i };
              return html`<tr class=${rowClass(ref, placed)}>
                <td>${formatDate(period.valid_from, ctx.locale)}</td>
                <td class="num">${formatDecimal(period.rate, ctx.locale)} %</td>
                ${rowActions(ctx, ref)}
              </tr>`;
            })}
          </tbody></table></div>`}
  </section>`;
}

export function renderConversionPeriods(ctx: SectionContext, placed: PlacedFindings): TemplateResult | typeof nothing {
  const t = ctx.t;
  const draft = ctx.draft;
  const periods = draft.conversion_periods ?? [];
  // The unit is master data of the service (DAT-02); the draft does not carry it.
  const gasUnit = ctx.result?.gas_unit;
  if (draft.category !== "gas" || (gasUnit !== CUBIC_METRE && periods.length === 0)) return nothing;
  return html`<section class="card section" aria-labelledby="conv-h">
    ${sectionHead(ctx, "conv-h", t("section.conversion_periods"), () => ctx.open({ kind: "conversion_period", index: -1 }, true), t("action.add_conversion_period"))}
    ${periods.length === 0
      ? html`<p class="muted">${t("common.none")}</p>`
      : html`<div class="table-wrap"><table>
          <thead><tr><th>${t("field.valid_from")}</th><th class="num">${t("field.calorific_value")}</th><th class="num">${t("field.z_number")}</th><th><span class="visually-hidden">${t("common.actions")}</span></th></tr></thead>
          <tbody>
            ${sortedIndexes(periods, (p) => p.valid_from).map((i) => {
              const period: ConversionPeriod = periods[i];
              const ref: ItemRef = { kind: "conversion_period", index: i };
              return html`<tr class=${rowClass(ref, placed)}>
                <td>${formatDate(period.valid_from, ctx.locale)}</td>
                <td class="num">${formatDecimal(period.calorific_value, ctx.locale)}</td>
                <td class="num">${formatDecimal(period.z_number, ctx.locale)}</td>
                ${rowActions(ctx, ref)}
              </tr>`;
            })}
          </tbody></table></div>`}
  </section>`;
}

export function renderDeadlines(ctx: SectionContext): TemplateResult {
  const t = ctx.t;
  // The server sorts by date (null last), then key.
  const deadlines = ctx.result?.deadlines ?? [];
  return html`<section class="card section" aria-labelledby="dl-h">
    ${sectionHead(ctx, "dl-h", t("section.deadlines"))}
    <p class="muted">${t("deadlines.read_only")}</p>
    ${ctx.dirty ? html`<p class="muted">${t("deadlines.saved_state")}</p>` : nothing}
    ${deadlines.length === 0
      ? html`<p class="muted">${t("common.none")}</p>`
      : html`<div class="table-wrap"><table>
          <thead><tr><th>${t("deadline.date")}</th><th>${t("deadline.kind")}</th><th>${t("deadline.contract")}</th><th>${t("deadline.remind_on")}</th><th>${t("deadline.state")}</th><th><span class="visually-hidden">${t("common.actions")}</span></th></tr></thead>
          <tbody>
            ${deadlines.map((deadline) => html`<tr class=${deadline.state && deadline.state !== "open" ? "inactive" : ""}>
              <td>${formatDate(deadline.date, ctx.locale)} ${deadline.overdue && deadlineState(deadline) === "open" ? html`<span class="badge error">${t("deadline.overdue")}</span>` : nothing}</td>
              <td>${t(`deadline_kind.${deadline.kind}`)}${advanceDirection(deadline)
                ? html` <span class="badge warning">${t(`billing.warning.${advanceDirection(deadline)}`)}</span>`
                : nothing}</td>
              <td>${deadline.contract_key ?? "–"}</td>
              <td>${deadline.remind_on ? formatDate(deadline.remind_on, ctx.locale) : "–"}</td>
              <td>${t(`deadline_state.${deadlineState(deadline)}`)}${deadline.decision ? html`, ${t(`outcome.${deadline.decision}`)}` : nothing}</td>
              <td class="actions-cell">${recordFromCheck(ctx, deadline)}</td>
            </tr>`)}
          </tbody></table></div>`}
  </section>`;
}

/** The direction of an `advance_check` (DLN-11): `shortfall` or `surplus`, else null. */
function advanceDirection(deadline: Deadline): string | null {
  const direction = deadline.balance_direction;
  return deadline.kind === "advance_check" && (direction === "shortfall" || direction === "surplus") ? direction : null;
}
