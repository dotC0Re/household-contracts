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
import { actionsLabel, entryActions, listView, type ListEntry } from "./list-view.ts";
import {
  deadlineState,
  rowClass,
  sectionHead,
  type SectionContext,
  sortedIndexes,
} from "./section-context.ts";

export function renderTaxPeriods(ctx: SectionContext, placed: PlacedFindings): TemplateResult {
  const t = ctx.t;
  const periods = ctx.draft?.tax_periods ?? [];
  const entries = sortedIndexes(periods, (p) => p.valid_from).map((i): ListEntry => {
    const period: TaxPeriod = periods[i];
    const ref: ItemRef = { kind: "tax_period", index: i };
    const rate = `${formatDecimal(period.rate, ctx.locale)} %`;
    return {
      key: String(i),
      cls: rowClass(ref, placed),
      cells: [formatDate(period.valid_from, ctx.locale), rate],
      primary: `${t("common.from_date", { date: formatDate(period.valid_from, ctx.locale) })} · ${rate}`,
      open: () => ctx.open(ref),
      actions: entryActions(ctx, ref),
      actionsLabel: actionsLabel(ctx, ref),
    };
  });
  return html`<section class="card section" aria-labelledby="tax-h">
    ${sectionHead(ctx, "tax-h", t("section.tax_periods"), () => ctx.open({ kind: "tax_period", index: -1 }, true), t("action.add_tax_period"))}
    ${entries.length === 0
      ? html`<p class="muted">${t("common.none")}</p>`
      : listView(ctx, [{ label: t("field.valid_from") }, { label: t("field.rate"), num: true }], entries)}
  </section>`;
}

export function renderConversionPeriods(ctx: SectionContext, placed: PlacedFindings): TemplateResult | typeof nothing {
  const t = ctx.t;
  const draft = ctx.draft;
  const periods = draft.conversion_periods ?? [];
  // The unit is master data of the service (DAT-02); the draft does not carry it.
  const gasUnit = ctx.result?.gas_unit;
  if (draft.category !== "gas" || (gasUnit !== CUBIC_METRE && periods.length === 0)) return nothing;
  const entries = sortedIndexes(periods, (p) => p.valid_from).map((i): ListEntry => {
    const period: ConversionPeriod = periods[i];
    const ref: ItemRef = { kind: "conversion_period", index: i };
    const calorific = formatDecimal(period.calorific_value, ctx.locale);
    const z = formatDecimal(period.z_number, ctx.locale);
    return {
      key: String(i),
      cls: rowClass(ref, placed),
      cells: [formatDate(period.valid_from, ctx.locale), calorific, z],
      primary: t("common.from_date", { date: formatDate(period.valid_from, ctx.locale) }),
      secondary: `${t("field.calorific_value")} ${calorific} · ${t("field.z_number")} ${z}`,
      open: () => ctx.open(ref),
      actions: entryActions(ctx, ref),
      actionsLabel: actionsLabel(ctx, ref),
    };
  });
  return html`<section class="card section" aria-labelledby="conv-h">
    ${sectionHead(ctx, "conv-h", t("section.conversion_periods"), () => ctx.open({ kind: "conversion_period", index: -1 }, true), t("action.add_conversion_period"))}
    ${entries.length === 0
      ? html`<p class="muted">${t("common.none")}</p>`
      : listView(
          ctx,
          [{ label: t("field.valid_from") }, { label: t("field.calorific_value"), num: true }, { label: t("field.z_number"), num: true }],
          entries,
        )}
  </section>`;
}

export function renderDeadlines(ctx: SectionContext): TemplateResult {
  const t = ctx.t;
  const loc = ctx.locale;
  // The server sorts by date (null last), then key.
  const deadlines = ctx.result?.deadlines ?? [];
  const entries = deadlines.map((deadline, i): ListEntry => {
    const state = deadlineState(deadline);
    const overdue = deadline.overdue && state === "open" ? html`<span class="badge error">${t("deadline.overdue")}</span>` : nothing;
    const direction = advanceDirection(deadline);
    const warning = direction ? html`<span class="badge warning">${t(`billing.warning.${direction}`)}</span>` : nothing;
    const kind = t(`deadline_kind.${deadline.kind}`);
    const stateText = `${t(`deadline_state.${state}`)}${deadline.decision ? `, ${t(`outcome.${deadline.decision}`)}` : ""}`;
    const remind = deadline.remind_on ? formatDate(deadline.remind_on, loc) : "–";
    const date = formatDate(deadline.date, loc);
    return {
      key: String(i),
      cls: state !== "open" ? "inactive" : "",
      cells: [html`${date} ${overdue}`, html`${kind} ${warning}`, deadline.contract_key ?? "–", remind, stateText],
      primary: html`${date} · ${kind}`,
      secondary: html`${stateText}${deadline.remind_on ? ` · ${t("deadline.remind_on")} ${remind}` : ""}${deadline.contract_key ? ` · ${deadline.contract_key}` : ""} ${overdue} ${warning}`,
      actions: recordFromCheck(ctx, deadline),
      actionsLabel: `${t("common.actions")}: ${kind} ${date}`,
    };
  });
  return html`<section class="card section" aria-labelledby="dl-h">
    ${sectionHead(ctx, "dl-h", t("section.deadlines"))}
    <p class="muted">${t("deadlines.read_only")}</p>
    ${ctx.dirty ? html`<p class="muted">${t("deadlines.saved_state")}</p>` : nothing}
    ${entries.length === 0
      ? html`<p class="muted">${t("common.none")}</p>`
      : listView(
          ctx,
          [
            { label: t("deadline.date") },
            { label: t("deadline.kind") },
            { label: t("deadline.contract") },
            { label: t("deadline.remind_on") },
            { label: t("deadline.state") },
          ],
          entries,
        )}
  </section>`;
}

/** The direction of an `advance_check` (DLN-11): `shortfall` or `surplus`, else null. */
function advanceDirection(deadline: Deadline): string | null {
  const direction = deadline.balance_direction;
  return deadline.kind === "advance_check" && (direction === "shortfall" || direction === "surplus") ? direction : null;
}
