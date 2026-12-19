/**
 * The shapes of the export format and of the panel's commands. Draft entries
 * may carry keys the panel does not know and keep them unchanged; the answers
 * of the commands are closed types, so a misspelled field does not compile.
 *
 * Spec: IFC-06, IFC-14 to IFC-18, U-14.
 */

export type Json = null | boolean | number | string | Json[] | { [key: string]: Json };
export type Extra = { [key: string]: unknown };

export interface Duration extends Extra {
  number: number;
  unit: string;
}

export interface TaxPeriod extends Extra {
  valid_from: string;
  rate: string;
}

export interface ConversionPeriod extends Extra {
  valid_from: string;
  calorific_value: string;
  z_number: string;
}

export interface Component extends Extra {
  kind: string;
  /** Stored net; absent while a gross entry waits for the server. */
  net?: string;
  /** Gross next to the net (IFC-15), or the gross entered (IFC-16). */
  gross?: string;
  /** True when `gross` is the entered value the server converts (IFC-16). */
  includes_tax?: boolean;
  basis: string;
  taxed?: boolean;
  label?: string | null;
}

export interface PricePeriod extends Extra {
  period_id?: string;
  valid_from: string;
  valid_to?: string | null;
  components: Component[];
}

export interface Notice extends Extra {
  notice_id?: string;
  received: string;
  effective: string;
  kind: string;
  special_cancellation?: boolean | null;
  period_id?: string | null;
}

export interface Bonus extends Extra {
  bonus_id?: string;
  label: string;
  amount: string;
  expected: string;
  received?: string | null;
}

export interface Advance extends Extra {
  advance_id?: string;
  valid_from: string;
  amount: string;
  interval_months?: number;
  in_arrears?: boolean;
}

/**
 * A recorded bill (DAT-18, 0.7.0): the key figures of one bill that settles
 * one billing period. Amounts are decimal strings, gross as billed; `balance`
 * is signed as F-33 (positive: money for the household).
 */
export interface Bill extends Extra {
  bill_id?: string;
  period_end: string;
  billed_from?: string | null;
  billed_to?: string | null;
  issued?: string | null;
  consumption?: string | null;
  /** Gas in m³ only: `m3` (default) or `kWh`, as the bill states it (F-65). */
  consumption_unit?: string | null;
  total: string;
  credits?: string | null;
  advances?: string | null;
  balance?: string | null;
  new_advance?: string | null;
  new_advance_from?: string | null;
}

/** A closed billing period of IFC-15 `billing_periods` (0.7.0). */
export interface BillingPeriod {
  contract_id: string;
  start: string;
  end: string;
  /** The matched bill, or null. */
  bill_id?: string | null;
}

export interface Contract extends Extra {
  contract_id?: string;
  contract_key?: string;
  supplier: string;
  tariff?: string | null;
  start: string;
  end?: string | null;
  minimum_term?: number | null;
  first_term_end?: string | null;
  notice_period?: Duration | null;
  renewal: string;
  renewal_notice?: Duration | null;
  renewal_months?: number | null;
  guarantee_type?: string | null;
  guarantee_until?: string | null;
  special_preset?: string | null;
  special_window?: Duration | null;
  outcome?: string | null;
  price_periods: PricePeriod[];
  notices: Notice[];
  bonuses: Bonus[];
  advances: Advance[];
  /** Recorded bills (DAT-18, 0.7.0); a missing collection is empty. */
  bills?: Bill[];
  billing_first_end?: string | null;
  billing_months?: number;
  deadline_states?: Json;
}

/** The export mapping of one service (IFC-06). */
export interface ServiceData extends Extra {
  format_version: number;
  service_id: string;
  category: string;
  tax_periods: TaxPeriod[];
  conversion_periods: ConversionPeriod[];
  contracts: Contract[];
}

