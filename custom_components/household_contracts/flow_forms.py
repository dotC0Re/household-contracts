"""Helpers of the service flows (CFG-02 to CFG-05): schemas, amounts, errors.

The flows edit the domain model (`model.py`) and validate the whole service
with `check_service` (DAT-12). This module turns form input into model values
and back, maps validation problems to form fields, and composes the texts of
the confirmation step: deadlines added, changed and removed, and net and
gross amounts.
"""

from __future__ import annotations

from collections.abc import Iterable, Mapping
from dataclasses import dataclass
from datetime import date
from decimal import ROUND_HALF_EVEN, Context, Decimal, localcontext
from fractions import Fraction
from typing import Any

import probatio
from homeassistant.core import HomeAssistant
from homeassistant.helpers.selector import (
    BooleanSelector,
    DateSelector,
    NumberSelector,
    NumberSelectorConfig,
    NumberSelectorMode,
    SelectOptionDict,
    SelectSelector,
    SelectSelectorConfig,
    SelectSelectorMode,
    TextSelector,
)
from homeassistant.helpers.translation import async_get_translations

from .calculator import gross
from .const import DOMAIN
from .deadlines import Deadline
from .domain_const import (
    DEADLINE_KINDS,
    DECIMALS_MAX,
    DURATION_UNITS,
    ERR_INVALID_VALUE,
    ERR_TOO_MANY_DECIMALS,
    LEAD_DAYS_MAX,
    UNIT_MONTHS,
)
from .model import Duration, Problem, decimal_places, within_bound

# Stored net amounts converted from a gross entry (CFG-04, D-21).
NET_QUANTUM = Decimal("1E-10")
# Amounts are shown with at most PAR-10 decimal places.
DISPLAY_QUANTUM = Decimal(1).scaleb(-DECIMALS_MAX)
_CONTEXT = Context(prec=60, rounding=ROUND_HALF_EVEN)

BASE = "base"
NONE_TEXT = "–"

# Form fields holding the number of a duration, and their unit fields.
DURATION_FIELDS = ("notice_period", "renewal_notice", "special_window")
LEAD_FIELDS = tuple(f"lead_{kind}" for kind in DEADLINE_KINDS)


# --- Selectors ------------------------------------------------------------------------


def text() -> TextSelector:
    """A single-line text field."""
    return TextSelector()


def day() -> DateSelector:
    """A calendar date field."""
    return DateSelector()


def amount() -> NumberSelector:
    """An amount: box mode, any step (CFG-04)."""
    return NumberSelector(NumberSelectorConfig(mode=NumberSelectorMode.BOX, step="any"))


def whole(minimum: int = 0, maximum: int = 1200, unit: str | None = None):
    """A whole number field, coerced to `int`."""
    config = NumberSelectorConfig(
        min=minimum, max=maximum, step=1, mode=NumberSelectorMode.BOX
    )
    if unit is not None:
        config["unit_of_measurement"] = unit
    return probatio.All(NumberSelector(config), probatio.Coerce(int))


def lead_days() -> Any:
    """A lead-days override (DLN-05)."""
    return whole(0, LEAD_DAYS_MAX, "d")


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


def unit_choice() -> SelectSelector:
    """Unit of a duration."""
    return choice(DURATION_UNITS, "duration_unit")


def boolean() -> BooleanSelector:
    """A switch."""
    return BooleanSelector()


# --- Values ---------------------------------------------------------------------------


class EntryError(ValueError):
    """An entered value cannot be used; `field` and `code` go to the form."""

    def __init__(self, field: str, code: str) -> None:
        """Keep field and code."""
        self.field = field
        self.code = code
        super().__init__(f"{field}: {code}")


