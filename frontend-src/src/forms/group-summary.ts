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
export const GROUPS = ["term", "guarantee", "billing", "outcome", "reminders", "source"] as const;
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

/** The summary of a closed group of a form, from its text values. */
export function groupSummary(group: GroupId, values: FormValues, t: Translate, locale: string): string {
  const text = (name: string) => String(values[name] ?? "").trim();
  const date = (name: string) => formatDate(text(name), locale);
  const parts: string[] = [];
  switch (group) {
    case "term": {
      if (text("renewal")) parts.push(t(`option.renewal.${text("renewal")}`));
      if (text("first_term_end")) parts.push(t("common.until_date", { date: date("first_term_end") }));
      else if (text("minimum_term")) parts.push(months(t, text("minimum_term")));
      const notice = durationText(t, values.notice_period);
      if (notice) parts.push(t("summary.notice", { period: notice }));
      break;
    }
    case "guarantee": {
      const type = text("guarantee_type") ? t(`option.guarantee_type.${text("guarantee_type")}`) : "";
      if (text("guarantee_until")) parts.push([type, t("common.until_date", { date: date("guarantee_until") })].filter(Boolean).join(" "));
      else parts.push(type || t("summary.no_guarantee"));
      if (text("special_preset")) parts.push(t(`option.special_preset.${text("special_preset")}`));
      break;
    }
    case "billing":
      if (text("billing_months")) parts.push(t("summary.billing_every", { period: months(t, text("billing_months")) }));
      parts.push(text("billing_first_end") ? t("summary.first_end", { date: date("billing_first_end") }) : t("billing.from_start"));
      break;
    case "outcome":
      parts.push(text("outcome") ? t(`option.outcome.${text("outcome")}`) : t("option.not_set"));
      break;
    case "reminders": {
      const lead = (values.lead_days ?? {}) as Record<string, string>;
      const own = Object.values(lead).filter((value) => String(value ?? "").trim() !== "").length;
      parts.push(own === 0 ? t("summary.default") : t("summary.lead_days", { count: own }));
      break;
    }
    case "source":
      parts.push(text("source_ref") || t("summary.none"));
      break;
  }
  return parts.join(SEPARATOR);
}
