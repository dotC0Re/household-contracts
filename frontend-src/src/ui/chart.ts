/**
 * Geometry shared by the panel's SVG charts (the cost chart and the offer's
 * saving line): the frame, the axis step and the line path. The charts lay
 * themselves out; this holds only what both need alike.
 *
 * Spec: F-49, U-05, U-18.
 */

/** The SVG frame in its own units; the chart scales to the width of its card. */
export const CHART_WIDTH = 720;
/** Room for the axis labels left, and the space above and below the plot. */
export const PLOT_LEFT = 64;
export const PLOT_TOP = 12;
export const PLOT_BOTTOM = 24;
/**
 * Floating-point slack when the limits are rounded to whole steps: without
 * it, a value of exactly 3 × 0.1 would round up to a fourth step.
 */
export const STEP_TOLERANCE = 1e-9;

/** A point of a line; null breaks the line. */
export type LinePoint = { x: number; y: number } | null;

/** A step of 1, 2, 2.5 or 5 × 10^n for about `parts` intervals. */
export function niceStep(range: number, parts = 4): number {
  if (!(range > 0)) return 1;
  const raw = range / parts;
  const power = 10 ** Math.floor(Math.log10(raw));
  const factor = [1, 2, 2.5, 5, 10].find((f) => f * power >= raw) ?? 10;
  return factor * power;
}

/** The SVG path through the points, broken where a point is null. */
export function linePath(points: LinePoint[]): string {
  let path = "";
  let open = false;
  for (const point of points) {
    if (!point) {
      open = false;
      continue;
    }
    path += `${open ? "L" : "M"}${point.x} ${point.y}`;
    open = true;
  }
  return path;
}
