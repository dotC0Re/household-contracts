# Household Contracts – Release 0.10.0 specification: usability

| | |
|---|---|
| **Version** | 0.1 (document version) |
| **Date** | 2026-12-19 |
| **Status** | Binding for release 0.10.0. This document extends `docs/specification.md` version 0.14. That specification's conventions, identifiers and rules apply unless this document says otherwise.<br>The scope follows the owner's request of 2026-12-19 and the owner's decisions F-87 to F-102 of the same day (chapter 11). The input documents are the usability review of 0.9.1 ([review](reviews/usability-review-0.9.1.md)) and the independent design review ([design review](reviews/ux-design-review-0.10.0.md)).<br>Once release 0.10.0 is built, this document is merged into `docs/specification.md` and removed. |
| **Target platform** | Home Assistant Core 2026.12.x, minimum 2026.12.0; frontend 20261125.5 (unchanged) |

**Contents:** 1 Scope · 2 Removals · 3 Overview · 4 Service page · 5 Task forms · 6 Saving · 7 Forms, texts and flows · 8 Data, store and interfaces · 9 Parameters · 10 Tests · 11 Decisions · 12 Change history

---

## 1 Scope

The integration is overloaded. It shows past deadlines, internal keys and source references. Its overview leaves most of the page empty, and data entry follows the data model rather than the owner's tasks. Release 0.10.0 removes, hides and reorders until each service answers three questions at a glance:

- What does it cost per month?
- What do I have to do, and by when?
- Is anything wrong?

The few tasks of the year (a price-change letter, an annual bill, a new advance, a new contract) each take one form.

**In release 0.10.0**

- **Removals:**
  - the offer comparison [F-87, F-88];
  - the source references [F-88];
  - the contract editor of the subentry flow [F-89];
  - lead times per contract [F-94];
  - the timeline [F-100].
- **Overview:** a compact list with a defined monthly cost, one "Next" cell and a total row [F-91, F-98].
- **Service page:** ordered by tasks, with one "Current" block, open deadlines only, "History" and "Advanced" collapsed [F-92, F-97].
- **Task forms:** "Price change", "Bill", "Change advance" and "New contract", each saving everything it needs at once [F-95].
- **Saving:** direct saving, with the deadline effect shown inside the form [F-90, F-96].
- **Prices:** shown and typed as on suppliers' letters [F-101].
- **Tax rates:** a new service gets them at creation [F-93, F-99, F-102].
- **Smaller points:** a slimmer contract form, "du" and task words, grouped options, phone and accessibility details (design review, points 6 and 9 to 15).

**Not in release 0.10.0**

- New calculations beyond the monthly cost (CAL-27); no "done" button for deadlines (F-97). Completing deadlines stays with the task system.
- **Gas conversion values in the bill form** [D-169]: they stay under "Advanced".
- **Changes to the deadline interface** (IFC-01 to IFC-13, interface version 1) [D-164]. The exceptions are the attribute `source_ref`, which is no longer present, and the contract override of DLN-05.
- **Changes to the Costs tab** beyond texts and the marking of projected values (CFG-38).
- **The price entities and the Energy dashboard statistics** (ENE-01 to ENE-10): they stay in €/kWh.

## 2 Removals

**REM-01 Offer comparison (removed) [F-87, F-88]:**

- *Removed:*
  - the panel's offer page, its button and its texts (`config_panel.offer`);
  - the command `household_contracts/compare_offer` (IFC-20);
  - DAT-17, CAL-21, DLN-10, CFG-17, CFG-18, CFG-19, PAR-17 to PAR-19, the offer part of SEC-10, and the offer's date question (CFG-10, D-145);
  - their tests, T-IFC-20 among them.
- *Kept:* the consumption profile of CAL-19 and the pricing of the current contract, "continued", of CAL-20. They become the cost projection of CAL-27 [D-159], with their offer-specific parts removed: typed consumption, horizon and offer side. Their tests are rewritten against CAL-27.

**REM-02 Source references (removed) [F-88]:**

- *Removed field:* `source_ref`, from all items: DAT-04, DAT-05, DAT-06, DAT-08, DAT-10, DAT-14, DAT-15 and DAT-18.
- *Removed with it:*
  - the field in every form and flow step;
  - the term line on the service page;
  - the attribute of the Contract entity (IFC-01);
  - the field of the deadline record (DLN-02);
  - SEC-02 and PAR-08;
  - the `source_ref` sentence of CFG-05 and CFG-28.
- *Store:* STO-09 removes stored values.
- *Import:* an import, a validation or a save that carries `source_ref` is accepted, and the key is dropped. It is not kept as an unknown key (IFC-06, D-165).

**REM-03 Contract editor of the subentry flow (removed) [F-89]:**

