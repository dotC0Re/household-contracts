/**
 * The draft of one service (CFG-12): the export mapping (IFC-06), changed in
 * memory only. Every operation returns a new mapping and leaves its input
 * unchanged, so the page re-renders on identity. Entries keep their order,
 * so finding paths of IFC-16 point at the same entries (paths.ts).
 */

import { addDays, addMonths } from "../core/dates.ts";
import { DECIMALS_MAX, grossOf, netOf, parseAmount } from "../core/decimal.ts";
import type {
  Advance,
  Bill,
  Bonus,
  Component,
  Contract,
  ConversionPeriod,
  Notice,
  PricePeriod,
  ServiceData,
  TaxPeriod,
} from "../core/types.ts";

export type ItemKind =
  | "tax_period"
  | "conversion_period"
  | "contract"
  | "price_period"
  | "notice"
  | "bonus"
  | "advance"
  | "bill";

/** Kinds that belong to a contract. */
export const CONTRACT_ITEM_KINDS: readonly ItemKind[] = [
  "price_period",
  "notice",
  "bonus",
  "advance",
  "bill",
];

/** Collection name of an item kind in the export mapping. */
export const COLLECTION: Record<ItemKind, string> = {
  tax_period: "tax_periods",
  conversion_period: "conversion_periods",
  contract: "contracts",
  price_period: "price_periods",
  notice: "notices",
  bonus: "bonuses",
  advance: "advances",
  bill: "bills",
};

/** ID key of an item kind, where it has one. */
export const ID_KEY: Partial<Record<ItemKind, string>> = {
  contract: "contract_id",
  price_period: "period_id",
  notice: "notice_id",
  bonus: "bonus_id",
  advance: "advance_id",
  bill: "bill_id",
};

/** An entry of the draft: its kind, its contract (if any) and its index. */
export interface ItemRef {
  kind: ItemKind;
  contract?: number;
  index: number;
}

export type Item =
  | TaxPeriod
  | ConversionPeriod
  | Contract
  | PricePeriod
  | Notice
  | Bonus
  | Advance
  | Bill;

/** A stable text key of an entry, e.g. `contract:2/price_period:0`. */
export function refKey(ref: ItemRef): string {
  if (CONTRACT_ITEM_KINDS.includes(ref.kind)) {
    return `contract:${ref.contract}/${ref.kind}:${ref.index}`;
  }
  return `${ref.kind}:${ref.index}`;
}

/** A deep copy of a JSON mapping. */
export function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

