/**
 * The draft of one service as the service page edits it: loading, the change
 * subscription, the draft and the candidate entry of an open form, validation
 * while typing, the save preview and saving with the revision guard. Dialogs
 * and the selected contract stay with the page; this holds what is loaded,
 * edited and saved.
 *
 * Ownership: only this controller changes the draft and the revision. Every
 * request carries a sequence number, so an older answer never overwrites a
 * newer one.
 *
 * Spec: CFG-12, IFC-15 to IFC-18, PAR-15, U-01, U-22, U-23, U-25, U-26.
 */

import type { ReactiveController, ReactiveControllerHost } from "lit";

import { errorCode, fetchOverview, fetchService, type Hass, saveDraft, subscribeChanges, validateDraft } from "../core/api.ts";
import { type BalanceView, readBalance } from "../core/balance.ts";
import { localToday } from "../core/dates.ts";
import { createDraft, isDirty, toPayload } from "./draft.ts";
import { RevisionTracker } from "./revision.ts";
import type { ServiceData, ServiceResult, ValidateResult } from "../core/types.ts";
import { LatestRequest } from "./latest-request.ts";

/** First and longest wait before a failed change subscription is retried (U-25). */
export const SUBSCRIBE_RETRY_MS = 30_000;
const SUBSCRIBE_RETRY_MAX_MS = 300_000;

/** The element that owns the controller. */
export interface DraftHost extends ReactiveControllerHost {
  hass: Hass;
  serviceId: string;
  readonly isConnected: boolean;
}

/** What a save came to; the page turns it into dialogs and messages. */
export type SaveOutcome =
  | { kind: "saved"; stale: boolean }
  | { kind: "invalid"; result: ValidateResult }
  | { kind: "stale" }
  | { kind: "failed"; error: unknown }
  | { kind: "skipped" };

/** The answer of a save preview. */
export interface PreviewOutcome {
  result: ValidateResult | null;
  error?: unknown;
}

export class DraftController implements ReactiveController {
  result: ServiceResult | null = null;
  draft: ServiceData | null = null;
  original: ServiceData | null = null;
  /** Whether the draft differs from the loaded data; computed once per change (U-23). */
  dirty = false;
  validation: ValidateResult | null = null;
  validating = false;
  /** Errors of the commands, described at render in the current language (U-28). */
  validateError: unknown = null;
  loadError: unknown = null;
  /** The service was changed elsewhere since it was loaded (CFG-12). */
  stale = false;
  saving = false;
  /** The expected balance of today with its range and warning (IFC-14, CFG-20). */
  balance: BalanceView | null = null;
  /** The service the last load was for. */
  loadedId: string | null = null;

  private readonly host: DraftHost;
  private tracker: RevisionTracker | null = null;
  private candidate: ServiceData | null = null;
  private loadSequence = 0;
  private previewSequence = 0;
  private readonly validator: LatestRequest<ServiceData, ValidateResult>;
  private unsubscribe: (() => Promise<void> | void) | null = null;
  private subscribing = false;
  private seenHass: Hass | null = null;
  /**
   * A failed subscription waits for a timer or a reconnect (U-25) instead of
   * being repeated on every state change of Home Assistant.
   */
  private subscribeFailures = 0;
  private retryTimer: ReturnType<typeof setTimeout> | null = null;
  private readyConnection: Hass["connection"] | null = null;
  private readonly onReady = (): void => {
    if (this.unsubscribe || this.subscribing) return;
    this.clearRetry();
    void this.subscribe();
  };