- *Kept in the reconfigure menu of a service (CFG-03):* "Rename" and "Meter" (CFG-06). Deleting a service stays Home Assistant's own subentry deletion.
- *Removed steps:* tax periods, conversion periods, contracts, the contract's second step (`contract_more`), price periods with their components, notices, bonuses, advances and their confirmation step.
- *Removed with them:*
  - the generic collection editor in `flows/` (ARC-11, D-118, D-119);
  - CFG-04 as a flow rule;
  - CFG-07's flow parts;
  - the contract-step part of CFG-23;
  - the texts in `config_subentries.service.step` and their tests.
- *Moved to the panel:* the amount rules of CFG-04 now hold for the panel only (CFG-11, IFC-16).
- *Fallback:* if the panel cannot load, the data can still be read through `export_history`. It can be written through `import_history` (IFC-06); the README says so.

**REM-04 Lead times per contract (removed) [F-94]:**

- *Removed:* DAT-06 `lead_days`, the "Reminders" group of the contract form, and the contract override of DLN-05.
- *New rule:* `remind_on` = `date` − the hub option of the kind (PAR-01 to PAR-04, PAR-11, PAR-13, PAR-23).
- *Store:* STO-09 removes stored overrides. On REF, no contract has any.
- *Import:* an import carrying `lead_days` is accepted, and the key is dropped (D-165).

**REM-05 Timeline (removed) [F-100]:**

- *Removed:*
  - the timeline of CFG-10 with its marks, legend and mark list;
  - the timeline parts of CFG-30 and CFG-33, and D-149's timeline part;
  - `features/service/timeline.ts`, `timeline-view.ts`, their tests and texts.
- *Replaced by:* "History" (CFG-36).

## 3 Overview

**CFG-09 Overview (replaced in 0.10.0) [F-91, F-98]:**

- **Layout:** one card holding a list, centred, at most PAR-29 wide, styled like Home Assistant's settings lists.
  - Each service is one row. The whole row is one link with a chevron, 56 to 72 px high.
  - The row's accessible name contains the service, the monthly cost and the next step.
- **Row content:**

  | Column | Content |
  |---|---|
  | Service | The service name. |
  | Contract | The supplier and tariff of today's contract, on a secondary line. |
  | Cost | "≈ <amount>/Monat" (CAL-27), with "nur Grundkosten" when the basis is `fixed_only` for a category with unit prices. |
  | Next | Exactly one entry, the first that applies (D-172). |

- **The "Next" entry,** in this order:
  1. the stored data cannot be read;
  2. no contract today ("Kein Vertrag – erfassen");
  3. gaps or another repair issue;
  4. an advance warning ("Nachzahlung ≈ … erwartet");
  5. the earliest open deadline with its date and short kind name (CFG-40);
  6. otherwise "–".

  Items 1 to 4 are marked by an icon and a word, not by colour alone.
- **Total row:** "Gesamt ≈ <sum>/Monat" closes the list. It shows only with two or more services that have a cost.
  - Income (feed-in) is subtracted and its row shows its amount as "Einnahme" [D-160].
  - A service without a cost is not counted, and the total says "ohne <n> Leistungen".
- **Categories:** the services are sorted by category, then name. A category heading is shown only when the category holds two or more services.
- **Removed from the overview:**
  - the intro text, the meter badge and the "open deadlines" badge;
  - the price per unit, the fixed price per year, the guarantee and the next possible end;
  - the balance and its range.

  The service page shows them (CFG-10).
- **Adding a service:** a small button "Hinzufügen" in the page header links to the integration page [F-40].
- **Phone:** below PAR-27 each service is a card of three lines: name and cost, contract, "Next". The total is the last card.
- **Costs tab:** the tabs "Verträge" and "Kosten" stay.

**CAL-27 Monthly cost (0.10.0) [F-98]:**

- **Formula:** for a service on day t, the cost per month = the projected cost of the 365 days from t to t + 364, divided by 12.
- **The cost of a day** is the sum of:
  - the fixed costs of that day (CAL-03, CAL-07);
  - the projected consumption × the gross unit price of that day.
- **Days and prices:** the days are priced as the current contract "continued" of CAL-20 [D-159]:
  - each day uses its stored active period;
  - a day after the last period, in a gap or after the contract's known last day uses the last active period before it, unchanged.

  Gross means with the tax rate of the day (CAL-02); gas in m³ uses the factor of the day (CAL-05).
- **Consumption:** the consumption of each day comes from the profile of CAL-19: the counterpart day of the latest year before t, else the average of the 365 days up to yesterday, provided at least 30 days have data.
- **Bonuses** are not counted.
- **Basis (`basis`):** the weakest source used, as in CAL-13:
  - `previous_year` or `average`;
  - `fixed_only` without a meter, for a category without unit prices, or for one without a profile;
  - `unavailable` without a contract today.

  `consumption_per_year` is the projected consumption of the 365 days in the service unit, or null.
