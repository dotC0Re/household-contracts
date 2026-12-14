/**
 * The real width of a chart, so it is laid out in pixels instead of being a
 * 720-unit drawing scaled down: one SVG unit is one CSS pixel and the 12 px
 * of the chart text stay 12 px on a phone. Until the browser has measured
 * the chart, the width of the viewport class stands in.
 *
 * Spec: CFG-33, PAR-27.
 */

import type { ReactiveController, ReactiveControllerHost } from "lit";

import { CHART_WIDTH } from "./chart.ts";
import { isNarrowViewport } from "./viewport.ts";

/** The stand-in width below PAR-27: a 375 px phone less the page and card padding. */
export const NARROW_CHART_WIDTH = 320;
/** Charts are never laid out narrower than this; below it they scale down. */
export const MIN_CHART_WIDTH = 280;
/** The least font size of chart text, in px (CFG-33). */
export const CHART_FONT_PX = 12;

/**
 * Observes the host's `figure.chart` and re-renders the host when its width
 * changes by a pixel or more.
 */
export class ChartWidthController implements ReactiveController {
  private measuredWidth: number | null = null;
  private observer: ResizeObserver | null = null;
  private observed: Element | null = null;
  private readonly host: ReactiveControllerHost & { renderRoot: ParentNode };

  constructor(host: ReactiveControllerHost & { renderRoot: ParentNode }) {
    this.host = host;
    host.addController(this);
  }

  /** The width to lay the chart out at, in px. */
  get width(): number {
    const width = this.measuredWidth ?? (isNarrowViewport() ? NARROW_CHART_WIDTH : CHART_WIDTH);
    return Math.max(MIN_CHART_WIDTH, width);
  }

  /** A measured width; also the entry point of tests, where nothing is laid out. */
  measured(width: number): void {
    const rounded = Math.round(width);
    if (!(rounded > 0) || rounded === this.measuredWidth) return;
    this.measuredWidth = rounded;
    this.host.requestUpdate();
  }

  hostUpdated(): void {
    const figure = this.host.renderRoot.querySelector("figure.chart");
    if (figure === this.observed) return;
    this.observer?.disconnect();
    this.observed = figure;
    if (!figure || typeof ResizeObserver !== "function") return;
    this.observer ??= new ResizeObserver((entries) => {
      const entry = entries[entries.length - 1];
      if (entry) this.measured(entry.contentRect.width);
    });
    this.observer.observe(figure);
  }

  hostDisconnected(): void {
    this.observer?.disconnect();
    this.observer = null;
    this.observed = null;
  }
}

/**
 * Every how many months a month label is drawn so labels do not overlap: all
 * where a month has 36 px, every second from 24 px, else the quarters.
 */
export function monthLabelStep(slot: number): number {
  if (slot >= 36) return 1;
  if (slot >= 24) return 2;
  return 3;
}
