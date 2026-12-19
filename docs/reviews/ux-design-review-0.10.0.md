# UX design review of the 0.10.0 concept (usability-review-0.9.1.md, F-87 to F-94)

Reviewer role: product designer for data-heavy admin tools and Home Assistant panels.
Basis: the concept, the overview screenshot (desktop, 1400 px), the panel source at `9dacca4`
(overview, service page, contract section, service sections, item form, field specs, bill form,
costs view, dialog shell), `de.json` (`config_panel`) and spec chapters 5 and 8 (DLN, CFG-08 to CFG-33).
All examples use invented suppliers, prices and dates.

## Assumptions about use

- One administrator, 2 services today (electricity, gas), at most 5 to 8 later.
- **Looking up** (weekly to monthly, often on the phone): "What does it cost?", "Do I have to act, and by when?", "Is anything wrong?". The deadlines also reach the owner through the external task system. So the panel is mostly opened *because* of a task, or to check something.
- **Data entry** (3 to 6 times a year, desktop, a paper or PDF letter beside the screen): price-change letter, annual bill with a new advance, switch to a new contract or supplier, now and then a bonus. Setting up a new service is rare.
- Rare data, maintained about once a year: tax periods and gas conversion values.
- So entry speed matters less than **not having to remember how the model works** months later. Every step that needs model knowledge is a place where errors happen: forgotten notice, so no special-cancellation deadline; new advance not taken over, so a false advance warning; the same date typed twice.

## What the concept gets right (briefly)

Three questions per service, current data only, no internals, one editor (F-89), one-step save (F-90), the list overview (F-91), the page ordered by tasks (F-92), central lead times (F-94), and removing the source references and the offer comparison. These address the visible symptoms in the screenshot: a narrow card, values wrapping over 4 to 6 lines, one date three times, a negative "fester Preis", a six-line balance and a heading that repeats the card. I agree with all of them.

**Where the concept stops short.** It cleans up the *display* and leaves the *entry* model untouched. The owner still has to think in price periods, notices, `period_id` links, advances and copies. Data entry is where most of the time and most of the errors go. Points 1 to 3 below are therefore the most important.

## Ranked points

### 1. Enter events, not records: four task forms replace the generic "Add" menu — *change to a decision (F-92)*

**Problem.** F-92 keeps a data-model menu ("Add": contract, price period, notice, bonus, advance, bill, …). A real price-change letter today needs two records that the owner must create in the right order and link by hand. As of 0.9.1:

| Task | Today (0.9.1) | Task form |
|---|---|---|
| Price-change letter (2 components) | ⋮ on the current period → Copy → date question → open 2 component rows, type 2 amounts → Apply → add a notice: received, effective (the **same date again**), kind, special cancellation, link to the **period chosen in a list** → Apply → Save → Confirm. **About 11 clicks, 7 entries, 2 dialogs, 1 link to pick by hand.** If the notice is forgotten, no special-cancellation deadline appears, and nothing warns about it. | "Preisänderung" → letter date (today prefilled), new prices from, 2 amounts (current values prefilled) → Save. **3 clicks, 3 to 4 entries.** |
| Switch to a new contract (with prices and advance) | ⋮ → Follow-up → end of predecessor → contract form (the old supplier is copied, the guarantee is not) → Apply → add a price period → add 2 components (kind, basis, amount each) → Apply → add an advance (3 fields) → Apply → Save → Confirm. **About 15 clicks, about 14 entries, 4 dialogs.** | One form "Neuer Vertrag": supplier, tariff, start, guarantee until, prices, advance. **About 9 entries, 1 dialog.** |
| Annual bill with a new advance | Record bill (6 fields, new advance hidden under "More details") → Apply → ⋮ on the bill → Take new advance → advance form → Apply → Save → Confirm. **About 8 clicks; the take-over step is easy to forget.** | Bill form with "new advance" visible and "take over as advance" checked → Save. **3 to 4 clicks.** |

**Proposal.** The service page shows the 3 or 4 tasks as visible buttons: "Preisänderung", "Rechnung", "Abschlag ändern", "Neuer Vertrag". The rare record types (bonus, correct a price, tax, conversion values) go into a ⋮ menu next to them. Each task form writes all the records it needs in **one** save, which F-90 already allows for composite changes.

