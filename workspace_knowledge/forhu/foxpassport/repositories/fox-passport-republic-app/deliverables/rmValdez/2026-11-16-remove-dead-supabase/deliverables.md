---
title: Remove dead Supabase code Deliverables & Execution Plan
status: active      # active | completed | deprecated
updated: 2026-11-16
created_by: rmValdez
updated_by: []
---

# Remove dead Supabase code Deliverables & Implementation Plan

## 1. Deliverables Breakdown

1. Delete `src/shared/lib/server/supabase.ts` and `src/shared/lib/server/business.ts`.
2. Remove `@supabase/ssr` and `@supabase/supabase-js` from `package.json`, `pnpm-lock.yaml` and `package-lock.json`.
3. Remove the two Supabase placeholder variables from `.github/workflows/ci.yml`.
4. PR to `staging` with `Closes #317`.

## 2. Step-by-Step Implementation Process

1. Branch `chore/remove-dead-supabase` from `staging` `8ec2fbc3`.
2. Delete the files; `pnpm remove @supabase/ssr @supabase/supabase-js`; `npm install --package-lock-only` for `package-lock.json`.
3. Edit `ci.yml`.
4. `git grep -i supabase` finds nothing outside docs.
5. Run all five checks (shared lib and dependencies change): `pnpm validate`, `lint`, `type-check`, `test`, `build`.
6. Commit, push, PR to `staging`.

## 3. Acceptance Criteria

- No Supabase file, import, package or CI variable left in the app.
- All five checks pass, or any failure is shown to exist on `staging` before the change.
