#!/usr/bin/env python3
"""Check that a release tag equals the version in manifest.json (QAS-01, ARC-04).

Usage:
    python scripts/check_tag.py v1.2.3

Exit code 0: the tag is `v<version>`; 1: it is not; 2: no version to compare.
"""

from __future__ import annotations

import json
import sys
from pathlib import Path

MANIFEST = (
    Path(__file__).resolve().parent.parent
    / "custom_components"
    / "household_contracts"
    / "manifest.json"
)


def main(argv: list[str] | None = None, manifest: Path = MANIFEST) -> int:
    """Compare the tag given as the only argument with the manifest version."""
    args = sys.argv[1:] if argv is None else argv
    if len(args) != 1:
        print("usage: check_tag.py TAG", file=sys.stderr)
        return 2
    try:
        version = json.loads(manifest.read_text(encoding="utf-8"))["version"]
    except (OSError, ValueError, KeyError) as err:
        print(f"check_tag: no version in {manifest.name}: {err}", file=sys.stderr)
        return 2
    if args[0] != f"v{version}":
        print(
            f"check_tag: manifest.json has version {version}, the tag is {args[0]}",
            file=sys.stderr,
        )
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
