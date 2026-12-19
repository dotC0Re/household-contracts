/**
 * The fields of each item form with the limits of the flows and the group
 * each sits in, and the conversion between an entry of the draft and the
 * form's text values.
 *
 * Spec: CFG-11, CFG-27.
 */

import {
  ADVANCE_INTERVALS,
  BILLING_MONTHS_DEFAULT,
  BILLING_MONTHS_MAX,
  GUARANTEE_TYPES,
  LABEL_MAX,
  MONTHS_MAX,
  NOTICE_KINDS,
  OUTCOMES,
  PRESETS,
  RENEWALS,
} from "../core/domain.ts";
import { clone, type Item, type ItemKind } from "../draft/draft.ts";
import type { GroupId } from "./group-summary.ts";
import {
  decimalText,
  type Parsed,
  parseAmountField,
  parseDateField,
  parseIntegerField,
  parseTextField,
} from "./parse.ts";

export type FieldType =
  | "text"
  | "date"
  | "integer"
  | "decimal"
  | "select"
  | "boolean"
  | "tristate"
  | "duration"
  | "segmented"
  | "components";

/** "Erstlaufzeit" in months or until a date (CFG-11). */
export const TERM_MODES = ["months", "date"] as const;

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
  /** The collapsible group the field sits in; without one it is open (CFG-27). */
  group?: GroupId;
  /** A choice of the form alone, read from the entry and never written to it. */
  formOnly?: boolean;
}

/** Text values of a form; durations as nested text values. */
export type FormValue = string | boolean | null | { [key: string]: string };
export type FormValues = Record<string, FormValue>;

export const FORMS: Record<ItemKind, FieldSpec[]> = {
  tax_period: [
    { name: "valid_from", type: "date", required: true },
    { name: "rate", type: "decimal", required: true, min: 0, max: 100 },
  ],
  conversion_period: [
    { name: "valid_from", type: "date", required: true },
    { name: "calorific_value", type: "decimal", required: true },
    { name: "z_number", type: "decimal", required: true },
  ],
  // CFG-11 (0.10.0): the facts of the letter open, the rest under "Mehr".
  contract: [
    { name: "supplier", type: "text", required: true, max: LABEL_MAX },
    { name: "tariff", type: "text", max: LABEL_MAX },
    { name: "start", type: "date", required: true },
    // "Erstlaufzeit": one toggle with one input; the other field is cleared.
    // A stored contract with both shows both until a mode is chosen (D-203).
    { name: "term_mode", label: "initial_term", type: "segmented", options: TERM_MODES, formOnly: true },
    { name: "minimum_term", type: "integer", min: 1, max: MONTHS_MAX, visible: (values) => values.term_mode !== "date" },
    { name: "first_term_end", type: "date", visible: (values) => values.term_mode !== "months" },
    { name: "notice_period", type: "duration" },
    { name: "guarantee_until", type: "date" },
    { name: "end", group: "more", type: "date" },
    { name: "renewal", group: "more", type: "select", required: true, options: RENEWALS },
    {
      name: "renewal_notice",
      group: "more",
      type: "duration",
      visible: (values) => values.renewal === "indefinite",
    },
    {
      name: "renewal_months",
      group: "more",
      type: "integer",
      min: 1,
      max: MONTHS_MAX,
      visible: (values) => values.renewal === "fixed",
    },
    { name: "guarantee_type", group: "more", type: "select", options: GUARANTEE_TYPES, empty: true },
    { name: "special_preset", group: "more", type: "select", options: PRESETS, empty: true },
    {
      name: "special_window",
      group: "more",
      type: "duration",
      visible: (values) => values.special_preset === "window",
    },
    { name: "billing_first_end", group: "more", type: "date" },
    { name: "billing_months", group: "more", type: "integer", min: 1, max: BILLING_MONTHS_MAX },
    // Only with an end, or when one is stored (D-168, D-196).
    { name: "outcome", group: "more", type: "select", options: OUTCOMES, empty: true, visible: (values) => Boolean(values.end) || Boolean(values.outcome) },
  ],
  price_period: [
    { name: "valid_from", type: "date", required: true },
    { name: "valid_to", type: "date" },
    { name: "components", type: "components" },
  ],
  notice: [
    { name: "received", type: "date", required: true },
    { name: "effective", type: "date", required: true },
    { name: "kind", type: "select", required: true, options: NOTICE_KINDS },
    { name: "special_cancellation", type: "tristate" },
    { name: "period_id", type: "select", empty: true },
  ],
  bonus: [
    { name: "label", type: "text", required: true, max: LABEL_MAX },
    { name: "amount", type: "decimal", required: true },
    { name: "expected", type: "date", required: true },
    { name: "received", type: "date" },
  ],
  advance: [
    { name: "valid_from", label: "first_instalment", type: "date", required: true },
    { name: "amount", type: "decimal", required: true },
    { name: "interval_months", type: "select", required: true, options: ADVANCE_INTERVALS },
    { name: "in_arrears", type: "boolean" },
  ],
  // A bill has its own form with the balance as amount and direction (`billing.ts`, CFG-21).
  bill: [],
};

