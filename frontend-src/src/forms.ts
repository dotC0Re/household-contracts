/**
 * The fields of each item form (CFG-11) with the limits of the flows, and
 * the conversion between an entry of the draft and the form's text values.
 */

import { decimalPlaces, DECIMALS_MAX } from "./decimal.ts";
import { clone, type Item, type ItemKind } from "./draft.ts";
import { parseAmount } from "./decimal.ts";
import { isIsoDate } from "./dates.ts";

/** PAR-08 and PAR-09. */
export const SOURCE_REF_MAX = 200;
export const LABEL_MAX = 100;
/** Upper bound of a lead-days override (DLN-05). */
export const LEAD_DAYS_MAX = 3650;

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
export const UNIT_PRICE_CATEGORIES = new Set(["electricity", "electricity_feed_in", "gas", "heat", "water"]);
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

export type FieldType =
  | "text"
  | "date"
  | "integer"
  | "decimal"
  | "select"
  | "boolean"
  | "tristate"
  | "duration"
  | "lead_days"
  | "components";

export interface FieldSpec {
  name: string;
  /** The text key of the label, if not `field.<name>`. */
  label?: string;
  type: FieldType;
  required?: boolean;
  max?: number;
  min?: number;
  options?: readonly (string | number)[];
  /** A select may be left empty ("not set" / "category default"). */
  empty?: boolean;
  /** Shown only when this returns true for the current values. */
  visible?: (values: FormValues) => boolean;
}

/** Text values of a form; durations and lead days as nested text values. */
export type FormValue = string | boolean | null | { [key: string]: string };
export type FormValues = Record<string, FormValue>;

const SOURCE_REF: FieldSpec = { name: "source_ref", type: "text", max: SOURCE_REF_MAX };

export const FORMS: Record<ItemKind, FieldSpec[]> = {
  tax_period: [
    { name: "valid_from", type: "date", required: true },
    { name: "rate", type: "decimal", required: true, min: 0, max: 100 },
    SOURCE_REF,
  ],
  conversion_period: [
    { name: "valid_from", type: "date", required: true },
    { name: "calorific_value", type: "decimal", required: true },
    { name: "z_number", type: "decimal", required: true },
    SOURCE_REF,
  ],
  contract: [
    { name: "supplier", type: "text", required: true, max: LABEL_MAX },
    { name: "tariff", type: "text", max: LABEL_MAX },
    { name: "start", type: "date", required: true },
    { name: "end", type: "date" },
    { name: "renewal", type: "select", required: true, options: RENEWALS },
    { name: "minimum_term", type: "integer", min: 1, max: 1200 },
    { name: "first_term_end", type: "date" },
    { name: "notice_period", type: "duration" },
    {
      name: "renewal_notice",
      type: "duration",
      visible: (values) => values.renewal === "indefinite",
    },
    {
      name: "renewal_months",
      type: "integer",
      min: 1,
      max: 1200,
      visible: (values) => values.renewal === "fixed",
    },
    { name: "guarantee_type", type: "select", options: GUARANTEE_TYPES, empty: true },
    { name: "guarantee_until", type: "date" },
    { name: "special_preset", type: "select", options: PRESETS, empty: true },
    {
      name: "special_window",
      type: "duration",
      visible: (values) => values.special_preset === "window",
    },
    { name: "billing_first_end", type: "date" },
    { name: "billing_months", type: "integer", min: 1, max: 12 },
    { name: "outcome", type: "select", options: OUTCOMES, empty: true },
    { name: "lead_days", type: "lead_days" },
    SOURCE_REF,
  ],
  price_period: [
    { name: "valid_from", type: "date", required: true },
    { name: "valid_to", type: "date" },
    { name: "components", type: "components" },
    SOURCE_REF,
  ],
  notice: [
    { name: "received", type: "date", required: true },
    { name: "effective", type: "date", required: true },
    { name: "kind", type: "select", required: true, options: NOTICE_KINDS },
    { name: "special_cancellation", type: "tristate" },
    { name: "period_id", type: "select", empty: true },
    SOURCE_REF,
  ],
  bonus: [
    { name: "label", type: "text", required: true, max: LABEL_MAX },
    { name: "amount", type: "decimal", required: true },
    { name: "expected", type: "date", required: true },
    { name: "received", type: "date" },
    SOURCE_REF,
  ],
  advance: [
    { name: "valid_from", label: "first_instalment", type: "date", required: true },
    { name: "amount", type: "decimal", required: true },
    { name: "interval_months", type: "select", required: true, options: ADVANCE_INTERVALS },
    { name: "in_arrears", type: "boolean" },
    SOURCE_REF,
  ],
  // A bill has its own form with the balance as amount and direction (bill.ts, CFG-21).
  bill: [],
};