- **Preisänderung:** prefill the components with the current prices; the kind (increase or decrease) follows from the price difference; special cancellation per category default. "Mehr" holds the kind override and the components to add or remove. The new period, the notice and the link are created together.
- **Neuer Vertrag:**
  - The start is prefilled with the day after the predecessor's next possible end; the predecessor's end is set with it.
  - The component kinds and bases come from the predecessor, with empty amounts. Copy the supplier only if the owner picks "Gleicher Anbieter".
  - Term fields come from the predecessor.
  - Advance: amount, first instalment (= start) and interval from the predecessor.
- **Rechnung:**
  - "Neuer Abschlag / ab" stays open (nearly every annual bill states one), with "Als Abschlag übernehmen" checked.
  - For gas in m³: optional calorific value and Z-number from the bill, prefilled with the current values. A changed value creates the conversion period, so "Advanced" is never needed in normal use.
- **Abschlag ändern:** amount and "ab". The interval and the due day are kept.

Mock-up:

```
Preisänderung – Strom                                        ✕
Brief vom         [19.12.2026]
Neue Preise ab    [01.02.2027]
Arbeitspreis      [ 34,90 ] ct/kWh    bisher 31,50
Grundpreis        [ 13,20 ] €/Monat   bisher 12,40      Beträge brutto
→ Erhöhung, ≈ +92 €/Jahr. Sonderkündigung möglich bis 31.01.2027 (neue Frist)
▸ Mehr: Art der Änderung · Sonderkündigung · Bestandteile
                                         [Abbrechen]  [Speichern]
```

Why it matters: this is the biggest efficiency gain in the product. It also removes the two silent errors that make "Stimmt etwas nicht?" unreliable: a missing notice and a new advance that was never taken over.

### 2. Show the effect inside the form, not in a confirmation modal — *change to a decision (F-90)*

**Problem.** F-90 keeps a preview dialog whenever deadlines are created, moved or removed. With the task forms above, almost every real entry (price change, new contract, bill) touches a deadline. So the "exception" becomes the rule, and the owner is back at two steps. Modal confirmations also get clicked through.

**Proposal.** While the form is filled in, compute the deadline effect with the existing preview/validate call, debounced like the bill comparison, and show it as one line above the footer, as in the mock-up: "→ neue Frist: Sonderkündigung bis 31.01.2027". "Speichern" stores at once. The page then shows a toast "Gespeichert" with the effect again. A confirmation remains only for deleting.

Optional, if cheap: "Rückgängig" in the toast, which re-saves the previous revision. It is safer than any preview.

### 3. One "Aktuell" block: contract, price and next steps together; each deadline carries the action that settles it — *change to a decision (F-92) and addition*

**Problem.** F-92 puts "the contract in three lines", then "open deadlines", then "current price, advances, bills" in three blocks. That repeats UX-03 on the service page: "Preis garantiert bis 31.03.2027" in the contract lines and "31.03.2027 Ende der Preisgarantie" in the deadline list. Deadlines are also read-only, with columns the owner does not need: reminder date, state (always "open" now) and contract. A deadline tells the owner *what* to do but offers no way to *do* it, except `bill_check` → "Rechnung erfassen".

**Proposal.**

- Use one card. Each fact appears once, either as a term or as a dated next step.
- Deadlines are split into "jetzt" (`remind_on` reached or overdue, highlighted) and "später" (muted).
- Each deadline row has a relative time and **one** action that settles it by entering data. The data then removes the deadline by itself (DLN-04):

| Deadline | Action on the row |
|---|---|
| `price_guarantee_end`, `special_cancel_by` | Preisänderung / Neuer Vertrag |
| `cancel_by`, `term_end` | Neuer Vertrag / Gekündigt … (sets the end) |
| `bill_check` | Rechnung erfassen |
| `advance_check` | Abschlag ändern |
| `bonus_check` | Bonus erhalten (sets `received`) |