- **Incomplete:** a day whose price cannot be computed counts in `days_without_price` and costs nothing, and the result is marked `incomplete`.
- **Feed-in:** for `electricity_feed_in` the amount is income: positive and labelled as income (D-160).
- **Arithmetic:** exact (CAL-01); a float at output, rounded to whole units of the currency only for display.

**IFC-14 amended (0.10.0):**

- Each service gains `monthly_cost`: null without a contract today, else `{amount, basis, consumption_per_year, unit, incomplete, income}` (CAL-27).
- It is computed in the recomputation (ARC-02) and cached until the next one or the next day, so the overview stays one read.
- The other fields stay. The command is not part of interface version 1 (IFC-05).

## 4 Service page

**CFG-10 Service page (replaced in 0.10.0) [F-92, F-97]:**

- **Header:** "← <service name>" and one ⋮ menu (design review, point 11).
  - The menu holds "Umbenennen", "Zähler" and "Leistung löschen". Each links to the integration page and says so: "(Integrationsseite)".
  - The category badge and the long link go.
- **Order of the page:**
  1. "Current" (CFG-35), with the task buttons (CFG-37);
  2. the expected balance (CFG-20 amended);
  3. "History" (CFG-36), collapsed;
  4. "Advanced" (CFG-36), collapsed.

  Sections without content are not shown.
- **A service without a contract** shows one centred empty state: "Noch kein Vertrag" and the button "Vertrag erfassen" (CFG-37, "New contract" without predecessor). Below it, the service's tax rate from the creation step (F-102) is shown, with "ändern" opening "Advanced".
- **Gross only:** amounts on the page are gross. Net amounts appear only in the forms (D-170).
- **Kept:** from 0.8.0, a change of service resets the page's state (review U-20).

**CFG-35 "Current" block (0.10.0) [F-97]:** one card for the contract in force today. Each fact appears once on the page.

- **Line 1:** supplier and tariff (bold), then "seit <start>", then "unbefristet" or "bis <end>".
- **Line 2, the price:**
  - the unit price as on the letter (CFG-34), for categories with unit prices;
  - "Grundkosten <amount>/Monat": the fixed components of today's period, summed, per month, gross;
  - "Abschlag <amount>/<interval>" when an advance is in force;
  - "≈ <monthly cost>/Monat" (CAL-27).

  A disclosure "Preis im Detail" lists the components of today's period with their bases. A negative component, such as the grid-fee reduction, appears only there.
- **Line 3, how the contract runs**, in one sentence built from the renewal rules (DAT-06):
  - "Kündbar mit <notice period> Frist, frühestens zum <next possible end>";
  - "Endet am <end>" when an end is set;
  - "Verlängert sich um <n> Monate" for `fixed`.

  The guarantee is not on this line. While it lies ahead it is a dated entry under "Next" (`price_guarantee_end`).
- **"Next" ("Als Nächstes"):**
  - The open deadlines of the service are listed, only those in state `open` (IFC-15). Completed and skipped ones are not shown anywhere on the page [owner, UX-12].
  - **Now:** deadlines whose `remind_on` is reached or that are overdue. They come first, marked with an icon and the word "jetzt" or "überfällig".
  - **Later:** the rest, in a muted style.
  - Each row shows the date, the short kind name (CFG-40), the relative time ("in 102 Tagen", "seit 3 Tagen") and one task button that settles it by entering data (CFG-37):

    | Kind | Task button |
    |---|---|
    | `price_guarantee_end` | "Preisänderung" |
    | `special_cancel_by` | "Neuer Vertrag" |
    | `cancel_by`, `term_end` | "Neuer Vertrag"; in the row's ⋮ also "Gekündigt …" |
    | `bill_check` | "Rechnung erfassen" |
    | `advance_check` | "Abschlag ändern" |
    | `bonus_check` | "Bonus erhalten" |

  - The columns reminder, state and contract key go.
  - The two explanatory sentences of the deadline section go; one info button keeps the sentence that deadlines are completed in the task system.
- **"Alle Einträge dieses Vertrags":** a disclosure at the end of the block. It holds the contract's price periods, notices, bonuses, advances and bills as compact lists (CFG-30 entries without the contract key), each with ⋮ "Bearbeiten" and "Löschen" (D-167). Ended price periods and advances are marked "beendet" there.
- **The block's ⋮:** "Vertrag bearbeiten", "Preis korrigieren" (the form of today's price period), "Bonus erfassen" and "Vertrag löschen".

**CFG-36 "History" and "Advanced" (0.10.0) [F-92, F-100]:**

