"""Package metadata, brand assets and texts (T-ARC-01: ARC-04, CFG-05)."""

from __future__ import annotations

import json
import re
import struct
import tomllib
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent
PACKAGE = ROOT / "custom_components" / "household_contracts"
TRANSLATIONS = PACKAGE / "translations"
PLACEHOLDER = re.compile(r"\{(\w+)\}")


def _json(path: Path) -> Any:
    return json.loads(path.read_text(encoding="utf-8"))


def _leaves(tree: Any, prefix: str = "") -> dict[str, Any]:
    """Map every leaf of a nested mapping to its path."""
    if not isinstance(tree, dict):
        return {prefix: tree}
    leaves: dict[str, Any] = {}
    for key, value in tree.items():
        leaves |= _leaves(value, f"{prefix}/{key}")
    return leaves


def test_manifest() -> None:
    """The manifest carries the values required by ARC-04."""
    manifest = _json(PACKAGE / "manifest.json")
    assert manifest == {
        "domain": "household_contracts",
        "name": "Household Contracts",
        "categories": ["energy.energy_prices", "finance"],
        "codeowners": ["@dotC0Re"],
        "config_flow": True,
        "dependencies": ["frontend", "http", "panel_custom", "recorder"],
        "documentation": "https://github.com/dotC0Re/household-contracts",
        "integration_type": "hub",
        "iot_class": "calculated",
        "issue_tracker": "https://github.com/dotC0Re/household-contracts/issues",
        "requirements": [],
        "single_config_entry": True,
        "version": manifest["version"],
    }
    assert re.fullmatch(r"\d+\.\d+\.\d+", manifest["version"])


def test_versions_are_equal() -> None:
    """pyproject.toml carries the version of manifest.json."""
    manifest = _json(PACKAGE / "manifest.json")
    pyproject = tomllib.loads((ROOT / "pyproject.toml").read_text(encoding="utf-8"))
    assert pyproject["project"]["version"] == manifest["version"]


def test_hacs_json() -> None:
    """hacs.json names the integration and the minimum version (ARC-04, F-11)."""
    hacs = _json(ROOT / "hacs.json")
    assert hacs["name"] == _json(PACKAGE / "manifest.json")["name"]
    assert hacs["homeassistant"] == "2026.12.0"


def test_brand_icons() -> None:
    """The brand assets required by ARC-04 are PNGs of the right size."""
    for name, size in (("icon.png", 256), ("icon@2x.png", 512)):
        data = (PACKAGE / "brand" / name).read_bytes()
        assert data[:8] == b"\x89PNG\r\n\x1a\n"
        assert struct.unpack(">II", data[16:24]) == (size, size)


def test_translations_have_equal_keys() -> None:
    """en.json and de.json have equal key sets and placeholders; no strings.json."""
    assert not (PACKAGE / "strings.json").exists()
    assert sorted(p.name for p in TRANSLATIONS.iterdir()) == ["de.json", "en.json"]
    english = _leaves(_json(TRANSLATIONS / "en.json"))
    german = _leaves(_json(TRANSLATIONS / "de.json"))
    assert english
    assert english.keys() == german.keys()
    for key, text in english.items():
        assert isinstance(text, str) and text.strip(), key
        assert isinstance(german[key], str) and german[key].strip(), key
        assert set(PLACEHOLDER.findall(text)) == set(
            PLACEHOLDER.findall(german[key])
        ), key


def test_hub_step_texts() -> None:
    """The hub step shows the currency in both languages (CFG-01, CFG-05)."""
    for name in ("en.json", "de.json"):
        step = _json(TRANSLATIONS / name)["config"]["step"]["user"]
        assert "{currency}" in step["description"]
