"""Private-data check and tag check of the repository (T-SEC-03, T-QAS-01).

All values here are synthetic. Values that must trip the check are assembled at
run time, so this file itself passes the check.
"""

from __future__ import annotations

import json
import os
import re
import subprocess
import sys
from pathlib import Path

import pytest

from scripts import check_private_data as cpd
from scripts import check_tag

ROOT = Path(__file__).resolve().parent.parent
SCRIPT = ROOT / "scripts" / "check_private_data.py"

# Synthetic denylist entry.
DENY_ENTRY = "QX-SY 4711"

# Git variables of the surrounding checkout (scripts/check.ps1 in a worktree)
# must never reach the throwaway repository: `git init` would hit the shared one.
_GIT_ENV = {k: v for k, v in os.environ.items() if not k.startswith("GIT_")}


def _malo(valid: bool = True) -> str:
    base = "5" + "123456789"
    for digit in "0123456789":
        if cpd.malo_check_digit_valid(base + digit) is valid:
            return base + digit
    raise AssertionError("no check digit found")


def _iban() -> str:
    """A synthetic German IBAN with a valid check sum."""
    bban = "0" * 8 + "1234567890"
    rest = int(bban + "1314" + "00") % 97  # DE = 13 14
    return f"DE{98 - rest:02d}{bban}"


# One planted value per generic pattern, by the kind the check reports.
PLANTED = {
    "market location number": f"MaLo {_malo()}",
    "metering location number": "DE" + "00056266802" + "AO6G56M11SN7" + "0" * 8,
    "customer, contract or meter number": "Kundennummer: " + "AB-" + "1234567",
    "IBAN": _iban(),
    "access token": ".".join(["eyJ" + "a" * 12, "eyJ" + "b" * 12, "c" * 20]),
    "private key": "-----BEGIN " + "PRIVATE KEY-----",
    "e-mail address": "someone" + "@" + "mail.invented.de",
    "private network address": ".".join(["192", "168", "7", "9"]),
    "coordinate with more than three decimals": f"latitude: {12}.{3456}",
}


def _run(args: list[str], cwd: Path) -> subprocess.CompletedProcess[str]:
    return subprocess.run(
        [sys.executable, str(SCRIPT), *args],
        cwd=cwd,
        env=_GIT_ENV,
        capture_output=True,
        text=True,
        check=False,
    )


def _git(repo: Path, *args: str) -> subprocess.CompletedProcess[str]:
    identity = ["-c", "user.name=Test", "-c", "user.email=test@example.invalid"]
    return subprocess.run(
        ["git", "-C", str(repo), *identity, *args],
        env=_GIT_ENV,
        capture_output=True,
        text=True,
        check=False,
    )


@pytest.fixture
def repo(tmp_path: Path) -> Path:
    """A throwaway git repository with the check as its pre-commit hook."""
    root = tmp_path / "repo"
    root.mkdir()
    assert _git(root, "init", "-q").returncode == 0
    hook = root / ".git" / "hooks" / "pre-commit"
    hook.parent.mkdir(exist_ok=True)
    hook.write_text(f'#!/bin/sh\nexec "{sys.executable}" "{SCRIPT}" --staged\n')
    hook.chmod(0o755)
    (root / ".private-denylist").write_text(f"# synthetic\n{DENY_ENTRY}\n")
    return root


def _commit(repo: Path, name: str, content: str) -> subprocess.CompletedProcess[str]:
    path = repo / name
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(content, encoding="utf-8")
    assert _git(repo, "add", name).returncode == 0
    return _git(repo, "commit", "-q", "-m", "test")


def test_commit_with_planted_data_is_rejected(repo: Path) -> None:
    """T-SEC-03: all planted patterns are found; no matched text is printed."""
    content = "\n".join([*PLANTED.values(), DENY_ENTRY.replace("-", "").lower()])

    result = _commit(repo, "tests/fixtures/leak.txt", content + "\n")

    assert result.returncode != 0
    for line, kind in enumerate([*PLANTED, "denylist entry"], start=1):
        assert f"tests/fixtures/leak.txt:{line}: {kind}" in result.stderr
    # Output names file and line only.
    for value in (*PLANTED.values(), "4711"):
        assert value not in result.stderr
    for line in result.stderr.splitlines()[:-1]:
        assert re.fullmatch(r"tests/fixtures/leak\.txt:\d+: [A-Za-z ,-]+", line)


