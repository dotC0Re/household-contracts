"""Reading an offer from the panel.

The offer is read into a `Contract` with one price period from its start and
its bonuses, inside a stand-in service with the real service's master data,
tax periods and conversion periods. That contract is validated with the
checks of DAT-12 (`check_service`), its gross entries are converted as the
flows do, and it is returned in the export format for the follow-up contract
of CFG-18. Nothing here is stored or cached.

Spec: DAT-17, CFG-04, D-52, D-78, F-52.
"""

from __future__ import annotations

from collections.abc import Iterable
from dataclasses import dataclass, field
from datetime import date
from decimal import Decimal
from fractions import Fraction
from typing import Any, Final

from ..constants import (
    RENEWAL_INDEFINITE,
    UNIT_MONTHS,
)
from ..dates import ONE_DAY, add_months
from ..errors import (
    ERR_NO_TAX_PERIOD,
    ERR_NOT_POSITIVE,
    ERR_OFFER_BONUSES,
    ERR_OFFER_MONTHS,
    ERR_OFFER_START,
    ERR_REQUIRED,
    ERR_TERM_REQUIRED,
    EntryError,
    Problem,
)
from ..model.entities import (
    Bonus,
    Component,
    Contract,
    Duration,
    PricePeriod,
    Service,
)
from ..model.parsing import (
    read_bool,
    read_date,
    read_int,
    read_list,
    read_mapping,
    read_str,
)
from ..model.validation import check_service
from ..money import entered_decimal, gross_of, gross_to_net, show
from ..pricing import (
    tax_rate_on,
)

# PAR-17: months over which the cumulative saving is followed, at least T.
OFFER_HORIZON_MONTHS: Final = 36
# PAR-18: the most months of a minimum term, a guarantee, a bonus and of the
# start ahead of today.
OFFER_MONTHS_MAX: Final = 60
# PAR-19: the most bonuses of one offer.
OFFER_BONUSES_MAX: Final = 10


# Values of `basis.source` (CAL-19): the CAL-13 values and a typed consumption.
BASIS_TYPED: Final = "typed"


OFFER = "offer"
_CONTRACT_ID = "offer"
_PERIOD_ID = "offer-period"


# --- Reading the offer (DAT-17) -------------------------------------------------------


@dataclass(slots=True)
class OfferEntry:
    """The typed fields of an offer, read but not yet checked.

    Raw components and bonuses are kept: their amounts are converted once
    the start, and with it the tax rate, is known.
    """

    supplier: str | None
    tariff: str | None
    start: date | None
    components: list[Any]
    minimum_term: int
    notice_period: Duration | None
    renewal: str
    renewal_notice: Duration | None
    renewal_months: int | None
    guarantee_type: str | None
    guarantee_months: int
    bonuses: list[Any]


def read_offer(value: Any) -> OfferEntry:
    """Read the offer mapping; raise `DataError` for a malformed field.

    As in `import_history`, a wrong type or an unparsable date stops reading,
    and only that finding is reported.

    Spec: IFC-16.
    """
    data = read_mapping(value, OFFER)
    return OfferEntry(
        supplier=read_str(data, "supplier", OFFER),
        tariff=read_str(data, "tariff", OFFER),
        start=read_date(data, "start", OFFER),
        components=read_list(data, "components", OFFER),
        minimum_term=read_int(data, "minimum_term", OFFER) or 0,
        notice_period=Duration.from_value(
            data.get("notice_period"), f"{OFFER}.notice_period"
        ),
        renewal=read_str(data, "renewal", OFFER) or RENEWAL_INDEFINITE,
        renewal_notice=Duration.from_value(
            data.get("renewal_notice"), f"{OFFER}.renewal_notice"
        ),
        renewal_months=read_int(data, "renewal_months", OFFER),
        guarantee_type=read_str(data, "guarantee_type", OFFER),
        guarantee_months=read_int(data, "guarantee_months", OFFER) or 0,
        bonuses=read_list(data, "bonuses", OFFER),
    )


def read_consumption(value: Any) -> tuple[Fraction | None, list[Problem]]:
    """The typed annual consumption Q of CAL-19 (> 0), or None if not given."""
    if value is None:
        return None, []
    try:
        number = entered_decimal(value, "consumption")
    except EntryError as err:
        return None, [Problem(err.code, "consumption")]
    if number <= 0:
        return None, [Problem(ERR_NOT_POSITIVE, "consumption")]
    return Fraction(number), []


