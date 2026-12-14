/**
 * Calendar dates as ISO strings (`YYYY-MM-DD`). Comparisons are string
 * comparisons; arithmetic runs in UTC so no time zone shifts a day.
 *
 * Spec: CAL-06.
 */

const ISO = /^(\d{4})-(\d{2})-(\d{2})$/;

/** Whether `value` is a valid calendar date string. */
export function isIsoDate(value: unknown): value is string {
  if (typeof value !== "string") return false;
  const match = ISO.exec(value);
  if (!match) return false;
  const date = new Date(Date.UTC(+match[1], +match[2] - 1, +match[3]));
  return date.toISOString().slice(0, 10) === value;
}

function toUtc(value: string): Date {
  const [y, m, d] = value.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

function fromUtc(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/** `value` plus `days` days. */
export function addDays(value: string, days: number): string {
  const date = toUtc(value);
  date.setUTCDate(date.getUTCDate() + days);
  return fromUtc(date);
}

/**
 * `value` plus `months` months; a day beyond the target month's end becomes
 * its last day (31 January + 1 month = 28 or 29 February), as CAL-06.
 */
export function addMonths(value: string, months: number): string {
  const [y, m, d] = value.split("-").map(Number);
  const index = y * 12 + (m - 1) + months;
  const year = Math.floor(index / 12);
  const month = index - year * 12;
  const last = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  return fromUtc(new Date(Date.UTC(year, month, Math.min(d, last))));
}

/** Days from `a` to `b` (negative when `b` is earlier). */
export function daysBetween(a: string, b: string): number {
  return Math.round((toUtc(b).getTime() - toUtc(a).getTime()) / 86_400_000);
}

/** The local date of `now` as an ISO string. */
export function localToday(now: Date = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** The later of two dates; null counts as absent. */
export function maxDate(...values: (string | null | undefined)[]): string | null {
  let result: string | null = null;
  for (const value of values) {
    if (value && (result === null || value > result)) result = value;
  }
  return result;
}

/** The earlier of two dates; null counts as absent. */
export function minDate(...values: (string | null | undefined)[]): string | null {
  let result: string | null = null;
  for (const value of values) {
    if (value && (result === null || value < result)) result = value;
  }
  return result;
}
