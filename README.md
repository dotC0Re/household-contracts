# Household Contracts

A custom integration for Home Assistant that keeps the household's supply
and service contracts (electricity, gas, water, internet, mobile and more)
with a dated price history and fixed costs, and reports the deadlines that
matter: the end of a price guarantee, the last day to
cancel and the window for a special cancellation after a price change.

**Status:** in development. The repository setup is done; contracts,
prices and deadlines (0.1) come next. There is no release yet. Do not
install anything from this repository.

- Specification: [docs/specification.md](docs/specification.md)
- Roadmap: [docs/roadmap.md](docs/roadmap.md)

## Principles

- Local: all data stays in the Home Assistant configuration directory and is
  protected by the regular Home Assistant backups.
- Works with Home Assistant, not around it: unit prices are exposed as price
  entities for the Energy dashboard, which keeps calculating consumption
  costs itself; the integration adds what Home Assistant lacks, such as the
  base fee, price periods and contract deadlines.
- Open interfaces: deadlines are available as entities, events and actions,
  so any task list or automation can use them.
- Private: no personal data in this repository; test data is synthetic.

## Removal

Removing the "Household" entry deletes all of its stored data
(`.storage/household_contracts`).

## Development

- `scripts/check.ps1` (Windows) or `scripts/check.sh` runs Ruff, the
  private-data check and pytest in a throwaway `python:3.14` container.
- Install the pre-commit hook once per clone:
  `pre-commit install`.
- An optional `.private-denylist` in the repository root lists your own
  identifiers, one per line. It is ignored by git, never leaves your
  machine and is checked only locally; CI checks generic patterns only.

## License

MIT, see [LICENSE](LICENSE).
