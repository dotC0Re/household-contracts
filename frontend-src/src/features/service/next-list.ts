/**
 * "Als Nächstes": the open deadlines of the service, split into "now" (the
 * reminder day is reached, or overdue) and "later". Each row shows the date,
 * the short kind name and the relative time apart by " · ", and one task
 * button that settles the deadline by entering data. Completed and skipped
 * deadlines are not shown; the task system completes them.
 *
 * Spec: CFG-35, CFG-37, CFG-40, D-163.
 */

import { html, nothing, type TemplateResult } from "lit";

import { daysBetween } from "../../core/dates.ts";
import { formatDate } from "../../core/format.ts";
import type { Translate } from "../../core/i18n.ts";
import type { Deadline } from "../../core/types.ts";
import { infoNote } from "../../forms/controls.ts";
import { icon, WARNING_ICON } from "../../ui/icons.ts";
import { menu } from "./list-view.ts";
import { deadlineState, type SectionContext, type TaskKind } from "./section-context.ts";

/** The task button of each deadline kind (CFG-35). */
export const TASK_OF_KIND: Record<string, TaskKind> = {
  price_guarantee_end: "price_change",
  special_cancel_by: "new_contract",
  cancel_by: "new_contract",
  term_end: "new_contract",
  bill_check: "bill",
  advance_check: "advance",
  bonus_check: "bonus_received",
};

/** Kinds whose row ⋮ also offers "Gekündigt …" (CFG-35). */
const CANCELLABLE = new Set(["cancel_by", "term_end"]);

/** Whether a deadline is due now: overdue, or its reminder day is reached. */
export function isNow(deadline: Deadline, today: string): boolean {
  if (deadline.overdue || deadline.due) return true;
  if (deadline.date && deadline.date < today) return true;
  return Boolean(deadline.remind_on && deadline.remind_on <= today);
}

/** The open deadlines, split into now and later, each in date order. */
export function splitNext(deadlines: Deadline[], today: string): { now: Deadline[]; later: Deadline[] } {
  const open = deadlines
    .filter((d) => deadlineState(d) === "open" && d.date)
    .sort((a, b) => ((a.date ?? "") < (b.date ?? "") ? -1 : (a.date ?? "") > (b.date ?? "") ? 1 : 0));
  return { now: open.filter((d) => isNow(d, today)), later: open.filter((d) => !isNow(d, today)) };
}

/** "in 102 Tagen", "morgen", "heute"; overdue "seit 3 Tagen". */
export function relativeDay(date: string, today: string, t: Translate, locale: string): string {
  const days = daysBetween(today, date);
  if (days < 0) {
    return days === -1 ? t("next.overdue_since_one") : t("next.overdue_since", { count: -days });
  }
  return new Intl.RelativeTimeFormat(locale, { numeric: "auto" }).format(days, "day");
}

function row(ctx: SectionContext, deadline: Deadline, now: boolean): TemplateResult {
  const t = ctx.t;
  const date = deadline.date as string;
  const overdue = date < ctx.today || deadline.overdue === true;
  const kind = t(`deadline_kind.${deadline.kind}`);
  const task = TASK_OF_KIND[deadline.kind];
  const origin = { deadline };
  const extra = CANCELLABLE.has(deadline.kind)
    ? menu([{ label: t("task.cancelled"), run: () => ctx.task("cancelled", origin) }], `${t("common.actions")}: ${kind}`)
    : nothing;
  return html`<li class=${now ? "now" : "later"} data-kind=${deadline.kind}>
    <span class="when">
      ${now
        ? html`<span class="mark">${icon(WARNING_ICON)} ${t(overdue ? "next.overdue" : "next.now")}</span>`
        : nothing}
      <span class="date">${formatDate(date, ctx.locale)}</span>
    </span>
    <span class="what"
      ><span class="kind">${kind}</span><span class="sep muted" aria-hidden="true"> · </span
      ><span class="relative muted">${relativeDay(date, ctx.today, t, ctx.locale)}</span></span
    >
    <span class="row-actions">
      ${task ? html`<button class="small" @click=${() => ctx.task(task, origin)}>${t(task === "bill" ? "task.bill_record" : `task.${task}`)}</button>` : nothing}
      ${extra}
    </span>
  </li>`;
}

/** The "Als Nächstes" part of the "Current" block; nothing without open deadlines. */
export function renderNext(ctx: SectionContext): TemplateResult | typeof nothing {
  const t = ctx.t;
  const { now, later } = splitNext(ctx.result?.deadlines ?? [], ctx.today);
  if (now.length + later.length === 0) return nothing;
  const note = infoNote("next-note", t("next.note"), t("action.help"));
  return html`<div class="next" role="region" aria-labelledby="next-h">
    <div class="section-head">
      <h3 id="next-h">${t("next.title")}</h3>
      ${note.button}
    </div>
    ${note.text}
    <ul class="next-list">
      ${now.map((d) => row(ctx, d, true))} ${later.map((d) => row(ctx, d, false))}
    </ul>
  </div>`;
}
