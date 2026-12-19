/**
 * Parsers of the text a user typed into a form field, shared by the item
 * form, the bill form and the task forms. Each returns the value read and at most
 * one problem; whether an empty field is a problem ("required") is the
 * caller's rule, since the forms differ in it.
 *
 * Spec: PAR-10, U-09, D-125.
 */

import { isIsoDate } from "../core/dates.ts";
import { decimalPlaces, DECIMALS_MAX, parseAmount } from "../core/decimal.ts";

/** A problem of a field before anything is sent: a key of `problem.<code>`. */
export type ProblemCode = "invalid_value" | "too_many_decimals" | "text_too_long";

/** What a field holds: `value` is null when the field is empty or unreadable. */
export interface Parsed<T> {
  value: T | null;
  problem: ProblemCode | null;
}

/** Sign rule of an amount: any sign, not negative, or above zero. */
export type AmountRule = "any" | "min0" | "positive";

/**
 * A text field: trimmed, empty as null. A text longer than `max` keeps its
 * value and reports `text_too_long` (PAR-08, PAR-09).
 */
export function parseTextField(text: string, max?: number): Parsed<string> {
  const value = text.trim();
  return {
    value: value === "" ? null : value,
    problem: max !== undefined && value.length > max ? "text_too_long" : null,
  };
}

/** A date field in ISO form, as the date input gives it. */
export function parseDateField(text: string): Parsed<string> {
  const value = text.trim();
  if (value === "") return { value: null, problem: null };
  return { value, problem: isIsoDate(value) ? null : "invalid_value" };
}

/**
 * A whole number of digits only, so "1e2", "12.0" or "0x10" are not read as
 * numbers (D-125). Out of `[min, max]` the number is kept with
 * `invalid_value`, so the form still shows what was typed.
 */
export function parseIntegerField(text: string, min = 0, max = Number.MAX_SAFE_INTEGER): Parsed<number> {
  const value = text.trim();
  if (value === "") return { value: null, problem: null };
  if (!/^\d+$/.test(value)) return { value: null, problem: "invalid_value" };
  const number = Number(value);
  return { value: number, problem: number < min || number > max ? "invalid_value" : null };
}

/** The reverse for a form's initial value: a stored decimal as typed in the user's language, no grouping. */
export function decimalText(value: unknown, decimalSign: string): string {
  if (value === null || value === undefined) return "";
  return String(value).replace(".", decimalSign);
}

/**
 * An amount with a decimal point or comma as the canonical decimal string
 * (PAR-10). The first problem wins: unreadable, then too many places, then
 * the sign rule. The value is kept with a problem of places or sign.
 */
export function parseAmountField(text: string, rule: AmountRule = "any"): Parsed<string> {
  if (text.trim() === "") return { value: null, problem: null };
  const value = parseAmount(text.trim());
  if (value === null) return { value: null, problem: "invalid_value" };
  if (decimalPlaces(value) > DECIMALS_MAX) return { value, problem: "too_many_decimals" };
  const negative = value.startsWith("-");
  const zero = /^-?0*(\.0*)?$/.test(value);
  if ((rule === "min0" && negative && !zero) || (rule === "positive" && (negative || zero))) {
    return { value, problem: "invalid_value" };
  }
  return { value, problem: null };
}