- **"Verlauf" (History):** a disclosure with a summary, for example "2 frühere Verträge".
  - It lists the contracts that ended before today, newest first, one row each: period, supplier and tariff, outcome ("gewechselt", "gekündigt", "behalten" or nothing), and on a second line the counts of price periods and bills.
  - Opening a row expands it in place with the same entry lists as CFG-35 and the contract's ⋮ ("Vertrag bearbeiten", "Vertrag löschen") [D-167].
  - The bills of past billing periods are listed there per contract, with "Vergleichen" (CFG-21).
  - A future contract (start after today) is listed above the current block as "Ab <start>: <supplier>", with the same expansion.
- **"Erweitert" (Advanced):** a disclosure holding the tax periods and, for gas in m³, the conversion periods, each a list with ⋮ and "Hinzufügen". Its summary names the current rate, for example "Steuersatz 19 %".

**CFG-20 amended (0.10.0):**

- **One line:** the expected balance is "Abrechnung <period>: ≈ <amount> (<direction>) erwartet". With a warning it reads "⚠ ≈ <amount> Nachzahlung erwartet" with the button "Abschlag ändern".
- **On expansion:** one sentence with the range and the basis, for example "zwischen 120 € Nachzahlung und 60 € Erstattung; hochgerechnet aus dem Vorjahr". Below it, the advances of the period and the consumption drift.
- **Removed:**
  - the fixed note, which moves into an info button;
  - the threshold line; the threshold stays an option;
  - "Advance warning switched off".
- **Unchanged:** the overview no longer shows the balance (CFG-09), and the one format of D-153 holds.

## 5 Task forms

**CFG-37 Task forms (0.10.0) [F-95]:**

- **Buttons:** the "Current" block shows four task buttons:
  - "Preisänderung";
  - "Rechnung";
  - "Abschlag ändern";
  - "Neuer Vertrag".

  Without a billing setup, "Rechnung" and "Abschlag ändern" are still shown. "Abschlag ändern" then adds the first advance.
- **Shared rules:**
  - Each task form is a dialog of CFG-25. It builds one candidate of the whole service from the stored data and its own entries, and saves it with one IFC-17 call (CFG-12).
  - Its fields are prefilled from the contract in force today and the calendar.
  - Rarely needed fields are under "Mehr" (CFG-27).
  - Amounts are typed as on the letter (CFG-34); numeric fields use the decimal keypad (`inputmode="decimal"`).
- **"Preisänderung" (price change):**
  - *Visible fields:*
    - "Brief vom" (`received`), default today;
    - "Neue Preise ab" (`effective`), empty;
    - one row per component of today's period: the new amount, labelled with the component, its unit and "bisher <old amount>", prefilled with the old amount;
    - the kind as a segmented toggle "Erhöhung | Senkung | Nur Bedingungen" (D-161).
  - *Kind preselection* (D-161):
    - "Erhöhung" when at least one amount rises and none falls;
    - "Senkung" when at least one falls and none rises;
    - otherwise none, and the owner must choose.
  - *"Mehr":*
    - special cancellation (yes, no or the default of DAT-10);
    - adding or removing a component;
    - entering net instead of gross.
  - *Saving* writes three things together:
    - a new price period with `valid_from` = `effective` and the components;
    - a notice with `received`, `effective`, `kind`, `special_cancellation` and `period_id` = the new period;
    - an end to the previous open period: its `valid_to` stays open, because DAT-08 ends it the day before the next one.

    A change effective before today is allowed. Its past deadlines are skipped (DLN-04).
- **"Rechnung" (bill):**
  - It is the bill form of CFG-21, opened for the latest billing period without a bill, else empty.
  - "Neuer Abschlag" and "ab" (`new_advance`, `new_advance_from`) are visible, no longer under "More details".
  - With both set, a checkbox "Als Abschlag übernehmen" is shown, checked by default. Saving then also writes the advance entry of CFG-22.
  - Without the checkbox, CFG-22's rules are unchanged; "Take new advance" stays in the bill's ⋮.
  - Gas conversion values are not part of the form (D-169).
- **"Abschlag ändern" (change advance):**
  - *Fields:* "Betrag" and "ab".
  - *Default for "ab":* the next due day after today, with the due day of the entry in force today; else today.
  - *Kept from the entry in force:* `interval_months` and `in_arrears`; both can be changed under "Mehr". Without an entry in force, the interval defaults to monthly.
  - *Saving* adds one advance entry (DAT-15).
