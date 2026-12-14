/** Synthetic answers of IFC-19 (`costs`) for the cost tests: a past and a current year. */

import { type CostMonthJson, type CostServiceJson, type CostsResult, groupOf } from "../../src/features/costs/costs.ts";

export type Month = Omit<CostMonthJson, "month"> & { month?: string };

export function month(m: number, values: Partial<Month> = {}, year = 2025): CostMonthJson {
  const fixed = values.fixed ?? 10;
  const consumption = values.consumption_costs === undefined ? 30 : values.consumption_costs;
  const bonuses = values.bonuses ?? 0;
  const total = fixed + (consumption ?? 0);
  return {
    month: `${year}-${String(m).padStart(2, "0")}`,
    kind: "actual",
    days: 30,
    days_without_contract: 0,
    days_without_price: 0,
    days_without_meter: 0,
    complete: true,
    fixed,
    consumption_costs: consumption,
    consumption: consumption === null ? null : 100,
    bonuses,
    total,
    total_after_bonuses: total - bonuses,
    projected: null,
    expected_total: total,
    expected_total_after_bonuses: total - bonuses,
    previous: { fixed: 10, consumption_costs: 25, bonuses: 0, total: 35, total_after_bonuses: 35, complete: true },
    ...values,
  };
}

export function months(make: (m: number) => CostMonthJson): CostMonthJson[] {
  return Array.from({ length: 12 }, (_, index) => make(index + 1));
}

type Key = "fixed" | "consumption_costs" | "bonuses" | "total" | "total_after_bonuses";

export function service(id: string, name: string, category: string, list: CostMonthJson[], extra: Partial<CostServiceJson> = {}): CostServiceJson {
  const sum = (key: Key | "consumption") => list.reduce((total, m) => total + (m[key] ?? 0), 0);
  const prev = (key: Key) => list.reduce((total, m) => total + (m.previous?.[key] ?? 0), 0);
  const incomplete = list.filter((m) => !m.complete).length;
  const consumption = list.some((m) => m.consumption !== null) ? sum("consumption") : null;
  return {
    service_id: id,
    name,
    category,
    group: groupOf(category),
    unit: category === "internet" || category === "insurance" ? null : "kWh",
    income: category === "electricity_feed_in",
    months: list,
    total: {
      fixed: sum("fixed"),
      consumption_costs: list.some((m) => m.consumption_costs !== null) ? sum("consumption_costs") : null,
      consumption,
      bonuses: sum("bonuses"),
      total: sum("total"),
      total_after_bonuses: sum("total_after_bonuses"),
      incomplete_months: incomplete,
      complete: incomplete === 0,
      projected: null,
      expected_total: sum("total"),
      expected_total_after_bonuses: sum("total_after_bonuses"),
      bonuses_expected: 0,
      previous: {
        fixed: prev("fixed"),
        consumption_costs: prev("consumption_costs"),
        bonuses: prev("bonuses"),
        total: prev("total"),
        total_after_bonuses: prev("total_after_bonuses"),
        complete: true,
      },
      year_to_date: null,
    },
    average_unit_price: incomplete || !consumption ? null : sum("total") / consumption,
    incomplete_months: incomplete,
    bonuses_expected: [],
    ...extra,
  };
}

/** A past year: electricity with a price gap and a bonus, gas, internet, insurance, feed-in. */
export function pastYear(): CostsResult {
  return {
    year: 2025,
    today: "2026-12-14",
    currency: "EUR",
    current: false,
    first_year: 2023,
    services: [
      service(
        "e1",
        "Electricity",
        "electricity",
        months((m) => (m === 3 ? month(m, { days_without_price: 12, complete: false, consumption_costs: 18 }) : m === 6 ? month(m, { bonuses: 50 }) : month(m))),
        { meter: true },
      ),
      service("g1", "Gas", "gas", months((m) => month(m)), { meter: true }),
      service("i1", "Internet", "internet", months((m) => month(m, { fixed: 40, consumption_costs: null, consumption: null })), { meter: false }),
      service("h1", "Home insurance", "insurance", months((m) => month(m, { fixed: 12, consumption_costs: null, consumption: null })), { meter: false }),
      service(
        "f1",
        "Feed-in",
        "electricity_feed_in",
        months((m) =>
          month(m, { fixed: 0, consumption_costs: 5, previous: { fixed: 0, consumption_costs: 4, total: 4, total_after_bonuses: 4, bonuses: 0, complete: true } }),
        ),
        { meter: true },
      ),
    ],
  };
}

/** The current year on 14 December 2026: November actual, December mixed. */
export function currentYear(): CostsResult {
  const list = months((m) =>
    m < 12
      ? month(m, {}, 2026)
      : month(
          m,
          {
            kind: "mixed",
            days: 13,
            fixed: 5,
            consumption_costs: 15,
            consumption: 50,
            total: 20,
            total_after_bonuses: 20,
            projected: { days: 18, fixed: 5, consumption_costs: 18, consumption: 55, total: 23, projection: "previous_year" },
            expected_total: 43,
            expected_total_after_bonuses: 43,
          },
          2026,
        ),
  );
  const base = service("e1", "Electricity", "electricity", list, { meter: true });
  return {
    year: 2026,
    today: "2026-12-14",
    currency: "EUR",
    current: true,
    first_year: 2024,
    services: [
      {
        ...base,
        total: {
          ...base.total,
          fixed: 115,
          consumption_costs: 345,
          consumption: 1150,
          total: 460,
          total_after_bonuses: 460,
          projected: { days: 18, fixed: 5, consumption_costs: 18, consumption: 55, total: 23, projection: "previous_year" },
          expected_total: 483,
          expected_total_after_bonuses: 483,
          bonuses_expected: 30,
          year_to_date: { previous: { fixed: 114, consumption_costs: 290, bonuses: 0, total: 404, total_after_bonuses: 404, complete: true } },
        },
        bonuses_expected: [{ bonus_id: "b1", label: "Loyalty", amount: 30, expected: "2026-12-30" }],
      },
    ],
    errors: [],
  };
}
