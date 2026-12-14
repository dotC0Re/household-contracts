#!/usr/bin/env bash
# Runs the panel's unit tests and build (T-CFG-04, T-ARC-05) in a throwaway
# node container, on a copy of the sources, so the working tree is never
# written. Fails when the built bundle differs from the committed one.
# Used by scripts/check.ps1; CI runs the same steps in the job `frontend`.
set -euo pipefail

work=/tmp/work
mkdir -p "$work/custom_components/household_contracts"
tar -C /src --exclude=frontend-src/node_modules -cf - frontend-src | tar -C "$work" -xf -
cp -r /src/custom_components/household_contracts/translations "$work/custom_components/household_contracts/"
cd "$work/frontend-src"
npm ci --no-audit --no-fund --loglevel=error
npm test
npm run build
if ! diff -r "$work/custom_components/household_contracts/frontend" /src/custom_components/household_contracts/frontend; then
  echo "The committed bundle differs from the build of frontend-src/: run 'npm run build' in frontend-src and commit the result." >&2
  exit 1
fi
echo "frontend: tests passed, bundle up to date"