@dataclass(slots=True)
class Offer:
    """A checked offer as a contract, with the components as typed.

    `typed` holds per component the `gross` shown and whether it was entered
    gross (`includes_tax`), for the follow-up contract of CFG-18.
    """

    contract: Contract
    typed: list[tuple[str | None, bool]] = field(default_factory=list)

    @property
    def start(self) -> date:
        """The offer start S."""
        return self.contract.start

    @property
    def period(self) -> PricePeriod:
        """The one price period of the offer."""
        return self.contract.price_periods[0]


def _months_in_range(value: int, path: str, problems: list[Problem]) -> None:
    if not 0 <= value <= OFFER_MONTHS_MAX:
        problems.append(Problem(ERR_OFFER_MONTHS, path))


def _component(
    raw: Any, index: int, rate: Decimal | None
) -> tuple[Component, tuple[str | None, bool], list[Problem]]:
    """One component with its net; a failed amount gets a stand-in net.

    With `includes_tax` true the amount is `gross`, converted with the tax
    rate on the offer start, rounded half-even to 10 places;
    otherwise it is `net`. Amounts take at most PAR-10 decimal places.

    Spec: CFG-04, D-52.
    """
    path = f"{OFFER}.components[{index}]"
    data = read_mapping(raw, path)
    taxed = read_bool(data, "taxed", path)
    includes_tax = read_bool(data, "includes_tax", path) is True
    component = Component(
        kind=read_str(data, "kind", path) or "",
        net=Decimal(0),
        basis=read_str(data, "basis", path) or "",
        taxed=True if taxed is None else taxed,
        label=read_str(data, "label", path),
    )
    name = "gross" if includes_tax else "net"
    problems: list[Problem] = []
    entered = data.get(name)
    value: Decimal | None = None
    if entered is None:
        problems.append(Problem(ERR_REQUIRED, f"{path}.{name}"))
    else:
        try:
            value = entered_decimal(entered, name)
        except EntryError as err:
            problems.append(Problem(err.code, f"{path}.{name}"))
    if value is not None and component.taxed and rate is None:
        # A taxed amount needs a tax period on the start (as gross entry in
        # the flows); the check of the stand-in service is dropped for it.
        problems.append(Problem(ERR_NO_TAX_PERIOD, f"{path}.{name}"))
        value = None
    shown: str | None = None
    if value is not None:
        if not includes_tax:
            component.net = value
            found = gross_of(value, component.taxed, rate)
            shown = None if found is None else show(found)
        else:
            shown = show(value)
            component.net = (
                gross_to_net(value, rate)
                if component.taxed and rate is not None
                else value
            )
    return component, (shown, includes_tax), problems


def _bonus(raw: Any, index: int, start: date) -> tuple[Bonus, list[Problem]]:
    """A bonus expected on start + `after_months` months. Spec: CAL-06."""
    path = f"{OFFER}.bonuses[{index}]"
    data = read_mapping(raw, path)
    after = read_int(data, "after_months", path) or 0
    problems: list[Problem] = []
    _months_in_range(after, f"{path}.after_months", problems)
    amount = Decimal(1)  # a stand-in for a failed amount
    entered = data.get("amount")
    if entered is None:
        problems.append(Problem(ERR_REQUIRED, f"{path}.amount"))
    else:
        try:
            amount = entered_decimal(entered, "amount")
        except EntryError as err:
            problems.append(Problem(err.code, f"{path}.amount"))
    months = after if 0 <= after <= OFFER_MONTHS_MAX else 0
    bonus = Bonus(
        bonus_id=f"offer-bonus-{index}",
        label=read_str(data, "label", path) or "",
        amount=amount,
        expected=add_months(start, months),
    )
    return bonus, problems


def _offer_path(path: str) -> str:
    """The offer field of a finding of the stand-in service."""
    prefix = "contracts[0]."
    if not path.startswith(prefix):
        return OFFER
    rest = path.removeprefix(prefix)
    period = "price_periods[0]."
    if rest.startswith(period + "components"):
        return f"{OFFER}.{rest.removeprefix(period)}"
    if rest.startswith("price_periods"):
        return f"{OFFER}.start"
    if rest.startswith("bonuses[") and rest.endswith(".expected"):
        return f"{OFFER}.{rest.removesuffix('.expected')}.after_months"
    if rest == "guarantee_until":
        return f"{OFFER}.guarantee_months"
    return f"{OFFER}.{rest}"


