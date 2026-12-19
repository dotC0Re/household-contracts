/**
 * The service controller of the service page: it loads one service, keeps
 * the change subscription, checks the candidate of the open form while the
 * user types, and saves one change at a time with the revision guard. There
 * is no draft: each form builds a candidate of the whole service from the
 * stored data and its own entries, and saving stores it at once (CFG-12).
 *
 * A change from elsewhere (IFC-18) or a save rejected as `stale` makes the
 * controller read the service again and tell its host, so an open form can
 * apply its entries to the new data (D-162).
 *
 * Ownership: only this controller changes the loaded data and the revision.
 * Every request carries a sequence number, so an older answer never
 * overwrites a newer one.
 *
 * Spec: CFG-12, IFC-14 to IFC-18, PAR-15, U-01, U-22, U-23, U-25, U-26.
 */

import type { ReactiveController, ReactiveControllerHost } from "lit";

import { errorCode, fetchOverview, fetchService, type Ws, saveDraft, subscribeChanges, validateDraft } from "../core/api.ts";
import { type BalanceView, readBalance } from "../core/balance.ts";
import { localToday } from "../core/dates.ts";
import { createDraft, isDirty, stableStringify, toPayload } from "./draft.ts";
import { RevisionTracker } from "./revision.ts";
import type { OverviewService, ServiceData, ServiceResult, ValidateResult } from "../core/types.ts";
import { LatestRequest } from "./latest-request.ts";

/** First and longest wait before a failed change subscription is retried (U-25). */
export const SUBSCRIBE_RETRY_MS = 30_000;
const SUBSCRIBE_RETRY_MAX_MS = 300_000;

/** The element that owns the controller. */
export interface ServiceHost extends ReactiveControllerHost {
  ws: Ws;
  serviceId: string;
  readonly isConnected: boolean;
  /** The service was read again because it changed elsewhere (IFC-18, D-162). */
  serviceChanged?(): void;
}

/** The deadline effect of a candidate as IFC-16 reports it. */
export type Effects = NonNullable<ValidateResult["deadlines"]>;

/** What a save came to; the page turns it into the form's state and a message. */
export type SaveOutcome =
  | { kind: "saved"; effects: Effects | null }
  | { kind: "unchanged" }
  | { kind: "invalid"; result: ValidateResult }
  | { kind: "stale" }
  | { kind: "failed"; error: unknown }
  | { kind: "skipped" };

export class ServiceController implements ReactiveController {
  result: ServiceResult | null = null;
  /** The stored service as IFC-15 gave it, its collections complete. */
  data: ServiceData | null = null;
  /** The service's entry of IFC-14: balance, monthly cost, next possible end. */
  overview: OverviewService | null = null;
  /** The expected balance of today with its range and warning (IFC-14, CFG-20). */
  balance: BalanceView | null = null;
  loadError: unknown = null;
  /** The service the last load was for. */
  loadedId: string | null = null;
  /** The check of the open form's candidate (CFG-12, PAR-15). */
  validation: ValidateResult | null = null;
  validating = false;
  /** Errors of the commands, described at render in the current language (U-28). */
  validateError: unknown = null;
  saving = false;

  private readonly host: ServiceHost;
  private tracker: RevisionTracker | null = null;
  private loadSequence = 0;
  /** The key of the candidate the shown validation belongs to. */
  private checkedKey = "";
  private readonly validator: LatestRequest<ServiceData, ValidateResult>;
  private unsubscribe: (() => Promise<void> | void) | null = null;
  private subscribing = false;
  private seenWs: Ws | null = null;
  /**
   * A failed subscription waits for a timer or a reconnect (U-25) instead of
   * being repeated on every state change of Home Assistant.
   */
  private subscribeFailures = 0;
  private retryTimer: ReturnType<typeof setTimeout> | null = null;
  private readyConnection: Ws["connection"] | null = null;
  private readonly onReady = (): void => {
    if (this.unsubscribe || this.subscribing) return;
    this.clearRetry();
    void this.subscribe();
  };

