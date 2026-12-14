# Runs Ruff, mypy, the private-data check and pytest in a throwaway python:3.14
# container (QAS-01), then the panel's unit tests and build in a node:26
# container (scripts/check_frontend.sh). Home Assistant tests do not run on
# Windows. Extra arguments go to pytest, e.g. `scripts/check.ps1 -k config_flow`.
# In a git worktree the shared repository is mounted read-only, so nothing in
# the container can change its configuration. The local denylist of the main
# checkout is mounted read-only next to it, where the check looks for it (F-17).
$repo = Split-Path -Parent $PSScriptRoot
$worktree = @()
$dotgit = Join-Path $repo ".git"
if (Test-Path $dotgit -PathType Leaf) {
    $gitdir = ((Get-Content $dotgit -Raw) -replace '^gitdir:\s*', '').Trim()
    $common = (Resolve-Path (Join-Path $gitdir (Get-Content (Join-Path $gitdir "commondir") -Raw).Trim())).Path
    $name = Split-Path -Leaf $gitdir
    $worktree += @("-v", "${common}:/repo.git:ro", "-e", "GIT_DIR=/repo.git/worktrees/$name", "-e", "GIT_WORK_TREE=/src")
    $denylist = Join-Path (Split-Path -Parent $common) ".private-denylist"
    # /.private-denylist is beside /repo.git; a mount below /src would leave an
    # empty file in the worktree.
    if (Test-Path $denylist) { $worktree += @("-v", "${denylist}:/.private-denylist:ro") }
}
docker run --rm `
    -v "${repo}:/src" `
    @worktree `
    -v household-contracts-venv:/venv `
    -w /src `
    -e PYTHONDONTWRITEBYTECODE=1 `
    python:3.14 bash scripts/check.sh -p no:cacheprovider @args
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
# The panel (T-CFG-04, T-ARC-05): unit tests, build, bundle compared with the
# committed one. The sources are mounted read-only; the npm cache lives in a
# Docker volume.
docker run --rm `
    -v "${repo}:/src:ro" `
    -v household-contracts-npm:/root/.npm `
    node:26 bash /src/scripts/check_frontend.sh
exit $LASTEXITCODE
