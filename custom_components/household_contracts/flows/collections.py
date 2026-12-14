"""One editor for the collections of the service flow.

Tax periods, conversion periods, bonuses and advance payments are edited the
same way: a menu with add, edit and delete, a form choosing an item, and a
form for one item whose change is validated on the whole service
before the confirmation step shows its effect on the deadlines. What differs
is described by a `Collection`; `CollectionEditor` runs the steps. Home
Assistant finds a step by its method name, so the flow keeps one short
`async_step_…` method per step that calls the editor.

Collections with steps of their own (the contract with its second form, the
price period with its components, the notice with its special cancellation)
keep their own steps in the flow.

Spec: CFG-03, B-17, DAT-12.
"""

from __future__ import annotations

from collections.abc import Callable, Mapping
from dataclasses import dataclass, field
from typing import Any

import probatio
from homeassistant.config_entries import ConfigSubentryFlow, SubentryFlowResult
from homeassistant.core import HomeAssistant

from ..core.errors import EntryError
from ..core.model.entities import Contract, Service
from ..core.model.keys import new_id
from .forms import Labels, drop_none

# A change applied to a service and the store content (for the contract key):
# to a copy for the check and the confirmation, to the record for the save.
# Returns the path of the changed item, or None for a deletion.
type Apply = Callable[[Service, dict[str, Any]], str | None]


@dataclass(slots=True)
class Pending:
    """A change waiting for confirmation."""

    apply: Apply
    details: list[str] = field(default_factory=list)


class Gone(Exception):
    """The item or contract being edited no longer exists."""


def contract_label(contract: Contract) -> str:
    """ "<key>: <supplier tariff>, <start> – <last day>". Spec: CFG-03."""
    last = contract.last_day
    span = f"{contract.start.isoformat()} – {last.isoformat() if last else '…'}"
    return f"{contract.contract_key}: {contract.label}, {span}"


@dataclass(frozen=True, slots=True, kw_only=True)
class Collection[T]:
    """How the flow edits one collection.

    `step_id` is the item form and the prefix of its `_add`, `_edit` and
    `_delete` steps. The items are the list `attribute` of the chosen
    contract when `in_contract`, else of the service. `read` turns the form
    into the item's values and raises `EntryError`; `values` gives an item's
    values for the form; `create` builds a new item from a new ID and values.
    `prefill` suggests values for a new item.
    """

    step_id: str
    menu_step_id: str
    attribute: str
    in_contract: bool
    fields: tuple[str, ...]
    key: Callable[[T], str]
    order: Callable[[T], Any]
    option: Callable[[T, Any, Labels], str]
    read: Callable[[Mapping[str, Any]], dict[str, Any]]
    values: Callable[[T], dict[str, Any]]
    schema: Callable[[], probatio.Schema]
    create: Callable[[str, dict[str, Any]], T]
    prefill: Callable[[HomeAssistant, Service], dict[str, Any]] | None = None

    def owner(self, service: Service, contract_id: str | None) -> Any:
        """The service or the contract that holds the items, None if gone."""
        if not self.in_contract:
            return service
        return service.contract(contract_id or "")

    def items(self, owner: Any) -> list[T]:
        """The items of `owner`."""
        items: list[T] = getattr(owner, self.attribute)
        return items

    def path(self, service: Service, owner: Any, index: int) -> str:
        """The path of an item in the service, as findings name it."""
        item = f"{self.attribute}[{index}]"
        if not self.in_contract:
            return item
        return f"contracts[{service.contracts.index(owner)}].{item}"