  constructor(host: ServiceHost) {
    this.host = host;
    host.addController(this);
    this.validator = new LatestRequest<ServiceData, ValidateResult>({
      request: (candidate) => {
        this.validating = true;
        this.changed();
        return validateDraft(this.host.ws, this.host.serviceId, toPayload(candidate));
      },
      onResult: (result) => {
        this.validating = false;
        this.validateError = null;
        this.validation = result;
        this.changed();
      },
      onError: (error) => {
        this.validating = false;
        this.validateError = error ?? new Error("unknown");
        this.changed();
      },
      keyOf: (candidate) => stableStringify(candidate),
    });
  }

  /** The revision the page shows. */
  get revision(): string | null {
    return this.tracker?.revision ?? null;
  }

  /** Today in Home Assistant's time zone, else the browser's. */
  today(): string {
    return this.result?.today ?? localToday();
  }

  hostConnected(): void {
    if (this.host.ws) void this.subscribe();
  }

  hostUpdate(): void {
    // The panel hands over a new `ws` only with a new connection or language.
    if (this.host.ws !== this.seenWs && this.host.ws && this.host.isConnected && this.retryTimer === null) {
      void this.subscribe();
    }
    this.seenWs = this.host.ws;
  }

  hostDisconnected(): void {
    this.validator.cancel();
    const unsubscribe = this.unsubscribe;
    this.unsubscribe = null;
    this.subscribing = false;
    this.subscribeFailures = 0;
    this.clearRetry();
    this.readyConnection?.removeEventListener?.("ready", this.onReady);
    this.readyConnection = null;
    if (unsubscribe) void Promise.resolve(unsubscribe()).catch(() => undefined);
  }

  /** Forget the shown service before another one loads (U-20). */
  reset(): void {
    this.validator.cancel();
    this.result = null;
    this.data = null;
    this.overview = null;
    this.balance = null;
    this.tracker = null;
    this.clearCheck();
    this.changed();
  }

  /**
   * Read the service and its overview entry. Resolves true when this load's
   * answer was applied, false when it failed or a newer load superseded it.
   */
  async load(): Promise<boolean> {
    const serviceId = this.host.serviceId;
    const sequence = ++this.loadSequence;
    this.loadedId = serviceId;
    this.loadError = null;
    this.changed();
    try {
      // Balance and monthly cost come with the overview (IFC-14); without it the page shows neither.
      const [result, overview] = await Promise.all([
        fetchService(this.host.ws, serviceId),
        fetchOverview(this.host.ws).catch(() => null),
      ]);
      if (sequence !== this.loadSequence) return false;
      this.result = result;
      this.overview = overview?.services?.find((s) => s.service_id === serviceId) ?? null;
      this.balance = readBalance(this.overview?.balance);
      this.data = createDraft(result.data);
      this.tracker = new RevisionTracker(result.revision);
      this.changed();
      return true;
    } catch (error) {
      if (sequence !== this.loadSequence) return false;
      this.loadError = error ?? new Error("unknown");
      this.changed();
      return false;
    }
  }

  /**
   * Check the candidate of the open form at most once per PAR-15 (CFG-12).
   * An unchanged candidate has nothing to show; null clears the check.
   */
  check(candidate: ServiceData | null): void {
    if (candidate === null || !isDirty(this.data, candidate)) {
      this.clearCheck();
      this.changed();
      return;
    }
    const key = stableStringify(candidate);
    if (key === this.checkedKey && (this.validating || this.validation)) return;
    this.checkedKey = key;
    this.validator.schedule(candidate);
  }

  /** Drop the check of a closed form. */
  clearCheck(): void {
    this.validator.cancel();
    this.checkedKey = "";
    this.validation = null;
    this.validating = false;
    this.validateError = null;
  }

