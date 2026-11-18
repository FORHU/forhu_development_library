---
title: Remove dead Supabase code (app#317)
status: done
updated: 2026-11-18
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Remove dead Supabase code (app#317)

## Status and resume point

- **State:** done
- **Done so far:**
  - Found while checking open-items step 4 (`chore/responsive-phase-0`, superseded by app #122). Confirmed on `staging` `8ec2fbc3` that `business.ts` has no importer and `supabase.ts` is used only by it. Created app#317 (board `In progress`), branch, deliverables package. (rmValdez, 2026-11-16)
  - Removed `src/shared/lib/server/supabase.ts`, `server/business.ts` and the unused browser client `src/shared/lib/supabase.ts`; `@supabase/ssr` and `@supabase/supabase-js` from `package.json`, `pnpm-lock.yaml` and `package-lock.json` (edited directly: `npm install --package-lock-only` fails on an existing vitest/vite peer conflict; CI and Docker use pnpm); CI placeholders. Checks: validate pass, lint pass (0 errors, 88 existing warnings), type-check pass, test pass (126 files, 878 tests), build pass (CI placeholder env, no Supabase vars). `/code-reviewer`: pass. Commit `cc524ad5`, [PR #319](https://github.com/FORHU/fox-passport-republic-app/pull/319) to `staging`, CI `Lint, Build & Test` pass. (rmValdez, 2026-11-16)
  - [PR #319](https://github.com/FORHU/fox-passport-republic-app/pull/319) merged into `staging` on 2026-11-17; [app#317](https://github.com/FORHU/fox-passport-republic-app/issues/317) closed. (rmValdez, 2026-11-18)
- **Next steps:** None (a repo admin can delete any unused `NEXT_PUBLIC_SUPABASE_*` secrets if still set).
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-app`: `chore/remove-dead-supabase` from `staging` `8ec2fbc3` (PR #319 merged into `staging`).
- **PR mode:** `auto` (visibility: `ready`), inherited from the project README.
- **Issues:** `fox-passport-republic-app#317` (https://github.com/FORHU/fox-passport-republic-app/issues/317), closed (merged to staging) 2026-11-17.
- **Blockers and open questions:** none.
- **Last verified:** 2026-11-16

`done` means the acceptance criteria are met and the required verification was performed.

## Objective

Delete the unused Supabase integration from the web app with no change in behavior.

## Affected repositories

- `fox-passport-republic-app`

## Deliverables & Architecture Reference

[architecture.md](../../deliverables/rmValdez/2026-11-16-remove-dead-supabase/architecture.md), [deliverables.md](../../deliverables/rmValdez/2026-11-16-remove-dead-supabase/deliverables.md), [diagrams.md](../../deliverables/rmValdez/2026-11-16-remove-dead-supabase/diagrams.md).

## Requirements

See app#317.

## Acceptance criteria

No Supabase file, import, package or CI variable left; all five checks pass.

## Testing requirements

`pnpm validate`, `lint`, `type-check`, `test`, `build`.

## Dependencies and open questions

None.

## Implementation notes

## QA outcomes

## Known limitations

## Permanent documentation updated