def build_offer(
    service: Service, entry: OfferEntry, start: date, today: date
) -> tuple[Offer, list[Problem]]:
    """The offer as a contract from `start`, and every finding.

    Raises `DataError` for a malformed component or bonus.

    Spec: DAT-17.
    """
    problems: list[Problem] = []
    if entry.start is not None and not (
        today + ONE_DAY <= entry.start <= add_months(today, OFFER_MONTHS_MAX)
    ):
        problems.append(Problem(ERR_OFFER_START, f"{OFFER}.start"))
    _months_in_range(entry.minimum_term, f"{OFFER}.minimum_term", problems)
    _months_in_range(entry.guarantee_months, f"{OFFER}.guarantee_months", problems)
    if len(entry.bonuses) > OFFER_BONUSES_MAX:
        problems.append(Problem(ERR_OFFER_BONUSES, f"{OFFER}.bonuses"))

    rate = tax_rate_on(service, start)
    components: list[Component] = []
    typed: list[tuple[str | None, bool]] = []
    failed: set[str] = set()
    for index, raw in enumerate(entry.components):
        component, shown, found = _component(raw, index, rate)
        components.append(component)
        typed.append(shown)
        if found:
            failed.add(f"{OFFER}.components[{index}].net")
            problems.extend(found)
    bonuses: list[Bonus] = []
    for index, raw in enumerate(entry.bonuses):
        bonus, found = _bonus(raw, index, start)
        bonuses.append(bonus)
        problems.extend(found)

    term = entry.minimum_term if 0 < entry.minimum_term <= OFFER_MONTHS_MAX else None
    months = entry.guarantee_months
    guarantee_until = (
        add_months(start, months) - ONE_DAY if 0 < months <= OFFER_MONTHS_MAX else None
    )
    contract = Contract(
        contract_id=_CONTRACT_ID,
        contract_key=f"{service.category}_offer",
        supplier=entry.supplier or "",
        tariff=entry.tariff,
        start=start,
        renewal=entry.renewal,
        minimum_term=term,
        notice_period=entry.notice_period or Duration(1, UNIT_MONTHS),
        renewal_notice=entry.renewal_notice,
        renewal_months=entry.renewal_months,
        guarantee_type=entry.guarantee_type,
        guarantee_until=guarantee_until,
        price_periods=[PricePeriod(_PERIOD_ID, start, None, components)],
        bonuses=bonuses,
    )
    stand_in = Service(
        service_id=service.service_id,
        name=service.name,
        category=service.category,
        gas_unit=service.gas_unit,
        tax_periods=service.tax_periods,
        conversion_periods=service.conversion_periods,
        contracts=[contract],
    )
    for problem in check_service(stand_in):
        path = _offer_path(problem.path)
        if problem.code == ERR_NO_TAX_PERIOD or path in failed:
            continue  # reported at the component (see `_component`)
        if problem.code == ERR_TERM_REQUIRED and entry.minimum_term != 0:
            continue  # the term is out of range and reported as such
        problems.append(Problem(problem.code, path))
    return Offer(contract, typed), _unique(problems)


def _unique(problems: Iterable[Problem]) -> list[Problem]:
    seen: set[Problem] = set()
    result = []
    for problem in problems:
        if problem not in seen:
            seen.add(problem)
            result.append(problem)
    return result


def offer_contract(offer: Offer) -> dict[str, Any]:
    """The offer as a contract in the export format, without IDs.

    One price period from the start with the components as typed (`gross`
    with `includes_tax`), and the bonuses with their `expected` dates.

    Spec: CFG-18.
    """
    data = offer.contract.to_dict()
    for key in ("contract_id", "contract_key", "deadline_states"):
        data.pop(key, None)
    for period in data["price_periods"]:
        period.pop("period_id", None)
        for component, (shown, includes_tax) in zip(
            period["components"], offer.typed, strict=True
        ):
            component["gross"] = shown
            component["includes_tax"] = includes_tax
    for bonus in data["bonuses"]:
        bonus.pop("bonus_id", None)
    return data
