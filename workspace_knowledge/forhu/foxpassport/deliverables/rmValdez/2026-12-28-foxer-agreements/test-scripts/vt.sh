#!/bin/bash
# vt.sh <worktree> <files...>: run vitest from the canonical C:/ path (mocks need it)
L="${LOGS:?set LOGS to a folder for logs}"
cd "C:/Users/My PC/Documents/Github/forhu-library/foxpassport_library/active_workspace/$1" || exit 1; shift
pnpm exec vitest run "$@" > "$L/vt.log" 2>&1
grep -aE '^ *(FAIL|Test Files|Tests)' "$L/vt.log" | sort -u | cut -c1-220
grep -aA9 -E '^ FAIL' "$L/vt.log" | grep -E 'Error|expected|❯ tests' | cut -c1-260 | head -${VTN:-40}
