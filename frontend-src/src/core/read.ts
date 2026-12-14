/**
 * Defensive readers of command responses: a value of the wrong type reads as
 * missing instead of breaking the panel. The modules that interpret a
 * response (billing, offer, costs, balance) use these, so all read one number
 * rule.
 *
 * Spec: U-10, U-32, D-124.
 */

/** A response object as read before its keys are checked. */
export type Raw = Record<string, unknown>;

/** The value as an object, or null for anything else (arrays included). */
export function obj(value: unknown): Raw | null {
  return value !== null && typeof value === "object" && !Array.isArray(value) ? (value as Raw) : null;
}

/**
 * A finite number, or null. A numeric string counts as a number: some
 * answers send decimals as text to keep their precision; the costs command
 * sends plain numbers, for which the rule changes nothing (D-124).
 */
export function num(value: unknown): number | null {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && value.trim() !== "" && Number.isFinite(Number(value))) return Number(value);
  return null;
}

/** A number of things, 0 when missing. */
export function count(value: unknown): number {
  return num(value) ?? 0;
}

/** A non-empty string, or null. */
export function str(value: unknown): string | null {
  return typeof value === "string" && value !== "" ? value : null;
}

/**
 * A link of an answer as a path on this Home Assistant, else null. Lit does
 * not check URLs; the backend sends a fixed path today, and anything else
 * (another site, `javascript:`, a protocol-relative `//host`) is not shown
 * (U-32).
 */
export function localPath(value: unknown): string | null {
  const text = str(value);
  return text && text.startsWith("/") && !text.startsWith("//") && !text.startsWith("/\\") ? text : null;
}
