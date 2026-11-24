---
title: Match request 404 for app-built packages (api#465)
status: done
completed_at: 2026-11-24
updated: 2026-11-24
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Match request 404 for app-built packages (api#465)

## Status and resume point

- **State:** done (checks and CI pass; merged to `staging`)
- **Done so far:**
  - Issue moved to `In progress`; branch `fix/match-request-404` from API `staging` `194a73a` (rmValdez, 2026-11-24).
  - Root cause from the issue screenshot (`POST /matches` 404) and a reproduction against the local test database: two reads inside the match transaction used the bare client. Details in [architecture.md](../../../../deliverables/rmValdez/2026-11-24-match-request-404/architecture.md) (rmValdez, 2026-11-24).
  - Fixed: `tx` passed to both reads; the package is picked by name; an unknown Foxer answers 404. Regression test `tests/match.create.integration.test.ts` (4 cases). All 5 checks pass (rmValdez, 2026-11-24).
  - Commit `ca3ab98`; [api#468](https://github.com/FORHU/fox-passport-republic-api/pull/468), CI passing, merged into `staging`; #465 closed (rmValdez, 2026-11-24).
- **Next steps:**
  1. Check by hand: send a match request for a seeded package, an app-built package, and a Foxer with none (reaches dev when `staging` is delivered to `main`).
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-api`: task branch `fix/match-request-404` kept (merged).
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-api#465` (https://github.com/FORHU/fox-passport-republic-api/issues/465), closed (merged to staging), board status `Merged at staging`.
- **Blockers and open questions:** none.
- **Last verified:** 2026-11-24

## Objective

"Send Match Request" works for any of a Foxer's packages (seeded or built in the app) and for a Foxer with none, and still answers 404 for ids that don't exist.

## Affected repositories

- `fox-passport-republic-api`: match service and the event-request, event-template and event-transaction reads it uses.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/rmValdez/2026-11-24-match-request-404/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/rmValdez/2026-11-24-match-request-404/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/rmValdez/2026-11-24-match-request-404/diagrams.md)

## Requirements

- **In scope:** `POST /matches` with or without an existing package; package selection; unknown Foxer.
- **Out of scope:** sending a package id instead of a name (needs a client change).

## Acceptance criteria

From api#465:

- Matches work with seeded packages.
- Matches work with packages created in the app.
- No unexpected 404 for valid packages.
- Invalid ids still answer with an error.
- Existing matching is unaffected.

## Testing requirements

`tests/match.create.integration.test.ts` against the test database; `pnpm validate`, `validate:rbac`, `lint`, `test`, `build`.

## Dependencies and open questions

None.

## Implementation notes

See [architecture.md](../../../../deliverables/rmValdez/2026-11-24-match-request-404/architecture.md).

## QA outcomes

Run 2026-11-24 against the local test database:

- `validate`, `validate:rbac`, `build`: passed.
- `lint`: 0 errors (6 warnings that were already there).
- `test`: 220 files, 3034 tests passed. `match.create.integration.test.ts` failed with both 404 causes before the fix.

## Known limitations

- Two packages with the same name: the first one is used.

## Permanent documentation updated

Pending.
