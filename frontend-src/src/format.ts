/**
 * Dates, amounts, decimals and labels in the user's language (CFG-08,
 * CFG-13). The texts themselves are translated in `core/i18n.ts`.
 */

import { MONEY_TOLERANCE } from "./core/domain.ts";

// The translator stays importable from here until the tests move (step 9).
export { KEY_PREFIX, type LocalizeFunc, makeTranslator, needsTranslations, type Translate } from "./core/i18n.ts";

/** The locale for Intl formats from Home Assistant's settings. */
export function localeOf(hass: { locale?: { language?: string }; language?: string } | undefined): string {
  return hass?.locale?.language || hass?.language || "en";
}

/** A date in the user's language, e.g. "14 Dec 2026" or "14.12.2026". */
export function formatDate(value: string | null | undefined, locale: string): string {
  if (!value) return "–";
  const date = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeZone: "UTC" }).format(date);
}

/** An amount in the household currency, with 2 to `max` decimal places. */
export function formatMoney(
  value: number | string | null | undefined,
  currency: string | undefined,
  locale: string,
  max = 2,
): string {
  if (value === null || value === undefined || value === "") return "–";
  const number = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(number)) return String(value);
  const options: Intl.NumberFormatOptions = {
    minimumFractionDigits: Math.min(2, max),
    maximumFractionDigits: max,
  };
  if (currency) {
    options.style = "currency";
    options.currency = currency;
  }
  try {
    return new Intl.NumberFormat(locale, options).format(number);
  } catch {
    return new Intl.NumberFormat(locale, { maximumFractionDigits: max }).format(number);
  }
}

/** The decimal sign of the user's language: "." or ",". */
export function decimalSign(locale: string): string {
  return new Intl.NumberFormat(locale).formatToParts(1.5).find((p) => p.type === "decimal")?.value ?? ".";
}

/** An amount on a chart axis: whole amounts without their ",00". */
export function formatAxisMoney(value: number, currency: string | undefined, locale: string): string {
  return formatMoney(value, currency, locale, 0).replace(/[.,]00(?=\D*$)/, "");
}

/** A contract as the user names it: supplier and tariff, "–" without either. */
export function contractLabel(supplier: string | null | undefined, tariff: string | null | undefined): string {
  return [supplier, tariff].filter(Boolean).join(" ") || "–";
}

/** A decimal string in the user's language, all its places kept. */
export function formatDecimal(value: string | null | undefined, locale: string): string {
  if (value === null || value === undefined || value === "") return "–";
  const match = /^(-?)(\d+)(?:\.(\d+))?$/.exec(value);
  if (!match) return value;
  const parts = new Intl.NumberFormat(locale).formatToParts(1234.5);
  const group = parts.find((p) => p.type === "group")?.value ?? ",";
  const decimal = parts.find((p) => p.type === "decimal")?.value ?? ".";
  const whole = match[2].replace(/\B(?=(\d{3})+(?!\d))/g, group);
  return `${match[1] ? "−" : ""}${whole}${match[3] ? decimal + match[3] : ""}`;
}

/** The month names in the user's language, short ("Dec") or long ("December"). */
export function monthNames(locale: string, style: "short" | "long" = "short"): string[] {
  const format = new Intl.DateTimeFormat(locale, { month: style, timeZone: "UTC" });
  return Array.from({ length: 12 }, (_, index) => format.format(new Date(Date.UTC(2024, index, 1))));
}

/** A signed percentage in the user's language, e.g. "+12.9 %". */
export function formatPercent(value: number | null, locale: string): string {
  if (value === null) return "";
  return new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 1, signDisplay: "exceptZero" }).format(value / 100);
}

/** A signed amount, e.g. "+12.50 €". */
export function formatDelta(value: number | null, currency: string | undefined, locale: string): string {
  if (value === null) return "–";
  const text = formatMoney(Math.abs(value), currency, locale);
  if (Math.abs(value) < MONEY_TOLERANCE) return text;
  return `${value > 0 ? "+" : "−"}${text}`;
}

/** A consumption in the service unit, e.g. "3,000 kWh". */
export function formatQuantity(value: number | null, unit: string | null, locale: string): string {
  if (value === null) return "–";
  const digits = Math.abs(value) >= 100 ? 0 : 2;
  const text = new Intl.NumberFormat(locale, { maximumFractionDigits: digits }).format(value);
  return unit ? `${text} ${unit}` : text;
}
