/**
 * Validation of the draft while editing, at most once per PAR-15 (CFG-12).
 */

/** PAR-15 `panel_validate_delay`: 500 ms after the last change. */
export const VALIDATE_DELAY_MS = 500;

/**
 * Runs `validate` `delay` ms after the last `schedule`. A result that
 * arrives after a newer draft was scheduled is dropped, so the page never
 * shows findings of an older draft.
 */
export class DebouncedValidator<D, R> {
  private timer: ReturnType<typeof setTimeout> | null = null;
  private sequence = 0;
  private readonly validate: (draft: D) => Promise<R>;
  private readonly onResult: (result: R) => void;
  private readonly onError: (error: unknown) => void;
  private readonly delay: number;

  constructor(options: {
    validate: (draft: D) => Promise<R>;
    onResult: (result: R) => void;
    onError?: (error: unknown) => void;
    delay?: number;
  }) {
    this.validate = options.validate;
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
      const result = await this.validate(draft);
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
      const result = await this.validate(draft);
      if (mine === this.sequence) this.onResult(result);
    } catch (error) {
      if (mine === this.sequence) this.onError(error);
    } finally {
      this.running -= 1;
    }
  }
}
