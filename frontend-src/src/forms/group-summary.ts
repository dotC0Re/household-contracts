/**
 * The groups of the item forms and the one-line summary a closed group shows
 * of its values, such as "12 months · 1 month notice" or "Default" (CFG-27).
 * Which field belongs to which group is in the field specs; this module
 * names the groups, orders them and words their summaries from the form's
 * text values.
 *
 * Spec: CFG-27.
 */

import { formatDate } from "../core/format.ts";
import type { Translate } from "../core/i18n.ts";
import type { FormValues } from "./field-specs.ts";

/** The groups in the order a form shows them, after its open fields. */
export const GROUPS = ["more"] as const;
export type GroupId = (typeof GROUPS)[number];

const SEPARATOR = " · ";

/** "6 weeks", "1 month". */
export function durationText(t: Translate, value: FormValues[string]): string | null {
  const duration = value as { number?: string; unit?: string } | null;
  const number = (duration?.number ?? "").trim();
  if (!number) return null;
  const unit = duration?.unit || "months";
  return `${number} ${t(number === "1" ? `unit_one.${unit}` : `unit.${unit}`)}`;
}

function months(t: Translate, text: string): string {
  return text.trim() === "1" ? t("contract.month_one") : t("contract.months", { count: text.trim() });
}

/**
 * The summary of the closed "Mehr" of the contract form (CFG-11): the end
 * when set, the renewal, and the billing, "jährlich, ab Vertragsbeginn" by
 * default.
 */
export function groupSummary(_group: GroupId, values: FormValues, t: Translate, locale: string): string {
  const text = (name: string) => String(values[name] ?? "").trim();
  const parts: string[] = [];
  if (text("end")) parts.push(t("summary.ends", { date: formatDate(text("end"), locale) }));
  if (text("renewal")) parts.push(t(`option.renewal.${text("renewal")}`));
  const every = text("billing_months");
  const period = every === "" || every === "12" ? t("summary.yearly") : t("summary.billing_every", { period: months(t, every) });
  const from = text("billing_first_end") ? t("summary.first_end", { date: formatDate(text("billing_first_end"), locale) }) : t("summary.from_start");
  parts.push(`${period}, ${from}`);
  return parts.join(SEPARATOR);
}