def entered_decimal(value: Any, field: str) -> Decimal:
    """A number from a number selector as `Decimal(repr(value))` (CFG-04).

    At most PAR-10 decimal places and an absolute value below 10⁹ (PAR-26)
    are accepted; raises `EntryError` otherwise.
    """
    if isinstance(value, bool) or not isinstance(value, int | float | str):
        raise EntryError(field, ERR_INVALID_VALUE)
    try:
        result = Decimal(repr(value)) if isinstance(value, float) else Decimal(value)
    except ArithmeticError:
        raise EntryError(field, ERR_INVALID_VALUE) from None
    if not within_bound(result):
        raise EntryError(field, ERR_INVALID_VALUE)
    if decimal_places(result) > DECIMALS_MAX:
        raise EntryError(field, ERR_TOO_MANY_DECIMALS)
    # Without trailing zeros and a negative zero: 7.0 is stored as 7.
    return result.normalize() + 0


def gross_to_net(entered: Decimal, rate: Decimal) -> Decimal:
    """Net of a gross entry, rounded half-even to 10 places (CFG-04, D-21)."""
    with localcontext(_CONTEXT):
        net = entered / (1 + rate / 100)
        return net.quantize(NET_QUANTUM).normalize() + 0


def show(value: Fraction | Decimal | int) -> str:
    """An amount at display precision (PAR-10 places, trailing zeros removed)."""
    with localcontext(_CONTEXT):
        if isinstance(value, Fraction):
            number = Decimal(value.numerator) / Decimal(value.denominator)
        else:
            number = Decimal(value)
        rounded = number.quantize(DISPLAY_QUANTUM).normalize() + 0
    return format(rounded, "f")


def show_decimal(value: Decimal) -> str:
    """A stored decimal without trailing zeros."""
    return format(value.normalize() + 0, "f")


def gross_of(net: Decimal, taxed: bool, rate: Decimal | None) -> Fraction | None:
    """Gross of a net amount with the rate on a day; None without a rate."""
    if not taxed:
        return Fraction(net)
    if rate is None:
        return None
    return gross(net, rate)


def opt_text(values: Mapping[str, Any], field: str) -> str | None:
    """Text of an optional field, stripped; empty means none."""
    value = values.get(field)
    if value is None:
        return None
    value = str(value).strip()
    return value or None


def opt_date(values: Mapping[str, Any], field: str) -> date | None:
    """Date of an optional field."""
    value = values.get(field)
    if value in (None, ""):
        return None
    if isinstance(value, date):
        return value
    try:
        return date.fromisoformat(str(value))
    except ValueError:
        raise EntryError(field, ERR_INVALID_VALUE) from None


def req_date(values: Mapping[str, Any], field: str) -> date:
    """Date of a required field."""
    value = opt_date(values, field)
    if value is None:
        raise EntryError(field, "required")
    return value


def opt_int(values: Mapping[str, Any], field: str) -> int | None:
    """Whole number of an optional field."""
    value = values.get(field)
    if value is None or value == "":
        return None
    return int(value)


def duration_from(values: Mapping[str, Any], field: str) -> Duration | None:
    """A duration from its number field and unit field."""
    number = opt_int(values, field)
    if number is None:
        return None
    return Duration(number, values.get(f"{field}_unit") or UNIT_MONTHS)


def duration_values(field: str, value: Duration | None) -> dict[str, Any]:
    """Form values of a duration."""
    if value is None:
        return {}
    return {field: value.number, f"{field}_unit": value.unit}


def iso(value: date | None) -> str | None:
    """A date as the date selector shows it."""
    return None if value is None else value.isoformat()


def drop_none(values: Mapping[str, Any]) -> dict[str, Any]:
    """Suggested values without empty ones."""
    return {key: value for key, value in values.items() if value is not None}


# --- Problems to form errors ----------------------------------------------------------


def form_field(rest: str) -> str | None:
    """The form field of a problem path below the edited item, or None.

    `rest` is the path after the item's own path, for example `valid_from`,
    `notice_period.number` or `lead_days.cancel_by`. Problems of nested
    items (with an index) are not fields of the item's form.
    """
    if "[" in rest:
        return None
    head, _, tail = rest.partition(".")
    if head in DURATION_FIELDS:
        return f"{head}_unit" if tail == "unit" else head
    if head == "lead_days":
        return f"lead_{tail}"
    if tail:
        return None
    if head == "net":
        return "amount"
    return head


