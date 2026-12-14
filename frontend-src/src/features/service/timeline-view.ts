/**
 * `household-contracts-timeline`: the contract chain of a service. Each bar
 * is a button; selecting it selects the contract. The marks (guarantee end,
 * deadlines, gaps, today) are buttons too: choosing one shows its text below
 * the track, so it is reachable by touch and keyboard instead of a tooltip,
 * and the marks of the selected contract are listed under it. Below PAR-27
 * the track fits its width instead of scrolling, the bars are labelled with
 * the supplier only and the year ticks are thinned out.
 *
 * Spec: CFG-10, CFG-30, CFG-33.
 */

import { css, html, LitElement, nothing } from "lit";

import type { Translate } from "../../core/i18n.ts";
import { define } from "../../core/define.ts";
import { contractLabel, formatDate } from "../../core/format.ts";
import { baseStyles } from "../../ui/styles/base.ts";
import { layoutStyles } from "../../ui/styles/layout.ts";
import { NarrowController } from "../../ui/viewport.ts";
import type { Timeline, TimelineMark } from "./timeline.ts";

/** Year ticks on a narrow track at most; more are thinned to every n-th year. */
const NARROW_TICKS = 5;

export class HcTimeline extends LitElement {
  static override properties = {
    timeline: { attribute: false },
    selected: { attribute: false },
    t: { attribute: false },
    locale: { attribute: false },
    shown: { state: true },
  };

  declare timeline: Timeline | null;
  declare selected: number | null;
  declare t: Translate;
  declare locale: string;
  /** The mark whose text is shown below the track. */
  declare shown: string | null;
  private readonly viewport = new NarrowController(this);

  constructor() {
    super();
    this.timeline = null;
    this.selected = null;
    this.t = (key) => key;
    this.locale = "en";
    this.shown = null;
  }

  static override styles = [
    baseStyles,
    layoutStyles,
    css`
      .track {
        position: relative;
        min-width: 560px;
        height: 96px;
        margin: 4px 0;
      }
      .track.fit {
        min-width: 0;
      }
      .axis {
        position: absolute;
        inset: auto 0 0 0;
        height: 20px;
        border-top: 1px solid var(--divider-color);
      }
      .tick {
        position: absolute;
        top: 76px;
        font-size: 11px;
        color: var(--secondary-text-color);
        border-left: 1px solid var(--divider-color);
        padding-left: 3px;
        height: 20px;
      }
      .bar {
        position: absolute;
        top: 22px;
        height: 36px;
        border-radius: 6px;
        border: 2px solid transparent;
        padding: 0 6px;
        min-height: 0;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
        display: block;
        text-align: start;
        font-size: 12px;
        color: var(--text-primary-color, var(--card-background-color));
        background: var(--primary-color);
      }
      .bar.keep {
        background: var(--success-color);
      }
      .bar.switched {
        background: var(--secondary-text-color);
      }
      .bar.cancelled {
        background: var(--warning-color);
      }
      .bar.open {
        border-right-style: dashed;
        border-right-color: var(--primary-text-color);
      }
      .bar[aria-pressed="true"] {
        border-color: var(--primary-text-color);
        box-shadow: 0 0 0 2px var(--card-background-color) inset;
      }
      .gap {
        position: absolute;
        top: 22px;
        height: 36px;
        min-height: 0;
        padding: 0;
        border: 1px dashed var(--error-color);
        border-radius: 6px;
        background: transparent;
      }
      /* A mark is a 24 px button around its thin line. */
      .mark {
        position: absolute;
        top: 58px;
        width: 24px;
        height: 20px;
        min-height: 0;
        margin-inline-start: -12px;
        padding: 0;
        border: 0;
        border-radius: 4px;
        background: transparent;
      }
      .mark::before {
        content: "";
        position: absolute;
        top: 4px;
        left: 11px;
        height: 12px;
        border-left: 2px solid var(--secondary-text-color);
      }
      .mark.guarantee::before {
        border-left-color: var(--warning-color);
      }
      .mark.open-deadline::before {
        border-left-color: var(--error-color);
      }
      .mark[aria-pressed="true"] {
        background: var(--secondary-background-color);
      }
      /* The button is the strip above the bars; its line runs down through them without taking their clicks. */
      .today {
        position: absolute;
        top: 0;
        height: 20px;
        width: 24px;
        min-height: 0;
        margin-inline-start: -12px;
        padding: 0;
        border: 0;
        background: transparent;
      }
      .today::before {
        content: "";
        position: absolute;
        top: 14px;
        height: 62px;
        left: 12px;
        border-left: 1px dotted var(--primary-text-color);
        pointer-events: none;
      }
      .mark-text {
        margin: 4px 0;
        font-size: var(--hc-font-s, 12px);
      }
      .mark-list {
        margin: 4px 0 8px;
        padding-inline-start: 18px;
        font-size: var(--hc-font-s, 12px);
      }
      .mark-list h3 {
        font-size: inherit;
      }
      .legend {
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
        margin: 0;
        padding: 0;
        list-style: none;
        font-size: 12px;
        color: var(--secondary-text-color);
      }
      .legend li::before {
        content: "";
        display: inline-block;
        width: 10px;
        height: 10px;
        margin-inline-end: 4px;
        vertical-align: -1px;
        border-radius: 2px;
        background: var(--swatch);
      }
      .swatch-none {
        --swatch: var(--primary-color);
      }
      .swatch-keep {
        --swatch: var(--success-color);
      }
      .swatch-switched {
        --swatch: var(--secondary-text-color);
      }
      .swatch-cancelled {
        --swatch: var(--warning-color);
      }
      .swatch-gap {
        --swatch: var(--error-color);
      }
    `,
  ];