/** A new, empty entry of a kind. */
export function emptyItem(kind: ItemKind, defaults: { day?: string } = {}): Item {
  const day = defaults.day ?? "";
  switch (kind) {
    case "tax_period":
      return { valid_from: day, rate: "", source_ref: null };
    case "conversion_period":
      return { valid_from: day, calorific_value: "", z_number: "", source_ref: null };
    case "contract":
      return {
        supplier: "",
        start: day,
        renewal: "indefinite",
        billing_months: 12,
        price_periods: [],
        notices: [],
        bonuses: [],
        advances: [],
      };
    case "price_period":
      return { valid_from: day, valid_to: null, components: [], source_ref: null };
    case "notice":
      return { received: day, effective: "", kind: "increase", special_cancellation: null, source_ref: null };
    case "bonus":
      return { label: "", amount: "", expected: day, received: null, source_ref: null };
    case "advance":
      return { valid_from: day, amount: "", interval_months: 1, in_arrears: false, source_ref: null };
    case "bill":
      return { period_end: "", total: "" };
  }
}

/** A decimal string as typed in the user's language (no grouping). */
export function decimalText(value: unknown, decimalSign: string): string {
  if (value === null || value === undefined) return "";
  return String(value).replace(".", decimalSign);
}

/** The form values of an entry. Components are edited separately. */
export function toFormValues(kind: ItemKind, item: Item, decimalSign = "."): FormValues {
  const values: FormValues = {};
  const record = item as Record<string, unknown>;
  for (const field of FORMS[kind]) {
    const value = record[field.name];
    switch (field.type) {
      case "boolean":
        values[field.name] = value === true;
        break;
      case "tristate":
        values[field.name] = value === true ? "yes" : value === false ? "no" : "";
        break;
      case "decimal":
        values[field.name] = decimalText(value, decimalSign);
        break;
      case "duration": {
        const duration = value as { number?: number; unit?: string } | null | undefined;
        values[field.name] = {
          number: duration?.number === undefined || duration?.number === null ? "" : String(duration.number),
          unit: duration?.unit ?? "months",
        };
        break;
      }
      case "lead_days": {
        const lead = (value ?? {}) as Record<string, number>;
        values[field.name] = Object.fromEntries(
          DEADLINE_KINDS.map((k) => [k, lead[k] === undefined ? "" : String(lead[k])]),
        );
        break;
      }
      case "components":
        break;
      default:
        values[field.name] = value === null || value === undefined ? "" : String(value);
    }
  }
  return values;
}

/** A problem the form finds before the server sees the entry. */
export interface LocalProblem {
  field: string;
  code: string;
}

function visible(field: FieldSpec, values: FormValues): boolean {
  return field.visible ? field.visible(values) : true;
}

/**
 * The entry for the form values, merged into `original` so its IDs and
 * unknown keys stay. Fields that are hidden keep their stored value unless
 * they depend on a choice that no longer applies, which clears them.
 * Returns the problems the form can see by itself (required, numbers,
 * decimal places, text length); the server checks everything else.
 */
