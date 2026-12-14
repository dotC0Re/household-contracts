/**
 * The lists of the service page as one renderer: a table on a wide viewport
 * and cards below PAR-27, both with one overflow menu per entry. A section
 * describes its entries once (cells for the table, a primary and a secondary
 * line for the card, the actions) so the two views cannot drift apart.
 *
 * Spec: CFG-30, PAR-27, F-82.
 */

import { html, nothing, type TemplateResult } from "lit";

import type { ItemRef } from "../../draft/draft.ts";
import type { MenuItem } from "../../ui/menu.ts";
import "../../ui/menu.ts";
import type { SectionContext } from "./section-context.ts";

type Content = TemplateResult | string | typeof nothing;

export interface ListColumn {
  label: string;
  num?: boolean;
  /** Read by a screen reader only, such as a column of badges. */
  hidden?: boolean;
}

export interface ListEntry {
  key: string;
  /** `has-findings`, `inactive`. */
  cls: string;
  /** One per column. A cell may span the rest of the row (`span`). */
  cells: Content[];
  span?: number;
  /** The card's first line: dates and the main amount. */
  primary: Content;
  /** The card's second line: kind, state and badges. */
  secondary?: Content;
  /** What selecting the card does: open the entry's form. */
  open?: () => void;
  actions: MenuItem[];
  /** The menu button's name, such as "Actions: Bonus Welcome". */
  actionsLabel: string;
}

/** Edit and Delete of an entry, with its other actions between them. */
export function entryActions(ctx: SectionContext, ref: ItemRef, extra: MenuItem[] = []): MenuItem[] {
  const t = ctx.t;
  return [
    { label: t("action.edit"), run: () => ctx.open(ref) },
    ...extra,
    { label: t("action.delete"), run: () => ctx.ask({ type: "delete", ref }), danger: true },
  ];
}

export function actionsLabel(ctx: SectionContext, ref: ItemRef): string {
  return `${ctx.t("common.actions")}: ${ctx.describe(ref)}`;
}

export function menu(items: MenuItem[], label: string): TemplateResult | typeof nothing {
  return items.length ? html`<household-contracts-menu .items=${items} label=${label}></household-contracts-menu>` : nothing;
}

export function listView(ctx: SectionContext, columns: ListColumn[], entries: ListEntry[]): TemplateResult {
  return ctx.narrow ? cards(entries) : table(ctx, columns, entries);
}

function table(ctx: SectionContext, columns: ListColumn[], entries: ListEntry[]): TemplateResult {
  return html`<div class="table-wrap"><table>
    <thead><tr>
      ${columns.map((column) => html`<th class=${column.num ? "num" : ""}>${column.hidden ? html`<span class="visually-hidden">${column.label}</span>` : column.label}</th>`)}
      <th><span class="visually-hidden">${ctx.t("common.actions")}</span></th>
    </tr></thead>
    <tbody>
      ${entries.map((entry) => html`<tr class=${entry.cls}>
        ${entry.cells.map((cell, index) => {
          const last = index === entry.cells.length - 1;
          const span = last && entry.span ? entry.span : 1;
          return html`<td class=${columns[index]?.num ? "num" : ""} colspan=${span > 1 ? span : nothing}>${cell}</td>`;
        })}
        <td class="actions-cell">${menu(entry.actions, entry.actionsLabel)}</td>
      </tr>`)}
    </tbody>
  </table></div>`;
}

function cards(entries: ListEntry[]): TemplateResult {
  return html`<ul class="cards">
    ${entries.map((entry) => {
      const lines = html`<span class="card-primary">${entry.primary}</span>
        ${entry.secondary ? html`<span class="card-secondary">${entry.secondary}</span>` : nothing}`;
      return html`<li class="list-card ${entry.cls}">
        ${entry.open ? html`<button type="button" class="card-main" @click=${entry.open}>${lines}</button>` : html`<div class="card-main">${lines}</div>`}
        ${menu(entry.actions, entry.actionsLabel)}
      </li>`;
    })}
  </ul>`;
}
