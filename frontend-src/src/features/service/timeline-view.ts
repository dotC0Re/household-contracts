/**
 * `household-contracts-timeline`: the contract chain of a service. Each bar
 * is a button; selecting it selects the contract. Below PAR-27 the track
 * fits its width instead of scrolling, the bars are labelled with the
 * supplier only and the year ticks are thinned out.
 *
 * Spec: CFG-10, CFG-30.
 */

import { css, html, LitElement, nothing } from "lit";

import type { Translate } from "../../core/i18n.ts";
import { define } from "../../core/define.ts";
import { contractLabel, formatDate } from "../../core/format.ts";
import { baseStyles } from "../../ui/styles/base.ts";
import { layoutStyles } from "../../ui/styles/layout.ts";
import { NarrowController } from "../../ui/viewport.ts";
import type { Timeline } from "./timeline.ts";

/** Year ticks on a narrow track at most; more are thinned to every n-th year. */
const NARROW_TICKS = 5;

export class HcTimeline extends LitElement {
  static override properties = {
    timeline: { attribute: false },
    selected: { attribute: false },
    t: { attribute: false },
    locale: { attribute: false },
  };

  declare timeline: Timeline | null;
  declare selected: number | null;
  declare t: Translate;
  declare locale: string;
  private readonly viewport = new NarrowController(this);

  constructor() {
    super();
    this.timeline = null;
    this.selected = null;
    this.t = (key) => key;
    this.locale = "en";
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
        border: 1px dashed var(--error-color);
        border-radius: 6px;
      }
      .mark {
        position: absolute;
        top: 62px;
        width: 0;
        height: 12px;
        border-left: 2px solid var(--secondary-text-color);
      }
      .mark.guarantee {
        border-left-color: var(--warning-color);
      }
      .mark.open-deadline {
        border-left-color: var(--error-color);
      }
      .today {
        position: absolute;
        top: 14px;
        bottom: 20px;
        border-left: 1px dotted var(--primary-text-color);
      }
      .legend {
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
        font-size: 12px;
        color: var(--secondary-text-color);
      }
      .legend span::before {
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
    return html`<div class="scroll" role="group" aria-label=${t("timeline.title")}>
        <div class="track ${narrow ? "fit" : ""}">
          ${ticks.map((tick) => html`<div class="tick" style="left:${tick.left}%">${tick.label}</div>`)}
          <div class="axis"></div>
          ${timeline.gaps.map(
            (gap) => html`<div
              class="gap"
              style="left:${gap.left}%;width:${gap.width}%"
              title=${t("timeline.gap", { first: formatDate(gap.first, this.locale), last: formatDate(gap.last, this.locale) })}
            ></div>`,
          )}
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
              title="${label}, ${range}"
              aria-label="${label}, ${range}"
              @click=${() => this.select(bar.index)}
            >
              ${shown}
            </button>`;
          })}
          ${timeline.marks.map(
            (mark) => html`<div
              class="mark ${mark.kind === "guarantee" ? "guarantee" : mark.state === "open" ? "open-deadline" : ""}"
              style="left:${mark.left}%"
              title="${mark.kind === "guarantee" ? t("timeline.guarantee_end") : t(`deadline_kind.${mark.kind}`)}: ${formatDate(
                mark.date,
                this.locale,
              )}"
            ></div>`,
          )}
          ${timeline.today !== null ? html`<div class="today" style="left:${timeline.today}%" title=${t("timeline.today")}></div>` : nothing}
        </div>
      </div>
      <div class="legend" aria-hidden="true">
        <span class="swatch-none">${t("outcome.none")}</span>
        <span class="swatch-keep">${t("outcome.keep")}</span>
        <span class="swatch-switched">${t("outcome.switched")}</span>
        <span class="swatch-cancelled">${t("outcome.cancelled")}</span>
        <span class="swatch-gap">${t("timeline.gap_legend")}</span>
      </div>`;
  }

  private select(index: number): void {
    this.dispatchEvent(new CustomEvent("hc-select", { detail: { index }, bubbles: true, composed: true }));
  }
}

define("household-contracts-timeline", HcTimeline);
