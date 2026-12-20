/**
 * One row model of a price component as the forms edit it:
 * kind, basis, tax and an amount typed gross or net. Converts a row to the
 * component it stands for and back, switches the entry mode, and reads the
 * row's own problems. The editor that renders rows is `components-editor.ts`.
 *
 * A unit price per kWh is typed and shown in ct (CFG-34): the row's text
 * and its other amount are in ct, its component in euros.
 *
 * Spec: CFG-04, CFG-34, U-08.
 */

import { basesFor, componentKindsFor } from "../core/domain.ts";
import { decimalPlaces, displayDec, parseAmount } from "../core/decimal.ts";
import { centsOf, CENT_DECIMALS_MAX, eurosOf, inCents, isFixedKind, moneyText } from "../core/price-units.ts";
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
   * (CFG-04). Absent counts as typed.
   */
  edited?: boolean;
  /** The row's editor is expanded; a stored row shows as one line (CFG-27). Not part of the input. */
  open?: boolean;
  /** The amount is typed in ct (CFG-34). */
  cents?: boolean;
}

/** A euro amount in the row's unit: ct for a kWh price (CFG-34). */
function shown(row: ComponentRow, euros: string | null): string | null {
  return euros !== null && row.cents ? centsOf(euros) : euros;
}

/** A new row of `kind`, entered gross (CFG-11), with its editor expanded (CFG-27). */
export function newRow(kind: string, basis = basesFor(kind)[0], category = ""): ComponentRow {
  return { kind, basis, taxed: true, label: "", mode: "gross", text: "", edited: true, open: true, cents: inCents(category, kind) };
}

/**
 * The row of a stored component. It shows gross unless the gross is
 * unknown: a taxed net amount without a tax rate stays net (CFG-11).
 */
export function rowOf(component: Component, rate: string | null, decimalSign: string, category = ""): ComponentRow {
  const mode: EntryMode = rate === null && component.taxed !== false && !component.includes_tax ? "net" : "gross";
  const cents = inCents(category, component.kind);
  return {
    cents,
    original: component,
    kind: component.kind,
    basis: component.basis,
    taxed: component.taxed !== false,
    label: component.label ?? "",
    mode,
    text: storedText(component, mode, rate, cents).replace(".", decimalSign),
    edited: false,
  };
}

/**
 * A stored component's amount in `mode` as a row shows it, with ".": a kWh
 * price in ct, a fixed euro amount with 2 places (CFG-34); "" when unknown.
 */
function storedText(component: Component, mode: EntryMode, rate: string | null, cents = false): string {
  const text = entryText(component, mode, rate);
  if (text === "") return text;
  if (cents) return centsOf(text) ?? text;
  return isFixedKind(component.kind) ? moneyText(text) : text;
}

/** Whether the row's text is its stored amount as shown, though rounded for display (CFG-04). */
function untouched(row: ComponentRow, rate: string | null): boolean {
  if (row.edited === false) return true;
  if (!row.original || row.kind !== row.original.kind) return false;
  const stored = storedText(row.original, row.mode, rate, row.cents);
  return stored !== "" && parseAmount(row.text) === parseAmount(stored);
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
  if (untouched(row, rate)) return base;
  if (!row.cents) return componentFromEntry(base, row.mode, row.text, rate);
  const cents = parseAmount(row.text);
  const euros = cents === null ? null : eurosOf(cents);
  return euros === null ? null : componentFromEntry(base, row.mode, euros, rate);
}

/** The amount on the other side of the tax: net when typed gross, else gross. */
export function otherAmount(row: ComponentRow, rate: string | null): string | null {
  const component = rowComponent(row, rate);
  if (!component) return null;
  const amounts = componentAmounts(component, rate);
  return shown(row, row.mode === "gross" ? amounts.net : amounts.gross);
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
  if (other === null) return { ...row, mode };
  // An untouched fixed amount keeps its stored value, so it shows with 2 places (CFG-34).
  const text = !row.cents && isFixedKind(row.kind) && untouched(row, rate)
    ? moneyText(other)
    : displayDec(other, row.cents ? CENT_DECIMALS_MAX : undefined);
  return { ...row, mode, text: text.replace(".", decimalSign) };
}

/** The problem of a typed amount: required, unreadable or too many places. */
export function amountProblem(row: ComponentRow): string | null {
  if (row.text.trim() === "") return "required";
  const parsed = parseAmountField(row.text);
  // A price in ct keeps PAR-10 in euros: at most 4 places typed (CFG-34).
  if (row.cents && !parsed.problem && parsed.value !== null && decimalPlaces(parsed.value) > CENT_DECIMALS_MAX) return "too_many_decimals";
  return parsed.problem;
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
