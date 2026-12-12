# Roadmap

This file tracks where the project stands and what comes next. Once
`docs/specification.md` exists it is authoritative, and this file repeats no
requirements.

## Phases

| Phase | Scope | Status |
|---|---|---|
| Specification | Requirements, data model, interfaces, test strategy, phases | **Next** |
| 0 Repository setup | Tooling, CI (hassfest, HACS action, tests), integration skeleton, private-data check | Planned |
| Later phases | Defined by the specification | Planned |

## Next step: specification

Inputs, decided by the owner on 2026-12-12:

- One integration for all household contracts, not only energy: electricity,
  gas, water, internet, mobile, insurance and similar.
- A dated price history per contract: each period has valid-from and
  valid-to, a base fee with its unit and a unit price; net price and tax rate
  are stored so that a change of the tax rate can be represented. Separate
  cost lines for metering charges, grid-fee reductions, bonuses and feed-in
  remuneration.
- Two ends per contract: the end of the price guarantee (with its type) and
  the end of the minimum term with its notice period. A price change notice
  is an event that opens a special-cancellation window.
- Unit prices are exposed as price entities for the Energy dashboard; the
  integration adds the base fee as its own cost series.
- Interface for task systems: an entity listing all open deadlines (key,
  title, date, kind, contract), an event when a deadline appears, and an
  action to complete a deadline with a decision (keep, switched, cancelled).
  No code dependency on any particular task integration.
- The owner's records stay authoritative elsewhere; the integration keeps
  only what it calculates with, with an optional reference to the source
  document, never a copy.
- Tariffy (`weskona/tariffy`) serves as a reference for ideas only.

Open for the specification: the test strategy (a separate development
instance or in-process tests only), the minimum Home Assistant version, and
the phases up to a first release.