```
← Strom                                                               ⋮
Stadtwerke Beispiel · Öko Fix 24          seit 01.10.2025, unbefristet
34,90 ct/kWh · 13,20 €/Monat Grundpreis · Abschlag 82 €/Monat · ≈ 79 €/Monat
Kündbar mit 1 Monat Frist, frühestens zum 16.01.2027

Als Nächstes
 ● 31.03.2027  Preisgarantie endet           in 102 Tagen   [Preisänderung erfassen]
   31.10.2027  Rechnung prüfen               in 10 Mon.     [Rechnung erfassen]

[Preisänderung] [Rechnung] [Abschlag ändern] [Neuer Vertrag]   ⋮
▸ Abrechnung 2026/27: ≈ 35 € Erstattung erwartet
▸ Verlauf · 2 frühere Verträge, 3 Preisstände, 1 Rechnung
▸ Erweitert · Steuersätze, Umrechnungswerte
```

A "Mark as done" button (via `complete_deadline`) would be a *new feature*. Offer it to the owner only as an option; the actions above are enough without it.

### 4. Overview: two answers per row, defined cost, a total, and HA list styling — *change to a decision (F-91) and detail for the specification*

**Problem.** F-91 proposes 4 to 5 values per row: service, contract, cost per month, next deadline, problem. "Average monthly cost" is undefined: it could mean the advance, the projected cost over 12 months, or last year's cost divided by 12. A number without a basis invites mistrust, and the overview would then compete with the advance. On a 1400 px window, a full-width row with 2 entries again leaves the page empty.

**Proposal.**

- **Content.** The row shows name, supplier and tariff (secondary line), "≈ 79 €/Monat", and **one** "next step" cell. Problems take precedence over deadlines there ("⚠ Nachzahlung ≈ 180 € erwartet – Abschlag prüfen bis 15.01.2027"), so the "problem" and "deadline" columns become one cell.
- **Total.** A total row "Gesamt ≈ 175 €/Monat" at the bottom.
- **Cost definition.** Define the monthly cost in the spec as the projected cost of the next 12 months at current prices ÷ 12, the projection of CAL-13. Without a meter: fixed costs only, marked "nur Grundkosten". The service page shows the basis ("bei ≈ 2.700 kWh/Jahr").
- **Layout.** One card with rows, like HA's settings lists: max. ~1040 px wide and centred, the whole row clickable with a chevron, 56 to 72 px rows. "Leistung hinzufügen" becomes a small button in the page header, not a large pill beside an intro text.
- **Phone.** The 3-line card of F-91, with the same content.

```
Strom   Stadtwerke Beispiel · Öko Fix 24     ≈ 79 €/Monat   31.03.2027 Preisgarantie endet        ›
Gas     Nordgas · Klima 12                   ≈ 96 €/Monat   ⚠ Nachzahlung ≈ 180 € – Abschlag prüfen ›
────────────────────────────────────────────────────────────────────────────────────────────────
Gesamt                                       ≈ 175 €/Monat
```

### 5. The tax-period copy of F-93 copies from the wrong source — *change to a decision (F-93)*

**Problem.** "A copy of the tax periods of the most recently changed service" fails for exactly the case F-93 names. If gas was edited last, a new internet or electricity service inherits the 7 % gas period from Oct 2022 to Mar 2024. The error stays invisible because "Advanced" is collapsed.

**Proposal.** Copy from a service of the **same category**. Otherwise copy from a service whose category is not gas or heat; otherwise ask for one rate, prefilled with 19 %. Show the copied result once, in the new service's empty state ("Steuersatz übernommen: 19 % (ab 01.01.2021) – ändern"), so the hidden default is visible once.

### 6. Slim the contract form from ~15 to ~8 visible decisions — *detail for the specification, partly an addition*

After F-88 and F-94, the contract form still has supplier, tariff, start, end, and five groups with 12 more fields.

