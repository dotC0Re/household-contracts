/**
 * What a save would change, before it is confirmed: the findings that block
 * it, the changed entries, the deadlines added, changed or removed, and gaps
 * in the contract history.
 *
 * Spec: CFG-12, IFC-16.
 */

import { html, nothing, type TemplateResult } from "lit";

import { describeError } from "../../core/api.ts";
import { formatDate } from "../../core/format.ts";
import type { Translate } from "../../core/i18n.ts";
import type { Deadline, Finding, ValidateResult } from "../../core/types.ts";

/** The body of the preview dialog: checking, the command's error, or the answer. */
export function renderSavePreview(result: ValidateResult | null, error: unknown, t: Translate, loc: string): TemplateResult {
    if (error) return html`<p class="error-text" role="alert">${describeError(error, t)}</p>`;
    if (!result) return html`<p class="muted" role="status">${t("status.checking")}</p>`;
    const findings: Finding[] = result.findings ?? [];
    const changes = result.changes ?? [];
    const deadlines = result.deadlines ?? {};
    const gaps = result.gaps ?? [];
    const deadlineList = (title: string, list: Deadline[] | undefined) =>
      list && list.length
        ? html`<h3>${title}</h3><ul>${list.map((d) => html`<li>${formatDate(d.date, loc)}: ${d.title ?? t(`deadline_kind.${d.kind}`)}</li>`)}</ul>`
        : nothing;
    return html`
      ${findings.length
        ? html`<p class="error-text" role="alert">${t("preview.invalid", { count: findings.length })}</p>
            <ul>${findings.map((f) => html`<li>${f.message || f.code}</li>`)}</ul>`
        : nothing}
      <h3>${t("preview.changes")}</h3>
      ${changes.length
        ? html`<ul>${changes.map(
            (change) => html`<li>${t(`change.${change.change}`)}: ${t(`kind.${change.type}`)}
              ${change.type === "contract" ? change.id : change.contract_key ? `(${change.contract_key})` : change.type === "tax_period" || change.type === "conversion_period" ? formatDate(change.id, loc) : ""}</li>`,
          )}</ul>`
        : html`<p class="muted">${t("preview.no_changes")}</p>`}
      ${deadlineList(t("preview.deadlines_added"), deadlines.added)}
      ${deadlineList(t("preview.deadlines_changed"), deadlines.changed)}
      ${deadlineList(t("preview.deadlines_removed"), deadlines.removed)}
      ${gaps.length
        ? html`<h3>${t("preview.gaps")}</h3><ul>${gaps.map(
            (gap) => html`<li>${t(`gap.${gap.kind}`)}: ${formatDate(gap.first, loc)} – ${gap.last ? formatDate(gap.last, loc) : t("contract.open_ended")}</li>`,
          )}</ul>`
        : nothing}
    `;
}
