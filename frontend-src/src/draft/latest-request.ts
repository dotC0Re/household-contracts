/**
 * A request sent at most once per PAR-15 while the user types, whose answer
 * counts only while it is the latest: the validation of the draft and the
 * live comparisons of an offer and a bill.
 *
 * Spec: PAR-15, CFG-12, CFG-17, CFG-21.
 */

/** PAR-15 `panel_validate_delay`: 500 ms after the last change. */
export const VALIDATE_DELAY_MS = 500;

/**
 * Sends `request` `delay` ms after the last `schedule`. An answer that
 * arrives after a newer input was scheduled is dropped, so the page never
 * shows findings of an older input.
 */
export class LatestRequest<D, R> {
  private timer: ReturnType<typeof setTimeout> | null = null;
  private sequence = 0;
  private readonly request: (draft: D) => Promise<R>;
  private readonly onResult: (result: R) => void;
  private readonly onError: (error: unknown) => void;
  private readonly delay: number;

  constructor(options: {
    request: (draft: D) => Promise<R>;
    onResult: (result: R) => void;
    onError?: (error: unknown) => void;
    delay?: number;
  }) {
    this.request = options.request;
    this.onResult = options.onResult;
    this.onError = options.onError ?? (() => undefined);
    this.delay = options.delay ?? VALIDATE_DELAY_MS;
  }

  /** Whether a validation is waiting or running. */
  get pending(): boolean {
    return this.timer !== null || this.running > 0;
  }

  private running = 0;

  /** Validate `draft` after the delay; a later call replaces it. */
  schedule(draft: D): void {
    this.sequence += 1;
    if (this.timer !== null) clearTimeout(this.timer);
    this.timer = setTimeout(() => {
      this.timer = null;
      void this.run(draft);
    }, this.delay);
  }

  /** Validate `draft` now, e.g. before the save preview. */
  async now(draft: D): Promise<R> {
    this.sequence += 1;
    if (this.timer !== null) clearTimeout(this.timer);
    this.timer = null;
    const mine = this.sequence;
    this.running += 1;
    try {
      const result = await this.request(draft);
      if (mine === this.sequence) this.onResult(result);
      return result;
    } finally {
      this.running -= 1;
    }
  }

  /** Drop a waiting validation and ignore running ones. */
  cancel(): void {
    this.sequence += 1;
    if (this.timer !== null) clearTimeout(this.timer);
    this.timer = null;
  }

  private async run(draft: D): Promise<void> {
    const mine = this.sequence;
    this.running += 1;
    try {
      const result = await this.request(draft);
      if (mine === this.sequence) this.onResult(result);
    } catch (error) {
      if (mine === this.sequence) this.onError(error);
    } finally {
      this.running -= 1;
    }
  }
}
