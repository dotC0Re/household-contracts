/**
 * The rules of a contract's term and prices that the views share: its known
 * last day, which entries lie after it, which contract is in force or shown
 * first, and the tax rate and net/gross amounts of a price component on a
 * day. Operations that change the draft are in `draft.ts`.
 *
 * Spec: CAL-06, DAT-04, DAT-15, CFG-04.
 */

import { addDays, addMonths } from "../core/dates.ts";
import { DECIMALS_MAX, grossOf, netOf } from "../core/decimal.ts";
import type { Advance, Component, Contract, ServiceData, TaxPeriod } from "../core/types.ts";

/** The term end E₁ of a contract (CAL-06), or null. */
export function firstTermEnd(contract: Contract): string | null {
  if (contract.first_term_end) return contract.first_term_end;
  if (contract.minimum_term && contract.start) {
    return addDays(addMonths(contract.start, contract.minimum_term), -1);
  }
  return null;
}

/** The known last day: `end`, else E₁ for renewal `none` (DAT-15). */
export function lastDay(contract: Contract): string | null {
  if (contract.end) return contract.end;
  return contract.renewal === "none" ? firstTermEnd(contract) : null;
}

/** Whether an entry starting on `day` lies after the contract's end. */
export function isAfterEnd(contract: Contract, day: string | null | undefined): boolean {
  const last = lastDay(contract);
  return Boolean(day && last && day > last);
}

/** Whether an advance payment entry is inactive (DAT-15 attributed day). */
export function isAdvanceInactive(contract: Contract, advance: Advance): boolean {
  const last = lastDay(contract);
  if (!last || !advance.valid_from) return false;
  const attributed = advance.in_arrears
    ? addMonths(advance.valid_from, -(advance.interval_months ?? 1))
    : advance.valid_from;
  return attributed > last;
}

/** The tax rate in percent on `day` (DAT-04), or null without a period. */
export function rateOn(taxPeriods: TaxPeriod[], day: string | null | undefined): string | null {
  if (!day) return null;
  let best: TaxPeriod | null = null;
  for (const period of taxPeriods) {
    if (period.valid_from <= day && (best === null || period.valid_from > best.valid_from)) {
      best = period;
    }
  }
  return best ? best.rate : null;
}

/** Net and gross of a component as shown (CFG-04); null where unknown. */
export interface Amounts {
  net: string | null;
  gross: string | null;
}

/**
 * The net and gross of a component at tax rate `rate`. A gross entry shows
 * its net as the server will store it; a stored net shows its gross at
 * PAR-10 decimal places. Untaxed components have gross = net.
 */
export function componentAmounts(component: Component, rate: string | null): Amounts {
  const taxed = component.taxed !== false;
  if (component.includes_tax && component.gross !== undefined) {
    if (!taxed) return { net: component.gross, gross: component.gross };
    return { net: rate === null ? null : netOf(component.gross, rate), gross: component.gross };
  }
  const net = component.net ?? null;
  if (net === null) return { net: null, gross: null };
  if (!taxed) return { net, gross: net };
  return { net, gross: rate === null ? null : grossOf(net, rate, DECIMALS_MAX) };
}

/** Indexes of the contracts ordered by start (the data keeps its order). */
export function contractOrder(data: ServiceData): number[] {
  return data.contracts
    .map((contract, index) => ({ start: contract.start ?? "", index }))
    .sort((a, b) => (a.start < b.start ? -1 : a.start > b.start ? 1 : a.index - b.index))
    .map((entry) => entry.index);
}

/** The contract in force on `day`, else the latest one before it, else the first. */
export function defaultContract(data: ServiceData, day: string): number | null {
  const order = contractOrder(data);
  if (order.length === 0) return null;
  let candidate: number | null = null;
  for (const index of order) {
    const contract = data.contracts[index];
    if (contract.start <= day) candidate = index;
  }
  return candidate ?? order[0];
}

/** Whether `contract` is in force on `day`: started, and not past its known last day. */
export function inForce(contract: Contract, day: string): boolean {
  if (!contract.start || contract.start > day) return false;
  const last = lastDay(contract);
  return !last || day <= last;
}

/** The index of the contract in force on `day`, or null. */
export function contractInForce(data: ServiceData, day: string): number | null {
  let found: number | null = null;
  data.contracts.forEach((contract, index) => {
    if (inForce(contract, day) && (found === null || contract.start > data.contracts[found].start)) found = index;
  });
  return found;
}

/** The index of the current contract in the draft, by its key. */
export function currentIndex(draft: ServiceData, contractKey: string | null | undefined): number | null {
  if (!contractKey) return null;
  const index = draft.contracts.findIndex((c) => c.contract_key === contractKey);
  return index >= 0 ? index : null;
}
