/**
 * `household-contracts-timeline`: the contract chain of a service (CFG-10). Each bar is a
 * button; selecting it selects the contract.
 */

import { css, html, LitElement, nothing } from "lit";

import { define } from "./define.ts";
import { formatDate } from "./format.ts";
import { baseStyles } from "./styles.ts";
import type { Timeline } from "./timeline.ts";

type Translate = (key: string, values?: Record<string, string | number>) => string;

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

  constructor() {
    super();
    this.timeline = null;
    this.selected = null;
    this.t = (key) => key;
    this.locale = "en";
  }

  static override styles = [
    baseStyles,
    css`
      .scroll {
        overflow-x: auto;
      }
      .track {
        position: relative;
        min-width: 560px;
        height: 96px;
        margin: 4px 0;
      }
      .axis {
        position: absolute;
        inset: auto 0 0 0;
        height: 20px;
        border-top: 1px solid var(--divider-color);
      }
      .tick {
        position: absolute;
        top: 0;
        font-size: 11px;
        color: var(--secondary-text-color);
        border-left: 1px solid var(--divider-color);
        padding-left: 3px;
        height: 100%;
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
    `,
  ];

  protected override render() {
    const timeline = this.timeline;
    if (!timeline || timeline.bars.length === 0) {
      return html`<p class="muted">${this.t("service.no_contracts")}</p>`;
    }
    const t = this.t;
    return html`<div class="scroll" role="group" aria-label=${t("timeline.title")}>
        <div class="track">
          ${timeline.ticks.map((tick) => html`<div class="tick" style="left:${tick.left}%;top:76px;height:20px">${tick.label}</div>`)}
          <div class="axis"></div>
          ${timeline.gaps.map(
            (gap) => html`<div
              class="gap"
              style="left:${gap.left}%;width:${gap.width}%"
              title=${t("timeline.gap", { first: formatDate(gap.first, this.locale), last: formatDate(gap.last, this.locale) })}
            ></div>`,
          )}
          ${timeline.bars.map((bar) => {
            const label = bar.tariff ? `${bar.supplier} ${bar.tariff}` : bar.supplier;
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
              ${label}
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
        <span style="--swatch: var(--primary-color)">${t("outcome.none")}</span>
        <span style="--swatch: var(--success-color)">${t("outcome.keep")}</span>
        <span style="--swatch: var(--secondary-text-color)">${t("outcome.switched")}</span>
        <span style="--swatch: var(--warning-color)">${t("outcome.cancelled")}</span>
        <span style="--swatch: var(--error-color)">${t("timeline.gap_legend")}</span>
      </div>`;
  }

  private select(index: number): void {
    this.dispatchEvent(new CustomEvent("hc-select", { detail: { index }, bubbles: true, composed: true }));
  }
}

define("household-contracts-timeline", HcTimeline);