- **"Neuer Vertrag" (new contract):**
  - *Visible fields:*
    - "Bisheriger Vertrag endet am": prefilled with `end`, else the next possible end (IFC-01); shown only with a contract today;
    - "Anbieter": empty, with a link "gleicher Anbieter", which copies supplier and tariff;
    - "Tarif";
    - "Beginn": the day after the predecessor's end, following it while the owner has not changed it;
    - "Erstlaufzeit" (CFG-11);
    - "Kündigungsfrist": copied from the predecessor, else 1 month;
    - "Preisgarantie bis";
    - the components, with kinds and bases from the predecessor and empty amounts;
    - "Abschlag" with amount, first instalment (= "Beginn") and interval from the predecessor.
  - *"Mehr":* renewal, `renewal_notice` or `renewal_months`, guarantee type, special-cancellation preset and billing (CFG-11).
  - *Saving* writes four things together:
    - the predecessor's `end`;
    - its `outcome` = `switched`, unless an outcome is set (D-168);
    - the new contract with one price period from its start;
    - its advance, when an amount is typed.
  - *Without a contract today* ("Vertrag erfassen"), the predecessor field is missing, and the components come from the category's defaults (D-171).
  - *Replaces* the "Follow-up" action of CFG-11. The follow-up's date question goes.
- **"Gekündigt …" (cancelled):**
  - A date question "Vertrag endet am", prefilled with the next possible end.
  - It sets `end` and `outcome` = `cancelled`. `cancel_by` then gives way to `term_end` (DLN-01).
- **"Bonus erhalten" (bonus received):** a date question "Erhalten am", default today. It sets the bonus's `received`, which removes its check (DLN-07).
- **Rare items,** through ⋮ (CFG-35, CFG-36):
  - correcting a price period;
  - a bonus;
  - editing a notice;
  - tax and conversion periods.

  They keep the item form of CFG-11 and save directly (CFG-12).

## 6 Saving

**CFG-12 Saving (replaced in 0.10.0) [F-90, F-96]:**

- **No draft:** there is no draft of the service any more. Each form, whether task form, item form, bill form or date question, saves its own change, and nothing else is pending on the page.
- **While typing:**
  - At most once per PAR-15, the form validates its candidate through IFC-16.
  - Findings appear at their fields. A finding in another part of the service, such as a gap the change creates, appears as a line at the top of the form.
  - The deadline effect appears as lines above the footer:
    - "→ neue Frist: <kind> bis <date>";
    - "→ verschoben: <kind> auf <date> (bisher <date>)";
    - "→ entfällt: <kind> <date>".

    For a price change it adds "≈ <+/−amount>/Jahr" when the record carries `annual_cost_change` (DLN-08).
- **"Speichern" (save):**
  - It calls IFC-17 with the revision the page holds, and there is no preview dialog.
  - *Saved:* the dialog closes, the page reads the service again, and a message "Gespeichert" names the deadline effect. It is announced (`aria-live`) and the focus returns to the button that opened the form (design review, point 14).
  - *Not saved:* the form stays open with the findings.
- **Stale** (`stale`, or IFC-18 reports another revision while a form is open) [D-162]:
  - The page reads the service again.
  - The form applies its entries to the new data and validates again.
  - It says "Inzwischen geändert – bitte prüfen und erneut speichern". Its input is kept.
- **Deleting** asks first (CFG-25, danger tone) and then saves at once.
- **Removed:**
  - the draft bar (CFG-31);
  - the page-wide Discard;
  - the save preview;
  - the findings list at the top of the page.

  These are replaced by the rules above.
- **Leave guard:** it holds only while a changed form is open (CFG-32).
- **Kept from 0.8.0:**
  - sequence numbers, so only the latest answer is applied;
  - the retry of a failed subscription.

  The draft controller becomes a service controller, which loads, subscribes and saves one change.

## 7 Forms, texts and flows

**CFG-11 amended (0.10.0):**

- **Contract form, visible fields:**
  - "Anbieter" and "Tarif";
  - "Beginn";
  - "Erstlaufzeit", one control for the initial term: a segmented toggle "Monate | bis Datum" with one input, which writes `minimum_term` or `first_term_end`;
  - "Kündigungsfrist";
  - "Preisgarantie bis".
- **"Mehr":**
  - "Ende";
  - renewal with `renewal_notice` (prefilled with 1 month instead of the help text) or `renewal_months`;
  - guarantee type, with default "eingeschränkt" for energy categories, else unset;
  - the special-cancellation preset with the summary "Standard (<category>)";
  - billing, with the summary "jährlich, ab Vertragsbeginn" by default;
  - "Ergebnis" (`outcome`), shown only when an end is set (D-168).
- **Removed fields:** the source reference (REM-02) and the reminders (REM-04).
- **Price components:** they are typed as on the letter (CFG-34). The gross/net toggle moves under "Mehr" (D-170).

**CFG-34 Prices as on the letter (0.10.0) [F-101]:**

