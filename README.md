# Household Contracts

A custom integration for Home Assistant that keeps the household's supply
and service contracts (electricity, gas, water, internet, mobile and more)
with a dated price history, works out costs from your meters, and reports
the deadlines that matter: the end of a price guarantee, the last day to
cancel and the window for a special cancellation after a price change.

**Status:** planning. There is no code and no release yet; the
specification 0.2 is done and the repository setup comes next. Do not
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

## License

MIT, see [LICENSE](LICENSE).
