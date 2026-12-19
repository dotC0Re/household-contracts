"""Layers of the integration package (T-ARC-07: ARC-11) and of the tests (B-26).

Every module of the core is scanned for its imports, following the package's
own imports transitively: none may reach Home Assistant or the schema
library. Imports under `TYPE_CHECKING` count as well, since they tie the
core to a layer above it just the same. Test modules share builders and
fixtures, never each other.
"""

from __future__ import annotations

import ast
from functools import cache
from pathlib import Path

PACKAGE = (
    Path(__file__).parent.parent / "custom_components" / "household_contracts"
).resolve()
FORBIDDEN = ("homeassistant", "voluptuous", "probatio")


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
    """Dotted names of every module under `core/`."""
    names = []
    for path in sorted((PACKAGE / "core").rglob("*.py")):
        parts = list(path.relative_to(PACKAGE).with_suffix("").parts)
        if parts[-1] == "__init__":
            parts.pop()
        names.append(".".join(parts))
    return names


def test_core_imports_no_home_assistant() -> None:
    """No core module reaches Home Assistant."""
    assert len(core_modules()) > 20
    violations = {
        name: sorted(found) for name in core_modules() if (found := _reaches(name))
    }
    assert violations == {}


def test_scan_finds_violations() -> None:
    """The scan itself follows the package's imports to Home Assistant."""
    assert _reaches("infra.runtime.runtime") >= {"homeassistant"}
    assert _reaches("flows.service_flow") >= {"homeassistant", "probatio"}
    assert not _reaches("core.model.entities")


def test_tests_do_not_import_each_other() -> None:
    """Test modules import builders and fixtures, never another test module."""
    tests = Path(__file__).parent
    found = []
    for path in sorted([*tests.glob("*.py"), *tests.glob("builders/*.py")]):
        tree = ast.parse(path.read_text(encoding="utf-8"))
        for node in ast.walk(tree):
            if isinstance(node, ast.ImportFrom):
                names = [node.module or "", *(a.name for a in node.names)]
            elif isinstance(node, ast.Import):
                names = [a.name for a in node.names]
            else:
                continue
            if any(name.split(".")[-1].startswith("test_") for name in names):
                found.append(f"{path.name}:{node.lineno}")
    assert found == []
