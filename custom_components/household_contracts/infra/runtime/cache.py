"""Caches of the runtime: computed values kept between recomputations.

Each cache is keyed by what its value depends on, so a stale entry is never
returned; what is not a key (late meter rows within a day) is accepted as
stale until the next day, as the spec allows.

Spec: ARC-03 amended, D-65.
"""

from __future__ import annotations

from datetime import date
from typing import TYPE_CHECKING, Final

if TYPE_CHECKING:
    from ...core.overview import YearBase

# PAR-16: the years whose bases the cache holds.
COSTS_CACHE_YEARS: Final = 10


class DayCache[K, V]:
    """One value per service, valid while its key stays the same.

    The key holds what the value was read for, such as the meter and the
    day; another key reads again.

    Spec: B-05.
    """

    def __init__(self) -> None:
        """Start empty."""
        self._entries: dict[str, tuple[K, V]] = {}

    def get(self, service_id: str, key: K) -> tuple[bool, V | None]:
        """Whether a value for `key` is held, and the value."""
        found = self._entries.get(service_id)
        if found is None or found[0] != key:
            return False, None
        return True, found[1]

    def put(self, service_id: str, key: K, value: V) -> None:
        """Hold `value` for `key`, replacing what the service had."""
        self._entries[service_id] = (key, value)


class YearCache:
    """Bases of past years per service and store revision.

    Holds at most `years` years; the least recently used year goes first.
    `generation` changes with every drop, so a computation that overlapped a
    drop does not store what it read before it.

    Spec: IFC-19, D-65.
    """

    def __init__(self, years: int = COSTS_CACHE_YEARS) -> None:
        """Start empty."""
        self._years = years
        self._entries: dict[int, dict[str, tuple[str, YearBase]]] = {}
        self.generation = 0

    def __len__(self) -> int:
        """The number of years held."""
        return len(self._entries)

    def get(self, year: int, service_id: str, revision: str) -> YearBase | None:
        """The base of a service's year at this revision, or None."""
        entries = self._entries.get(year)
        found = None if entries is None else entries.get(service_id)
        if found is None or found[0] != revision:
            return None
        self._entries[year] = self._entries.pop(year)
        return found[1]

    def put(self, year: int, service_id: str, revision: str, base: YearBase) -> None:
        """Store a base; drop the least recently used years beyond the limit."""
        entries = self._entries.pop(year, {})
        entries[service_id] = (revision, base)
        self._entries[year] = entries
        while len(self._entries) > self._years:
            del self._entries[next(iter(self._entries))]

    def drop(self, service_id: str | None = None, since: date | None = None) -> None:
        """Forget the years from `since` on (all without), of one or all services."""
        self.generation += 1
        for year in list(self._entries):
            if since is not None and year < since.year:
                continue
            if service_id is None:
                del self._entries[year]
            else:
                self._entries[year].pop(service_id, None)
                if not self._entries[year]:
                    del self._entries[year]
