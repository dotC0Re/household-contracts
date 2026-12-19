# Usability review of release 0.9.1 and strategy for 0.10.0

Date: 2026-12-19. Basis: the owner's feedback of 2026-12-19 with a screenshot of
the overview at desktop width, the panel's source at `1a3b42a`, the
translation files, and the panel on REF (only aggregated facts are recorded
here). Status: strategy agreed; the owner decided the questions of section 4 on
2026-12-19 (F-87 to F-94, section 5). The release specification of 0.10.0
follows.

## 1. The owner's feedback

- The integration is overloaded. It brings features the owner does not need.
- The interface is poor (screenshot of the overview).
- Deadlines: only the current ones are needed, not the rest.
- Source references are unnecessary because the sources are not stored in
  Home Assistant.
- Contract keys such as `electricity_1` are internal and must not be shown.

## 2. Findings

### Overview

| ID | Finding |
|---|---|
| UX-01 | The cards are at least 280 px wide in a grid that fills the width, and on a 1400 px window each category holds one card. So the cards stay narrow at the left edge with most of the page empty, while the values wrap over four to six lines. |
| UX-02 | Each category heading repeats the name of the only service under it ("Strom" above the card "Strom"). |
| UX-03 | One date appears up to three times: "Preisgarantie bis 31.03.2027", "Nächste Frist 31.03.2027, Ende der Preisgarantie", and the badge "Offene Fristen: 2". |
| UX-04 | "Fester Preis pro Jahr" can be negative. The grid-fee reduction is netted into the fixed components, so the label promises a price and shows a credit. |
| UX-05 | The expected balance takes six lines: the value, then "zwischen … (Nachzahlung) und … (Erstattung)". The range belongs to the details. |
| UX-06 | The "Zähler" badge tells the owner nothing they can act on. The intro sentence repeats what the page shows. |
| UX-07 | The card does not answer the first question: what does this cost me per month? It shows the price per unit, the fixed price per year and a balance instead. |

### Service page

| ID | Finding |
|---|---|
| UX-10 | The internal contract key is shown under the contract's name, in a column of the deadline table and in the timeline. |
| UX-11 | The source reference is a field in eight panel forms (contract, price period, notice, bonus, advance, bill, tax period, conversion period) and in the matching steps of the subentry flow and a line in the contract's terms. On REF it holds file names of documents that live outside Home Assistant. |
| UX-12 | Every deadline is listed, including completed and skipped ones, both in the deadline section and in the timeline's list of marks. On REF, three of the five electricity deadlines are skipped. The section also carries two explanatory sentences. |
| UX-13 | The order of the page follows the data model, not the owner's tasks. The open deadlines are at the very end. Before them come the contract chain, the contract card with five subsections, then tax periods and conversion periods. |
| UX-14 | Empty subsections are shown with "Keine" and their own add button: notices, bonuses, advances, bills, conversion periods. On REF, most of them are empty. |
| UX-15 | The contract's terms are ten label–value pairs. Three short sentences would carry the same: how it runs, by when it can be cancelled, and how long the price is guaranteed. |
| UX-16 | Price components are listed gross and net side by side. The owner pays gross. |
| UX-17 | Saving takes two steps. A form's "In den Entwurf übernehmen" puts the change into a draft, then the draft bar's "Speichern" shows a preview and stores it. For a single change, that is one step too many. |
| UX-18 | Tax periods are kept per service, although the VAT rate is a fact of the country. The owner enters the same rate for every service. |

### Integration as a whole

| ID | Finding |
|---|---|
| UX-20 | There are two complete editors for the same data. The panel is one. The other is the service's subentry flow on the integration page, with about forty steps for contracts, price periods, components, notices, bonuses, advances, tax and conversion periods. Every field and rule is built and tested twice. |
| UX-21 | The options hold eleven settings: seven lead times, one bill-check interval and three settings of the advance warning. Each contract form repeats the seven lead times as "Erinnerungen". |
| UX-22 | The features have grown with each release: costs per year with previous-year comparison and CSV (0.5.0), offer comparison (0.6.0), advance check and recorded bills (0.7.0). Which of them the owner uses is the first open question (section 4). |

## 3. Strategy

The aim of 0.10.0 is to **remove, hide and reorder** what the owner does not need. It is not to add features.

1. **Three questions at a glance.** Each service answers three questions:
   - What does it cost per month?
   - What do I have to do, and by when?
   - Is anything wrong?

   Everything else is one tap further.
