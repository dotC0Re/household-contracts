/**
 * Places the findings of a validation at their entries and fields by `path`,
 * for example `contracts[2].price_periods[0].components[1].net`.
 *
 * Spec: CFG-12, IFC-16.
 */

import { COLLECTION, type ItemKind, type ItemRef, refKey } from "./draft.ts";
import type { Finding } from "../core/types.ts";

export interface Segment {
  name: string;
  index?: number;
}

const SEGMENT = /^([^[\]]+)((?:\[\d+\])*)$/;

/** Split a path into names with optional list indexes. */
export function parsePath(path: string): Segment[] {
  const segments: Segment[] = [];
  for (const part of path.split(".")) {
    if (part === "") continue;
    const match = SEGMENT.exec(part);
    if (!match) {
      segments.push({ name: part });
      continue;
    }
    const indexes = [...match[2].matchAll(/\[(\d+)\]/g)].map((m) => Number(m[1]));
    if (indexes.length === 0) {
      segments.push({ name: match[1] });
    } else {
      segments.push({ name: match[1], index: indexes[0] });
      for (const extra of indexes.slice(1)) segments.push({ name: "", index: extra });
    }
  }
  return segments;
}

const KIND_OF: Record<string, ItemKind> = Object.fromEntries(
  Object.entries(COLLECTION).map(([kind, name]) => [name, kind as ItemKind]),
) as Record<string, ItemKind>;

/** Where a finding belongs: its entry (or none) and the field within it. */
export interface Location {
  ref: ItemRef | null;
  /** The form field, e.g. `valid_from`, `notice_period`, `components[1].amount`. */
  field: string | null;
}

/** Fields of a component that the amount input shows. */
const AMOUNT_FIELDS = new Set(["net", "gross", "includes_tax"]);

/** The form field a rest path stands for. */
export function fieldOf(rest: Segment[]): string | null {
  if (rest.length === 0) return null;
  const [first, second] = rest;
  if (first.name === "components" && first.index !== undefined) {
    if (!second) return `components[${first.index}]`;
    const name = AMOUNT_FIELDS.has(second.name) ? "amount" : second.name;
    return `components[${first.index}].${name}`;
  }
  // `notice_period.number`, `lead_days.cancel_by`: the field is the group.
  return first.name;
}

/** The entry and field of a finding path. */
export function locate(path: string): Location {
  const segments = parsePath(path);
  const [first, second] = segments;
  if (!first || first.index === undefined || !(first.name in KIND_OF)) {
    return { ref: null, field: first ? first.name : null };
  }
  const topKind = KIND_OF[first.name];
  if (topKind === "contract" && second && second.index !== undefined && second.name in KIND_OF) {
    const kind = KIND_OF[second.name];
    if (kind !== "contract" && kind !== "tax_period" && kind !== "conversion_period") {
      return {
        ref: { kind, contract: first.index, index: second.index },
        field: fieldOf(segments.slice(2)),
      };
    }
  }
  if (topKind === "contract" || topKind === "tax_period" || topKind === "conversion_period") {
    return { ref: { kind: topKind, index: first.index }, field: fieldOf(segments.slice(1)) };
  }
  return { ref: null, field: first.name };
}

/** Findings grouped by entry key (`refKey`) and the findings of no entry. */
export interface PlacedFindings {
  byItem: Map<string, Finding[]>;
  general: Finding[];
}

/** Group findings by the entry they belong to. */
export function placeFindings(findings: Finding[]): PlacedFindings {
  const byItem = new Map<string, Finding[]>();
  const general: Finding[] = [];
  for (const finding of findings) {
    const { ref } = locate(finding.path ?? "");
    if (ref === null) {
      general.push(finding);
      continue;
    }
    const key = refKey(ref);
    const entries = byItem.get(key) ?? [];
    entries.push(finding);
    byItem.set(key, entries);
  }
  return { byItem, general };
}

/** Findings of one entry, by field (`null` for the entry as a whole). */
export function findingsByField(findings: Finding[]): Map<string | null, Finding[]> {
  const result = new Map<string | null, Finding[]>();
  for (const finding of findings) {
    const { field } = locate(finding.path ?? "");
    const entries = result.get(field) ?? [];
    entries.push(finding);
    result.set(field, entries);
  }
  return result;
}

/** Whether an entry or one of its children has findings (for row marks). */
export function hasFindings(placed: PlacedFindings, ref: ItemRef, withChildren = false): boolean {
  const key = refKey(ref);
  if (placed.byItem.has(key)) return true;
  if (!withChildren || ref.kind !== "contract") return false;
  const prefix = `contract:${ref.index}/`;
  for (const other of placed.byItem.keys()) {
    if (other.startsWith(prefix)) return true;
  }
  return false;
}