/** JSON with sorted keys, so key order does not count as a change. */
export function stableStringify(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(stableStringify).join(",")}]`;
  if (value !== null && typeof value === "object") {
    const entries = Object.entries(value as Record<string, unknown>)
      .filter(([, v]) => v !== undefined)
      .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));
    return `{${entries.map(([k, v]) => `${JSON.stringify(k)}:${stableStringify(v)}`).join(",")}}`;
  }
  return JSON.stringify(value) ?? "null";
}

/** Whether the draft differs from the data it was made from. */
export function isDirty(original: ServiceData | null, draft: ServiceData | null): boolean {
  if (original === null || draft === null) return false;
  return stableStringify(original) !== stableStringify(draft);
}

/** Make sure a contract has its child collections (a missing one is empty). */
export function normalizeContract(contract: Contract): Contract {
  return {
    ...contract,
    price_periods: contract.price_periods ?? [],
    notices: contract.notices ?? [],
    bonuses: contract.bonuses ?? [],
    advances: contract.advances ?? [],
    bills: contract.bills ?? [],
  };
}

/** The draft made from the data of IFC-15. */
export function createDraft(data: ServiceData): ServiceData {
  const draft = clone(data);
  draft.tax_periods = draft.tax_periods ?? [];
  draft.conversion_periods = draft.conversion_periods ?? [];
  draft.contracts = (draft.contracts ?? []).map(normalizeContract);
  return draft;
}

function list(data: ServiceData, ref: ItemRef): Item[] {
  const name = COLLECTION[ref.kind];
  if (CONTRACT_ITEM_KINDS.includes(ref.kind)) {
    const contract = data.contracts[ref.contract ?? -1];
    if (!contract) throw new RangeError(`no contract ${ref.contract}`);
    return contract[name] as Item[];
  }
  return data[name] as Item[];
}

/** The entry a reference points at, or undefined. */
export function getItem<T extends Item = Item>(data: ServiceData, ref: ItemRef): T | undefined {
  try {
    return list(data, ref)[ref.index] as T | undefined;
  } catch {
    return undefined;
  }
}

/**
 * Put an entry into the draft: replace the entry of `ref`, or append it when
 * `ref.index` is negative. Returns the new draft and the entry's reference.
 */
export function putItem(
  data: ServiceData,
  ref: ItemRef,
  item: Item,
): { data: ServiceData; ref: ItemRef } {
  const next = clone(data);
  const entries = list(next, ref);
  const value = ref.kind === "contract" ? normalizeContract(item as Contract) : item;
  let index = ref.index;
  if (index < 0 || index >= entries.length) {
    entries.push(clone(value));
    index = entries.length - 1;
  } else {
    entries[index] = clone(value);
  }
  return { data: next, ref: { ...ref, index } };
}

/** Counts of what is deleted together with an entry (CFG-11). */
export interface Dependents {
  price_periods?: number;
  notices?: number;
  bonuses?: number;
  advances?: number;
  bills?: number;
  components?: number;
  /** Notices that refer to a deleted price period and lose that link. */
  linked_notices?: number;
}

/** What is deleted with an entry, for the confirmation. */
export function dependents(data: ServiceData, ref: ItemRef): Dependents {
  const item = getItem(data, ref);
  if (!item) return {};
  if (ref.kind === "contract") {
    const contract = item as Contract;
    return {
      price_periods: contract.price_periods.length,
      notices: contract.notices.length,
      bonuses: contract.bonuses.length,
      advances: contract.advances.length,
      bills: (contract.bills ?? []).length,
    };
  }
  if (ref.kind === "price_period") {
    const period = item as PricePeriod;
    const contract = data.contracts[ref.contract ?? -1];
    const linked = period.period_id
      ? contract.notices.filter((n) => n.period_id === period.period_id).length
      : 0;
    return { components: period.components.length, linked_notices: linked };
  }
  return {};
}

/**
 * Delete an entry. A contract goes with its periods, notices, bonuses,
 * advance payments and bills; notices that named a deleted price period lose the link.
 */
export function removeItem(data: ServiceData, ref: ItemRef): ServiceData {
  const next = clone(data);
  const entries = list(next, ref);
  const [removed] = entries.splice(ref.index, 1);
  if (ref.kind === "price_period" && removed) {
    const periodId = (removed as PricePeriod).period_id;
    if (periodId) {
      for (const notice of next.contracts[ref.contract ?? -1].notices) {
        if (notice.period_id === periodId) notice.period_id = null;
      }
    }
  }
  return next;
}

/** The term end E₁ of a contract (CAL-06), or null. */
export function firstTermEnd(contract: Contract): string | null {
  if (contract.first_term_end) return contract.first_term_end;
  if (contract.minimum_term && contract.start) {
    return addDays(addMonths(contract.start, contract.minimum_term), -1);
  }
  return null;
}

/** The known last day: `end`, else E₁ for renewal `none` (DAT-15). */
export function lastDay(contract: Contract): string | null {
  if (contract.end) return contract.end;
  return contract.renewal === "none" ? firstTermEnd(contract) : null;
}

/** Whether an entry starting on `day` lies after the contract's end. */
export function isAfterEnd(contract: Contract, day: string | null | undefined): boolean {
  const last = lastDay(contract);
  return Boolean(day && last && day > last);
}

/** Whether an advance payment entry is inactive (DAT-15 attributed day). */
export function isAdvanceInactive(contract: Contract, advance: Advance): boolean {
  const last = lastDay(contract);
  if (!last || !advance.valid_from) return false;
  const attributed = advance.in_arrears
    ? addMonths(advance.valid_from, -(advance.interval_months ?? 1))
    : advance.valid_from;
  return attributed > last;
}

/** Contract fields a follow-up contract copies (CFG-11). */
export const FOLLOW_UP_FIELDS = [
  "supplier",
  "tariff",
  "minimum_term",
  "notice_period",
  "renewal",
  "renewal_notice",
  "renewal_months",
  "special_preset",
  "special_window",
] as const;

/** Whether a follow-up contract needs the end of `contract` first. */
export function followUpNeedsEnd(contract: Contract): boolean {
  return !lastDay(contract);
}

/**
 * The contract that follows `contract`: it starts the day after its end and
 * copies supplier, tariff and the term fields; its lists are empty.
 * A `first_term_end` is not copied, because it is a date of the old term; a
 * contract that had one gets none, so its term must be entered.
 */
export function followUpContract(contract: Contract, end?: string): Contract {
  const last = end ?? lastDay(contract);
  if (!last) throw new Error("end_required");
  const next: Contract = {
    supplier: contract.supplier,
    start: addDays(last, 1),
    renewal: contract.renewal,
    price_periods: [],
    notices: [],
    bonuses: [],
    advances: [],
    bills: [],
  };
  for (const field of FOLLOW_UP_FIELDS) {
    const value = contract[field];
    if (value !== undefined && value !== null) {
      (next as Record<string, unknown>)[field] = clone(value);
    }
  }
  return next;
}

/**
 * Add the follow-up contract of contract `index` to the draft. When the
 * contract has no end yet, `end` sets it first, as completing a switch does.
 */
export function applyFollowUp(
  data: ServiceData,
  index: number,
  end?: string,
): { data: ServiceData; ref: ItemRef } {
  let next = clone(data);
  const contract = next.contracts[index];
  if (!contract) throw new RangeError(`no contract ${index}`);
  if (!lastDay(contract)) {
    if (!end) throw new Error("end_required");
    contract.end = end;
  }
  const follow = followUpContract(contract);
  const result = putItem(next, { kind: "contract", index: -1 }, follow);
  next = result.data;
  return { data: next, ref: result.ref };
}

/** A new price period copied from `period`, starting on `validFrom`. */
export function copyPricePeriod(period: PricePeriod, validFrom: string): PricePeriod {
  const copy: PricePeriod = {
    valid_from: validFrom,
    valid_to: null,
    components: period.components.map((component) => {
      const { gross: _gross, includes_tax: _tax, ...rest } = clone(component);
      if (component.includes_tax && component.gross !== undefined) {
        return { ...rest, gross: component.gross, includes_tax: true };
      }
      return rest;
    }),
    source_ref: null,
  };
  return copy;
}

/** Add a copy of a price period with a new `valid_from` to the draft. */
export function applyCopyPeriod(
  data: ServiceData,
  contract: number,
  index: number,
  validFrom: string,
): { data: ServiceData; ref: ItemRef } {
  const period = getItem<PricePeriod>(data, { kind: "price_period", contract, index });
  if (!period) throw new RangeError(`no price period ${index}`);
  return putItem(
    data,
    { kind: "price_period", contract, index: -1 },
    copyPricePeriod(period, validFrom),
  );
}

/** The tax rate in percent on `day` (DAT-04), or null without a period. */
export function rateOn(taxPeriods: TaxPeriod[], day: string | null | undefined): string | null {
  if (!day) return null;
  let best: TaxPeriod | null = null;
  for (const period of taxPeriods) {
    if (period.valid_from <= day && (best === null || period.valid_from > best.valid_from)) {
      best = period;
    }
  }
  return best ? best.rate : null;
}

/** Net and gross of a component as shown (CFG-04); null where unknown. */
export interface Amounts {
  net: string | null;
  gross: string | null;
}

/**
 * The net and gross of a component at tax rate `rate`. A gross entry shows
 * its net as the server will store it; a stored net shows its gross at
 * PAR-10 decimal places. Untaxed components have gross = net.
 */
export function componentAmounts(component: Component, rate: string | null): Amounts {
  const taxed = component.taxed !== false;
  if (component.includes_tax && component.gross !== undefined) {
    if (!taxed) return { net: component.gross, gross: component.gross };
    return { net: rate === null ? null : netOf(component.gross, rate), gross: component.gross };
  }
  const net = component.net ?? null;
  if (net === null) return { net: null, gross: null };
  if (!taxed) return { net, gross: net };
  return { net, gross: rate === null ? null : grossOf(net, rate, DECIMALS_MAX) };
}

export type EntryMode = "gross" | "net";

/** The text an amount field starts with when a component is edited. */
export function entryText(component: Component, mode: EntryMode, rate: string | null): string {
  const amounts = componentAmounts(component, rate);
  return (mode === "gross" ? amounts.gross : amounts.net) ?? "";
}

/**
 * The component after the user entered `text` in `mode` (CFG-04, IFC-16).
 * An unchanged text keeps the stored net. A gross entry of a taxed component
 * is sent as `gross` with `includes_tax`; the server converts it (D-52).
 * Returns null when the text is no amount.
 */
export function componentFromEntry(
  original: Component,
  mode: EntryMode,
  text: string,
  rate: string | null,
): Component | null {
  const amount = parseAmount(text);
  if (amount === null) return null;
  const { net: _net, gross: _gross, includes_tax: _tax, ...rest } = original;
  const unchanged = parseAmount(entryText(original, mode, rate)) === amount;
  if (unchanged) return clone(original);
  if (mode === "gross" && original.taxed !== false) {
    return { ...rest, gross: amount, includes_tax: true };
  }
  return { ...rest, net: amount };
}

/** The decimal places of an entry exceed PAR-10. */
export function tooManyDecimals(text: string): boolean {
  const amount = parseAmount(text);
  if (amount === null) return false;
  const dot = amount.indexOf(".");
  return dot >= 0 && amount.length - dot - 1 > DECIMALS_MAX;
}

/**
 * The draft as IFC-16 and IFC-17 take it: a component entered gross carries
 * `gross` and `includes_tax` without `net`; every other component carries
 * its `net` only, without the `gross` that IFC-15 shows next to it.
 */
export function toPayload(data: ServiceData): ServiceData {
  const payload = clone(data);
  for (const contract of payload.contracts) {
    for (const period of contract.price_periods) {
      period.components = period.components.map((component) => {
        const { gross, includes_tax, net, ...rest } = component;
        if (includes_tax && gross !== undefined) {
          return { ...rest, gross, includes_tax: true };
        }
        return net === undefined ? rest : { ...rest, net };
      });
    }
  }
  return payload;
}

/** Indexes of the contracts ordered by start (the data keeps its order). */
export function contractOrder(data: ServiceData): number[] {
  return data.contracts
    .map((contract, index) => ({ start: contract.start ?? "", index }))
    .sort((a, b) => (a.start < b.start ? -1 : a.start > b.start ? 1 : a.index - b.index))
    .map((entry) => entry.index);
}

/** The contract in force on `day`, else the latest one before it, else the first. */
export function defaultContract(data: ServiceData, day: string): number | null {
  const order = contractOrder(data);
  if (order.length === 0) return null;
  let candidate: number | null = null;
  for (const index of order) {
    const contract = data.contracts[index];
    if (contract.start <= day) candidate = index;
  }
  return candidate ?? order[0];
}
