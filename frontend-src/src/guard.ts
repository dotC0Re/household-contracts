/**
 * The unsaved-changes guard (CFG-12) and the stale check (D-53, IFC-18).
 */

/**
 * Whether following a link asks first: only with unsaved changes, and only
 * when the link leaves the open service page within Home Assistant. Links to
 * other sites open in a new tab and keep the draft.
 */
export function guardsLink(
  href: string | null | undefined,
  options: { dirty: boolean; origin: string; currentPath: string; target?: string | null },
): boolean {
  if (!options.dirty || !href) return false;
  if (options.target && options.target !== "_self") return false;
  let url: URL;
  try {
    url = new URL(href, options.origin);
  } catch {
    return false;
  }
  if (url.origin !== options.origin) return false;
  return stripSlash(url.pathname) !== stripSlash(options.currentPath);
}

/** Whether a route change from one service page to another asks first. */
export function guardsRoute(dirty: boolean, fromService: string | null, toService: string | null): boolean {
  return dirty && fromService !== null && fromService !== toService;
}

function stripSlash(path: string): string {
  return path.length > 1 && path.endsWith("/") ? path.slice(0, -1) : path;
}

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