  constructor(host: DraftHost) {
    this.host = host;
    host.addController(this);
    this.validator = new LatestRequest<ServiceData, ValidateResult>({
      request: (draft) => {
        this.validating = true;
        this.changed();
        return validateDraft(this.host.hass, this.host.serviceId, toPayload(draft));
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
    });
  }

  /** The revision the draft is based on. */
  get revision(): string | null {
    return this.tracker?.revision ?? null;
  }

  /** Today in Home Assistant's time zone, else the browser's. */
  today(): string {
    return this.result?.today ?? localToday();
  }

  hostConnected(): void {
    if (this.host.hass) void this.subscribe();
  }

  hostUpdate(): void {
    // `hass` changes with every state change; only a new object can bring a connection.
    if (this.host.hass !== this.seenHass && this.host.hass && this.host.isConnected && this.retryTimer === null) {
      void this.subscribe();
    }
    this.seenHass = this.host.hass;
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
    this.draft = null;
    this.original = null;
    this.dirty = false;
    this.validation = null;
    this.validating = false;
    this.validateError = null;
    this.stale = false;
    this.balance = null;
    this.tracker = null;
    this.candidate = null;
    this.changed();
  }

  /**
   * Load the service and start a new draft; drops the old draft. Resolves
   * true when this load's answer was applied, false when it failed or a
   * newer load superseded it.
   */
  async load(): Promise<boolean> {
    const serviceId = this.host.serviceId;
    const sequence = ++this.loadSequence;
    this.loadedId = serviceId;
    this.validator.cancel();
    this.loadError = null;
    this.changed();
    try {
      // The balance of today comes with the overview (IFC-14); without it the section shows none.
      const [result, overview] = await Promise.all([
        fetchService(this.host.hass, serviceId),
        fetchOverview(this.host.hass).catch(() => null),
      ]);
      if (sequence !== this.loadSequence) return false;
      this.result = result;
      this.balance = readBalance(overview?.services?.find((s) => s.service_id === serviceId)?.balance);
      this.original = createDraft(result.data);
      this.draft = this.original;
      this.dirty = false;
      this.validation = null;
      this.validateError = null;
      this.validating = false;
      this.stale = false;
      this.candidate = null;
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

  /** Replace the draft; a changed draft is validated after PAR-15. */
  setDraft(draft: ServiceData): void {
    this.draft = draft;
    this.candidate = null;
    this.dirty = isDirty(this.original, draft);
    if (this.dirty) {
      this.validator.schedule(draft);
    } else {
      this.validator.cancel();
      this.validation = null;
      this.validating = false;
    }
    this.changed();
  }

  /** Validate the draft with the entry of an open form while typing (CFG-12, PAR-15). */
  check(candidate: ServiceData): void {
    this.candidate = candidate;
    this.validator.schedule(candidate);
  }

  /** The open form closed without its entry: the findings shown were the entry's, so check the draft again. */
  dropCandidate(): void {
    const hadCandidate = this.candidate !== null;
    this.candidate = null;
    if (!hadCandidate || !this.draft) return;
    if (this.dirty) this.validator.schedule(this.draft);
    else {
      this.validator.cancel();
      this.validation = null;
      this.validating = false;
      this.changed();
    }
  }

  /** Drop the draft's changes. */
  discard(): void {
    this.validator.cancel();
    this.validation = null;
    this.validating = false;
    this.draft = this.original;
    this.dirty = false;
    this.changed();
  }

  /** Mark the page as changed elsewhere. */
  markStale(): void {
    this.stale = true;
    this.changed();
  }

  /** Validate the draft at once for the save preview; null when a newer preview superseded it (U-22). */
  async preview(): Promise<PreviewOutcome | null> {
    if (!this.draft) return null;
    const sequence = ++this.previewSequence;
    try {
      const result = await this.validator.now(this.draft);
      this.validating = false;
      this.changed();
      return sequence === this.previewSequence ? { result } : null;
    } catch (error) {
      this.validating = false;
      this.changed();
      return sequence === this.previewSequence ? { result: null, error: error ?? new Error("unknown") } : null;
    }
  }

  /**
   * Save the draft against the loaded revision (IFC-17). A change message
   * that arrives during the save is judged by the revision the save returns,
   * so the page's own save never marks it stale.
   */
  async save(): Promise<SaveOutcome> {
    if (!this.draft || !this.tracker || this.saving) return { kind: "skipped" };
    const tracker = this.tracker;
    this.saving = true;
    this.changed();
    tracker.startSave();
    try {
      const result = await saveDraft(this.host.hass, this.host.serviceId, toPayload(this.draft), tracker.revision);
      if (!result.saved) {
        // Invalid after all: nothing was stored; show the findings.
        if (tracker.failed()) this.stale = true;
        this.validation = result;
        return { kind: "invalid", result };
      }
      tracker.saved(result.revision);
      return { kind: "saved", stale: tracker.isStale };
    } catch (error) {
      if (errorCode(error) === "stale") {
        tracker.rejectedStale();
        this.stale = true;
        return { kind: "stale" };
      }
      if (tracker.failed()) this.stale = true;
      if (this.draft) this.validator.schedule(this.draft);
      return { kind: "failed", error: error ?? new Error("unknown") };
    } finally {
      this.saving = false;
      this.changed();
    }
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
      const unsubscribe = await subscribeChanges(this.host.hass, (message) => {
        if (message.service_id !== this.host.serviceId || !this.tracker) return;
        if (this.tracker.onMessage(message.revision)) this.markStale();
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
      if (this.host.isConnected && this.host.hass) void this.subscribe();
    }, delay);
  }

  private clearRetry(): void {
    if (this.retryTimer !== null) clearTimeout(this.retryTimer);
    this.retryTimer = null;
  }

  /** A reconnect retries at once; Home Assistant renews working subscriptions itself. */
  private listenForReconnect(): void {
    const connection = this.host.hass?.connection;
    if (!connection || connection === this.readyConnection) return;
    this.readyConnection?.removeEventListener?.("ready", this.onReady);
    connection.addEventListener?.("ready", this.onReady);
    this.readyConnection = connection;
  }
}
