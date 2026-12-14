/**
 * Geometry of the contract timeline: bars, gaps and marks as percentages of
 * the shown range.
 *
 * Spec: CFG-10.
 */

import { addDays, addMonths, daysBetween, maxDate, minDate } from "../../core/dates.ts";
import { contractOrder, lastDay } from "../../draft/contract-rules.ts";
import type { Deadline, ServiceData } from "../../core/types.ts";

export interface Bar {
  index: number;
  start: string;
  /** The shown end: the last day, or today + 12 months when open-ended. */
  end: string;
  openEnded: boolean;
  left: number;
  width: number;
  supplier: string;
  tariff: string | null;
  outcome: string | null;
}

export interface Span {
  first: string;
  last: string;
  left: number;
  width: number;
}

export interface TimelineMark {
  kind: string;
  date: string;
  left: number;
  contract: number | null;
  key?: string;
  state?: string;
}

export interface Tick {
  label: string;
  left: number;
}

export interface Timeline {
  from: string;
  to: string;
  bars: Bar[];
  gaps: Span[];
  marks: TimelineMark[];
  ticks: Tick[];
  today: number | null;
  /** The day `today` is at, for its mark's text (CFG-33). */
  todayDate: string;
}

/** Months an open-ended contract is drawn beyond today (CFG-10). */
export const OPEN_END_MONTHS = 12;

/** Build the timeline of a draft on day `today`. */
export function buildTimeline(data: ServiceData, deadlines: Deadline[], today: string): Timeline {
  const order = contractOrder(data);
  const horizon = addMonths(today, OPEN_END_MONTHS);
  const raw = order.map((index) => {
    const contract = data.contracts[index];
    const last = lastDay(contract);
    return {
      index,
      start: contract.start,
      end: last ?? maxDate(horizon, contract.start) ?? horizon,
      openEnded: !last,
      supplier: contract.supplier ?? "",
      tariff: contract.tariff ?? null,
      outcome: contract.outcome ?? null,
      guarantee: contract.guarantee_until ?? null,
    };
  });
  const dates: string[] = [];
  for (const bar of raw) dates.push(bar.start, bar.end);
  const keyIndex = new Map<string, number>();
  data.contracts.forEach((c, i) => c.contract_key && keyIndex.set(c.contract_key, i));
  const idIndex = new Map<string, number>();
  data.contracts.forEach((c, i) => c.contract_id && idIndex.set(c.contract_id, i));
  const deadlineMarks = deadlines.filter((d): d is Deadline & { date: string } => Boolean(d.date));
  for (const deadline of deadlineMarks) dates.push(deadline.date);
  const from = minDate(...dates) ?? today;
  const to = maxDate(...dates, addDays(from, 30)) ?? addDays(today, 30);
  const total = Math.max(1, daysBetween(from, to) + 1);
  const pos = (day: string): number => clamp((daysBetween(from, day) / total) * 100);
  const len = (a: string, b: string): number =>
    clamp(((daysBetween(a, b) + 1) / total) * 100, 0.4);

  const bars: Bar[] = raw.map((bar) => ({
    index: bar.index,
    start: bar.start,
    end: bar.end,
    openEnded: bar.openEnded,
    left: pos(bar.start),
    width: len(bar.start, bar.end),
    supplier: bar.supplier,
    tariff: bar.tariff,
    outcome: bar.outcome,
  }));

  const gaps: Span[] = [];
  for (let i = 1; i < raw.length; i += 1) {
    const previous = raw[i - 1];
    if (previous.openEnded) continue;
    const first = addDays(previous.end, 1);
    const last = addDays(raw[i].start, -1);
    if (first <= last) gaps.push({ first, last, left: pos(first), width: len(first, last) });
  }

  const marks: TimelineMark[] = [];
  for (const bar of raw) {
    if (bar.guarantee) {
      marks.push({ kind: "guarantee", date: bar.guarantee, left: pos(bar.guarantee), contract: bar.index });
    }
  }
  for (const deadline of deadlineMarks) {
    const contract =
      (deadline.contract_id && idIndex.get(deadline.contract_id)) ??
      (deadline.contract_key && keyIndex.get(deadline.contract_key)) ??
      null;
    marks.push({
      kind: deadline.kind,
      date: deadline.date,
      left: pos(deadline.date),
      contract: typeof contract === "number" ? contract : null,
      key: deadline.key,
      state: deadline.state,
    });
  }

  const ticks: Tick[] = [];
  const firstYear = Number(from.slice(0, 4)) + 1;
  const lastYear = Number(to.slice(0, 4));
  const step = Math.max(1, Math.ceil((lastYear - firstYear + 1) / 12));
  for (let year = firstYear; year <= lastYear; year += step) {
    ticks.push({ label: String(year), left: pos(`${year}-01-01`) });
  }

  return {
    from,
    to,
    bars,
    gaps,
    marks,
    ticks,
    today: today >= from && today <= to ? pos(today) : null,
    todayDate: today,
  };
}

function clamp(value: number, min = 0): number {
  return Math.min(100, Math.max(min, Math.round(value * 100) / 100));
}
