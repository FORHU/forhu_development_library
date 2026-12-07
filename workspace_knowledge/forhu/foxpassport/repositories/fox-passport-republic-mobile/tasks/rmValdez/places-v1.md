---
title: Places v1 on mobile (mobile#533)
status: active     # active until State is done, then archived
updated: 2026-12-07
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Places v1 on mobile (mobile#533)

## Status and resume point

- **State:** in progress (PR mobile#586 open, CI passed, awaiting review)
- **Done so far:**
  - Same v1 scope as the web (app#491), from the lead's plan (2026-12-07). Worktree `active_workspace/_wt-places-mobile`, branch `feat/places-v1` from `origin/staging` `f19eb3d` (the main clone holds others' uncommitted work); mobile#533 board `In progress` (rmValdez, 2026-12-07).
  - Implemented, see [architecture](../../deliverables/rmValdez/2026-12-07-places-v1/architecture.md). `dart format` clean; `flutter analyze` no new issues (18 infos already on `staging`); `flutter test` 2,288 passed. Live check on a local API passed (see QA outcomes). [PR mobile#586](https://github.com/FORHU/fox-passport-republic-mobile/pull/586) to `staging` (`Part of #533`) (rmValdez, 2026-12-07).
- **Next steps:**
  1. Review and merge PR mobile#586 (manual; CI `build_and_test` passed). mobile#533 stays open if it asks for more than v1. The 2026-12-07 release ([mobile#588](https://github.com/FORHU/fox-passport-republic-mobile/pull/588), merged) went out without it, so it ships in the next `staging` → `main` release.
  2. Try it on a phone or emulator (add a place with the device pin; Event Studio Venue or place).
  3. Remove the worktree after the merge.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-mobile`: `feat/places-v1` in worktree `_wt-places-mobile`, pushed, clean; PR mobile#586 open.
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-mobile#533` (https://github.com/FORHU/fox-passport-republic-mobile/issues/533), board status `In progress`. Epic api#517; web counterpart app#444 (PR app#491).
- **Blockers and open questions:** none.
- **Last verified:** 2026-12-07

## Objective

Let people create and use their own Places in the app: for an own-idea request, and as where an event is held instead of a venue.

## Affected repositories

- `fox-passport-republic-mobile`

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/rmValdez/2026-12-07-places-v1/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/rmValdez/2026-12-07-places-v1/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/rmValdez/2026-12-07-places-v1/diagrams.md)

## Requirements

- **In scope:** see architecture "Scope (v1)".
- **Out of scope:** Place editing and archiving, Place photos, milestones.

## QA outcomes

- 2026-12-07, local API (port 6002) as the test Event Foxer `mr534-foxer2`, through the app's own repositories (temporary test, not committed): 83 provinces, 23 Cavite cities incl. `City of Tagaytay`; `POST /places` accepted the sheet's body and `/places/mine` lists the Place; a new event held at the Place (`PUT /place`), moved to the test venue (Place cleared first, venue attached, no problems), and back (venue removed, Place set, no problems); the template read as a card shows the Place's name and city; another person's Place was refused and reported as a package problem. Not tried on a device.

## Known limitations

- Device geocoding is used first for the pin; on the web build only Mapbox is used.
- The "my places" list and the add sheet have no edit or archive (v1).
