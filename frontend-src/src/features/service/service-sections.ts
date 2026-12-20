/**
 * The parts of the service page around the "Current" block: future
 * contracts above it, "Verlauf" (the contracts that ended before today) and
 * "Erweitert" (tax and conversion periods) below it. Earlier and future
 * contracts expand in place with the entry lists of the "Current" block.
 *
 * Spec: CFG-10, CFG-36, D-167.
 */

import { html, nothing, type TemplateResult } from "lit";
import { repeat } from "lit/directives/repeat.js";

import { CUBIC_METRE } from "../../core/domain.ts";
import { formatDate, formatDecimal } from "../../core/format.ts";
import type { Contract, ConversionPeriod, TaxPeriod } from "../../core/types.ts";
import { inForce, lastDay, rateOn } from "../../draft/contract-rules.ts";
import type { ItemRef } from "../../draft/draft.ts";
import { chevron, expanded, syncExpanded } from "../../ui/disclosure.ts";
import { renderEntryLists } from "./entry-lists.ts";
import { actionsLabel, entryActions, listView, menu, type ListEntry } from "./list-view.ts";
import { contractName, type SectionContext, sortedIndexes } from "./section-context.ts";

/** Indexes of the contracts that start after today, earliest first. */
export function futureContracts(ctx: SectionContext): number[] {
  return sortedIndexes(ctx.data.contracts, (c) => c.start).filter((i) => ctx.data.contracts[i].start > ctx.today);
}

/** Indexes of the contracts that ended before today, newest first (CFG-36). */
export function pastContracts(ctx: SectionContext): number[] {
  return sortedIndexes(ctx.data.contracts, (c) => c.start)
    .reverse()
    .filter((i) => {
      const contract = ctx.data.contracts[i];
      return contract.start <= ctx.today && !inForce(contract, ctx.today);
    });
}

function contractMenu(ctx: SectionContext, contract: Contract, c: number): TemplateResult | typeof nothing {
  const t = ctx.t;
  return menu(
    [
      { label: t("action.edit_contract"), run: () => ctx.open({ kind: "contract", index: c }) },
      { label: t("action.delete_contract"), run: () => ctx.remove({ kind: "contract", index: c }), danger: true },
    ],
    `${t("common.actions")}: ${contractName(contract)}`,
  );
}

function counts(ctx: SectionContext, contract: Contract): string {
  const t = ctx.t;
  const periods = contract.price_periods.length;
  const bills = (contract.bills ?? []).length;
  return [
    periods === 1 ? t("history.price_periods_one") : t("history.price_periods", { count: periods }),
    bills === 1 ? t("history.bills_one") : t("history.bills", { count: bills }),
  ].join(" · ");
}

/** One contract row that expands in place (D-167). */
function contractRow(ctx: SectionContext, c: number, title: string): TemplateResult {
  const contract = ctx.data.contracts[c];
  return html`<details class="contract-row" @toggle=${syncExpanded}>
    <summary aria-expanded="false">
      <span class="summary-text"><span class="row-title">${title}</span> <span class="muted">${counts(ctx, contract)}</span></span>
      ${chevron()}
    </summary>
    <div class="row-body">
      <div class="row-head">${contractMenu(ctx, contract, c)}</div>
      ${renderEntryLists(ctx, contract, c)}
    </div>
  </details>`;
}

/** "Ab <start>: <supplier>" for each contract that starts after today (CFG-36). */
export function renderFuture(ctx: SectionContext): TemplateResult | typeof nothing {
  const future = futureContracts(ctx);
  if (future.length === 0) return nothing;
  const t = ctx.t;
  return html`<section class="card future" aria-label=${t("history.future")}>
    ${repeat(
      future,
      (c) => ctx.data.contracts[c].contract_id ?? `i${c}`,
      (c) => {
        const contract = ctx.data.contracts[c];
        return contractRow(ctx, c, t("history.from", { date: formatDate(contract.start, ctx.locale), contract: contractName(contract) }));
      },
    )}
  </section>`;
}

/** "Verlauf": the contracts that ended before today, collapsed (CFG-36). */
export function renderHistory(ctx: SectionContext): TemplateResult | typeof nothing {
  const past = pastContracts(ctx);
  if (past.length === 0) return nothing;
  const t = ctx.t;
  const loc = ctx.locale;
  return html`<section class="card history" aria-labelledby="history-h">
    <details @toggle=${syncExpanded}>
      <summary aria-expanded="false">
        <h2 id="history-h">${t("history.title")}</h2>
        <span class="muted">${past.length === 1 ? t("history.summary_one") : t("history.summary", { count: past.length })}</span>
        ${chevron()}
      </summary>
      ${repeat(
        past,
        (c) => ctx.data.contracts[c].contract_id ?? `i${c}`,
        (c) => {
          const contract = ctx.data.contracts[c];
          const end = lastDay(contract);
          const period = `${formatDate(contract.start, loc)} – ${end ? formatDate(end, loc) : "…"}`;
          const outcome = contract.outcome ? ` · ${t(`outcome.${contract.outcome}`)}` : "";
          return contractRow(ctx, c, `${period} · ${contractName(contract)}${outcome}`);
        },
      )}
    </details>
  </section>`;
}

