/** Synthetic service data for the unit tests (SEC-05: invented values). */

import type { ServiceData, ServiceResult } from "../../src/core/types.ts";

export function electricity(): ServiceData {
  return {
    format_version: 1,
    service_id: "00000000-0000-4000-8000-000000000001",
    category: "electricity",
    tax_periods: [
      { valid_from: "2024-01-01", rate: "19", source_ref: null },
      { valid_from: "2026-07-01", rate: "7", source_ref: null },
    ],
    conversion_periods: [],
    contracts: [
      {
        contract_id: "c1",
        contract_key: "electricity_1",
        supplier: "Example Energy",
        tariff: "Basic",
        start: "2024-02-01",
        end: "2025-01-31",
        minimum_term: 12,
        first_term_end: null,
        notice_period: { number: 1, unit: "months" },
        renewal: "fixed",
        renewal_notice: null,
        renewal_months: 12,
        guarantee_type: null,
        guarantee_until: null,
        special_preset: null,
        special_window: null,
        lead_days: { cancel_by: 30 },
        outcome: "switched",
        source_ref: null,
        price_periods: [
          {
            period_id: "p1",
            valid_from: "2024-02-01",
            valid_to: null,
            components: [
              { kind: "unit_price", net: "0.25", gross: "0.2975", basis: "per_unit", taxed: true, label: null },
              { kind: "base_fee", net: "10", gross: "11.9", basis: "per_month", taxed: true, label: null },
            ],
            source_ref: null,
          },
        ],
        notices: [],
        bonuses: [],
        advances: [],
        bills: [],
        billing_first_end: null,
        billing_months: 12,
        deadline_states: {},
        future_key: "kept",
      },
      {
        contract_id: "c2",
        contract_key: "electricity_2",
        supplier: "Sample Power",
        tariff: "Green",
        start: "2025-03-01",
        end: null,
        minimum_term: 24,
        first_term_end: null,
        notice_period: { number: 6, unit: "weeks" },
        renewal: "indefinite",
        renewal_notice: { number: 1, unit: "months" },
        renewal_months: null,
        guarantee_type: "full",
        guarantee_until: "2026-02-28",
        special_preset: null,
        special_window: null,
        lead_days: {},
        outcome: null,
        source_ref: "R-1",
        price_periods: [
          {
            period_id: "p2",
            valid_from: "2025-03-01",
            valid_to: null,
            components: [
              { kind: "unit_price", net: "0.3", gross: "0.357", basis: "per_unit", taxed: true, label: null },
            ],
            source_ref: null,
          },
        ],
        notices: [
          {
            notice_id: "n1",
            received: "2026-01-10",
            effective: "2026-03-01",
            kind: "increase",
            special_cancellation: null,
            period_id: "p2",
            source_ref: null,
          },
        ],
        bonuses: [
          { bonus_id: "b1", label: "Welcome", amount: "50", expected: "2025-09-01", received: null, source_ref: null },
        ],
        advances: [
          {
            advance_id: "a1",
            valid_from: "2025-03-15",
            amount: "80",
            interval_months: 1,
            in_arrears: false,
            source_ref: null,
          },
        ],
        bills: [],
        billing_first_end: null,
        billing_months: 12,
        deadline_states: {},
      },
    ],
  };
}

/** The answer of IFC-15 for `data`, as the backend gives it (synthetic). */
export function serviceAnswer(data: ServiceData = electricity(), revision = "r1"): ServiceResult {
  return {
    service_id: data.service_id,
    name: "Power",
    category: data.category,
    gas_unit: null,
    meter: false,
    currency: "EUR",
    today: "2026-12-14",
    data,
    revision,
    deadlines: [],
    tax_rates: data.tax_periods,
    billing_periods: [],
    link: { url: "/config/integrations/integration/household_contracts" },
  };
}