  /**
   * Save the candidate against the shown revision (IFC-17). A candidate
   * equal to the stored service saves nothing. A change message that
   * arrives during the save is judged by the revision the save returns, so
   * the page's own save never counts as a change from elsewhere.
   */
  async save(candidate: ServiceData): Promise<SaveOutcome> {
    if (!this.tracker || this.saving) return { kind: "skipped" };
    if (!isDirty(this.data, candidate)) return { kind: "unchanged" };
    const key = stableStringify(candidate);
    // The effect shown while typing belongs to this candidate, so it names what the save did.
    const effects = this.validator.answeredKey === key ? (this.validation?.deadlines ?? null) : null;
    const tracker = this.tracker;
    this.validator.cancel();
    this.saving = true;
    this.changed();
    tracker.startSave();
    try {
      const result = await saveDraft(this.host.ws, this.host.serviceId, toPayload(candidate), tracker.revision);
      if (!result.saved) {
        // Invalid after all: nothing was stored; the form shows the findings.
        const elsewhere = tracker.failed();
        this.validation = result;
        this.validating = false;
        this.checkedKey = key;
        if (elsewhere) void this.reloadChanged();
        return { kind: "invalid", result };
      }
      const elsewhere = tracker.saved(result.revision);
      this.clearCheck();
      // Read again: the saved data has the IDs and keys the server gave.
      await this.load();
      if (elsewhere) this.host.serviceChanged?.();
      return { kind: "saved", effects };
    } catch (error) {
      if (errorCode(error) === "stale") {
        tracker.rejectedStale();
        await this.reloadChanged();
        return { kind: "stale" };
      }
      if (tracker.failed()) void this.reloadChanged();
      return { kind: "failed", error: error ?? new Error("unknown") };
    } finally {
      this.saving = false;
      this.changed();
    }
  }

  /** Read the service again after a change elsewhere and tell the host (D-162). */
  private async reloadChanged(): Promise<void> {
    if (await this.load()) this.host.serviceChanged?.();
  }

  private changed(): void {
    this.host.requestUpdate();
  }

  /** Subscribe once per connection to the changes of IFC-18. */
  private async subscribe(): Promise<void> {
    if (this.subscribing || this.unsubscribe) return;
    this.listenForReconnect();
    this.subscribing = true;
    try {
      const unsubscribe = await subscribeChanges(this.host.ws, (message) => {
        if (message.service_id !== this.host.serviceId || !this.tracker) return;
        if (this.tracker.onMessage(message.revision)) void this.reloadChanged();
      });
      if (this.host.isConnected && this.subscribing) {
        this.unsubscribe = unsubscribe;
        this.subscribeFailures = 0;
      } else void Promise.resolve(unsubscribe()).catch(() => undefined);
    } catch {
      // Until a retry works, a change from elsewhere shows at save (stale).
      if (this.host.isConnected && this.subscribing) this.scheduleRetry();
    } finally {
      this.subscribing = false;
    }
  }

  /** Retry a failed subscription after a delay that doubles up to a limit (U-25). */
  private scheduleRetry(): void {
    this.clearRetry();
    const delay = Math.min(SUBSCRIBE_RETRY_MS * 2 ** this.subscribeFailures, SUBSCRIBE_RETRY_MAX_MS);
    this.subscribeFailures += 1;
    this.retryTimer = setTimeout(() => {
      this.retryTimer = null;
      if (this.host.isConnected && this.host.ws) void this.subscribe();
    }, delay);
  }

  private clearRetry(): void {
    if (this.retryTimer !== null) clearTimeout(this.retryTimer);
    this.retryTimer = null;
  }

  /** A reconnect retries at once; Home Assistant renews working subscriptions itself. */
  private listenForReconnect(): void {
    const connection = this.host.ws?.connection;
    if (!connection || connection === this.readyConnection) return;
    this.readyConnection?.removeEventListener?.("ready", this.onReady);
    connection.addEventListener?.("ready", this.onReady);
    this.readyConnection = connection;
  }
}
