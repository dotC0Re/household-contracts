# Household Contracts – Release 0.9.0 specification: look and feel

| | |
|---|---|
| **Version** | 0.1 (document version) |
| **Date** | 2026-12-14 |
| **Status** | Binding for release 0.9.0. It extends `docs/specification.md` version 0.13, whose conventions, identifiers and rules apply unless this document says otherwise. The scope was set by owner decision F-78 (2026-12-14), following the owner's request that the panel's dialogs be simpler and usable on a phone; owner decisions F-79 to F-86 were taken on the same day (chapter 7). Input: the layout section of the frontend review of 0.7.0 ([review](reviews/code-review-0.7.0-frontend.md)) and the points left for 0.9.0 in chapter 13 of the specification. Once release 0.9.0 is built, this document is merged into `docs/specification.md` and removed. |
| **Target platform** | Home Assistant Core 2026.12.x, minimum 2026.12.0; frontend 20261125.5 (unchanged) |

**Contents:** 1 Scope · 2 Shell and controls · 3 Forms · 4 Pages and lists · 5 Parameters · 6 Tests · 7 Decisions · 8 Change history

---

## 1 Scope

The panel "Contracts" (CFG-08 to CFG-24) works on a desktop, but its dialogs show up to about 25 controls in one column, their buttons scroll away, its tables are up to 720 px wide and its charts shrink to unreadable text on a phone. Release 0.9.0 makes the panel simple and usable on a phone, without changing what it can do [F-78].

**In release 0.9.0**

- One dialog shell with a fixed header and footer, full screen on narrow screens (CFG-25) [F-79].
- A small set of own controls in the style of Home Assistant, with HA's theme tokens and touch sizes (CFG-26) [F-86].
- Forms in collapsible groups with summaries, help behind an info button, compact price-component rows (CFG-27, CFG-28) [F-80, F-84].
- A short bill form with its comparison as one expandable line, and the offer view in the same shape (CFG-29) [F-81].
- Cards on narrow screens and one overflow menu per row everywhere (CFG-30) [F-82].
- A fixed draft bar for Save and Discard (CFG-31) [F-83].
- Asking before typed input in an open form is dropped (CFG-32) [F-85].
- Readable charts and visible explanations instead of tooltips (CFG-33).
- The remaining points of chapter 13: one way to show the expected balance (review U-39), the panel passing a narrow context instead of `hass` to every element (rest of U-23), and the service page reduced to wiring (D-132).

**Not in release 0.9.0**

- The flows of Home Assistant (CFG-01 to CFG-07): their look is Home Assistant's.
- Home Assistant's internal frontend elements: F-37 holds [F-86].
- New data, calculations, commands or texts beyond the labels, summaries and confirmations the new layout needs. The websocket commands, the backend and the store are unchanged; release 0.9.0 is a change of the panel only, plus new translation keys.
- A step-by-step wizard for forms [F-80, F-81].

## 2 Shell and controls

**CFG-25 Dialog shell (0.9.0) [F-79]:** Every dialog of the panel (item forms, bill form, confirmations, date prompts, save preview, comparison) uses one shell:

- a header with the title and a close button;
- a body that scrolls on its own;
- a footer that stays in place, with the secondary action (Cancel) on the left of the primary action (Apply, Confirm, Save); a destructive primary action (Delete, Discard) has the danger tone;
- on a viewport narrower than PAR-27 the dialog fills the screen (`100dvh`, safe-area insets respected), with 16 px padding; on wider viewports it stays a centred window, small (560 px) or wide (860 px), with the same fixed footer;
- the dialog stays a native `<dialog>` element that keeps the focus inside (CFG-08); Escape, the close button and the back gesture are one "cancel" (CFG-32);
- the confirmations of the panel (delete, discard, reload, leave) are one helper on this shell.

**CFG-26 Controls and theme (0.9.0) [F-86]:**

- The panel brings a small set of own controls that look like Home Assistant's: an outlined text, number, date and select field with a floating or top label and its error line; a segmented toggle of two or three options (for example gross/net, refund/back-payment); an icon button; an overflow menu (⋮); a collapsible group (CFG-27). They are built on native inputs and buttons, keep their labels and keyboard operation (CFG-08) and are used by every form and page.
- Colours, radii, font sizes, spacing and shadows come from Home Assistant's theme variables (for example `--primary-color`, `--ha-card-border-radius`, `--ha-card-box-shadow`, `--ha-font-size-*`), each with a fallback, so the panel looks native in light and dark themes; no fixed colour.
- Buttons and row actions are at least PAR-28 high, on narrow viewports at least 44 px; icon buttons have a hit area of at least 44 px.

## 3 Forms

**CFG-27 Grouped forms (0.9.0) [F-80]:**