2. **Current and future only.** Show only open deadlines, the current contract and the current price period. Earlier contracts, ended price periods and answered deadlines sit behind one "Verlauf" (history) disclosure, or are not shown at all.
3. **No internals.** Contract keys, revision numbers, net amounts and source references do not appear in the interface. Keys stay in the store and in the deadline interface for the task system.
4. **One place per fact.** A date or amount appears once on a page.
5. **Fewer features, one editor.** Remove the features the owner does not use, together with their code, tests and specification. The panel stays the only editor of contracts. The subentry flow keeps only what Home Assistant needs there: name, category, gas unit, meter and deletion.
6. **Use the width.** At desktop width, the overview is a compact list with one row per service. On a phone, each service is a short card of three to four lines.
7. **Edit and save in one step.** A form saves on "Speichern". A preview appears only when the change moves or removes a deadline.

## 4. Open questions for the owner

Each question is decided separately, with a recommendation.

1. Which features are dropped (UX-22)?
2. How are they dropped: out of the code and the store, or only hidden in the panel (UX-11, UX-22)?
3. Should the service's subentry flow lose its editor of contracts (UX-20)?
4. Should saving take one step instead of draft plus save (UX-17)?
5. What does the overview show per service, and how is it laid out (UX-01 to UX-07)?
6. How are the service page and the forms structured (UX-13 to UX-16)?
7. Should there be one VAT rate for all services instead of tax periods per service (UX-18)?
8. Should lead times be set only in the options, with no reminder settings per contract (UX-21)?

The owner has already decided on 2026-12-19, and nothing more needs to be asked about these:

- only open deadlines are shown (UX-12);
- source references are not needed (UX-11);
- contract keys are not shown (UX-10).

## 5. Owner decisions of 2026-12-19

| ID | Decision | Reason | Consequence |
|---|---|---|---|
| F-87 | Of the features offered, only the offer comparison is dropped. Recorded bills, the advance check with the expected balance, and the costs tab with previous-year comparison and CSV stay. | The owner does not use the offer comparison. The other features are wanted. | The offer page, its calculation and its texts are removed in 0.10.0. |
| F-88 | The offer comparison and the source references are removed completely: code, tests, texts and specification. A store migration deletes `source_ref`. An import still accepts older exports with `source_ref` and ignores the field. | Hiding them would keep code nobody uses. The sources do not live in Home Assistant. | A new store format version. A backup export is made before the installation on REF. |
| F-89 | Contracts and everything under them are edited only in the panel. The service's subentry flow keeps creation (name, category, gas unit), renaming, the meter and deletion. | Two complete editors double every field and rule. | About forty flow steps, their texts and tests are removed. If the panel does not load, the data can only be edited after a fix. |
| F-90 | A form saves directly. A preview is shown only when the change creates, moves or removes a deadline. | Draft plus save is one step too many for a single change. | The draft bar and the page-wide discard logic go. Errors appear in the form. A change that touches several items, such as a follow-up contract ending its predecessor, is saved as one change. |
| F-91 | The overview is a compact list with one row per service. On a phone it is a card of three lines. Each entry shows the service, the contract, the average cost per month, the next open deadline and, only when there is one, a problem. Category headings with a single entry, the meter badge and the intro text go. | It answers the three questions of strategy point 1. The details belong on the service page. | The overview command must supply an average monthly cost. The price per unit, the fixed price per year, the balance range and the guarantee move to the service page. |
| F-92 | The service page is ordered by the owner's tasks: <br>1. the current contract in three lines; <br>2. open deadlines; <br>3. the current price, advances and bills, the last two only when present; <br>4. "History", collapsed: earlier contracts with the timeline and ended price periods; <br>5. "Advanced", collapsed: tax periods, and for gas the conversion periods. <br>Empty sections are not shown; new items are added through one "Add" menu. Prices are shown gross only. | It follows strategy points 2 to 4. | Section and list modules are rearranged. Net amounts appear only in the forms. |
| F-93 | Tax periods stay per service, collapsed under "Advanced". A new service gets a copy of the tax periods of the most recently changed service. | A single household rate would be wrong for gas from October 2022 to March 2024 (7 %). | Nobody has to type the rate for a new service. Tax periods stay editable per service. |
| F-94 | Lead times are set only in the options. The "Reminders" group of the contract form goes, and a migration removes the lead times stored per contract. | Seven settings repeated in every contract are overload. On REF, no contract has lead times of its own. | Deadlines use the lead times of the options. No change on REF. |

Already decided by the owner's feedback, without a question: only open deadlines are shown, both in the deadline section and in the timeline (UX-12); contract keys are not shown (UX-10).
