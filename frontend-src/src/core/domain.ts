/**
 * The domain's values as the panel needs them: categories and what they
 * allow, the option lists of the forms, and the limits of the flows. Every
 * module reads them here, so a value is written once.
 *
 * Spec: DAT-03, DAT-09, PAR-09, U-04, U-18.
 */

/** PAR-09. */
export const LABEL_MAX = 100;
/** Upper bound of a term in months (minimum term, renewal). */
export const MONTHS_MAX = 1200;
/** Billing periods are 1 to 12 months, 12 unless stated (DAT-05). */
export const BILLING_MONTHS_MAX = 12;
export const BILLING_MONTHS_DEFAULT = 12;
/** The dates a date field offers; the backend rejects others (PAR-03). */
export const DATE_MIN = "2000-01-01";
export const DATE_MAX = "2099-12-31";
/** The gas meter unit that needs conversion periods and offers a unit choice (F-65). */
export const CUBIC_METRE = "m³";
/** Half a cent: a smaller amount counts as zero when money is compared or signed. */
export const MONEY_TOLERANCE = 0.005;
/** A smaller quantity counts as zero: the floating-point rest of a difference. */
export const QUANTITY_TOLERANCE = 1e-9;

export const CATEGORIES = [
  "electricity",
  "electricity_feed_in",
  "gas",
  "heat",
  "water",
  "internet",
  "mobile",
  "insurance",
  "other",
] as const;
/** Categories with unit prices; they are also the group "energy and water" (DAT-03, CAL-15). */
export const UNIT_PRICE_CATEGORIES = new Set(["electricity", "electricity_feed_in", "gas", "heat", "water"]);
export const TELECOMMUNICATION_CATEGORIES = new Set(["internet", "mobile"]);
export const RENEWALS = ["indefinite", "fixed", "none"];
export const DURATION_UNITS = ["days", "weeks", "months"];
export const GUARANTEE_TYPES = ["full", "restricted", "energy_only", "fixed_price"];
export const PRESETS = ["energy_de", "telecom_de", "window", "none"];
export const OUTCOMES = ["keep", "switched", "cancelled"];
export const NOTICE_KINDS = ["increase", "decrease", "terms"];
export const COMPONENT_KINDS = ["unit_price", "base_fee", "metering", "grid_reduction", "other_fixed"];
export const FIXED_BASES = ["per_day", "per_month", "per_year"];
export const ADVANCE_INTERVALS = [1, 2, 3, 6, 12];
export const DEADLINE_KINDS = [
  "cancel_by",
  "special_cancel_by",
  "price_guarantee_end",
  "term_end",
  "bonus_check",
  "bill_check",
  "advance_check",
];

/**
 * Whether a category has unit prices, so that consumption counts: in costs,
 * offers and bills alike (DAT-03, DAT-18).
 */
export function hasUnitPrices(category: string): boolean {
  return UNIT_PRICE_CATEGORIES.has(category);
}

/** The unit of a service's consumption: kWh, or the gas meter's unit; null where none is metered in the panel. */
export function serviceUnit(category: string, gasUnit?: string | null): string | null {
  if (category === "gas") return gasUnit || "kWh";
  return category === "electricity" || category === "heat" ? "kWh" : null;
}

/** The bases a component kind allows (DAT-09). */
export function basesFor(kind: string): string[] {
  return kind === "unit_price" ? ["per_unit"] : FIXED_BASES;
}

/** The component kinds a category allows (DAT-03, DAT-09). */
export function componentKindsFor(category: string): string[] {
  return hasUnitPrices(category) ? COMPONENT_KINDS : COMPONENT_KINDS.filter((kind) => kind !== "unit_price");
}
