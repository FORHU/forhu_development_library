---
title: Places v1 on the web (app#444)
status: done     # active until State is done, then archived
updated: 2026-12-07
created_by: rmValdez   # who created this task record
updated_by: []                  # everyone who changed it after it was created; add yourself, never remove anyone
owner: rmValdez        # who is working on it now; change it when someone takes over
---

# Places v1 on the web (app#444)

## Status and resume point

- **State:** done (v1; PR app#491 merged into `staging` 2026-12-07)
- **Done so far:**
  - Scope set by the lead's plan (2026-12-07): create a Place, pick it for a request, Venue or Place in the Event Builder, name and city on cards; no editing or archiving. Branch `feat/places-v1` from `origin/staging` `010cfc36`; app#444 board `In progress` (rmValdez, 2026-12-07).
  - Implemented (uncommitted), see [architecture](../../deliverables/rmValdez/2026-12-07-places-v1/architecture.md). `pnpm validate`, `pnpm type-check`, ESLint on changed files passed; new tests 9 passed and affected suites 56 passed; a test caught a missing `placeId` dependency in the publish checklist, fixed (rmValdez, 2026-12-07).
  - Five checks passed: `validate`, `type-check`, `lint` (0 errors; 86 warnings, none in changed files), `test` 229 files / 1,668 tests, `build` (`/user/places` built). Live replay of the web's calls against a local API on `staging` `7b540a8` matched every expectation (see QA outcomes). Commit `b8e47a77`, [PR app#491](https://github.com/FORHU/fox-passport-republic-app/pull/491) to `staging` (`Part of #444`), CI `Lint, Build & Test` passed (rmValdez, 2026-12-07).
- **Next steps:**
  1. Done: PR app#491 merged into `staging` (verified `merged=true`, 2026-12-07). app#444 stays open (`Part of #444`): Place management, the event edit page, stamps and milestones are not in v1.
  2. Click it through in a browser once on the dev site (after the release).
  3. Mobile mobile#533 with the same v1 scope: PR mobile#586 open ([task](../../../fox-passport-republic-mobile/tasks/rmValdez/places-v1.md)).
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-app`: `feat/places-v1` merged (kept).
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-app#444` (https://github.com/FORHU/fox-passport-republic-app/issues/444), board status `In progress` (left open: v1 covers part of its criteria). Epic api#517.
- **Blockers and open questions:** app#444 also asks for Place management and milestones; v1 leaves them out (lead's plan). The PR should say `Part of #444` unless the reduced scope is accepted as done.
- **Last verified:** 2026-12-07

## Objective

Let people create and use their own Places on the web, so own-idea requests and packages at a Place work end to end.

## Affected repositories

- `fox-passport-republic-app`: Places UI, Event Builder, cards.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/rmValdez/2026-12-07-places-v1/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/rmValdez/2026-12-07-places-v1/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/rmValdez/2026-12-07-places-v1/diagrams.md)

## Requirements

- **In scope:** see architecture "Scope (v1)".
- **Out of scope:** Place editing and archiving, event edit page, milestones, mobile.

## Implementation notes

## QA outcomes

- 2026-12-07, local API on `staging` `7b540a8`, as the test Event Foxer: the form's `POST /places` body accepted (PSGC `Cavite` / `City of Tagaytay`); `/places/mine` lists it; a new package returns `placeId: null`; `PUT /event-templates/:id/place` holds it there and returns the public Place; attaching a venue meanwhile is refused 409 `LOCATION_CONFLICT` (the web removes the Place first); `DELETE /place` clears it; `/event-templates/browse` selects `place` (public fields) for cards. Not clicked through in a browser (no browser in this session).

## Known limitations

- The event edit page knows venues only; a package held at a Place shows no venue there.
