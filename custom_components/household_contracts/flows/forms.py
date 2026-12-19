"""Helpers of the service flows (CFG-02, CFG-03, CFG-06): selectors, values
and form errors.

The flows validate the master data and the tax periods of a new service
with `check_service`. This module turns form input into model values and
maps validation problems to form fields.

Spec: DAT-12.
"""

from __future__ import annotations

from collections.abc import Iterable, Mapping
from typing import Any

from homeassistant.helpers.selector import (
    BooleanSelector,
    NumberSelector,
    NumberSelectorConfig,
    NumberSelectorMode,
    SelectOptionDict,
    SelectSelector,
    SelectSelectorConfig,
    SelectSelectorMode,
    TextSelector,
)

from ..core.errors import Problem

BASE = "base"
NONE_TEXT = "–"


# --- Selectors ------------------------------------------------------------------------


def text() -> TextSelector:
    """A single-line text field."""
    return TextSelector()


def amount() -> NumberSelector:
    """An amount: box mode, any step. Spec: CFG-04."""
    return NumberSelector(NumberSelectorConfig(mode=NumberSelectorMode.BOX, step="any"))


def choice(options: Iterable[str], translation_key: str) -> SelectSelector:
    """A dropdown of fixed options with translated labels."""
    return SelectSelector(
        SelectSelectorConfig(
            options=list(options),
            translation_key=translation_key,
            mode=SelectSelectorMode.DROPDOWN,
        )
    )


def labelled(options: Iterable[tuple[str, str]]) -> SelectSelector:
    """A dropdown of options with labels composed in code."""
    return SelectSelector(
        SelectSelectorConfig(
            options=[SelectOptionDict(value=v, label=label) for v, label in options],
            mode=SelectSelectorMode.DROPDOWN,
        )
    )


def boolean() -> BooleanSelector:
    """A switch."""
    return BooleanSelector()


# --- Values ---------------------------------------------------------------------------


def opt_text(values: Mapping[str, Any], field: str) -> str | None:
    """Text of an optional field, stripped; empty means none."""
    value = values.get(field)
    if value is None:
        return None
    value = str(value).strip()
    return value or None


# --- Problems to form errors ----------------------------------------------------------


def form_errors(problems: Iterable[Problem], fields: Iterable[str]) -> dict[str, str]:
    """Translated form errors of the problems.

    A problem of the service's own fields (a path without a dot or an
    index) that is on the form is shown at that field; every other problem
    is shown as the form's general error.

    Spec: DAT-12, CFG-05.
    """
    wanted = set(fields)
    errors: dict[str, str] = {}
    for problem in problems:
        field = problem.path
        if "." not in field and "[" not in field and field in wanted:
            errors.setdefault(field, problem.code)
        else:
            errors.setdefault(BASE, problem.code)
    return errors
