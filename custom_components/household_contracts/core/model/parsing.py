"""Reading stored and imported mappings field by field.

Every reader names the path of the field it reads, so that a malformed value
becomes a `DataError` at the exact place (`contracts[0].start`). The import
uses the same readers as the store.

Spec: DAT-12, STO-02.
"""

from __future__ import annotations

from collections.abc import Mapping
from datetime import date
from decimal import Decimal, InvalidOperation
from typing import Any, Final

from ..errors import (
    ERR_INVALID_VALUE,
    ERR_REQUIRED,
    DataError,
)


def join_path(path: str, name: str) -> str:
    """The path of field `name` below `path`, as findings name it."""
    return f"{path}.{name}" if path else name


def read_mapping(value: Any, path: str) -> Mapping[str, Any]:
    """`value` as a mapping; `DataError` at `path` otherwise."""
    if not isinstance(value, Mapping):
        raise DataError(ERR_INVALID_VALUE, path)
    return value


def read_list(data: Mapping[str, Any], name: str, path: str) -> list[Any]:
    """A list field; a missing one is empty, another type a `DataError`."""
    value = data.get(name)
    if value is None:
        return []
    if not isinstance(value, list):
        raise DataError(ERR_INVALID_VALUE, join_path(path, name))
    return value


def read_str(
    data: Mapping[str, Any], name: str, path: str, *, required: bool = False
) -> str | None:
    """A text field or None; `DataError` for another type or if required."""
    value = data.get(name)
    if value is None:
        if required:
            raise DataError(ERR_REQUIRED, join_path(path, name))
        return None
    if not isinstance(value, str):
        raise DataError(ERR_INVALID_VALUE, join_path(path, name))
    return value


def require_str(data: Mapping[str, Any], name: str, path: str) -> str:
    """A text field that must be present."""
    value = read_str(data, name, path, required=True)
    assert value is not None
    return value


def read_date(
    data: Mapping[str, Any], name: str, path: str, *, required: bool = False
) -> date | None:
    """An ISO date field or None; `DataError` if malformed or required."""
    value = data.get(name)
    if value is None:
        if required:
            raise DataError(ERR_REQUIRED, join_path(path, name))
        return None
    if isinstance(value, date):
        return value
    if not isinstance(value, str):
        raise DataError(ERR_INVALID_VALUE, join_path(path, name))
    try:
        return date.fromisoformat(value)
    except ValueError:
        raise DataError(ERR_INVALID_VALUE, join_path(path, name)) from None


def require_date(data: Mapping[str, Any], name: str, path: str) -> date:
    """An ISO date field that must be present."""
    value = read_date(data, name, path, required=True)
    assert value is not None
    return value


def read_decimal(data: Mapping[str, Any], name: str, path: str) -> Decimal:
    """A required finite amount, stored as a string (or a whole number).

    Its bound is checked by validation, not here, so that a stored
    value beyond it can still be read and shown.

    Spec: PAR-26.
    """
    value = data.get(name)
    if value is None:
        raise DataError(ERR_REQUIRED, join_path(path, name))
    if isinstance(value, bool) or not isinstance(value, str | int | Decimal):
        raise DataError(ERR_INVALID_VALUE, join_path(path, name))
    try:
        result = Decimal(value)
    except InvalidOperation:
        raise DataError(ERR_INVALID_VALUE, join_path(path, name)) from None
    if not result.is_finite():
        raise DataError(ERR_INVALID_VALUE, join_path(path, name))
    return result


def read_int(data: Mapping[str, Any], name: str, path: str) -> int | None:
    """A whole number field or None; a bool is not a number here."""
    value = data.get(name)
    if value is None:
        return None
    if isinstance(value, bool) or not isinstance(value, int):
        raise DataError(ERR_INVALID_VALUE, join_path(path, name))
    return value


def read_bool(data: Mapping[str, Any], name: str, path: str) -> bool | None:
    """A boolean field or None."""
    value = data.get(name)
    if value is None:
        return None
    if not isinstance(value, bool):
        raise DataError(ERR_INVALID_VALUE, join_path(path, name))
    return value


# Keys of earlier releases that are dropped, not kept as unknown keys: the
# source references (REM-02) and the lead days per contract (REM-04) [D-165].
REMOVED_KEYS: Final = frozenset({"source_ref", "lead_days"})


def extra_keys(data: Mapping[str, Any], known: tuple[str, ...]) -> dict[str, Any]:
    """The keys this release does not know, kept for writing back; the
    removed keys are dropped.

    Spec: STO-02, IFC-06, D-165.
    """
    return {
        key: value
        for key, value in data.items()
        if key not in known and key not in REMOVED_KEYS
    }


def iso(value: date | None) -> str | None:
    """A date as stored: ISO text, or None."""
    return None if value is None else value.isoformat()


def decimal_text(value: Decimal) -> str:
    """An amount as stored: plain decimal text without exponent."""
    return format(value, "f")
