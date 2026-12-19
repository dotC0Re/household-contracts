/**
 * What the sections of the service page render from and call back into: the
 * stored service, the user's language, and the page's actions (open a form
 * or a task, ask in a dialog). The sections render only; every change goes
 * through these callbacks to the page, which saves it at once (CFG-12).
 *
 * Spec: U-01, U-02, CFG-12.
 */

import type { BillComparison } from "../billing/billing.ts";
import type { BalanceView } from "../../core/balance.ts";
import type { Translate } from "../../core/i18n.ts";
import type { Anchor } from "../../draft/anchor.ts";
import type { Item, ItemRef } from "../../draft/draft.ts";
import type { GroupId } from "../../forms/group-summary.ts";
import { contractLabel } from "../../core/format.ts";
import type { Contract, Deadline, Finding, OverviewService, ServiceData, ServiceResult } from "../../core/types.ts";

/** The task forms of CFG-37, and the two date questions. */
export type TaskKind = "price_change" | "bill" | "advance" | "new_contract" | "cancelled" | "bonus_received";

/** What a task starts from: the deadline row or the contract it was opened on. */
export interface TaskOrigin {
  deadline?: Deadline;
  contract?: number;
}

/** The dialogs of the service page; one is open at a time. */
export type DialogState =
  | { type: "item"; anchor: Anchor; item: Item; isNew: boolean; groups?: GroupId[] }
  | { type: "delete"; anchor: Anchor }
  | {
      type: "task";
      task: TaskKind;
      /** The task's contract: its ID, and its position as a fallback. */
      contractId?: string;
      contract: number | null;
      /** The price change's new period ID, the same for every check and the save. */
      periodId: string;
      /** "Bonus erhalten": the bonus, by ID and position. */
      bonusId?: string;
      bonus?: number;
      /** The date question's value when it opens. */
      value?: string;
    }
  | { type: "compare"; contract: number; index: number; result: BillComparison | null; findings?: Finding[]; error?: unknown };

export interface SectionContext {
  t: Translate;
  locale: string;
  /** Today in Home Assistant's time zone. */
  today: string;
  currency: string | undefined;
  /** The stored service (IFC-15). */
  data: ServiceData;
  result: ServiceResult | null;
  /** The service's entry of IFC-14: monthly cost, next possible end. */
  overview: OverviewService | null;
  balance: BalanceView | null;
  /** The viewport is narrower than PAR-27: lists are cards (CFG-30). */
  narrow: boolean;
  /** Open an entry in its form; `isNew` adds it at the end of its list; `groups` open with it (CFG-27). */
  open: (ref: ItemRef, isNew?: boolean, item?: Item, groups?: GroupId[]) => void;
  /** Ask before deleting an entry (CFG-12). */
  remove: (ref: ItemRef) => void;
  /** Open a task form (CFG-37). */
  task: (task: TaskKind, origin?: TaskOrigin) => void;
  /** An entry as the user names it, e.g. "Price period from 1 Jan 2026". */
  describe: (ref: ItemRef) => string;
  /** Compare a bill on request (CFG-21). */
  compare: (contract: number, bill: number) => void;
  /** Save a bill's new advance as an advance entry (CFG-22). */
  takeAdvance: (contract: number, bill: number) => void;
}

export function contractName(contract: Contract): string {
  return contractLabel(contract.supplier, contract.tariff);
}

/** The state of a deadline; older answers carry only `completed`. */
export function deadlineState(deadline: Deadline): string {
  if (deadline.state) return deadline.state;
  if (deadline.completed) return "completed";
  return "open";
}

/** The indexes of `items` ordered by `key`, equal keys in list order. */
export function sortedIndexes<T>(items: T[], key: (item: T) => string | null | undefined): number[] {
  return items
    .map((item, index) => ({ key: key(item) ?? "", index }))
    .sort((a, b) => (a.key < b.key ? -1 : a.key > b.key ? 1 : a.index - b.index))
    .map((entry) => entry.index);
}
