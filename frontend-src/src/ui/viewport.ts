/**
 * The narrow layout of the panel: the viewport width below which dialogs fill
 * the screen, lists become cards and charts show fewer labels, the touch
 * sizes, and a controller that re-renders an element when the viewport
 * crosses the width. Layout depends on a class or attribute the controller
 * sets, not on a media query in each style sheet, so it is testable and the
 * same in every element.
 *
 * Spec: CFG-25, CFG-26, CFG-30, CFG-33, PAR-27, PAR-28.
 */

import type { ReactiveController, ReactiveControllerHost } from "lit";

/** PAR-27 `narrow_width`: viewports narrower than this use the narrow layout. */
export const NARROW_WIDTH = 600;
/** PAR-28 `touch_min`: the least height of a button or row action, in px. */
export const TOUCH_MIN = 40;
/** PAR-28 below PAR-27: the least touch size on a narrow viewport. */
export const TOUCH_MIN_NARROW = 44;
/** The media query of the narrow layout; 0.02 px below PAR-27 so 600 px is wide. */
export const NARROW_QUERY = `(max-width: ${NARROW_WIDTH - 0.02}px)`;

/** Whether the viewport is narrower than PAR-27 now. */
export function isNarrowViewport(): boolean {
  return typeof matchMedia === "function" && matchMedia(NARROW_QUERY).matches;
}

/**
 * Tracks whether the viewport is narrower than PAR-27 and updates its host
 * when that changes. The host reads `narrow` while rendering.
 */
export class NarrowController implements ReactiveController {
  narrow = isNarrowViewport();
  private query: MediaQueryList | null = null;
  private readonly onChange = (): void => {
    const narrow = isNarrowViewport();
    if (narrow === this.narrow) return;
    this.narrow = narrow;
    this.host.requestUpdate();
  };

  private readonly host: ReactiveControllerHost;

  constructor(host: ReactiveControllerHost) {
    this.host = host;
    host.addController(this);
  }

  hostConnected(): void {
    if (typeof matchMedia !== "function") return;
    this.query = matchMedia(NARROW_QUERY);
    this.query.addEventListener("change", this.onChange);
    // The resize event as well: a media query list created before the
    // first resize does not report its first change in every engine.
    window.addEventListener("resize", this.onChange);
    this.onChange();
  }

  hostDisconnected(): void {
    this.query?.removeEventListener("change", this.onChange);
    window.removeEventListener("resize", this.onChange);
    this.query = null;
  }
}
