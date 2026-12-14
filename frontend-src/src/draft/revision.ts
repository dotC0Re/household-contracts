/**
 * The stale check of the open service: whether a change message means the
 * data changed elsewhere. Asking before leaving unsaved changes is
 * `leave-guard.ts`.
 *
 * Spec: D-53, IFC-18.
 */

/**
 * Tracks the revision of the open service (D-53). A change message of
 * IFC-18 with another revision means the data changed elsewhere, except the
 * message of the page's own save, which may arrive before or after the save
 * returns.
 */
export class RevisionTracker {
  private base: string;
  private saving = false;
  private queued: (string | null)[] = [];
  private stale = false;

  constructor(revision: string) {
    this.base = revision;
  }

  get revision(): string {
    return this.base;
  }

  get isStale(): boolean {
    return this.stale;
  }

  /** A change message arrived; returns whether the page is now stale. */
  onMessage(revision: string | null): boolean {
    if (this.saving) {
      this.queued.push(revision);
      return this.stale;
    }
    if (revision !== this.base) this.stale = true;
    return this.stale;
  }

  /** A save was sent. */
  startSave(): void {
    this.saving = true;
    this.queued = [];
  }

  /** The save returned `revision`; returns whether the page is now stale. */
  saved(revision: string): boolean {
    const before = this.base;
    this.saving = false;
    this.base = revision;
    if (this.queued.some((r) => r !== revision && r !== before)) this.stale = true;
    this.queued = [];
    return this.stale;
  }

  /** The save failed; messages that arrived meanwhile are checked now. */
  failed(): boolean {
    this.saving = false;
    const queued = this.queued;
    this.queued = [];
    for (const revision of queued) this.onMessage(revision);
    return this.stale;
  }

  /** The save was rejected as `stale`. */
  rejectedStale(): void {
    this.saving = false;
    this.queued = [];
    this.stale = true;
  }
}