function taxList(ctx: SectionContext): TemplateResult {
  const t = ctx.t;
  const periods = ctx.data.tax_periods ?? [];
  const entries = sortedIndexes(periods, (p) => p.valid_from)
    .reverse()
    .map((i): ListEntry => {
      const period: TaxPeriod = periods[i];
      const ref: ItemRef = { kind: "tax_period", index: i };
      const rate = `${formatDecimal(period.rate, ctx.locale)} %`;
      const from = t("common.from_date", { date: formatDate(period.valid_from, ctx.locale) });
      return {
        key: String(i),
        cls: "",
        cells: [from, rate],
        primary: `${from} · ${rate}`,
        open: () => ctx.open(ref),
        actions: entryActions(ctx, ref),
        actionsLabel: actionsLabel(ctx, ref),
      };
    });
  return html`<div class="entry-list" role="region" aria-labelledby="tax-h">
    <div class="section-head">
      <h3 id="tax-h">${t("section.tax_periods")}</h3>
      <button class="small" @click=${() => ctx.open({ kind: "tax_period", index: -1 }, true)}>${t("action.add")}</button>
    </div>
    ${entries.length === 0
      ? html`<p class="muted">${t("common.none")}</p>`
      : listView(ctx, [{ label: t("field.valid_from") }, { label: t("field.rate"), num: true }], entries)}
  </div>`;
}

function conversionList(ctx: SectionContext): TemplateResult | typeof nothing {
  const t = ctx.t;
  const data = ctx.data;
  const periods = data.conversion_periods ?? [];
  // The unit is master data of the service (DAT-02); the stored data does not carry it.
  if (data.category !== "gas" || (ctx.result?.gas_unit !== CUBIC_METRE && periods.length === 0)) return nothing;
  const entries = sortedIndexes(periods, (p) => p.valid_from)
    .reverse()
    .map((i): ListEntry => {
      const period: ConversionPeriod = periods[i];
      const ref: ItemRef = { kind: "conversion_period", index: i };
      const calorific = formatDecimal(period.calorific_value, ctx.locale);
      const z = formatDecimal(period.z_number, ctx.locale);
      return {
        key: String(i),
        cls: "",
        cells: [formatDate(period.valid_from, ctx.locale), calorific, z],
        primary: t("common.from_date", { date: formatDate(period.valid_from, ctx.locale) }),
        secondary: `${t("field.calorific_value")} ${calorific} · ${t("field.z_number")} ${z}`,
        open: () => ctx.open(ref),
        actions: entryActions(ctx, ref),
        actionsLabel: actionsLabel(ctx, ref),
      };
    });
  return html`<div class="entry-list" role="region" aria-labelledby="conv-h">
    <div class="section-head">
      <h3 id="conv-h">${t("section.conversion_periods")}</h3>
      <button class="small" @click=${() => ctx.open({ kind: "conversion_period", index: -1 }, true)}>${t("action.add")}</button>
    </div>
    ${entries.length === 0
      ? html`<p class="muted">${t("common.none")}</p>`
      : listView(
          ctx,
          [{ label: t("field.valid_from") }, { label: t("field.calorific_value"), num: true }, { label: t("field.z_number"), num: true }],
          entries,
        )}
  </div>`;
}

/** "Erweitert": tax and conversion periods, collapsed; its summary names today's rate (CFG-36). */
export function renderAdvanced(ctx: SectionContext, open: boolean, onToggle: (open: boolean) => void): TemplateResult {
  const t = ctx.t;
  const rate = rateOn(ctx.data.tax_periods, ctx.today);
  return html`<section class="card advanced" aria-labelledby="advanced-h">
    <details
      id="advanced"
      .open=${open}
      @toggle=${(e: Event) => {
        syncExpanded(e);
        onToggle((e.target as HTMLDetailsElement).open);
      }}
    >
      <summary aria-expanded=${expanded(open)}>
        <h2 id="advanced-h">${t("advanced.title")}</h2>
        <span class="muted">${rate === null ? t("advanced.no_rate") : t("advanced.rate", { rate: formatDecimal(rate, ctx.locale) })}</span>
        ${chevron()}
      </summary>
      ${taxList(ctx)} ${conversionList(ctx)}
    </details>
  </section>`;
}
