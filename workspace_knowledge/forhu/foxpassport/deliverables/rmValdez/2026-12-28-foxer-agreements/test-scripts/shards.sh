#!/bin/bash
# shards.sh <worktree> <tag> <first redis index>: full API suite in 4 parts, each with a fresh database
L="${LOGS:?set LOGS to a folder for logs}"
cd "C:/Users/My PC/Documents/Github/forhu-library/foxpassport_library/active_workspace/$1" || exit 1
BASE=$(grep '^DATABASE_URL=' .env.test.local | cut -d= -f2- | tr -d '"\r'); PRE=${BASE%/*}; T=foxpassportrepublic_claude_$2
q(){ docker exec local_postgres sh -c "psql -U \"\$POSTGRES_USER\" -d postgres -v ON_ERROR_STOP=1 -Atqc '$1'"; }
q "create database ${T}_s1_test" || exit 1
mv .env.test.local .env.test.local.off; trap 'mv .env.test.local.off .env.test.local' EXIT
DATABASE_URL="$PRE/${T}_s1_test" pnpm exec prisma migrate deploy >/dev/null 2>&1 || exit 1
for i in 2 3 4; do q "create database ${T}_s${i}_test template ${T}_s1_test"; done
for i in 1 2 3 4; do DATABASE_URL="$PRE/${T}_s${i}_test" REDIS_URL="redis://localhost:6378/$(($3+i-1))" pnpm exec vitest run --shard=$i/4 >"$L/$2-$i.log" 2>&1 & done; wait
for i in 1 2 3 4; do grep -aE '^ *(FAIL|Test Files|Tests)' "$L/$2-$i.log" | sort -u; done
