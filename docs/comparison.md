# Comparison with similar projects

Date: 2026-12-14. Feature lists come from public READMEs, changelogs,
forum posts and reviews, so they are indicative only. The result was
presented to the owner, who chose four candidates for after release 0.5.0
(F-50, specification chapter 17.1; roadmap "Later releases").

## Projects

| Project | Type | Focus | Notable features we lack |
|---|---|---|---|
| [Tariffy](https://github.com/weskona/tariffy) | HA integration (HACS) with panel | Contract management | Advance-payment warning, multi-year forecast base, final-bill carry-over, "cost this month" sensor, category charts, restorable deletion, dashboard card, leasing/loan categories, HT/NT and spot prices |
| [Utility Tariffs](https://github.com/macuistin/ha-utility-tariffs) | HA integration (HACS default) | Pricing against published tariffs | Re-pricing bills under all plans, history fill from replaced sensors, meter-reset detection, bill summary, time-of-use tariffs |
| [Energietracker](https://github.com/Bingerminger/energietracker) | Standalone app fed by HA | Energy billing companion | Degree-day normalisation, offer comparison with break-even, balance range, advance-payment flag, manual meter readings and exchanges, CO2 factors |
| [Billy](https://github.com/robin994/billy) | HA integration | Bills | Paid status, splitting between people, provider comparison, CSV/Excel export |
| [Subscription Helper](https://github.com/mariobrosch/subscription-helper) | HA integration | Contract-end alerts | None beyond ours |
| [Finance Tracker](https://github.com/himanshutak08/financeTracker) | HA integration | Household expenses | Yearly plan, payments, spreadsheet import |
| [Dynamic Energy Cost](https://github.com/martinarva/dynamic_energy_cost), [Energy Meter](https://github.com/zeronounours/HA-custom-component-energy-meter) | HA integrations | Meter costs | Costs per device, periodically resetting cost sensors |
| [Wallos](https://github.com/ellite/Wallos) | Self-hosted | Subscriptions | Calendar view, categories, statistics, several currencies, members, API |
| [Omnipacto](https://omnipacto.de/en/) | Self-hosted, licensed | Household contracts | Status lights, iCal subscription, other dated items, documents |
| [ContractManager (Jameica)](https://github.com/janrieke/contractmanager) | Desktop | Contracts | iCal export, cancellation letters |
| [Firefly III subscriptions](https://docs.firefly-iii.org/explanation/financial-concepts/subscriptions/) | Self-hosted finance | Recurring payments | Expected amount range, bank matching |
| Volders, Aboalarm, Finanzguru, Verivox app, Contrax | Commercial apps (Germany) | Contract reminders and cancellation | Cancellation service, bank detection, provider offers, labels and archive |

## Candidates chosen by the owner (F-50)

1. **Offer comparison:** price an offer the user types in (prices, bonus, term) with the real consumption of the last 12 months; yearly difference, break-even month and the last day to cancel the current contract. No tariff catalogue.
2. **Advance-payment warning:** a problem entity or deadline when the expected balance passes a threshold either way, plus a range for the expected balance.
3. **Recording the bill:** key figures of a bill entered at the bill check and compared with meter, prices and advance payments; no payment ledger.
4. **Deadline calendar:** a read-only Home Assistant calendar entity with all deadlines. This revises the former exclusion of a deadlines calendar (specification 1.3).

## Considered and not chosen

- Diagnostics without real data: already in place (SEC-03).
- Manual meter readings with meter exchange, degree-day normalisation, a longer projection base, final-bill carry-over, cost-to-date sensors (conflicts with F-48), category charts, restorable deletion, CO2 factors: in scope but not chosen now.
- Rejected as out of scope: tariff catalogues, time-of-use and spot prices, notifications, payment ledgers and bill splitting, bank data, documents and AI extraction, cancellation letters and switching services, several currencies, members and households, devices and PV self-sufficiency (Energy dashboard), warranties and inspections.
