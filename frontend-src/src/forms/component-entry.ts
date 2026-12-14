/**
 * One row model of a price component as the item form and the offer edit it:
 * kind, basis, tax and an amount typed gross or net. Converts a row to the
 * component it stands for and back, switches the entry mode, and reads the
 * row's own problems. The editor that renders rows is `components-editor.ts`.
 *
 * Spec: CFG-04, U-08.
 */

import { basesFor, componentKindsFor } from "../core/domain.ts";
import { displayDec } from "../core/decimal.ts";
import { componentAmounts } from "../draft/contract-rules.ts";
import { componentFromEntry, type EntryMode, entryText } from "../draft/draft.ts";
import type { Component } from "../core/types.ts";
import { parseAmountField } from "./parse.ts";

export interface ComponentRow {
  kind: string;
  basis: string;
  taxed: boolean;
  label: string;
  mode: EntryMode;
  /** The amount as typed, in the user's decimal sign. */
  text: string;
  /** The stored component the row edits; absent for a new row. */
  original?: Component;
  /**
   * Whether the amount was typed; an untouched amount keeps its stored net
   * (CFG-04). Absent counts as typed: an offer has no stored amounts.
   */
  edited?: boolean;
  /** The row's editor is expanded; a stored row shows as one line (CFG-27). Not part of the input. */
  open?: boolean;
}

/** A new row of `kind`, entered gross (CFG-11), with its editor expanded (CFG-27). */
export function newRow(kind: string, basis = basesFor(kind)[0]): ComponentRow {
  return { kind, basis, taxed: true, label: "", mode: "gross", text: "", edited: true, open: true };
}

/**
 * The row of a stored component. It shows gross unless the gross is
 * unknown: a taxed net amount without a tax rate stays net (CFG-11).
 */
export function rowOf(component: Component, rate: string | null, decimalSign: string): ComponentRow {
  const mode: EntryMode = rate === null && component.taxed !== false && !component.includes_tax ? "net" : "gross";
  return {
    original: component,
    kind: component.kind,
    basis: component.basis,
    taxed: component.taxed !== false,
    label: component.label ?? "",
    mode,
    text: entryText(component, mode, rate).replace(".", decimalSign),
    edited: false,
  };
}

/** The row's component without its amount: what the selects and the checkbox say. */
export function rowBase(row: ComponentRow): Component {
  return {
    ...row.original,
    kind: row.kind,
    basis: row.basis,
    taxed: row.taxed,
    label: row.kind === "other_fixed" && row.label.trim() ? row.label.trim() : null,
  };
}

/** The component the row stands for, or null when its typed amount is no number. */
export function rowComponent(row: ComponentRow, rate: string | null): Component | null {
  const base = rowBase(row);
  if (row.edited === false) return base;
  return componentFromEntry(base, row.mode, row.text, rate);
}

/** The amount on the other side of the tax: net when typed gross, else gross. */
export function otherAmount(row: ComponentRow, rate: string | null): string | null {
  const component = rowComponent(row, rate);
  if (!component) return null;
  const amounts = componentAmounts(component, rate);
  return row.mode === "gross" ? amounts.net : amounts.gross;
}

/**
 * The row in the other entry mode showing the same amount, so switching
 * changes nothing. The amount is rounded to the places of PAR-10, so a
 * converted amount can be submitted as it stands; without a tax rate the
 * typed text stays.
 */
export function switchMode(row: ComponentRow, mode: EntryMode, rate: string | null, decimalSign: string): ComponentRow {
  if (row.mode === mode) return row;
  const other = otherAmount(row, rate);
  return { ...row, mode, text: other === null ? row.text : displayDec(other).replace(".", decimalSign) };
}

/** The problem of a typed amount: required, unreadable or too many places. */
export function amountProblem(row: ComponentRow): string | null {
  if (row.text.trim() === "") return "required";
  return parseAmountField(row.text).problem;
}

/** The kinds a category allows, plus the row's own when it is not one of them (kept, not dropped). */
export function kindOptions(category: string, kind: string): string[] {
  const kinds = componentKindsFor(category);
  return kinds.includes(kind) ? kinds : [...kinds, kind];
}

/** The bases a kind allows, plus the row's own when it is not one of them. */
export function basisOptions(kind: string, basis: string): string[] {
  const bases = basesFor(kind);
  return bases.includes(basis) ? bases : [...bases, basis];
}
