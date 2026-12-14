"""Amounts: gross and net, entry, bounds and display.

Stored amounts are `Decimal`s and every computation uses exact `Fraction`s;
rounding happens only here, when a gross entry becomes a stored net
or when an amount is shown. The tax rule of CAL-02 has a single form,
`taxed`, so that a taxed component without a tax rate fails the same way
everywhere.

Spec: CAL-01, CAL-02, CFG-04, D-01.
"""

from __future__ import annotations

from decimal import ROUND_HALF_EVEN, Context, Decimal, localcontext
from fractions import Fraction
from typing import Any

from .constants import AMOUNT_MAX_DIGITS, DECIMALS_MAX
from .errors import (
    ERR_INVALID_VALUE,
    ERR_TOO_MANY_DECIMALS,
    CalculationError,
    EntryError,
)

# Stored net amounts converted from a gross entry (CFG-04, D-21).
NET_QUANTUM = Decimal("1E-10")
# Amounts are shown with at most PAR-10 decimal places.
DISPLAY_QUANTUM = Decimal(1).scaleb(-DECIMALS_MAX)
# Precise enough for every bounded amount (PAR-26) at PAR-10 places.
_CONTEXT = Context(prec=60, rounding=ROUND_HALF_EVEN)


def gross(net: Fraction | Decimal, rate: Decimal) -> Fraction:
    """gross = net × (1 + rate/100). Spec: CAL-02."""
    return Fraction(net) * (1 + Fraction(rate) / 100)


def taxed(net: Fraction, is_taxed: bool, rate: Decimal | None) -> Fraction:
    """The amount a component costs: `net`, or its gross where it is taxed.

    Raises `CalculationError` for a taxed amount on a day without a tax
    period, which validation prevents for stored data.

    Spec: DAT-12.
    """
    if not is_taxed:
        return net
    if rate is None:
        raise CalculationError("taxed component on a day without a tax period")
    return gross(net, rate)


def gross_of(net: Decimal, is_taxed: bool, rate: Decimal | None) -> Fraction | None:
    """Like `taxed` for display: None instead of an error without a rate."""
    if is_taxed and rate is None:
        return None
    return taxed(Fraction(net), is_taxed, rate)


def gross_to_net(entered: Decimal, rate: Decimal) -> Decimal:
    """Net of a gross entry, rounded half-even to 10 places.

    Raises `ArithmeticError` where the result does not fit the context,
    which only an amount beyond PAR-26 can cause.

    Spec: CFG-04, D-21.
    """
    with localcontext(_CONTEXT):
        net = entered / (1 + rate / 100)
        return net.quantize(NET_QUANTUM).normalize() + 0


def within_bound(value: Decimal) -> bool:
    """Whether a finite value is below 10⁹ in absolute value.

    Decided on the exponent, so that a value such as `1E+999999` is never
    expanded into its digits.

    Spec: PAR-26.
    """
    return value.is_finite() and (
        value.is_zero() or value.adjusted() < AMOUNT_MAX_DIGITS
    )


def decimal_places(value: Decimal) -> int:
    """Decimal places of a value, ignoring trailing zeros."""
    exponent = value.normalize().as_tuple().exponent
    return -exponent if isinstance(exponent, int) and exponent < 0 else 0


def entered_decimal(value: Any, field: str) -> Decimal:
    """A number from a number selector as `Decimal(repr(value))`.

    At most PAR-10 decimal places and an absolute value below 10⁹
    are accepted; raises `EntryError` for `field` otherwise.

    Spec: CFG-04, PAR-26.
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