- A form shows its essential fields open, the rest in collapsible groups. Each closed group shows a one-line summary of its values ("12 months · 1 month notice", "until 31 Dec 2026", "default"), so the household sees what is set without opening it.
- Contract: open are supplier, tariff, start and end; groups "Term and cancellation" (renewal, minimum term, first term end, notice period, renewal notice or renewal months), "Price guarantee and special cancellation", "Billing" (first end, months), "Outcome", "Reminders" (the lead days, closed with the summary "default" when none is set), "Source" (`source_ref`).
- A group opens by itself when one of its fields has a finding or a problem; the findings list (CFG-12) opens the group of the field it points to.
- "Edit billing" (CFG-20) opens the contract form with only the group "Billing" open.
- Price period: open are the dates and the component rows. A component row shows one line ("Unit price · per kWh · 0.312 € gross"); tapping it expands its editor with kind, basis, amount and a segmented gross/net toggle; "taxed" and the label sit under "More" in the expanded row. A new component opens expanded.
- Bonuses, advances, notices, tax and conversion periods keep their few fields open; their `source_ref` sits in "Source" where they have one.
- The fields, their limits and their validation are unchanged (CFG-11); hidden fields are cleared as before when a choice hides them.

**CFG-28 Help texts (0.9.0) [F-84]:** A field with a help text shows an info button next to its label that shows and hides the text below the field. The text stays linked to the input (`aria-describedby`) whether shown or not. Notes the household must see to enter correctly stay visible: the explanation of `total` and `credits` (F-67), the unit choice of a gas bill (F-65) and the `source_ref` rule (CFG-05).

**CFG-29 Bill form and offer view (0.9.0) [F-81]:**

- The bill form shows the key figures open: period end, total, balance with its direction (segmented toggle) and, for categories with unit prices, the consumption with its unit. The other fields (billed from and to, issued, credits, advances credited, new advance and its first due date, `source_ref`) sit in the group "More details".
- The comparison (CFG-21) is one summary line at the end of the body, above the footer: the balance deviation, or the state ("comparison available once the contract is saved", "checking …", "no own figures"), with the consumption deviation where there is one. Tapping it expands the full table, the marks and the effects. A result that belongs to an earlier input is dimmed as before.
- The offer view (CFG-17) takes the same shape: prices first, with compact component rows (CFG-27); the terms in a group whose summary shows the DAT-17 defaults; bonuses in a group; then the result as a summary line (yearly difference and break-even) that expands to the table, the switch dates and the chart. "Take as follow-up contract" stays at the end.

**CFG-32 Dropping typed input (0.9.0) [F-85]:** A form knows whether its input differs from what it was opened with. Cancelling a changed form (Cancel, close button, Escape, the back gesture of a phone) asks "Discard changes?" first; an unchanged form closes at once. A changed open form counts as unsaved for the leave guard of CFG-12.

## 4 Pages and lists

**CFG-30 Lists and cards (0.9.0) [F-82]:**

- Every list row has one overflow menu (⋮) with its actions (Edit, Copy, Compare, Take, Record bill, Delete) instead of two to four buttons; an action that is not possible is shown disabled with its reason in the menu, not in a tooltip.
- On a viewport narrower than PAR-27 the lists of the service page (price periods, notices, bonuses, advances, bills, billing periods, tax and conversion periods, deadlines) are cards: a primary line (dates and the main amount), a secondary line (kind, state, badges such as "inactive" or "in arrears") and the overflow menu. Selecting a card opens its form, as a row does today. On wider viewports the tables stay, with the overflow menu.
- The Costs tab (CFG-14) on narrow viewports shows one card per service with this year, the previous year and the difference, its marks as visible notes, and the month table as a list of months per service.
- The timeline (CFG-10) fits its width on narrow viewports without a minimum width; the contract labels shorten to supplier where tariff does not fit.

**CFG-31 Draft bar (0.9.0) [F-83]:** While the draft differs from the stored service, a bar is fixed at the bottom of the service page with the draft's state ("unsaved", "checking …", "n findings", "ready") and the buttons Discard and Save; it does not cover the last content of the page. The page head keeps the service name, category, the link to the integration page and the offer comparison. The behaviour of save, preview, discard and stale (CFG-12) is unchanged.

**CFG-33 Charts and explanations (0.9.0):**

- The charts of the Costs tab and the offer (CFG-15, CFG-17) are laid out at their real width: their text stays at least 12 px; on narrow viewports they show fewer axis labels (every second or third month, quarters).
- Information that is today only in a `title` tooltip becomes visible or reachable by touch and keyboard: the marks of the Costs tab and the timeline (guarantee end, deadlines, gaps, today) as an info button with the text, and on the timeline also as a list of the marks of the selected contract below it; the legend of the timeline is readable by a screen reader.
- The expected balance is shown in one way everywhere, as in the billing section: amount without sign and the direction word (refund, back-payment), the overview card included (review U-39).

**CFG-08 amended (0.9.0):** "tables scroll horizontally" in the narrow layout is replaced by CFG-30. The panel passes its elements a narrow context (language, locale, currency, translator, `callWS`) and renders them again only when that context or their data changes, not on every state change of Home Assistant (review U-23).

## 5 Parameters

| ID | Name | Value | Used in |
|---|---|---|---|
| PAR-27 | `narrow_width` (0.9.0) | 600 px viewport width | CFG-25, CFG-30, CFG-33 |
| PAR-28 | `touch_min` (0.9.0) | 40 px (44 px below PAR-27) | CFG-26 |

## 6 Tests

