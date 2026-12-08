---
title: Public profiles name a Place stamp (api#622)
status: active     # active until State is done, then archived
updated: 2026-12-08
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Public profiles name a Place stamp (api#622)

## Status and resume point

- **State:** in progress (PR api#623 open to `staging`, awaiting CI and review)
- **Done so far:**
  - Found during the fox stamp dev check; issue api#622, board `In progress` (rmValdez, 2026-12-08).
  - `getPublicProfile` allow-list gains `locationType`, `locationName`, `locationCity`; spec 6/6 (new Place-stamp test, strict shapes). `pnpm validate`, `validate:rbac`, `lint` (0 errors, 6 warnings as `staging`), `build` passed. Full `pnpm test` on this machine's local test database (`foxpassportrepublic_test`, Docker `local_postgres`; `.env.test.local` created, gitignored; local Prisma client regenerated; migrations deployed to the local test DB only): run 1: 5 failed in 3 files; run 2: 4,008 passed, 1 failed (`booking.ticket-owner.http`), 1 hook timeout (`auth.session-replace`); both files pass alone (13/13): intermittent, unrelated. [PR api#623](https://github.com/FORHU/fox-passport-republic-api/pull/623) (`Closes #622`) (rmValdez, 2026-12-08).
- **Next steps:**
  1. Owner review and merge PR api#623 (manual). CI: first run failed only on `booking.guest-list` "gives their spot back" (intermittent; `staging` passed on the same base); rerun of the failed job passed (run 47985659429, 2026-12-08).
  2. After a Place event is stamped on dev: view that profile signed out.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-api`: `fix/public-place-stamps`, pushed, clean.
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-api#622` (https://github.com/FORHU/fox-passport-republic-api/issues/622), board status `In progress`. Parent: [fox-stamp](../../../../tasks/rmValdez/fox-stamp.md).
- **Blockers and open questions:** none.
- **Last verified:** 2026-12-08

## Objective

Others see a Place stamp's name and city on a public profile, never its address or dates.

## Affected repositories

- `fox-passport-republic-api`

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/rmValdez/2026-12-08-public-place-stamps/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/rmValdez/2026-12-08-public-place-stamps/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/rmValdez/2026-12-08-public-place-stamps/diagrams.md)

## QA outcomes

See **Done so far**.

## Known limitations

Full API suite has intermittent failures under parallel load (different tests each run); worth its own look.
