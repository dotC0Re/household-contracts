/**
 * Prices of a contract as the service page shows them, gross only (D-170):
 * a component as on the letter (CFG-34), the fixed components summed per
 * month ("Grundkosten", with credits apart, CFG-35, F-103), the price period
 * in force on a day.
 *
 * Spec: CFG-34, CFG-35, D-170.
 */

import { componentAmounts } from "../../draft/contract-rules.ts";
import { formatMoney } from "../../core/format.ts";
import type { Translate } from "../../core/i18n.ts";
import { unitPriceText } from "../../core/price-units.ts";
import type { Component, Contract, PricePeriod } from "../../core/types.ts";

/** Months per basis of a fixed component, to sum them per month. */
const PER_MONTH: Record<string, number> = { per_day: 365 / 12, per_month: 1, per_year: 1 / 12 };

/** The price period of `contract` in force on `day`: the latest `valid_from` on or before it. */
export function periodOn(contract: Contract, day: string): PricePeriod | null {
  let best: PricePeriod | null = null;
  for (const period of contract.price_periods ?? []) {
    if (period.valid_from <= day && (best === null || period.valid_from > best.valid_from)) best = period;
  }
  return best;
}

/** Whether an entry with `validFrom` was followed by another one by `day` ("beendet", CFG-35). */
export function isSuperseded(validFrom: string, starts: string[], day: string, validTo?: string | null): boolean {
  if (validTo && validTo < day) return true;
  return starts.some((start) => start > validFrom && start <= day);
}

export function componentLabel(component: Component, t: Translate): string {
  return component.kind === "other_fixed" && component.label ? component.label : t(`option.component_kind.${component.kind}`);
}

/** A component's gross amount as on the letter: "35.69 ct/kWh", "€12.40/month" (CFG-34). */
export function componentValue(
  component: Component,
  rate: string | null,
  category: string,
  t: Translate,
  currency: string | undefined,
  locale: string,
): string {
  const gross = componentAmounts(component, rate).gross;
  if (component.kind === "unit_price") return unitPriceText(gross, category, currency, locale);
  if (gross === null) return "–";
  return `${formatMoney(gross, currency, locale, 2)}${t(`per.${component.basis}`)}`;
}

/** The gross unit price of a period, or null. */
export function unitPriceOf(period: PricePeriod, rate: string | null): string | null {
  const component = period.components.find((c) => c.kind === "unit_price");
  return component ? componentAmounts(component, rate).gross : null;
}

/** The fixed components of a period per month, gross: "Grundkosten" and "Gutschriften" (CFG-35, F-103). */
export interface FixedPerMonth {
  /** The sum of the positive (and zero) fixed components; null without any. */
  costs: number | null;
  /** The absolute sum of the negative ones, such as a grid-fee reduction; null without any. */
  credits: number | null;
}

/**
 * The fixed components of a period per month, gross: the positive ones
 * summed as costs, the negative ones (a grid-fee reduction, a refund) summed
 * apart as credits without their sign (F-103). Null without fixed components
 * or when a gross amount is unknown.
 */
export function fixedPerMonth(period: PricePeriod, rate: string | null): FixedPerMonth | null {
  const fixed = period.components.filter((c) => c.kind !== "unit_price");
  if (fixed.length === 0) return null;
  let costs: number | null = null;
  let credits: number | null = null;
  for (const component of fixed) {
    const gross = componentAmounts(component, rate).gross;
    const factor = PER_MONTH[component.basis ?? ""];
    if (gross === null || factor === undefined) return null;
    const monthly = Number(gross) * factor;
    if (monthly < 0) credits = (credits ?? 0) - monthly;
    else costs = (costs ?? 0) + monthly;
  }
  return { costs, credits };
}
