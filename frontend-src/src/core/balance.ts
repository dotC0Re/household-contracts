/**
 * The expected balance of today as IFC-14 sends it per service, read for the
 * overview card and the billing section alike, and a balance as the panel
 * shows it everywhere: the amount without sign and its direction word
 * (review U-39). A response reader and a formatter, not billing logic, so
 * neither feature imports the other.
 *
 * Spec: CFG-20, CFG-21, CFG-33, IFC-14, U-05.
 */

import { MONEY_TOLERANCE } from "./domain.ts";
import { formatMoney } from "./format.ts";
import type { Translate } from "./i18n.ts";
import { num, obj, str } from "./read.ts";

/** The direction of a balance: positive is a refund to the household, negative a back-payment. */
export type Direction = "" | "refund" | "back_payment";

/** A balance's direction; "" when there is no balance (F-33). */
export function balanceDirection(value: string | number | null | undefined): Direction {
  if (value === null || value === undefined || value === "") return "";
  const number = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(number)) return "";
  return number < 0 ? "back_payment" : "refund";
}

/** The text key of a direction; feed-in has its own words (CFG-21). */
export function directionKey(direction: Direction, category: string): string | null {
  if (direction === "") return null;
  if (category === "electricity_feed_in") return direction === "refund" ? "further_payment" : "repayment";
  return direction;
}

/**
 * A balance as text: "€20.00 (Back-payment)"; a balance of zero without a
 * direction, none as "–" (CFG-33, U-39).
 */
export function balanceText(
  value: string | number | null | undefined,
  category: string,
  t: Translate,
  currency: string | undefined,
  locale: string,
  digits?: number,
): string {
  const key = directionKey(balanceDirection(value), category);
  if (key === null) return "–";
  const number = Math.abs(Number(value));
  const amount = formatMoney(number, currency, locale, digits);
  return number < MONEY_TOLERANCE ? amount : t("billing.balance.directed", { amount, direction: t(`billing.direction.${key}`) });
}

/** The expected balance of today with its range and warning (IFC-12, IFC-14 `balance`). */
export interface BalanceView {
  balance: number;
  low: number | null;
  high: number | null;
  advances: number | null;
  threshold: number | null;
  /** Percent, signed; null when not available (CAL-23). */
  drift: number | null;
  warning: "shortfall" | "surplus" | null;
  projection: string | null;
  assumedPrices: boolean;
  periodStart: string | null;
  periodEnd: string | null;
}

/** Read the `balance` of a service of IFC-14; null when there is none. */
export function readBalance(value: unknown): BalanceView | null {
  const raw = obj(value);
  const balance = raw ? num(raw.balance) : null;
  if (!raw || balance === null) return null;
  const warning = raw.warning === "shortfall" || raw.warning === "surplus" ? raw.warning : null;
  return {
    balance,
    low: num(raw.balance_low),
    high: num(raw.balance_high),
    advances: num(raw.advances),
    threshold: num(raw.warning_threshold),
    drift: num(raw.consumption_drift),
    warning,
    projection: str(raw.projection),
    assumedPrices: raw.assumed_prices === true,
    periodStart: str(raw.period_start),
    periodEnd: str(raw.period_end),
  };
}
