/**
 * Prices of a contract as the service page shows them, gross only (D-170):
 * a component as on the letter (CFG-34), the fixed components summed per
 * month ("Grundkosten", CFG-35), the price period in force on a day.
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

/**
 * The fixed components of a period per month, gross, summed; a negative one
 * such as a grid-fee reduction counts too. Null without fixed components or
 * when a gross amount is unknown.
 */
export function fixedPerMonth(period: PricePeriod, rate: string | null): number | null {
  const fixed = period.components.filter((c) => c.kind !== "unit_price");
  if (fixed.length === 0) return null;
  let sum = 0;
  for (const component of fixed) {
    const gross = componentAmounts(component, rate).gross;
    const factor = PER_MONTH[component.basis ?? ""];
    if (gross === null || factor === undefined) return null;
    sum += Number(gross) * factor;
  }
  return sum;
}
