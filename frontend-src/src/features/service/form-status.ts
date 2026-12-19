/**
 * What an open form shows above its footer while the user types and after a
 * save that did not go through: the notice that the service changed in the
 * meantime (D-162), findings in other parts of the service, a failed check
 * or save, and the deadline effect of the change as IFC-16 reports it.
 *
 * Spec: CFG-12, DLN-08, D-162.
 */

import { html, nothing, type TemplateResult } from "lit";

import { describeError } from "../../core/api.ts";
import { formatDate, formatDelta } from "../../core/format.ts";
import type { Translate } from "../../core/i18n.ts";
import type { Deadline, Finding, ValidateResult } from "../../core/types.ts";

export type Effects = NonNullable<ValidateResult["deadlines"]>;

/** The state of the open form, as the page knows it. */
export interface FormStatus {
  /** The check of the form's candidate; null before the first answer. */
  validation: ValidateResult | null;
  validating: boolean;
  validateError: unknown;
  /** The service was read again while the form was open (D-162). */
  stale: boolean;
  saveError: unknown;
  /** Findings outside the form's own entry, such as a gap the change creates. */
  general: Finding[];
}

function kindName(t: Translate, kind: string): string {
  return t(`deadline_kind.${kind}`);
}

/**
 * The deadline effect as lines (CFG-12): new, moved and dropped deadlines.
 * A changed record whose date stayed (only its reminder moved) has no line.
 */
export function effectLines(effects: Effects | null | undefined, t: Translate, locale: string, currency?: string): string[] {
  if (!effects) return [];
  const lines: string[] = [];
  const cost = (deadline: Deadline): string =>
    typeof deadline.annual_cost_change === "number"
      ? ` · ${t("effect.annual", { amount: formatDelta(deadline.annual_cost_change, currency, locale) })}`
      : "";
  for (const deadline of effects.added ?? []) {
    if (!deadline.date) continue;
    lines.push(t("effect.added", { kind: kindName(t, deadline.kind), date: formatDate(deadline.date, locale) }) + cost(deadline));
  }
  for (const deadline of effects.changed ?? []) {
    const before = deadline.previous?.date ?? null;
    if (!deadline.date || !before || before === deadline.date) continue;
    lines.push(
      t("effect.moved", {
        kind: kindName(t, deadline.kind),
        date: formatDate(deadline.date, locale),
        previous: formatDate(before, locale),
      }) + cost(deadline),
    );
  }
  for (const deadline of effects.removed ?? []) {
    if (!deadline.date) continue;
    lines.push(t("effect.removed", { kind: kindName(t, deadline.kind), date: formatDate(deadline.date, locale) }));
  }
  return lines;
}

/** The lines above a form's footer; nothing when there is nothing to say. */
export function formNotes(status: FormStatus, t: Translate, locale: string, currency?: string): TemplateResult {
  const effects = effectLines(status.validation?.deadlines, t, locale, currency);
  const problems: (TemplateResult | string)[] = [];
  if (status.saveError) problems.push(describeError(status.saveError, t));
  if (status.validateError) problems.push(`${t("status.validate_failed")}: ${describeError(status.validateError, t)}`);
  for (const finding of status.general) problems.push(finding.message || finding.code);
  return html`<div class="form-notes">
    ${status.stale ? html`<p class="banner" role="alert">${t("form.stale")}</p>` : nothing}
    ${problems.length ? html`<ul class="messages" role="alert">${problems.map((line) => html`<li>${line}</li>`)}</ul>` : nothing}
    <div class="effects" role="status" aria-live="polite">
      ${effects.length
        ? html`<ul>${effects.map((line) => html`<li>${line}</li>`)}</ul>`
        : status.validating
          ? html`<span class="muted">${t("status.checking")}</span>`
          : nothing}
    </div>
  </div>`;
}

/** The message after a save: "Gespeichert" and the deadline effect (CFG-12). */
export function savedMessage(effects: Effects | null, t: Translate, locale: string, currency?: string): string {
  return [t("service.saved"), ...effectLines(effects, t, locale, currency)].join(" ");
}
