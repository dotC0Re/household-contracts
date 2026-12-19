/**
 * Where an open form's entry sits in the stored service, independent of list
 * positions: an entry is found again by its ID after the service was read
 * again, so a form whose save met a change from elsewhere applies its input
 * to the same entry of the new data (CFG-12, D-162). Entries without an ID
 * (tax and conversion periods) are found by their stored value, else by
 * their position.
 *
 * Spec: CFG-12, D-162.
 */

import { CONTRACT_ITEM_KINDS, getItem, type Item, type ItemKind, type ItemRef, stableStringify } from "./draft.ts";
import type { ServiceData } from "../core/types.ts";

/** The ID field of each kind of entry; tax and conversion periods have none. */
const ID_FIELD: Partial<Record<ItemKind, string>> = {
  contract: "contract_id",
  price_period: "period_id",
  notice: "notice_id",
  bonus: "bonus_id",
  advance: "advance_id",
  bill: "bill_id",
};

export interface Anchor {
  kind: ItemKind;
  /** A new entry is appended to its list. */
  isNew: boolean;
  /** The contract of a contract's entry: its ID, and its position as a fallback. */
  contractId?: string;
  contract?: number;
  /** The entry's ID, if it has one. */
  id?: string;
  /** The stored entry, to find an entry without an ID. */
  value?: string;
  index: number;
}

function idOf(kind: ItemKind, item: unknown): string | undefined {
  const field = ID_FIELD[kind];
  const value = field && item ? (item as Record<string, unknown>)[field] : undefined;
  return typeof value === "string" && value ? value : undefined;
}

/** The anchor of an entry; a negative or past-the-end index is a new entry. */
export function anchorOf(data: ServiceData, ref: ItemRef): Anchor {
  const anchor: Anchor = { kind: ref.kind, isNew: false, index: ref.index };
  if (CONTRACT_ITEM_KINDS.includes(ref.kind)) {
    anchor.contract = ref.contract;
    anchor.contractId = idOf("contract", data.contracts[ref.contract ?? -1]);
  }
  const item = ref.index >= 0 ? getItem(data, ref) : undefined;
  if (!item) {
    anchor.isNew = true;
    return anchor;
  }
  anchor.id = idOf(ref.kind, item);
  if (!anchor.id) anchor.value = stableStringify(item);
  return anchor;
}

function entries(data: ServiceData, kind: ItemKind, contract?: number): Item[] | undefined {
  if (kind === "contract") return data.contracts;
  if (kind === "tax_period") return data.tax_periods;
  if (kind === "conversion_period") return data.conversion_periods ?? [];
  const owner = data.contracts[contract ?? -1];
  if (!owner) return undefined;
  const key = { price_period: "price_periods", notice: "notices", bonus: "bonuses", advance: "advances", bill: "bills" }[kind as string];
  return ((owner as unknown as Record<string, Item[] | undefined>)[key ?? ""] ?? []) as Item[];
}

/**
 * The entry's place in `data`; a new entry's place is the end of its list.
 * Null when the entry or its contract is gone.
 */
export function resolve(data: ServiceData, anchor: Anchor): ItemRef | null {
  let contract: number | undefined;
  if (CONTRACT_ITEM_KINDS.includes(anchor.kind)) {
    contract = anchor.contractId
      ? data.contracts.findIndex((c) => c.contract_id === anchor.contractId)
      : anchor.contract;
    if (contract === undefined || contract < 0 || !data.contracts[contract]) return null;
  }
  const list = entries(data, anchor.kind, contract);
  if (!list) return null;
  const ref = (index: number): ItemRef => (contract === undefined ? { kind: anchor.kind, index } : { kind: anchor.kind, contract, index });
  if (anchor.isNew) return ref(list.length);
  if (anchor.id) {
    const index = list.findIndex((item) => idOf(anchor.kind, item) === anchor.id);
    return index < 0 ? null : ref(index);
  }
  const index = list.findIndex((item) => stableStringify(item) === anchor.value);
  if (index >= 0) return ref(index);
  return anchor.index < list.length ? ref(anchor.index) : null;
}