  protected override render() {
    const timeline = this.timeline;
    if (!timeline || timeline.bars.length === 0) {
      return html`<p class="muted">${this.t("service.no_contracts")}</p>`;
    }
    const t = this.t;
    const narrow = this.viewport.narrow;
    const step = narrow ? Math.ceil(timeline.ticks.length / NARROW_TICKS) : 1;
    const ticks = timeline.ticks.filter((_, index) => index % step === 0);
    const shownText = this.shownText(timeline);
    return html`<div class="scroll" role="group" aria-label=${t("timeline.title")}>
        <div class="track ${narrow ? "fit" : ""}">
          ${ticks.map((tick) => html`<div class="tick" style="left:${tick.left}%">${tick.label}</div>`)}
          <div class="axis"></div>
          ${timeline.gaps.map((gap, index) => this.markButton(`g${index}`, "gap", `left:${gap.left}%;width:${gap.width}%`, this.gapText(gap.first, gap.last)))}
          ${timeline.bars.map((bar) => {
            const label = contractLabel(bar.supplier, bar.tariff);
            // The supplier alone where the tariff would not fit (CFG-30).
            const shown = narrow ? bar.supplier || label : label;
            const range = `${formatDate(bar.start, this.locale)} – ${
              bar.openEnded ? t("timeline.open_ended") : formatDate(bar.end, this.locale)
            }`;
            return html`<button
              class="bar ${bar.outcome ?? ""} ${bar.openEnded ? "open" : ""}"
              style="left:${bar.left}%;width:${bar.width}%"
              aria-pressed=${this.selected === bar.index ? "true" : "false"}
              aria-label="${label}, ${range}"
              @click=${() => this.select(bar.index)}
            >
              ${shown}
            </button>`;
          })}
          ${timeline.marks.map((mark, index) =>
            this.markButton(
              `m${index}`,
              `mark ${mark.kind === "guarantee" ? "guarantee" : mark.state === "open" ? "open-deadline" : ""}`,
              `left:${mark.left}%`,
              this.markText(mark),
            ),
          )}
          ${timeline.today !== null
            ? this.markButton("today", "today", `left:${timeline.today}%`, t("timeline.today_date", { date: formatDate(timeline.todayDate, this.locale) }))
            : nothing}
        </div>
      </div>
      ${shownText ? html`<p class="mark-text" role="status">${shownText}</p>` : nothing}
      ${this.renderMarkList(timeline)}
      <ul class="legend" aria-label=${t("timeline.legend")}>
        <li class="swatch-none">${t("outcome.none")}</li>
        <li class="swatch-keep">${t("outcome.keep")}</li>
        <li class="swatch-switched">${t("outcome.switched")}</li>
        <li class="swatch-cancelled">${t("outcome.cancelled")}</li>
        <li class="swatch-gap">${t("timeline.gap_legend")}</li>
      </ul>`;
  }

  private markText(mark: TimelineMark): string {
    const t = this.t;
    const label = mark.kind === "guarantee" ? t("timeline.guarantee_end") : t(`deadline_kind.${mark.kind}`);
    const state = mark.kind !== "guarantee" && mark.state ? ` (${t(`deadline_state.${mark.state}`)})` : "";
    return `${label}: ${formatDate(mark.date, this.locale)}${state}`;
  }

  private gapText(first: string, last: string): string {
    return this.t("timeline.gap", { first: formatDate(first, this.locale), last: formatDate(last, this.locale) });
  }

  /** A mark on the track: a button whose text shows below the track (CFG-33). */
  private markButton(id: string, cls: string, style: string, text: string) {
    const pressed = this.shown === id;
    return html`<button
      type="button"
      class=${cls}
      style=${style}
      aria-label=${text}
      aria-pressed=${pressed ? "true" : "false"}
      @click=${() => (this.shown = pressed ? null : id)}
    ></button>`;
  }

  /** The text of the shown mark, or null when none is shown or it is gone. */
  private shownText(timeline: Timeline): string | null {
    const id = this.shown;
    if (!id) return null;
    if (id === "today") return timeline.today === null ? null : this.t("timeline.today_date", { date: formatDate(timeline.todayDate, this.locale) });
    const index = Number(id.slice(1));
    if (id.startsWith("g")) {
      const gap = timeline.gaps[index];
      return gap ? this.gapText(gap.first, gap.last) : null;
    }
    const mark = timeline.marks[index];
    return mark ? this.markText(mark) : null;
  }

  /** The marks of the selected contract as a list below the track (CFG-33). */
  private renderMarkList(timeline: Timeline) {
    const selected = this.selected;
    if (selected === null) return nothing;
    const marks = timeline.marks.filter((mark) => mark.contract === selected).sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
    if (marks.length === 0) return nothing;
    const bar = timeline.bars.find((b) => b.index === selected);
    const title = this.t("timeline.marks_title", { name: bar ? contractLabel(bar.supplier, bar.tariff) : "" });
    return html`<ul class="mark-list" aria-label=${title}>
      ${marks.map((mark) => html`<li>${this.markText(mark)}</li>`)}
    </ul>`;
  }

  private select(index: number): void {
    this.dispatchEvent(new CustomEvent("hc-select", { detail: { index }, bubbles: true, composed: true }));
  }
}

define("household-contracts-timeline", HcTimeline);