| ID | Requirement | Place | Test | Expected |
|---|---|---|---|---|
| T-CFG-13 | CFG-25, CFG-32 | P, CI | Element tests (happy-dom) of the shell: narrow and wide; Escape, close and cancel on an unchanged and a changed form; confirm "discard" and "keep" | Full-screen class below PAR-27; footer outside the scrolling body; unchanged form closes at once; changed form asks; keep returns to the form with its input; leave guard counts a changed open form |
| T-CFG-14 | CFG-27, CFG-28 | P, CI | Contract form with defaults, with a value in each group, with a finding in "Reminders"; "Edit billing"; info buttons | Groups closed with correct summaries; the group with a finding open; only "Billing" open; help text hidden and still referenced by `aria-describedby`; the F-65/F-67 notes visible |
| T-CFG-15 | CFG-27, CFG-29 | P, CI | Price period with three components; gross/net toggle; new component; bill form and offer view with an answer, a stale answer and a failure | Rows collapsed to one line, new one expanded; amounts and the sent draft unchanged against 0.8.0 for the same input; comparison as summary line, expandable, stale dimmed |
| T-CFG-16 | CFG-30, CFG-31, CFG-33 | P, CI | Service page and Costs tab narrow and wide; overflow menu actions; draft changed and saved | Cards below PAR-27, tables above; every former row action reachable in the menu, disabled ones with their reason; draft bar visible only while dirty, with the state; chart text ≥ 12 px |
| T-CFG-17 | All of 0.9.0 | REF | The panel on REF in the browser at 375 × 812 and at desktop width, light and dark, English and German: open each dialog, record and cancel a bill, edit a contract, save a draft | Every action reachable without horizontal scrolling at 375 px; footer and draft bar always visible; no text cut off; nothing stored by a cancelled form |
| T-QAS-05 | Chapter 1 "not in 0.9.0" | P, CI | All tests of 16.1 to 16.8 | Pass; the backend and its tests unchanged |

The draft bar, the dialogs and the cards are checked in a real browser at the installation (T-CFG-17), which needs the owner's approval of the installation and can be done by the developer in the browser pane with a phone viewport.

## 7 Decisions

All decided by the owner on 2026-12-14, each presented on its own with a recommendation; every recommendation was accepted.

| ID | Question | Decision | Reason | Consequence |
|---|---|---|---|---|
| F-78 | Scope of 0.9.0 | Complete: dialog shell, own controls in HA style, grouped forms, cards on narrow screens, draft bar, readable charts, touch sizes, visible explanations, asking before input is dropped. Not the phone basics only, nor the forms only | The forms are long on every screen and the layout fails on a phone; doing only one half would leave either problem | CFG-25 to CFG-33 |
| F-79 | Dialogs on a phone | Full screen below 600 px with a fixed header and footer; a centred window with a fixed footer above. Not a bottom sheet, nor the window with a fixed footer only | Long forms need the whole height, and the actions must never scroll away; a full-screen dialog is the pattern phones and Home Assistant's own dialogs use | CFG-25, PAR-27 |
| F-80 | Structure of long forms | Collapsible groups with summaries, essential fields open, groups with findings open by themselves; compact component rows. Not a step-by-step wizard, nor tabs | Most edits change one field of an existing item; groups keep every field one tap away and show what is set, while a wizard makes editing slow and tabs get cramped on a phone | CFG-27 |
| F-81 | The bill form | Key figures open, other fields in "More details", the comparison as one expandable summary line; the offer view in the same shape. Not three steps | Correcting one figure of a recorded bill should not mean paging through steps; the summary line keeps the live comparison visible without its table | CFG-29 |
| F-82 | Lists | Cards below 600 px, tables above, one overflow menu per row everywhere; cost cards per service. Not cards everywhere, nor tables only | Tables are the clearest view on a wide screen with many periods; on a phone they cannot reflow; one menu instead of several small buttons is cleaner on both | CFG-30 |
| F-83 | Save and discard | A fixed draft bar at the bottom while the draft is dirty. Not a fixed page head | The state and the actions stay in reach without taking the top of a small screen | CFG-31 |
| F-84 | Help texts | Behind an info button per field; the notes needed to enter correctly stay visible. Not always visible | Twelve always-visible help texts double the length of the contract form; the info button keeps them one tap away and accessible | CFG-28 |
| F-85 | Typed input in an open form (U-24) | Ask before discarding a changed form, also on Escape and the back gesture; counted by the leave guard. Not keeping the input silently for the next opening | A half-entered bill lost to a back gesture is the costliest failure on a phone; a question is clear, a silently kept input surprises | CFG-32 |
| F-86 | Look of the controls | Own controls in Home Assistant's style with HA's theme tokens; F-37 holds. Not HA's internal elements | HA's internal elements broke with frontend 20261125.5 and can break again with any update; own controls with HA's tokens look native without that risk | CFG-26, PAR-28 |

## 8 Change history

| Version | Date | Change |
|---|---|---|
| 0.1 | 2026-12-14 | First version, from the layout section of the frontend review of 0.7.0, chapter 13 of specification 0.13 and owner decisions F-78 to F-86 |