- **Unit prices per kWh** (electricity, feed-in, gas, heat) are shown and typed in ct/kWh.
  - Shown with 2 to 4 decimal places, as stored.
  - Typed with at most PAR-10 − 2 = 4 decimal places.
  - Stored in the currency, ÷ 100, exactly (CAL-01). For example, "35,69" is stored as 0.3569.
- **Unit prices per m³** (water) stay in €/m³ [D-166].
- **Fixed components** are typed with their basis (per day, month or year), in the currency, as on the letter. They are shown summed as "Grundkosten <amount>/Monat" (CFG-35); each is listed with its own basis under "Preis im Detail".
- **Unchanged:** the store, the export, IFC-15 and IFC-16 keep euros, and so do the price entity and the statistics. The conversion lives in the panel's parsers and formatters.

**CFG-40 Texts (0.10.0):**

- **Address:** German texts address the user as "du" throughout. Every text that says "Sie" today is rewritten.
- **Task words instead of model words.** Examples: "Preisänderung", "Brief vom", "Neue Preise ab", "Abschlag", "Rechnung", "Erstlaufzeit", "Als Nächstes", "Verlauf", "Erweitert".
- **Short kind names** in the panel:

  | Kind | Short name |
  |---|---|
  | `cancel_by` | "Kündigung bis" |
  | `special_cancel_by` | "Sonderkündigung bis" |
  | `price_guarantee_end` | "Preisgarantie endet" |
  | `term_end` | "Vertrag endet" |
  | `bonus_check` | "Bonus fällig" |
  | `bill_check` | "Rechnung fällig" |
  | `advance_check` | "Abschlag prüfen" |

  The kind labels of the deadline titles (DLN-02, `selector.deadline_kind`) are not changed, so titles and events stay as they are.
- **No explanatory paragraphs** that describe the page: `overview.intro`, `deadlines.read_only`, `deadlines.saved_state`, `dialog.draft_hint` and the balance note. Where a sentence is needed, it moves behind an info button.
- **Wording "Leistung":** labels avoid "Leistung" where it could read as power (kW). Buttons say "Hinzufügen" or name the task.
- **Key sets:** English and German keep equal key sets. Removed features take their keys with them (CFG-13).

**CFG-38 Costs tab amended (0.10.0):** projected values are marked with a visible "≈" and the word "erwartet" in their label, not by italics alone (design review, point 14). Nothing else changes.

**CFG-39 Phone (0.10.0):**

- Below PAR-27 the task buttons of the "Current" block become one sticky button "Erfassen" at the bottom of the page, which opens a menu of the four tasks.
- Task forms are full screen (CFG-25).
- The comparison tables of the bill become two-column lists of label and value (CFG-21).
- No table remains in the phone view.

**CFG-02 and CFG-03 amended (0.10.0) [F-89, F-102]:**

- **Creating a service:** name, category and, for gas, `gas_unit`, then a last step "Steuersatz".
  - *Tax periods,* in this order [F-102]:
    1. copied from a service of the same category;
    2. else copied from a service in the same tax group: electricity, internet and mobile form one group, gas and heat another;
    3. else one period from 2000-01-01 with the category's pre-fill of DAT-03 (country DE; elsewhere 0 % and editable).

    Water, insurance, feed-in and other copy only from their own category.
  - *The step shows* the rate today and where it came from, for example "19 %, übernommen von „Strom“", with a field to change today's rate.
  - *Its description says* that contracts are entered in the panel, with a link to `/household-contracts`.
- **Reconfigure menu:** "Rename" and "Meter" only (REM-03).

**CFG-23 amended (0.10.0):**

- The hub options are grouped in sections (`data_entry_flow.section`):
  - **"Erinnerungen (Tage vorher)":** PAR-01 to PAR-04, PAR-11, PAR-13 and PAR-23;
  - **"Abschlagswarnung":** the switch, PAR-20 and PAR-21;
  - **"Erweitert"**, collapsed: PAR-14.
- Values and defaults are unchanged.
- The contract override of `advance_check` goes (REM-04).

## 8 Data, store and interfaces

**STO-09 Store version 1.6 (0.10.0):**

- *Migration:* the migration from 1.5 deletes `source_ref` from every item and `lead_days` from every contract.
- *Minor or major:* both keys were optional and unset means the same as absent, so this is a minor change (STO-02).
  - Release 0.9.1 reads a 1.6 file and treats both as unset.
  - The migration is idempotent: a file saved as 1.5 by an older release that set them again loses them again.
- *Backup:* before the installation on REF, both services are exported (QAS-05).

**IFC-06 amended (0.10.0):**

- *Export:* `export_history` carries neither `source_ref` nor `lead_days`.
- *Import:* `import_history`, IFC-16 and IFC-17 accept both keys, at any level, and drop them. They are not kept as unknown keys [D-165]. An export of 0.9.1 therefore imports without findings.
- *Format version:* `format_version` stays 1.

