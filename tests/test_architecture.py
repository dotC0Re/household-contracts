"""Layers of the integration package (T-ARC-07: ARC-11).

Every module of the core is scanned for its imports, following the package's
own imports transitively: none may reach Home Assistant or the schema
library. Imports under `TYPE_CHECKING` count as well, since they tie the
core to a layer above it just the same.
"""

from __future__ import annotations

import ast
from functools import cache
from pathlib import Path

PACKAGE = (
    Path(__file__).parent.parent / "custom_components" / "household_contracts"
).resolve()
FORBIDDEN = ("homeassistant", "voluptuous", "probatio")

# Modules of the core that still sit at the package root until they move
# (chapter 6, steps 4 to 9).
ROOT_CORE = (
    "advance_check",
    "balance",
    "billing",
    "bills",
    "calculator",
    "contract_keys",
    "costs",
    "deadline_calendar",
    "deadlines",
    "domain_const",
    "forecast",
    "history",
    "model",
    "offer",
    "overview",
)
# Today's violations; this list only shrinks, and is empty from step 5 on.
ALLOWED = {"bills", "costs", "offer", "overview"}


def _module_path(name: str) -> Path | None:
    """The file of a package module given by its dotted name below the package."""
    base = PACKAGE.joinpath(*name.split("."))
    if base.with_suffix(".py").is_file():
        return base.with_suffix(".py")
    if (base / "__init__.py").is_file():
        return base / "__init__.py"
    return None


def _resolve(module: str, level: int, current: str, is_package: bool) -> str:
    """The dotted package name of a relative import."""
    parts = current.split(".") if current else []
    if not is_package:
        parts = parts[:-1]
    if level > 1:
        parts = parts[: len(parts) - (level - 1)]
    return ".".join([*parts, *([module] if module else [])])


@cache
def _imports(name: str) -> tuple[frozenset[str], frozenset[str]]:
    """External top-level packages and package modules imported by `name`."""
    path = _module_path(name)
    assert path is not None, name
    tree = ast.parse(path.read_text(encoding="utf-8"))
    is_package = path.name == "__init__.py"
    external: set[str] = set()
    internal: set[str] = set()
    for node in ast.walk(tree):
        if isinstance(node, ast.Import):
            external.update(alias.name.split(".")[0] for alias in node.names)
        elif isinstance(node, ast.ImportFrom):
            if node.level == 0:
                external.add((node.module or "").split(".")[0])
                continue
            base = _resolve(node.module or "", node.level, name, is_package)
            for alias in node.names:
                candidate = f"{base}.{alias.name}" if base else alias.name
                if _module_path(candidate) is not None:
                    internal.add(candidate)
                elif base:
                    internal.add(base)
    return frozenset(external), frozenset(internal)


def _reaches(name: str) -> set[str]:
    """Forbidden packages reached from `name` through the package's imports."""
    seen: set[str] = set()
    found: set[str] = set()
    todo = [name]
    while todo:
        current = todo.pop()
        if current in seen:
            continue
        seen.add(current)
        external, internal = _imports(current)
        found.update(package for package in external if package in FORBIDDEN)
        todo.extend(internal)
    return found


def core_modules() -> list[str]:
    """Dotted names of every core module: `core/` and those still at the root."""
    names = [name for name in ROOT_CORE if _module_path(name) is not None]
    core = PACKAGE / "core"
    if core.is_dir():
        for path in sorted(core.rglob("*.py")):
            relative = path.relative_to(PACKAGE).with_suffix("")
            parts = list(relative.parts)
            if parts[-1] == "__init__":
                parts.pop()
            names.append(".".join(parts))
    return names


def test_core_imports_no_home_assistant() -> None:
    """No core module reaches Home Assistant, outside the shrinking allowlist."""
    violations = {
        name: sorted(found)
        for name in core_modules()
        if (found := _reaches(name)) and name not in ALLOWED
    }
    assert violations == {}


def test_allowlist_only_shrinks() -> None:
    """Every allowed module still exists and still violates the rule."""
    for name in ALLOWED:
        assert _module_path(name) is not None, name
        assert _reaches(name), f"{name} is clean: remove it from ALLOWED"


def test_scan_finds_violations() -> None:
    """The scan itself follows the package's imports to Home Assistant."""
    assert _reaches("runtime") >= {"homeassistant"}
    assert _reaches("flow_forms") >= {"homeassistant", "probatio"}
    assert not _reaches("model")