/** A new, empty entry of a kind. */
export function emptyItem(kind: ItemKind, defaults: { day?: string } = {}): Item {
  const day = defaults.day ?? "";
  switch (kind) {
    case "tax_period":
      return { valid_from: day, rate: "" };
    case "conversion_period":
      return { valid_from: day, calorific_value: "", z_number: "" };
    case "contract":
      return {
        supplier: "",
        start: day,
        renewal: "indefinite",
        // Prefilled instead of a help text (CFG-11).
        notice_period: { number: 1, unit: "months" },
        renewal_notice: { number: 1, unit: "months" },
        billing_months: BILLING_MONTHS_DEFAULT,
        price_periods: [],
        notices: [],
        bonuses: [],
        advances: [],
      };
    case "price_period":
      return { valid_from: day, valid_to: null, components: [] };
    case "notice":
      return { received: day, effective: "", kind: "increase", special_cancellation: null };
    case "bonus":
      return { label: "", amount: "", expected: day, received: null };
    case "advance":
      return { valid_from: day, amount: "", interval_months: 1, in_arrears: false };
    case "bill":
      return { period_end: "", total: "" };
  }
}

/** The form values of an entry. Components are edited separately. */
export function toFormValues(kind: ItemKind, item: Item, decimalSign = "."): FormValues {
  const values: FormValues = {};
  const record = item as Record<string, unknown>;
  for (const field of FORMS[kind]) {
    const value = record[field.name];
    if (field.name === "term_mode") {
      const months = Boolean(record.minimum_term);
      const date = Boolean(record.first_term_end);
      values.term_mode = months && date ? "" : date ? "date" : "months";
      continue;
    }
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
  const take = <T>(name: string, parsed: Parsed<T>): T | null => {
    if (parsed.problem) problems.push({ field: name, code: parsed.problem });
    return parsed.value;
  };
  for (const field of FORMS[kind]) {
    if (field.type === "components" || field.formOnly) continue;
    if (!visible(field, values)) {
      item[field.name] = null;
      continue;
    }
    const raw = values[field.name];
    switch (field.type) {
      case "text":
        item[field.name] = take(field.name, parseTextField(String(raw ?? ""), field.max));
        break;
      case "date":
        item[field.name] = take(field.name, parseDateField(String(raw ?? "")));
        break;
      case "integer":
        item[field.name] = take(field.name, parseIntegerField(String(raw ?? ""), field.min, field.max));
        break;
      case "decimal":
        item[field.name] = take(field.name, parseAmountField(String(raw ?? "")));
        break;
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
        const number = take(field.name, parseIntegerField(String(duration.number ?? "")));
        if (number === null && String(duration.number ?? "").trim() === "") {
          item[field.name] = null;
          break;
        }
        const previous = (original as Record<string, unknown>)[field.name] as Record<string, unknown> | null;
        item[field.name] = { ...(previous ?? {}), number: number ?? 0, unit: duration.unit || "months" };
        break;
      }
    }
    if (field.required && (item[field.name] === null || item[field.name] === "")) {
      if (!problems.some((p) => p.field === field.name)) problems.push({ field: field.name, code: "required" });
    }
  }
  return { item: item as Item, problems };
}