export function fromFormValues(
  kind: ItemKind,
  original: Item,
  values: FormValues,
): { item: Item; problems: LocalProblem[] } {
  const item = clone(original) as Record<string, unknown>;
  const problems: LocalProblem[] = [];
  for (const field of FORMS[kind]) {
    if (field.type === "components") continue;
    if (!visible(field, values)) {
      item[field.name] = null;
      continue;
    }
    const raw = values[field.name];
    switch (field.type) {
      case "text": {
        const text = String(raw ?? "").trim();
        if (field.max !== undefined && text.length > field.max) {
          problems.push({ field: field.name, code: "text_too_long" });
        }
        item[field.name] = text === "" ? null : text;
        break;
      }
      case "date": {
        const text = String(raw ?? "");
        if (text !== "" && !isIsoDate(text)) problems.push({ field: field.name, code: "invalid_value" });
        item[field.name] = text === "" ? null : text;
        break;
      }
      case "integer": {
        const text = String(raw ?? "").trim();
        if (text === "") {
          item[field.name] = null;
          break;
        }
        const number = Number(text);
        if (!Number.isInteger(number)) {
          problems.push({ field: field.name, code: "invalid_value" });
          item[field.name] = null;
        } else {
          if ((field.min !== undefined && number < field.min) || (field.max !== undefined && number > field.max)) {
            problems.push({ field: field.name, code: "invalid_value" });
          }
          item[field.name] = number;
        }
        break;
      }
      case "decimal": {
        const text = String(raw ?? "").trim();
        if (text === "") {
          item[field.name] = null;
          break;
        }
        const amount = parseAmount(text);
        if (amount === null) {
          problems.push({ field: field.name, code: "invalid_value" });
          item[field.name] = null;
        } else {
          if (decimalPlaces(amount) > DECIMALS_MAX) problems.push({ field: field.name, code: "too_many_decimals" });
          item[field.name] = amount;
        }
        break;
      }
      case "select": {
        const text = String(raw ?? "");
        const option = field.options?.find((o) => String(o) === text);
        item[field.name] = text === "" ? null : option ?? text;
        break;
      }
      case "boolean":
        item[field.name] = raw === true;
        break;
      case "tristate":
        item[field.name] = raw === "yes" ? true : raw === "no" ? false : null;
        break;
      case "duration": {
        const duration = (raw ?? {}) as { number?: string; unit?: string };
        const text = String(duration.number ?? "").trim();
        if (text === "") {
          item[field.name] = null;
          break;
        }
        const number = Number(text);
        if (!Number.isInteger(number) || number < 0) {
          problems.push({ field: field.name, code: "invalid_value" });
        }
        const previous = (original as Record<string, unknown>)[field.name] as Record<string, unknown> | null;
        item[field.name] = { ...(previous ?? {}), number: Number.isInteger(number) ? number : 0, unit: duration.unit || "months" };
        break;
      }
      case "lead_days": {
        const lead = (raw ?? {}) as Record<string, string>;
        const previous = ((original as Record<string, unknown>)[field.name] ?? {}) as Record<string, number>;
        const result: Record<string, number> = {};
        for (const [k, v] of Object.entries(previous)) {
          if (!DEADLINE_KINDS.includes(k)) result[k] = v;
        }
        for (const k of DEADLINE_KINDS) {
          const text = String(lead[k] ?? "").trim();
          if (text === "") continue;
          const number = Number(text);
          if (!Number.isInteger(number) || number < 0 || number > LEAD_DAYS_MAX) {
            problems.push({ field: field.name, code: "invalid_value" });
            continue;
          }
          result[k] = number;
        }
        item[field.name] = result;
        break;
      }
    }
    if (field.required && (item[field.name] === null || item[field.name] === "")) {
      if (!problems.some((p) => p.field === field.name)) problems.push({ field: field.name, code: "required" });
    }
  }
  return { item: item as Item, problems };
}

/** The bases a component kind allows (DAT-09). */
export function basesFor(kind: string): string[] {
  return kind === "unit_price" ? ["per_unit"] : FIXED_BASES;
}

/** The component kinds a category allows (DAT-03, DAT-09). */
export function componentKindsFor(category: string): string[] {
  return UNIT_PRICE_CATEGORIES.has(category)
    ? COMPONENT_KINDS
    : COMPONENT_KINDS.filter((kind) => kind !== "unit_price");
}