/** A deadline record (DLN-02) with its state for the service page. */
export interface Deadline {
  key: string;
  kind: string;
  title?: string;
  /** Null for a completed or skipped key whose basis is gone. */
  date: string | null;
  remind_on?: string;
  effective?: string;
  contract_key?: string;
  contract_id?: string;
  /** `open`, `completed` or `skipped`. */
  state?: string;
  decision?: string | null;
  completed?: string | null;
  due?: boolean;
  overdue?: boolean;
  /** `advance_check` only (DLN-11, 0.7.0): `shortfall` or `surplus`. */
  balance_direction?: string | null;
  /** IFC-16 `changed` records only: the record before the change. */
  previous?: { date?: string | null; remind_on?: string | null; effective?: string | null } | null;
  /** `special_cancel_by` of a price change (DLN-08): the yearly cost change, gross. */
  annual_cost_change?: number | null;
}

export interface Gap {
  kind: string;
  contract_id?: string | null;
  first: string;
  last?: string | null;
}

export interface OverviewContract {
  contract_key: string;
  supplier: string;
  tariff?: string | null;
  start: string;
  end?: string | null;
  next_possible_end?: string | null;
  guarantee_type?: string | null;
  guarantee_until?: string | null;
}

export interface OverviewPrice {
  unit?: string | null;
  gross_per_unit?: number | null;
  net_per_unit?: number | null;
  tax_rate?: number | null;
  valid_from?: string | null;
  /** Gross fixed components of today's period, per year. */
  fixed_per_year?: number | null;
}

/**
 * The monthly cost of a service (CAL-27, IFC-14 from 0.10.0): the projected
 * cost of the next 365 days divided by 12, gross; for feed-in an income.
 */
export interface MonthlyCost {
  amount: number;
  /** `previous_year`, `average`, `fixed_only` or `unavailable` (CAL-13). */
  basis: string;
  consumption_per_year: number | null;
  unit: string | null;
  incomplete: boolean;
  income: boolean;
}

/** A link to the integration page (Home Assistant has none to a subentry). */
export interface PageLink {
  url: string;
  entry_id?: string;
  subentry_id?: string;
}

export interface OverviewService {
  service_id: string;
  name: string;
  category: string;
  gas_unit?: string | null;
  meter?: boolean;
  /** False when the stored data of the service cannot be read. */
  readable?: boolean;
  revision?: string;
  contract?: OverviewContract | null;
  price?: OverviewPrice | null;
  next_deadline?: Deadline | null;
  open_deadlines?: number;
  /** The IFC-12 state and attributes, or null (read by `readBalance`). */
  balance?: ({ balance: number } & Extra) | null;
  gaps?: Gap[];
  /** Translation keys of the active repair issues. */
  issues?: string[];
  /** Null without a contract today (0.10.0). */
  monthly_cost?: MonthlyCost | null;
  link?: PageLink;
}

export interface OverviewResult {
  currency?: string;
  today?: string;
  entry_id?: string;
  services: OverviewService[];
}

export interface ServiceResult {
  service_id?: string;
  name?: string;
  category?: string;
  gas_unit?: string | null;
  meter?: boolean;
  currency?: string;
  /** Today in Home Assistant's time zone. */
  today?: string;
  data: ServiceData;
  revision: string;
  deadlines: Deadline[];
  tax_rates?: TaxPeriod[];
  /** The closed billing periods of the contracts with billing data (0.7.0). */
  billing_periods?: BillingPeriod[];
  link?: PageLink;
}

export interface Finding {
  path: string;
  code: string;
  message?: string;
}

export interface Change {
  change: string;
  type: string;
  id: string;
  contract_key?: string;
}

export interface ValidateResult {
  valid: boolean;
  findings: Finding[];
  gaps?: Gap[];
  changes?: Change[];
  deadlines?: {
    added?: Deadline[];
    changed?: Deadline[];
    removed?: Deadline[];
  };
}

/** IFC-17: saved, or not saved with the findings of IFC-16. */
export type SaveResult =
  | ({ saved: true; revision: string; changes?: Change[] } & Extra)
  | ({ saved: false } & ValidateResult);

export interface ChangeMessage {
  service_id: string;
  /** Null when the service was removed. */
  revision: string | null;
}
