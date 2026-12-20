/**
 * Prices as suppliers' letters state them (CFG-34): unit prices per kWh in
 * ct/kWh, water in €/m³, fixed components in the currency on their basis.
 * The store, the export and the commands keep euros; the conversion lives
 * here, exact on decimal strings (CAL-01), for the parsers and formatters.
 *
 * Spec: CFG-34, CAL-01, PAR-10, D-166.
 */

import { DECIMALS_MAX, fixedDec, formatDec, MONEY_DECIMALS, parseDec } from "./decimal.ts";
import { formatMoney } from "./format.ts";

/** Categories whose unit prices are per kWh and shown in ct (D-166: water stays in €/m³). */
const CENT_CATEGORIES = new Set(["electricity", "electricity_feed_in", "gas", "heat"]);

/** Decimal places a price typed in ct may have: PAR-10 − 2 (CFG-34). */
export const CENT_DECIMALS_MAX = DECIMALS_MAX - 2;

/** The unit a unit price is per: kWh, m³ for water, null without unit prices. */
export function priceUnit(category: string): string | null {
  if (category === "water") return "m³";
  return CENT_CATEGORIES.has(category) ? "kWh" : null;
}

/** Whether a component of `kind` is shown and typed in ct (CFG-34). */
export function inCents(category: string, kind: string): boolean {
  return kind === "unit_price" && CENT_CATEGORIES.has(category);
}

/** Whether a component of `kind` is a fixed euro amount on a basis (€/day, €/month, €/year). */
export function isFixedKind(kind: string): boolean {
  return kind !== "unit_price";
}

/** A fixed component's euro amount as shown and prefilled: "120.1186" → "120.12" (CFG-34). */
export function moneyText(euros: string): string {
  return fixedDec(euros, MONEY_DECIMALS);
}

/** A euro amount as cents, exactly: "0.3569" → "35.69". */
export function centsOf(euros: string): string | null {
  const value = parseDec(euros);
  if (value === null) return null;
  return value.scale >= 2
    ? formatDec({ coef: value.coef, scale: value.scale - 2 })
    : formatDec({ coef: value.coef * 10n ** BigInt(2 - value.scale), scale: 0 });
}

/** A cent amount as euros, exactly: "35.69" → "0.3569". */
export function eurosOf(cents: string): string | null {
  const value = parseDec(cents);
  return value === null ? null : formatDec({ coef: value.coef, scale: value.scale + 2 });
}

/** A number with 2 to `max` decimal places in the user's language. */
function places(value: number, locale: string, max: number): string {
  return new Intl.NumberFormat(locale, { minimumFractionDigits: 2, maximumFractionDigits: max }).format(value);
}

/**
 * A gross unit price as on the letter: "35.69 ct/kWh" with 2 to 4 places,
 * or "€4.12/m³" for water (CFG-34).
 */
export function unitPriceText(gross: string | null, category: string, currency: string | undefined, locale: string): string {
  if (gross === null) return "–";
  const unit = priceUnit(category);
  if (CENT_CATEGORIES.has(category)) {
    const cents = centsOf(gross);
    return cents === null ? "–" : `${places(Number(cents), locale, CENT_DECIMALS_MAX)} ct/${unit}`;
  }
  const amount = formatMoney(gross, currency, locale, 4);
  return unit ? `${amount}/${unit}` : amount;
}

/**
 * A price per unit of consumption, such as the Costs tab's average: in ct
 * per kWh with 2 to 4 places, else in the currency (CFG-34).
 */
export function pricePerUnit(price: number, unit: string | null | undefined, currency: string | undefined, locale: string): string {
  const cents = unit === "kWh" ? centsOf(String(price)) : null;
  return cents === null ? formatMoney(price, currency, locale, 4) : `${places(Number(cents), locale, CENT_DECIMALS_MAX)} ct`;
}