**IFC-01, DLN-02 and DLN-05 amended (0.10.0):**

- The Contract entity loses the attribute `source_ref`, and the deadline record loses `source_ref`.
- `remind_on` uses the hub option only (REM-04).
- Interface version 1 stays [D-164]:
  - `source_ref` was optional and absent whenever unset, so every consumer already handles its absence;
  - the owner's task system does not read it;
  - entity attributes are not part of the interface (IFC-05).
- The README's interface section says so.

**IFC-15 unchanged:** it still returns deadlines of every state, because the bill list in "History" shows the check state of past periods (CFG-21). The panel shows only `open` ones outside that list [D-163].

**IFC-20 removed** (REM-01). **IFC-14 amended** (chapter 3).

**ARC-11 and ARC-13 amended:**

- `flows/` keeps only the hub flow, the options and the service flow of CFG-02 and CFG-03; the collection editor goes.
- In the panel:
  - `draft/` becomes the service controller of CFG-12;
  - `features/offer/` goes;
  - `features/service/` gains the "Current" block, "History", "Advanced" and `tasks/`, one module per task form.

**SEC-03 unchanged.** SEC-02 and the offer part of SEC-10 are removed (REM-01, REM-02).

## 9 Parameters

| ID | Name | Value | Used in |
|---|---|---|---|
| PAR-29 | `list_max_width` (0.10.0) | 1040 px | CFG-09 |

Removed: PAR-08 (`source_ref_max`, REM-02) and PAR-17 to PAR-19 (offer, REM-01).

## 10 Tests

| ID | Requirement | Place | Test | Expected |
|---|---|---|---|---|
| T-STO-06 | STO-09, IFC-06 | P, CI | Migrate a 1.5 file with `source_ref` on every item and `lead_days` on two contracts; migrate the result again; import an export of 0.9.1 | Both keys gone; the second migration changes nothing; the import has no findings and stores neither key; deadlines and their `remind_on` as with the hub options |
| T-CAL-22 | CAL-27 | P, CI | Monthly cost with a meter profile from the previous year, with the average fallback, without a meter, for internet, for feed-in, with a contract ending in three months and a stored future price period | Amounts exact against hand-computed values; `basis` as specified; the ending contract continued; the future period used from its day; feed-in as income |
| T-IFC-21 | IFC-14, CAL-27 | P, CI | Overview command with two services, one without a contract | `monthly_cost` present, or null without a contract; one read per call (cached) |
| T-CFG-18 | CFG-09 | P, CI | Overview element with three services: one with a warning, one without a contract, and one feed-in; narrow and wide | One row each; "Next" precedence as in CFG-09; total row with the income subtracted; no category heading for single services; cards below PAR-27 |
| T-CFG-19 | CFG-10, CFG-35, CFG-36 | P, CI | Service page with completed, skipped and open deadlines, an ended contract and a future contract | Only open deadlines outside the bill list; "now" and "later" split; each kind with its task button; no contract key or source on the page; "History" and "Advanced" collapsed; no timeline |
| T-CFG-20 | CFG-37 | P, CI | Each task form with prefills; save a price change with two components; a bill with "Als Abschlag übernehmen"; a new contract after an open-ended predecessor; no contract today | One IFC-17 call each, whose data holds exactly the expected new items and links (period and notice linked; advance entry per CFG-22; predecessor `end` and `outcome`); kind preselection as in D-161 |
| T-CFG-21 | CFG-12 | P, CI | Form with a change that adds, moves and removes deadlines; save answered `saved` false, `stale` and success | Effect lines shown before saving; findings kept in the open form; on `stale` the form keeps its input on the new data; on success the message is announced and focus returns; no draft bar |
| T-CFG-22 | CFG-34 | P, CI | Type "35,69" ct/kWh, "12,40" €/Monat and a water price; open and save unchanged | Stored 0.3569, the fixed amount on its basis, water unchanged in €/m³; an unchanged form saves nothing |
| T-CFG-23 | CFG-02, CFG-03, F-102 | P, CI | Create services of each tax group with and without a source service | Tax periods copied by the order of CFG-02; the step shows rate and source; the reconfigure menu offers rename and meter only |
| T-CFG-24 | CFG-40, CFG-13 | P, CI | Key sets and texts | Equal key sets; no German text with "Sie" as address; no key of a removed feature left; every key used exists |
| T-CFG-25 | All of 0.10.0 | REF | The panel on REF at 375 × 812 and at desktop width, light and dark, German and English. Open each task form and cancel it; enter and save one harmless change and undo it by a second save | Every task reachable in two taps; no internal key or source shown; only open deadlines; total and costs plausible against the Costs tab; nothing left changed |
| T-QAS-06 | Chapter 1 "not in 0.10.0" | P, CI | All remaining tests of 16.1 to 16.9 | Pass. The deadline records and events of the fixtures are unchanged except the missing `source_ref`; the price entities and statistics are unchanged |