- Merge `minimum_term` and `first_term_end` into **one** control: "Erstlaufzeit: [12] Monate | bis [Datum]" (segmented). Today it is two fields for one fact, with a help text that explains the either/or.
- Prefill `renewal_notice` with 1 month instead of the help text "leer bedeutet 1 Monat"; show what is meant.
- Take "Ergebnis" (outcome) out of the form. Completing a deadline or entering a new contract sets it; show it only on ended contracts under "Verlauf".
- `special_preset` and `special_window` go under "Mehr" with the category default and summary "Standard (Energie)". Nobody changes them for electricity or gas.
- `guarantee_type`: default "Eingeschränkt" for energy and show only "Preisgarantie bis" open. The four legal options belong under "Mehr".
- Billing (`billing_first_end`, `billing_months`): default 12 months from start. The group stays collapsed with its summary "jährlich, ab Vertragsbeginn".

Result: supplier, tariff, start, initial term, notice period, guarantee until, plus the prices and advance of the task form (point 1).

### 7. Prices in the units printed on the letter; no negative "fixed price" — *detail for the specification*

**Problem.** The screenshot shows "0,3569 € / kWh" (4 decimals) and "Fester Preis pro Jahr −25,56 €" (UX-04). German suppliers print "35,69 ct/kWh" and "€/Monat" or "€/Jahr". Entering 0,3569 instead of 35,69 invites decimal-place errors.

**Proposal.**

- Display: unit prices in ct/kWh (ct/m³), 2 decimals; fixed components summed as "€/Monat Grundkosten". Net components such as a grid-fee reduction are only itemised in the expanded view of the price, never as a negative headline.
- Entry: the per-unit amount field accepts ct (unit suffix toggle "ct | €", default ct for energy), stored as today. The per-month or per-year basis is chosen to match the letter, so no conversion is needed.

### 8. Make "Verlauf" a plain list; propose removing the timeline — *proposal to remove; the owner decides*

With only open deadlines (UX-12) and history collapsed (F-92), the timeline has little left to show: 1 to 3 bars per service, no marks of past deadlines. It is also the most complex view (≈ 500 lines, its own narrow-mode rules, touchable marks, legend).

**Proposal.** "Verlauf" becomes a list:

```
01.10.2023 – 30.09.2025   Beispielenergie · Basis      gewechselt   ›
    Preise: 3 Stände · Rechnungen: 2
```

Each entry is selectable and opens its contract read-mostly. The timeline would be removed: code, tests, texts and CFG-10/CFG-30/CFG-33 parts. *Only if the owner agrees;* the alternative is to keep it inside "Verlauf" unchanged.

### 9. First run of a new service: return link and an empty state with one action — *addition*

**Problem.** After F-89 a new service is created on the integration page (name, category, gas unit, meter). The owner lands there, has to find the panel again, open the service, and faces an empty page. F-92 hides empty sections, so the page may be nearly blank.

**Proposal.**

- The subentry flow's final step carries a link "Verträge im Panel erfassen" to `/household-contracts/<service_id>`, through the flow's description placeholders.
- An empty service page shows one centred empty state: "Noch kein Vertrag. [Vertrag erfassen]" plus the copied tax rate (point 5).
- The overview row of such a service says "Kein Vertrag – erfassen", not a warning badge.

### 10. One wording system: "du", task words instead of model words — *detail for the specification*

**Problem.** The German texts mix "du" ("Gib seinen letzten Tag ein", "Öffne eine Leistung") with "Sie" ("Geben Sie die Eckwerte …", "Laden Sie sie neu", "Prüfen Sie die Steuersätze"). Home Assistant's German UI uses "du". Labels follow the data model: Preiszeitraum, Preismitteilung, Zugegangen am, Wirksam ab, Rhythmus, Je, Erste Rate, In den Entwurf übernehmen. The deadline kinds mix forms: "Prüfen, ob ein Bonus eingegangen ist", "Rechnung prüfen", "Abschlagsprüfung".

**Proposal.**

- "du" throughout.
- Task words: Preisänderung, Brief vom, Neue Preise ab, Abschlag, Rechnung.
- Deadline kinds as short noun phrases with a verb only on the action button: "Kündigung bis", "Sonderkündigung bis", "Preisgarantie endet", "Vertrag endet", "Bonus fällig", "Rechnung fällig", "Abschlag zu niedrig/zu hoch".
- Check "Leistung": in an energy context, "Leistung" also means kW. It is acceptable as an internal term, but avoid it in button labels ("Hinzufügen", "Neue Leistung, z. B. Wasser").
- Drop all explanatory paragraphs that describe the page (`overview.intro`, `deadlines.read_only`, `deadlines.saved_state`, `dialog.draft_hint`, `billing.balance.note` → info button).

