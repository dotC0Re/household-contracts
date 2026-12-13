#!/usr/bin/env python3
"""Reject files that contain private data (SEC-05, F-17).

Checks, for every given file:

* generic patterns, which run everywhere, also in CI:
  - market location numbers (11 digits with a valid check digit) and metering
    location numbers (33 characters starting with `DE`);
  - customer, contract and meter numbers written after their label;
  - IBANs with a valid check sum;
  - access tokens and private keys;
  - e-mail addresses outside the reserved example domains;
  - private network addresses;
  - coordinates with more than three decimals after a `lat`/`lon` key;
* entries of the local, untracked denylist `.private-denylist` (one entry per
  line, `#` starts a comment). Entries match case-insensitively and ignore
  spaces, hyphens and underscores, so `AB-C 123` also finds `abc123`. The
  denylist never leaves the owner's machine: it is read from the working tree
  or, in a git worktree, from the main checkout, and from nowhere else.

Findings never print the matched text, only file, line and kind.

Usage:
    python scripts/check_private_data.py             # tracked and new files
    python scripts/check_private_data.py FILE ...    # given files (pre-commit)
    python scripts/check_private_data.py --staged    # staged contents (git hook)

Synthetic test data must not trip the check: give invented numbers an invalid
check digit, use `example.com` addresses, the documentation networks
(`192.0.2.0/24`) and coordinates with at most three decimals.
"""

from __future__ import annotations

import argparse
import re
import subprocess
import sys
from collections.abc import Callable, Iterable, Iterator
from dataclasses import dataclass
from pathlib import Path

DENYLIST_FILE = ".private-denylist"
MIN_ENTRY_LENGTH = 4
# No repository or no git. A name, because `ruff format` for 3.14 drops the
# parentheses of a literal tuple and the pre-commit hook may run older Python.
NO_GIT = (subprocess.CalledProcessError, OSError)


def malo_check_digit_valid(number: str) -> bool:
    """Return whether digit 11 of a market location number is its check digit."""
    if not re.fullmatch(r"[1-9]\d{10}", number):
        return False
    digits = [int(c) for c in number]
    total = sum(digits[0:10:2]) + 2 * sum(digits[1:10:2])
    return digits[10] == -total % 10


def iban_valid(iban: str) -> bool:
    """Return whether the ISO 13616 check sum of an IBAN is right."""
    compact = iban.replace(" ", "")
    if not 15 <= len(compact) <= 34:
        return False
    rotated = compact[4:] + compact[:4]
    return int("".join(str(int(c, 36)) for c in rotated)) % 97 == 1


def _has_iban(match: re.Match[str]) -> bool:
    # A following word can look like one more group, so try shorter prefixes.
    groups = match.group(0).split(" ")
    return any(iban_valid("".join(groups[:end])) for end in range(len(groups), 0, -1))


def _real_email(match: re.Match[str]) -> bool:
    domain = match.group(1).lower()
    reserved = ("example", "test", "invalid", "localhost")
    labels = domain.split(".")
    if labels[-1] in reserved:
        return False
    if len(labels) >= 2 and labels[-2] == "example":
        return False
    # Commit attribution and GitHub's anonymous addresses are not private.
    return not (
        match.group(0).lower().startswith("noreply@")
        or domain == "users.noreply.github.com"
    )


@dataclass(frozen=True)
class Rule:
    """One generic pattern; `accept` rejects false matches."""

    kind: str
    pattern: re.Pattern[str]
    accept: Callable[[re.Match[str]], bool] = lambda _: True


RULES = (
    Rule(
        "market location number",
        re.compile(r"(?<![\w.,])[1-9]\d{10}(?![\w]|[.,]\d)"),
        lambda m: malo_check_digit_valid(m.group(0)),
    ),
    Rule(
        "metering location number",
        re.compile(r"(?<![A-Za-z0-9])DE(?:[ ]?\d){11}(?:[ ]?[A-Z0-9]){20}(?![A-Z0-9])"),
    ),
    Rule(
        "customer, contract or meter number",
        re.compile(
            r"(?:kunden|vertrags|z(?:ae|ä)hler|customer|contract|meter)"
            r"[\s_-]?(?:nummer|number|nr|no)\b\.?"
            r"[\"']?\s*[:=#]?\s*[\"']?"
            # At least five digits in one token, optionally with a letter prefix.
            r"(?=[A-Z0-9/-]*\d{5})[A-Z0-9][A-Z0-9/-]{4,}",
            re.IGNORECASE,
        ),
    ),
    Rule(
        "IBAN",
        re.compile(
            r"(?<![A-Za-z0-9])[A-Z]{2}\d{2}(?:[ ]?[A-Z0-9]{4}){2,7}"
            r"(?:[ ]?[A-Z0-9]{1,3})?(?![A-Za-z0-9])"
        ),
        _has_iban,
    ),
    Rule(
        "access token",
        re.compile(
            # JSON web token (Home Assistant long-lived token) and GitHub tokens.
            r"eyJ[A-Za-z0-9_-]{8,}\.eyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}"
            r"|gh[pousr]_[A-Za-z0-9]{36,}|github_pat_[A-Za-z0-9_]{22,}"
        ),
    ),
    Rule("private key", re.compile(r"-----BEGIN [A-Z ]*PRIVATE KEY-----")),
    Rule(
        "e-mail address",
        re.compile(r"(?<![\w.+-])[\w.+-]+@((?:[A-Za-z0-9-]+\.)+[A-Za-z]{2,})(?![\w-])"),
        # `icon@2x.png` is a file name, not an address.
        lambda m: not m.group(1).lower().endswith(".png") and _real_email(m),
    ),
    Rule(
        "private network address",
        re.compile(
            r"(?<![\w.])(?:192\.168(?:\.\d{1,3}){2}|10(?:\.\d{1,3}){3}"
            r"|172\.(?:1[6-9]|2\d|3[01])(?:\.\d{1,3}){2})(?![\w]|\.\d)"
        ),
    ),
    Rule(
        "coordinate with more than three decimals",
        re.compile(
            r"\b(?:lat|latitude|lon|lng|long|longitude)\b[\"']?\s*[:=]\s*[\"']?"
            r"-?\d{1,3}\.\d{4,}",
            re.IGNORECASE,
        ),
    ),
)