def form_errors(
    problems: Iterable[Problem],
    prefix: str | None,
    fields: Iterable[str],
    *,
    only_fields: bool = False,
) -> dict[str, str]:
    """Translated form errors of the problems (DAT-12, CFG-05).

    A problem of the edited item (path below `prefix`) whose field is on the
    form is shown at that field; every other problem is shown as the form's
    general error, unless `only_fields` drops it (the rest of the service is
    checked again when the change is confirmed).
    """
    wanted = set(fields)
    errors: dict[str, str] = {}
    for problem in problems:
        field = None
        if prefix is not None:
            if problem.path.startswith(f"{prefix}."):
                field = form_field(problem.path.removeprefix(f"{prefix}."))
        elif "." not in problem.path and "[" not in problem.path:
            field = problem.path
        if field is not None and field in wanted:
            errors.setdefault(field, problem.code)
        elif not only_fields:
            errors.setdefault(BASE, problem.code)
    return errors


# --- Labels in the system language ----------------------------------------------------


class Labels:
    """Option labels of the integration's selectors in the system language.

    Labels composed in code (item lists, the confirmation step) use the
    system language, like the deadline titles (DLN-02); flows do not know
    the language of the user's browser.
    """

    def __init__(self, strings: Mapping[str, str]) -> None:
        """Keep the flat translation mapping."""
        self._strings = strings

    @classmethod
    async def async_load(cls, hass: HomeAssistant) -> Labels:
        """Load the selector labels of the system language."""
        strings = await async_get_translations(
            hass, hass.config.language, "selector", {DOMAIN}
        )
        return cls(strings)

    def get(self, selector: str, option: str) -> str:
        """The label of an option; the option itself if it has none."""
        key = f"component.{DOMAIN}.selector.{selector}.options.{option}"
        return self._strings.get(key, option)


# --- Deadline preview (CFG-03) --------------------------------------------------------


@dataclass(frozen=True, slots=True)
class DeadlineChanges:
    """Deadlines a change adds, changes and removes, as text lines."""

    added: list[str]
    changed: list[str]
    removed: list[str]


def _line(labels: Labels, deadline: Deadline) -> str:
    kind = labels.get("deadline_kind", deadline.kind)
    reminder = labels.get("flow_label", "reminder")
    return (
        f"{deadline.date.isoformat()} {kind} ({deadline.contract_key}), "
        f"{reminder} {deadline.remind_on.isoformat()}"
    )


def deadline_changes(
    labels: Labels, before: Iterable[Deadline], after: Iterable[Deadline]
) -> DeadlineChanges:
    """Compare the listed deadlines before and after a change."""
    old = {deadline.key: deadline for deadline in before}
    new = {deadline.key: deadline for deadline in after}
    added = [_line(labels, d) for key, d in new.items() if key not in old]
    removed = [_line(labels, d) for key, d in old.items() if key not in new]
    changed = []
    for key, deadline in new.items():
        previous = old.get(key)
        if previous is None:
            continue
        if (previous.date, previous.remind_on, previous.effective) != (
            deadline.date,
            deadline.remind_on,
            deadline.effective,
        ):
            changed.append(f"{_line(labels, deadline)} ({previous.date.isoformat()})")
    return DeadlineChanges(added, changed, removed)


def bullet_list(lines: Iterable[str]) -> str:
    """Markdown list, or a dash when empty."""
    items = [f"- {line}" for line in lines]
    return "\n".join(items) if items else NONE_TEXT


def component_line(
    labels: Labels, service_rate: Decimal | None, component: Any, unit: str
) -> str:
    """ "Base fee: net 10, gross 11.9 per month" in the system language."""
    kind = labels.get("component_kind", component.kind)
    if component.label:
        kind = f"{kind} ({component.label})"
    if component.basis == "per_unit":
        basis = unit
    else:
        basis = labels.get("basis", component.basis)
    value = gross_of(component.net, component.taxed, service_rate)
    gross_text = NONE_TEXT if value is None else show(value)
    return (
        f"{kind}: {labels.get('flow_label', 'net')} {show_decimal(component.net)}, "
        f"{labels.get('flow_label', 'gross')} {gross_text} {basis}"
    )