class CollectionEditor(ConfigSubentryFlow):
    """The add, edit and delete steps of a `Collection`.

    The flow provides the service, the chosen contract, the check of a
    change and the confirmation.
    """

    _target: str | None
    _contract_id: str | None
    _new_id: str

    # --- Provided by the flow ---------------------------------------------------------

    def _current(self) -> Service:
        raise NotImplementedError

    def _chosen_contract(self) -> Contract | None:
        raise NotImplementedError

    def _check(self, apply: Apply, fields: tuple[str, ...]) -> dict[str, str]:
        raise NotImplementedError

    async def _propose(self, pending: Pending) -> SubentryFlowResult:
        raise NotImplementedError

    async def _get_labels(self) -> Labels:
        raise NotImplementedError

    def _collection_menu(
        self,
        step_id: str,
        item: str,
        has_items: bool,
        placeholders: Mapping[str, str] | None = None,
    ) -> SubentryFlowResult:
        raise NotImplementedError

    def _select(
        self, step_id: str, options: list[tuple[str, str]]
    ) -> SubentryFlowResult:
        raise NotImplementedError

    # --- The steps --------------------------------------------------------------------

    def _owner(self, spec: Collection[Any]) -> tuple[Any, dict[str, str]]:
        """The current owner of the items and the form placeholders."""
        if not spec.in_contract:
            return self._current(), {}
        contract = self._chosen_contract()
        if contract is None:
            return None, {}
        return contract, {"contract": contract_label(contract)}

    async def _options(
        self, spec: Collection[Any], owner: Any
    ) -> list[tuple[str, str]]:
        labels = await self._get_labels()
        return [
            (spec.key(item), spec.option(item, owner, labels))
            for item in sorted(spec.items(owner), key=spec.order)
        ]

    async def _collection_menu_step(self, spec: Collection[Any]) -> SubentryFlowResult:
        """The menu of a collection: add, and edit and delete if it has items."""
        owner, placeholders = self._owner(spec)
        if owner is None:
            return self.async_abort(reason="item_gone")
        return self._collection_menu(
            spec.menu_step_id,
            spec.step_id,
            bool(spec.items(owner)),
            placeholders or None,
        )

    async def _collection_add_step(self, spec: Collection[Any]) -> SubentryFlowResult:
        """The form of a new item."""
        self._target = None
        self._new_id = new_id()
        return await self._collection_item_step(spec, None)

    async def _collection_edit_step(
        self, spec: Collection[Any], user_input: dict[str, Any] | None
    ) -> SubentryFlowResult:
        """Choose the item to edit, then its form."""
        owner, _ = self._owner(spec)
        if owner is None:
            return self.async_abort(reason="item_gone")
        if user_input is not None:
            self._target = user_input["item"]
            return await self._collection_item_step(spec, None)
        return self._select(f"{spec.step_id}_edit", await self._options(spec, owner))

    async def _collection_delete_step(
        self, spec: Collection[Any], user_input: dict[str, Any] | None
    ) -> SubentryFlowResult:
        """Choose the item to delete; the confirmation shows the effect."""
        owner, _ = self._owner(spec)
        if owner is None:
            return self.async_abort(reason="item_gone")
        if user_input is not None:
            target = user_input["item"]
            contract_id = self._contract_id

            def apply(service: Service, data: dict[str, Any]) -> str | None:
                found = spec.owner(service, contract_id)
                if found is not None:
                    kept = [i for i in spec.items(found) if spec.key(i) != target]
                    setattr(found, spec.attribute, kept)
                return None

            return await self._propose(Pending(apply))
        return self._select(f"{spec.step_id}_delete", await self._options(spec, owner))

    async def _collection_item_step(
        self, spec: Collection[Any], user_input: dict[str, Any] | None
    ) -> SubentryFlowResult:
        """The form of one item; a valid entry goes to the confirmation."""
        owner, placeholders = self._owner(spec)
        if owner is None:
            return self.async_abort(reason="item_gone")
        target = self._target
        old = next((i for i in spec.items(owner) if spec.key(i) == target), None)
        errors: dict[str, str] = {}
        if user_input is not None:
            try:
                values = spec.read(user_input)
            except EntryError as err:
                errors = {err.field: err.code}
            else:
                apply = self._collection_apply(spec, values)
                errors = self._check(apply, spec.fields)
                if not errors:
                    return await self._propose(Pending(apply))
        suggested: dict[str, Any] = {}
        if old is not None:
            suggested = spec.values(old)
        elif spec.prefill is not None:
            suggested = spec.prefill(self.hass, self._current())
        return self.async_show_form(
            step_id=spec.step_id,
            data_schema=self.add_suggested_values_to_schema(
                spec.schema(), user_input or drop_none(suggested)
            ),
            errors=errors,
            description_placeholders=placeholders or None,
        )

    def _collection_apply(
        self, spec: Collection[Any], values: Mapping[str, Any]
    ) -> Apply:
        """The change of an entered item: the edited one, else a new one."""
        contract_id = self._contract_id
        target = self._target
        item_id = self._new_id

        def apply(service: Service, data: dict[str, Any]) -> str | None:
            owner = spec.owner(service, contract_id)
            if owner is None:
                raise Gone
            items = spec.items(owner)
            for index, item in enumerate(items):
                if spec.key(item) == target:
                    for name, value in values.items():
                        setattr(item, name, value)
                    return spec.path(service, owner, index)
            if target is not None:
                raise Gone
            items.append(spec.create(item_id, dict(values)))
            return spec.path(service, owner, len(items) - 1)

        return apply