The removed features take their tests with them; the test report of the build names them.

## 11 Decisions

### Owner decisions

All were decided by the owner on 2026-12-19. Each was presented on its own with a recommendation, and every recommendation was accepted. The reasons and consequences of F-87 to F-101 are in [the usability review](reviews/usability-review-0.9.1.md), sections 5 and 6.

| ID | Question | Decision |
|---|---|---|
| F-87 | Features to drop | The offer comparison only; bills, the advance check and the Costs tab stay |
| F-88 | How | Removed completely, `source_ref` by a store migration |
| F-89 | Editor of the subentry flow | Contracts are edited only in the panel |
| F-90 | Save | One step |
| F-91 | Overview | A compact list, one row per service |
| F-92 | Service page | Ordered by tasks, "History" and "Advanced" collapsed, gross only |
| F-93 | Tax periods | Per service, prefilled |
| F-94 | Lead times | In the options only |
| F-95 | Entry | Task forms instead of an "Add" menu |
| F-96 | Deadline effect | Inside the form, no preview dialog, no undo |
| F-97 | Page top | One "Current" block, deadlines with their task button, no "done" button |
| F-98 | Overview details | One "Next" cell, a total row, the monthly cost of CAL-27 |
| F-99 | Source of copied tax periods | By category, not the most recently changed service |
| F-100 | Timeline | Replaced by the "History" list |
| F-101 | Price units | ct/kWh and €/month as on letters |
| F-102 | Tax copy, refined | Only between categories with the same statutory rate (the groups of CFG-02), else the category pre-fill, done when the service is created; the creation step shows the rate and links to the panel |

### Developer decisions

| ID | Decision | Reason | Consequence |
|---|---|---|---|
| D-159 | The monthly cost reuses the consumption profile of CAL-19 and the "continued" pricing of CAL-20 | Both exist, are tested, and answer exactly "what will the next 12 months cost at the prices known today" | Those parts stay as cost-projection code when the offer goes |
| D-160 | Feed-in income is subtracted in the total, and its row shows "Einnahme" | The total answers what the household pays per month | Matches "Haushalt nach Einnahmen" of the Costs tab |
| D-161 | The kind of a price change is a visible toggle, preselected from the direction of the amounts | The kind decides the special-cancellation right, which must not be hidden; preselection keeps it to zero clicks in the usual case | Mixed or unchanged amounts need a choice |
| D-162 | On `stale`, a form keeps its input, applies it to the new data and asks to save again | Rejecting and losing the input is the costliest outcome; merging silently could hide a conflict | One extra click in a rare case |
| D-163 | IFC-15 keeps returning every deadline state | The bill list of past periods shows their check state | The panel filters; the command is unchanged |
| D-164 | Interface version 1 stays although `source_ref` goes | It was optional and absent when unset; no consumer may rely on it; the owner's task system ignores it | No change for consumers |
| D-165 | `source_ref` and `lead_days` in imports and drafts are dropped, not kept as unknown keys | Keeping them would let removed data come back through an old export | The exception to "unknown keys are kept" is named in IFC-06 |
| D-166 | Only kWh prices are shown in ct; water stays in €/m³ | Water tariffs are stated in €/m³ | Two display rules |
| D-167 | Earlier contracts expand in place, using the entry lists of the "Current" block | One list component for every contract; no extra page | The ⋮ actions are the same everywhere |
| D-168 | "New contract" sets the predecessor's outcome to `switched`, and "Cancelled" sets `cancelled`, unless an outcome is set; the outcome field shows only for ended contracts | The outcome follows from the task; an open contract has none | The outcome drops out of the usual contract form |
| D-169 | Gas conversion values stay under "Advanced", not in the bill form | A bill states several calorific values over its period; mapping them to conversion periods is a feature of its own | No change to conversion periods |
| D-170 | Amounts are typed gross by default; net entry is under "More" | Letters state gross prices for households | The gross/net toggle leaves the visible form |
| D-171 | The first contract of a service gets default components per category: <br>• energy: a unit price and a base fee per month; <br>• water: the same; <br>• feed-in: a unit price; <br>• internet, mobile and other: a fee per month; <br>• insurance: a premium per year | The owner types amounts, not structures | Components can still be added or removed under "More" |
| D-172 | The "Next" cell of the overview shows exactly one entry, problems before deadlines | One answer per row; a problem matters more than a date | Further problems show on the service page |

## 12 Change history

| Version | Date | Change |
|---|---|---|
| 0.1 | 2026-12-19 | First version, from the usability review of 0.9.1, the design review and owner decisions F-87 to F-102 |
