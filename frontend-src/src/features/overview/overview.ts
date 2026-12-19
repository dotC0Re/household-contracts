/**
 * The rules of the overview list without DOM: the one "Next" entry of a
 * service, the order of the services with the categories that get a
 * heading, and the total of the monthly costs.
 *
 * Spec: CFG-09, CAL-27, IFC-14, D-160, D-172.
 */

import { readBalance } from "../../core/balance.ts";
import { CATEGORIES, hasUnitPrices } from "../../core/domain.ts";
import { num, obj } from "../../core/read.ts";
import type { Deadline, OverviewService } from "../../core/types.ts";

/** The monthly cost of IFC-14 `monthly_cost` (CAL-27), read defensively. */
export interface MonthlyCostView {
  amount: number;
  basis: string;
  consumptionPerYear: number | null;
  unit: string | null;
  incomplete: boolean;
  /** Feed-in: the amount is income, positive (D-160). */
  income: boolean;
}

/** Read `monthly_cost` of a service; null without one (no contract today). */
export function readMonthlyCost(value: unknown): MonthlyCostView | null {
  const raw = obj(value);
  const amount = raw ? num(raw.amount) : null;
  if (!raw || amount === null) return null;
  return {
    amount,
    basis: typeof raw.basis === "string" ? raw.basis : "unavailable",
    consumptionPerYear: num(raw.consumption_per_year),
    unit: typeof raw.unit === "string" && raw.unit !== "" ? raw.unit : null,
    incomplete: raw.incomplete === true,
    income: raw.income === true,
  };
}

/** Whether the cost shows "fixed costs only": `fixed_only` for a category with unit prices. */
export function fixedOnly(cost: MonthlyCostView, category: string): boolean {
  return cost.basis === "fixed_only" && hasUnitPrices(category);
}

/**
 * The one "Next" entry of a service, the first that applies (D-172):
 * unreadable data, no contract today, gaps or another repair issue, an
 * advance warning, the earliest open deadline, else none.
 */
export type NextEntry =
  | { kind: "unreadable" }
  | { kind: "no_contract" }
  | { kind: "gaps"; count: number }
  | { kind: "issues"; count: number }
  | { kind: "warning"; direction: "shortfall" | "surplus"; amount: number }
  | { kind: "deadline"; deadline: Deadline }
  | { kind: "none" };

/** The entries 1 to 4 are problems: an icon and a word mark them (CFG-09). */
export function isProblem(entry: NextEntry): boolean {
  return entry.kind === "unreadable" || entry.kind === "gaps" || entry.kind === "issues" || entry.kind === "warning";
}

export function nextEntry(service: OverviewService): NextEntry {
  if (service.readable === false) return { kind: "unreadable" };
  if (!service.contract) return { kind: "no_contract" };
  const gaps = service.gaps?.length ?? 0;
  if (gaps > 0) return { kind: "gaps", count: gaps };
  // Gap issues are counted as gaps already.
  const issues = (service.issues ?? []).filter((key) => key !== "period_gap" && key !== "contract_gap").length;
  if (issues > 0) return { kind: "issues", count: issues };
  const balance = readBalance(service.balance);
  if (balance?.warning) return { kind: "warning", direction: balance.warning, amount: Math.abs(balance.balance) };
  if (service.next_deadline && service.next_deadline.date) return { kind: "deadline", deadline: service.next_deadline };
  return { kind: "none" };
}

/** A row of the list: a category heading or a service. */
export type ListRow = { type: "heading"; category: string } | { type: "service"; service: OverviewService };

function categoryOrder(category: string): number {
  const index = (CATEGORIES as readonly string[]).indexOf(category);
  return index < 0 ? CATEGORIES.length : index;
}

/**
 * The services by category, then name; a category heading only before a
 * category of two or more services (CFG-09).
 */
export function listRows(services: OverviewService[]): ListRow[] {
  const sorted = [...services].sort(
    (a, b) => categoryOrder(a.category) - categoryOrder(b.category) || a.name.localeCompare(b.name),
  );
  const counts = new Map<string, number>();
  for (const service of sorted) counts.set(service.category, (counts.get(service.category) ?? 0) + 1);
  const rows: ListRow[] = [];
  let last: string | null = null;
  for (const service of sorted) {
    if (service.category !== last && (counts.get(service.category) ?? 0) >= 2) rows.push({ type: "heading", category: service.category });
    last = service.category;
    rows.push({ type: "service", service });
  }
  return rows;
}

/** The total row: the sum of the costs with income subtracted, and the services left out (D-160). */
export interface Total {
  amount: number;
  /** Services without a cost, not counted. */
  without: number;
}

/** The total, or null with fewer than two services that have a cost (CFG-09). */
export function totalOf(services: OverviewService[]): Total | null {
  let amount = 0;
  let counted = 0;
  for (const service of services) {
    const cost = readMonthlyCost(service.monthly_cost);
    if (!cost) continue;
    counted += 1;
    amount += cost.income ? -cost.amount : cost.amount;
  }
  if (counted < 2) return null;
  return { amount, without: services.length - counted };
}