_SEPARATORS = re.compile(r"[\s\-_]+")


@dataclass(frozen=True)
class Finding:
    """One rejected line."""

    path: str
    line: int
    kind: str

    def __str__(self) -> str:
        return f"{self.path}:{self.line}: {self.kind}"


def compile_denylist(lines: Iterable[str]) -> list[re.Pattern[str]]:
    """Compile denylist entries; too short entries are an error."""
    patterns = []
    for number, raw in enumerate(lines, start=1):
        entry = raw.split("#", 1)[0].strip()
        if not entry:
            continue
        compact = _SEPARATORS.sub("", entry)
        if len(compact) < MIN_ENTRY_LENGTH:
            raise ValueError(
                f"denylist line {number} is shorter than {MIN_ENTRY_LENGTH} characters"
            )
        body = r"[\s\-_]*".join(re.escape(c) for c in compact)
        patterns.append(re.compile(body, re.IGNORECASE))
    return patterns


def scan_text(
    path: str, text: str, denylist: list[re.Pattern[str]]
) -> Iterator[Finding]:
    """Yield the findings of one file."""
    for number, line in enumerate(text.splitlines(), start=1):
        for rule in RULES:
            if any(rule.accept(m) for m in rule.pattern.finditer(line)):
                yield Finding(path, number, rule.kind)
        if any(pattern.search(line) for pattern in denylist):
            yield Finding(path, number, "denylist entry")


def _decode(data: bytes) -> str | None:
    if data.startswith((b"\xff\xfe", b"\xfe\xff")):
        return data.decode("utf-16", errors="replace")
    if b"\0" in data:
        return None
    return data.decode("utf-8", errors="replace")


def _git(*args: str) -> bytes:
    return subprocess.run(["git", *args], check=True, capture_output=True).stdout


def _repo_root() -> Path:
    """Return the top level of the repository in the working directory."""
    try:
        return Path(_git("rev-parse", "--show-toplevel").decode().strip())
    except NO_GIT:
        return Path.cwd()


def _denylist_paths() -> Iterator[Path]:
    """Where the local denylist may be: this checkout, then the main one."""
    yield _repo_root() / DENYLIST_FILE
    try:
        common = _git("rev-parse", "--path-format=absolute", "--git-common-dir")
    except NO_GIT:
        return
    yield Path(common.decode().strip()).parent / DENYLIST_FILE


def load_denylist(path: Path | None = None) -> list[re.Pattern[str]] | None:
    """Load the local denylist; None if there is none."""
    for candidate in [path] if path else _denylist_paths():
        if candidate.is_file():
            text = candidate.read_text(encoding="utf-8-sig")
            return compile_denylist(text.splitlines())
    return None


def _repository_files() -> Iterator[tuple[str, bytes]]:
    """Tracked files and new files that are not ignored."""
    root = _repo_root()
    listing = _git(
        "-C",
        str(root),
        "ls-files",
        "-z",
        "--cached",
        "--others",
        "--exclude-standard",
    )
    for name in listing.decode().split("\0"):
        if name and (root / name).is_file():
            yield name, (root / name).read_bytes()


def _staged_files() -> Iterator[tuple[str, bytes]]:
    names = _git("diff", "--cached", "--name-only", "-z", "--diff-filter=ACMR")
    for name in names.decode().split("\0"):
        if name:
            yield name, _git("show", f":{name}")


def _given_files(paths: Iterable[str]) -> Iterator[tuple[str, bytes]]:
    for name in paths:
        path = Path(name)
        if path.is_file():
            yield name, path.read_bytes()


def check(
    files: Iterable[tuple[str, bytes]], denylist: list[re.Pattern[str]]
) -> list[Finding]:
    """Return all findings in the given files."""
    findings = []
    for name, data in files:
        if Path(name).name == DENYLIST_FILE:
            # Never report its content; its presence in git is the finding.
            findings.append(Finding(name, 1, "the denylist itself"))
            continue
        text = _decode(data)
        if text is not None:
            findings.extend(scan_text(name, text, denylist))
    return findings


def main(argv: list[str] | None = None) -> int:
    """Run the check; return 1 if anything was found."""
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("files", nargs="*", help="files to check")
    parser.add_argument(
        "--staged", action="store_true", help="check the staged contents"
    )
    parser.add_argument("--denylist", type=Path, help="path of the denylist")
    args = parser.parse_args(argv)

    try:
        denylist = load_denylist(args.denylist)
    except ValueError as err:
        print(f"check_private_data: {err}", file=sys.stderr)
        return 2
    if denylist is None:
        print(
            f"check_private_data: no {DENYLIST_FILE}; generic patterns only",
            file=sys.stderr,
        )
        denylist = []

    if args.staged:
        files = _staged_files()
    elif args.files:
        files = _given_files(args.files)
    else:
        files = _repository_files()

    findings = check(files, denylist)
    for finding in findings:
        print(finding, file=sys.stderr)
    if findings:
        print(
            f"check_private_data: {len(findings)} finding(s); remove the private "
            "data or replace it with synthetic data (SEC-05)",
            file=sys.stderr,
        )
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
