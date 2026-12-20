/**
 * Exact decimal arithmetic for the gross/net display. Amounts travel as
 * decimal strings; the browser only displays the other value while typing and
 * the server converts a gross entry. Floats would show 0.30000000000000004,
 * so the conversion uses BigInt.
 *
 * Spec: CFG-04, CFG-11, PAR-10, D-52.
 */

/** A decimal value: `coef` × 10^-`scale`. */
export interface Dec {
  coef: bigint;
  scale: number;
}

/** Decimal places an entered amount may have (PAR-10). */
export const DECIMALS_MAX = 6;
/** Decimal places of a stored net converted from gross (CFG-04). */
export const STORED_DECIMALS = 10;

const PLAIN = /^-?\d+(\.\d+)?$/;

/** Read a plain decimal string ("12", "-0.5"); null when it is none. */
export function parseDec(text: string): Dec | null {
  if (!PLAIN.test(text)) return null;
  const negative = text.startsWith("-");
  const body = negative ? text.slice(1) : text;
  const [whole, fraction = ""] = body.split(".");
  const coef = BigInt(whole + fraction);
  return { coef: negative ? -coef : coef, scale: fraction.length };
}

/** Plain decimal string without trailing zeros ("1.50" → "1.5"). */
export function formatDec(value: Dec): string {
  const negative = value.coef < 0n;
  let digits = (negative ? -value.coef : value.coef).toString();
  let scale = value.scale;
  while (scale > 0 && digits.endsWith("0") && digits.length > 1) {
    digits = digits.slice(0, -1);
    scale -= 1;
  }
  if (scale > 0 && digits === "0") scale = 0;
  digits = digits.padStart(scale + 1, "0");
  const whole = digits.slice(0, digits.length - scale);
  const fraction = digits.slice(digits.length - scale);
  const sign = negative && digits.replace(/0/g, "") !== "" ? "-" : "";
  return sign + (fraction ? `${whole}.${fraction}` : whole);
}

/** Decimal places of an entered amount, ignoring trailing zeros. */
export function decimalPlaces(text: string): number {
  const value = parseDec(text);
  if (value === null) return 0;
  const plain = formatDec(value);
  const dot = plain.indexOf(".");
  return dot < 0 ? 0 : plain.length - dot - 1;
}

function pow10(n: number): bigint {
  return 10n ** BigInt(n);
}

/** `numerator / denominator` rounded half-even to `places`. */
function divide(numerator: bigint, denominator: bigint, places: number): Dec {
  let num = numerator * pow10(places);
  let den = denominator;
  if (den < 0n) {
    num = -num;
    den = -den;
  }
  const negative = num < 0n;
  const abs = negative ? -num : num;
  let quotient = abs / den;
  const remainder = abs % den;
  const twice = remainder * 2n;
  if (twice > den || (twice === den && quotient % 2n === 1n)) quotient += 1n;
  return { coef: negative ? -quotient : quotient, scale: places };
}

/** `value` rounded half-even to `places` decimal places. */
export function roundDec(value: Dec, places: number): Dec {
  if (value.scale <= places) return value;
  return divide(value.coef, pow10(value.scale), places);
}

/** Gross of a net amount at a tax rate in percent, rounded to `places`. */
export function grossOf(net: string, rate: string, places = DECIMALS_MAX): string | null {
  const n = parseDec(net);
  const r = parseDec(rate);
  if (n === null || r === null) return null;
  // net × (100 + rate) / 100, both as integers over their scales.
  const factor = pow10(2 + r.scale) + r.coef; // (100 + rate) × 10^r.scale
  const numerator = n.coef * factor;
  const denominator = pow10(n.scale + r.scale + 2);
  return formatDec(divide(numerator, denominator, places));
}

/**
 * Net of a gross amount at a tax rate in percent, rounded half-even to 10
 * places as the server stores it (CFG-04).
 */
export function netOf(gross: string, rate: string, places = STORED_DECIMALS): string | null {
  const g = parseDec(gross);
  const r = parseDec(rate);
  if (g === null || r === null) return null;
  // gross × 100 / (100 + rate)
  const factor = pow10(2 + r.scale) + r.coef;
  if (factor === 0n) return null;
  const numerator = g.coef * pow10(2 + r.scale);
  const denominator = factor * pow10(g.scale);
  return formatDec(divide(numerator, denominator, places));
}

/**
 * Read an amount typed by the user: a decimal comma or point, an optional
 * minus sign, no thousands separators. Returns the plain decimal string or
 * null.
 */
export function parseAmount(text: string): string | null {
  const compact = text.trim().replace(/\s+/g, "").replace("−", "-");
  if (compact === "") return null;
  const separators = (compact.match(/[.,]/g) ?? []).length;
  if (separators > 1) return null;
  const plain = compact.replace(",", ".");
  const normalized = plain.startsWith(".") ? `0${plain}` : plain.replace(/^-\./, "-0.");
  if (!PLAIN.test(normalized)) return null;
  const value = parseDec(normalized);
  return value === null ? null : formatDec(value);
}

/** Compare two decimal strings numerically; null if one is not a number. */
export function compareDec(a: string, b: string): number | null {
  const x = parseDec(a);
  const y = parseDec(b);
  if (x === null || y === null) return null;
  const scale = Math.max(x.scale, y.scale);
  const left = x.coef * pow10(scale - x.scale);
  const right = y.coef * pow10(scale - y.scale);
  return left === right ? 0 : left < right ? -1 : 1;
}

/** A decimal string rounded half-even to `places` for display (CFG-04: PAR-10). */
export function displayDec(value: string, places = DECIMALS_MAX): string {
  const parsed = parseDec(value);
  return parsed === null ? value : formatDec(roundDec(parsed, places));
}

/** Decimal places of a euro amount on a basis or an advance as shown and prefilled (CFG-34). */
export const MONEY_DECIMALS = 2;

/**
 * A decimal string rounded half-even to exactly `places` decimal places,
 * trailing zeros kept: "120.1186" → "120.12", "12" → "12.00" (CFG-34).
 */
export function fixedDec(value: string, places = MONEY_DECIMALS): string {
  const parsed = parseDec(value);
  if (parsed === null) return value;
  const rounded = parsed.scale >= places ? roundDec(parsed, places) : { coef: parsed.coef * pow10(places - parsed.scale), scale: places };
  const negative = rounded.coef < 0n;
  const digits = (negative ? -rounded.coef : rounded.coef).toString().padStart(places + 1, "0");
  const whole = digits.slice(0, digits.length - places);
  const fraction = digits.slice(digits.length - places);
  const sign = negative ? "-" : "";
  return sign + (places > 0 ? `${whole}.${fraction}` : whole);
}
