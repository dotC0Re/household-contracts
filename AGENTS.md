# Rules for this repository

* Public repository `dotC0Re/household-contracts`: Home Assistant custom
  integration `household_contracts` ("Household Contracts"), to be
  installable through the Marketplace (HACS).
* Purpose: household supply and service contracts (electricity, gas, water,
  internet, mobile, insurance and similar) with a dated price history (base
  fee and unit price), costs from the household's meters, and deadlines
  (end of price guarantee, last day to cancel, special cancellation after a
  price change) exposed so that a task system can turn them into tasks.
* `docs/specification.md` becomes authoritative once it exists;
  `docs/roadmap.md` holds the phases, the next step and deviations with
  their reason. Build only the scope of the current phase.
* Language: code, identifiers, commit messages, README, specification and all
  other docs in English; UI in English with German localization
  (`translations/`).
* No real data in the repository, its issues, fixtures, logs or docs: no
  customer, contract, meter or market location numbers, no supplier
  invoices, prices or consumption of the owner's household, no addresses,
  tokens or details of the owner's home. Test data is synthetic.
* Installation, update and restart on the owner's production Home Assistant
  only with the owner's explicit approval for each occasion.
* Files UTF-8 without BOM, LF; Python with four spaces, YAML/JSON with two.
* No Python dependencies besides Home Assistant unless the specification
  justifies one.
* Commit and push after every finished step without asking. Keep commits
  small, message style `feat: …`, `fix: …`, `docs: …`. Keep the version in
  `manifest.json` and the release tag (SemVer) equal.
* No force-push, no `git reset --hard`, no `git clean`.
* Present open decisions one at a time, each with a recommendation; record
  every decision with its date, reason and consequence.