def test_synthetic_data_passes(repo: Path) -> None:
    """Synthetic values in the recommended forms are accepted."""
    content = "\n".join(
        [
            f"MaLo {_malo(valid=False)}",
            "owner@example.com noreply@anthropic.com brand/icon@2x.png",
            "host 192.0.2.10 version 2026.12.2",
            '{"lat": 12.345, "unit_price": 0.30252, "base_fee": "11.11000"}',
            "0.25430, 1.00000",
            "DE00 0000 0000 0000 0000 00",
            "contract_number is not stored; meter_no = None",
        ]
    )

    result = _commit(repo, "tests/fixtures/synthetic.txt", content + "\n")

    assert result.returncode == 0, result.stderr


def test_without_denylist_only_generic_patterns_run(repo: Path) -> None:
    """In CI there is no denylist, and no environment variable replaces it."""
    (repo / ".private-denylist").unlink()
    (repo / "leak.txt").write_text(f"{DENY_ENTRY}\n", encoding="utf-8")
    assert _git(repo, "add", "leak.txt").returncode == 0

    result = _run([], repo)

    assert result.returncode == 0, result.stderr
    assert "generic patterns only" in result.stderr


def test_worktree_uses_the_denylist_of_the_main_checkout(repo: Path) -> None:
    """The untracked denylist exists only in the main checkout."""
    assert _git(repo, "commit", "-q", "--allow-empty", "-m", "x").returncode == 0
    worktree = repo.parent / "worktree"
    assert _git(repo, "worktree", "add", "-q", str(worktree)).returncode == 0
    (worktree / "leak.txt").write_text(f"{DENY_ENTRY}\n", encoding="utf-8")

    result = _run(["leak.txt"], worktree)

    assert result.returncode == 1
    assert "leak.txt:1: denylist entry" in result.stderr


def test_committed_denylist_is_a_finding(repo: Path) -> None:
    """A force-added denylist is rejected without showing its content."""
    assert _git(repo, "add", "-f", ".private-denylist").returncode == 0

    result = _run(["--staged"], repo)

    assert result.returncode == 1
    assert "4711" not in result.stderr


def test_denylist_ignores_case_and_separators() -> None:
    """Denylist entries match regardless of case, spaces and hyphens."""
    patterns = cpd.compile_denylist([DENY_ENTRY + "  # comment", "", "# x"])
    assert len(patterns) == 1
    for line in ("qxsy4711", "QX SY-4711", "QX_SY_4711"):
        assert list(cpd.scan_text("x", line, patterns))
    assert not list(cpd.scan_text("x", "QX SY 4712", patterns))


def test_short_denylist_entry_is_refused() -> None:
    """Too short entries would match everywhere."""
    with pytest.raises(ValueError, match="line 1") as error:
        cpd.compile_denylist(["ab"])
    assert "ab" not in str(error.value)


def test_hook_and_ci_run_the_check_without_secrets() -> None:
    """The hook and the CI workflow both call the check; CI has no secret."""
    hook = (ROOT / ".pre-commit-config.yaml").read_text(encoding="utf-8")
    workflow = (ROOT / ".github" / "workflows" / "validate.yml").read_text(
        encoding="utf-8"
    )
    assert "entry: python scripts/check_private_data.py" in hook
    assert "python scripts/check_private_data.py" in workflow
    assert "secrets." not in workflow
    assert "private-denylist" not in workflow


@pytest.mark.parametrize(
    ("tag", "code"),
    [("v1.2.3", 0), ("v1.2.4", 1), ("1.2.3", 1), ("v1.2.3-rc1", 1)],
)
def test_tag_check(tmp_path: Path, tag: str, code: int) -> None:
    """T-QAS-01: only `v<version>` matches the manifest."""
    manifest = tmp_path / "manifest.json"
    manifest.write_text(json.dumps({"version": "1.2.3"}), encoding="utf-8")

    assert check_tag.main([tag], manifest) == code


def test_tag_check_without_manifest(tmp_path: Path) -> None:
    """A missing manifest is an error of its own, not a mismatch."""
    assert check_tag.main(["v1.2.3"], tmp_path / "manifest.json") == 2
