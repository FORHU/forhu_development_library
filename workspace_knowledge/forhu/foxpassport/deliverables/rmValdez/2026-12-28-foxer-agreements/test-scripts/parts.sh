#!/bin/bash
# parts.sh <worktree> <tag> <redis idx> "<files>" "<files>" ...: suites side by side, each with its own database copy
L="${LOGS:?set LOGS to a folder for logs}"; W=$1; T=$2; X=$3; shift 3
cd "C:/Users/My PC/Documents/Github/forhu-library/foxpassport_library/active_workspace/$W" || exit 1
ENVF=.env.test.local; [ -f $ENVF ] || ENVF=.env.test.local.off
BASE=$(grep '^DATABASE_URL=' $ENVF | cut -d= -f2- | tr -d '"\r'); PRE=${BASE%/*}; SRC=${BASE##*/}
q(){ docker exec local_postgres sh -c "psql -U \"\$POSTGRES_USER\" -d postgres -v ON_ERROR_STOP=1 -Atqc '$1'"; }
i=0; for f in "$@"; do i=$((i+1)); q "create database foxpassportrepublic_claude_${T}_p${i}_test template $SRC" || exit 1; done
mv .env.test.local .env.test.local.off; trap 'mv .env.test.local.off .env.test.local' EXIT
i=0; for f in "$@"; do i=$((i+1)); DATABASE_URL="$PRE/foxpassportrepublic_claude_${T}_p${i}_test" REDIS_URL="redis://localhost:6378/$((X+i-1))" pnpm exec vitest run $f >"$L/$T-p$i.log" 2>&1 & done; wait
i=0; for f in "$@"; do i=$((i+1)); echo "p$i: $(grep -aE '^ *(FAIL|Tests)' "$L/$T-p$i.log" | sort -u | cut -c1-200)"; done
