---
title: Favorites sync — persist, no limit, show at once (epic api#454)
status: done
completed_at: 2026-11-24
updated: 2026-11-24
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Favorites sync — persist, no limit, show at once (epic api#454)

## Status and resume point

- **State:** done (automated checks and CI pass in both repositories; manual browser check not run yet)
- **Done so far:**
  - Issues linked and moved to `In progress`; app#415 assigned to rmValdez; branch `fix/favorites-sync` created in both repositories from `staging` (app `ceea5718`, API `4d2599d`) (rmValdez, 2026-11-24).
  - Root causes found: a query-key collision with the dashboard; an add sent as a remove; event hearts with local state; a placeholder with no content; dead hearts; no unique key; `DELETE /favorites/:id` with no owner check. Details in [architecture.md](../../deliverables/rmValdez/2026-11-24-favorites-sync/architecture.md) (rmValdez, 2026-11-24).
  - API: unique key and dedupe migration `20261124100000_favorites_unique_per_user` (dedupe SQL checked on a scratch table); `addFavorite` upserts and returns the hydrated `favorite`; `DELETE /favorites/:id` scoped to the owner (404 otherwise). Commit `0ba94c0`; [api#464](https://github.com/FORHU/fox-passport-republic-api/pull/464), CI passing (rmValdez, 2026-11-24).
  - App:
    - the dashboard query has its own key;
    - `useFavorites` fixes the action at click time, the server card replaces the placeholder, no duplicates, a remembered list per user (cleared on sign-out);
    - `EventCard`, `EventPackagesSection`, `EventDetailView`, `MobileEventDetail` and `MobileVenueDetail` hearts wired;
    - the `checkFavorite` field fixed.
    - Commit `c2327317`; [app#418](https://github.com/FORHU/fox-passport-republic-app/pull/418), CI passing (rmValdez, 2026-11-24).
  - api#464 (`194a73a`) and app#418 (`445e9df7`) merged into `staging`; api#455, app#416, app#415 and epic api#454 closed and moved to `Merged at staging` (rmValdez, 2026-11-24).
- **Next steps:**
  1. Check by hand (locally against the API on `staging`): save more than three items, reload, check the wishlist updates at once, remove one and reload. Dev deploys from `main`, so the migration `20261124100000_favorites_unique_per_user` reaches the dev database only when `staging` is delivered to `main`.
  2. Owner decision: favorites for gear and services.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-api` and `fox-passport-republic-app`: back on `staging`; task branches `fix/favorites-sync` kept.
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-api#455`, `fox-passport-republic-app#416`, `fox-passport-republic-app#415`, all closed (merged to staging), board status `Merged at staging`; epic `fox-passport-republic-api#454` closed (`Merged at staging`).
- **Blockers and open questions:** gear and service favorites need an owner decision (no public page with a heart).
- **Last verified:** 2026-11-24

## Objective

Favorites persist across reloads and devices, any number can be saved, and new ones appear in the Wishlist at once without duplicates.

## Affected repositories

- `fox-passport-republic-api`: unique key, idempotent add returning the hydrated row, delete scoped to the owner.
- `fox-passport-republic-app`: one favorites cache, the correct add or remove, every heart wired to it.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/rmValdez/2026-11-24-favorites-sync/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/rmValdez/2026-11-24-favorites-sync/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/rmValdez/2026-11-24-favorites-sync/diagrams.md)

## Requirements

- **In scope:** venues, events (templates) and Foxers; web app; API.
- **Out of scope:** new gear and service favorite types; the Flutter app.

## Acceptance criteria

From api#455, app#416 and app#415:

- Favorites persist after a reload and across sessions.
- Removing a favorite persists too.
- Hearts reflect the saved state with no empty flash.
- More than three items can be saved.
- New favorites appear at once, with no duplicates.

## Testing requirements

API and app tests per [deliverables.md](../../deliverables/rmValdez/2026-11-24-favorites-sync/deliverables.md); the 5 checks in each repository.

## Dependencies and open questions

- Gear and service favorites: owner decision.

## Implementation notes

See [architecture.md](../../deliverables/rmValdez/2026-11-24-favorites-sync/architecture.md).

## QA outcomes

Run 2026-11-24:

- **API** (`0ba94c0`, against the local test database with the migration applied):
  - `validate`, `validate:rbac`, `build`: passed.
  - `lint`: 0 errors (6 warnings that were already there).
  - `test`: 219 files, 3030 tests passed.
  - CI: passed.
- **App** (`c2327317`):
  - `validate`, `type-check`, `build`: passed.
  - `lint`: 0 errors.
  - `test`: 1201/1202. The one failure was already there (`permissions.test.ts`, `rewards:manage` drift against the local API clone; skipped in CI).
  - CI: passed.
- Manual browser check: **not run yet**.

## Known limitations

- Not checked in a real browser yet.
- Gear and service favorites aren't supported (no UI entry point; owner decision).
- On a reload, the first paint before the auth store hydrates can still show empty hearts for a frame.

## Permanent documentation updated

Pending.
