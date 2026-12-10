---
title: Deleting an unused Place removes its address and coordinates (api#641)
status: archived
updated: 2026-12-10
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# Deleting an unused Place removes its address and coordinates (api#641)

## Status and resume point

- **State:** done (api#642, app#520 and mobile#596 merged to `staging` 2026-12-10; deploys to dev and Play with the next `staging` → `main` release)
- **Done so far:**
  - Issue api#641 created, sub-issue of api#517, board `In progress`, Size `S` (Priority not set: the board's Priority field has no options) (rmValdez, 2026-12-09).
  - Branch `fix/place-delete-removes-unused` from `origin/staging` `83015a6f`; deliverables package written (rmValdez, 2026-12-09).
  - Finding: no client calls `DELETE /places/:id` (web and mobile, `main` and `staging`). Mobile's only place delete is `DELETE /event-templates/:id/place`. So the 2026-12-09 phone note "deleted in the app" in [places-v1](../../../fox-passport-republic-mobile/tasks/rmValdez/places-v1.md) doesn't match the code, and the fix reaches users only once a client offers Delete (rmValdez, 2026-12-09).
  - Implemented in commit `8c9d99a` on DESKTOP-RSF6OLI. `PlaceRepo.countUses` counts all six `Restrict` links. `PlaceRepo.deleteIfUnused` returns false on `P2003`, and `PlaceSvc.archive` then archives. The response is `{ id, removed: true }`, or the archived Place with `removed: false`. The controller is unchanged. Tests are in `tests/places.integration.test.ts` (each link, removal on a second delete, another owner gets 404) and the new `tests/place.delete.spec.ts` (the race and other errors). Five checks: validate, rbac, lint (0 errors; 6 warnings already in `venue.controller.ts`), test (301 files / 4,117 tests) and build all passed. `/code-reviewer` passed. PR [api#642](https://github.com/FORHU/fox-passport-republic-api/pull/642) to `staging` (`Closes #641`) (rmValdez, 2026-12-10).
  - Review note: `MatchRequest.placeId` and `EventLocationChange.fromPlaceId`/`toPlaceId` have no index. This needs a migration, so it is a follow-up and not part of this PR (rmValdez, 2026-12-10).
- **Next steps:**
  1. After the next release: delete an unused and a used Place on the web and the phone; the unused one is gone, the used one leaves My places and its event still shows it.
  2. Delete action on My places, web and mobile (owner, 2026-12-10: part of this task, not a follow-up). Written 2026-12-10 on `fix/place-delete-removes-unused` in both clones (from `staging` `508cb9ad` / `444e9a4`). Web: `deletePlace` (`shared/api/places.ts`), `useDeletePlace` (invalidates `places/mine`), a Delete link on each card with an inline confirm ("Delete <name>?", Delete / Keep it); the notice says deleted with its address, or removed from the list with the address kept because something uses it; test `__tests__/places/myPlacesDelete.test.tsx` (4). Mobile: `PlacesRepository.delete`, `ApiEndpoints.place(id)`, `confirmDeletePlace` (dialog + toast, same pattern as `confirmBlock`), a delete icon on each row of My places, 9 new ARB strings, test `test/shared/places/delete_place_test.dart` (4). Targeted checks passed: web Places tests 13/13, type-check, validate, eslint on the files; mobile gen-l10n, format, analyze on the files, Places tests 8/8. Full checks: web validate, type-check, lint, test (248 files / 1,833) passed, build skipped (localized); mobile analyze 18 infos all already on `staging`, isolation passed for the changed files, test 2,324 passed. `/code-reviewer`: no blockers (suggestions: no spinner between confirm and toast on mobile; the web notice stays until reload). Committed web `06c2700a`, mobile `ab5785d`; PRs to `staging` ("Part of api#641", no separate issues: the owner put it in this task): [app#520](https://github.com/FORHU/fox-passport-republic-app/pull/520), [mobile#596](https://github.com/FORHU/fox-passport-republic-mobile/pull/596) (rmValdez, 2026-12-10). Merge after api#642, since the web/mobile copy assumes the new `removed` answer (older API: every delete reads as "kept").
  3. After the release to dev, delete an unused Place and a used Place on dev, from the web and the app, and check the rows ([deliverables](../../deliverables/rmValdez/2026-12-09-place-delete-removes-unused/deliverables.md) step 8).
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-api`: `fix/place-delete-removes-unused` (pushed, `8c9d99a`); `fox-passport-republic-app` and `fox-passport-republic-mobile`: `fix/place-delete-removes-unused` (pushed, clean; PRs app#520, mobile#596).
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-api#641` (https://github.com/FORHU/fox-passport-republic-api/issues/641), closed (merged to staging), board `Dev - Done`. Part of `api#517`.
- **Blockers and open questions:** none. Answered 2026-12-10: the Delete action on web and mobile is part of this task. Asked and answered 2026-12-10: deleting a Place never deletes a stamp; a Place a stamp (or event, package, match request, location change) uses is only archived, and the stamp keeps its name and city snapshot.
- **Last verified:** 2026-12-10

## Objective

`DELETE /v1/places/:id` removes a Place's row (address and coordinates) when nothing uses it, and archives it otherwise, as decided with the owner on 2026-12-09.

## Affected repositories

- `fox-passport-republic-api`: place repository, service, controller, route comment, integration tests.
- `fox-passport-republic-app`: My places Delete action (added 2026-12-10).
- `fox-passport-republic-mobile`: My places Delete action (added 2026-12-10).

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/rmValdez/2026-12-09-place-delete-removes-unused/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/rmValdez/2026-12-09-place-delete-removes-unused/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/rmValdez/2026-12-09-place-delete-removes-unused/diagrams.md)

## Requirements

- **In scope:** api#641 checklist: delete-or-archive, owner only, `removed` in the response, tests for each link.
- **Out of scope:** clearing a used Place's address after its events end (needs a retention rule); client Delete actions (pending the open question).