### 11. Header: one ⋮ for the integration-page actions, no category badge — *detail for the specification*

**Problem.** The header carries the category badge (it repeats the name when the name is "Strom") and the long link "Umbenennen, Zähler und Löschen auf der Integrationsseite".

**Proposal.** Show "← Strom" as the title. A ⋮ menu holds "Umbenennen …", "Zähler ändern …" and "Leistung löschen …", each a link to the integration page with "(Integrationsseite)" in the item text. This matches HA's device and entity pages, where secondary actions sit in the overflow.

### 12. Expected balance on the service page: one line, details on demand — *detail for the specification*

**Problem.** CFG-20 still lists 8 facts in the billing block: balance, range, period, advances, threshold, drift, projection, note.

**Proposal.**

- Show one line: "Abrechnung 2026/27: ≈ 35 € Erstattung erwartet". With a warning: "⚠ ≈ 180 € Nachzahlung erwartet – [Abschlag ändern]".
- Expanding it shows the range and the basis in one sentence: "zwischen 120 € Nachzahlung und 60 € Erstattung; hochgerechnet aus dem Vorjahr".
- Threshold and "warning off" belong in the options, not on every page.
- The bill list (periods, check state) moves to "Verlauf", except an open period without a bill whose check is due. That one is already a deadline row.

### 13. Phone: the tasks within thumb reach — *detail for the specification*

**Proposal.**

- On narrow screens, the task buttons of point 1 become one sticky bottom bar "Erfassen ▾" (or a horizontally scrolling chip row under the "Aktuell" card).
- The task forms are full-screen (as CFG-25) with the numeric keypad (`inputmode="decimal"`) for amounts and the date fields prefilled. With the prefills, a price-change letter can be entered on the phone in under a minute.
- Keep tables out of the phone view entirely: the comparison tables of the bill may become 2-column definition lists below 600 px.

### 14. Accessibility basics that the redesign must not lose — *detail for the specification*

**Proposal.**

- After a direct save (F-90), focus returns to the triggering button, and "Gespeichert …" is announced (`aria-live`). It is no longer tied to the draft bar.
- "Jetzt" deadlines and warnings are marked by icon **and** text, not colour alone.
- The Costs tab marks projected values only by italics ("Kursive Werte sind … erwartet"). Use a visible "≈" or "(erwartet)" instead.
- The row of the overview list is one link with an accessible name that includes the cost and the next step.
- The ⋮ menus keep their existing ARIA pattern.

### 15. Options page: group the remaining settings — *detail for the specification*

After F-94 the options still hold 7 lead times, the bill-check interval and 3 advance-warning settings: 11 numbers on one HA options form. Group them into two sections with sensible defaults visible: "Erinnerungen (Tage vorher)" and "Abschlagswarnung". Move the rarely touched `bill_check_days_other` and the warning release level under "Erweitert", if the HA flow supports sections (it does via `data_entry_flow.section`). No feature change.

## Advise against

- **A generic "Hinzufügen" menu of record types** (F-92 as written). It keeps the data model as the user's mental model. Use the task forms of point 1.
- **The preview-before-save as the norm** (F-90 as written). Show the effect in the form (point 2).
- **"Average cost per month" without a definition and a basis** (F-91). Define it (point 4).
- **"Most recently changed service" as the tax-period source** (F-93). Use the same category (point 5).
- **Contract terms and the deadline list as separate blocks** (F-92 points 1 and 2). They repeat dates (point 3).

## Proposed removals (only with the owner's consent)

- The timeline component, replaced by a plain history list (point 8).
- The reminder-date, state and contract columns of the deadline list (point 3; follows from UX-12 and UX-10).
- The 8-fact balance block, reduced to one line plus details (point 12). This is not a feature removal; the data stays.

The owner explicitly keeps bills, the advance check, and the Costs tab with the previous year and CSV. Nothing above touches them beyond their layout.
