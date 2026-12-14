/**
 * The expected balance of today as IFC-14 sends it per service, read for the
 * overview card and the billing section alike. A response reader, not billing
 * logic, so neither feature imports the other.
 *
 * Spec: CFG-20, IFC-14, U-05.
 */

import { num, obj, str } from "./read.ts";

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
