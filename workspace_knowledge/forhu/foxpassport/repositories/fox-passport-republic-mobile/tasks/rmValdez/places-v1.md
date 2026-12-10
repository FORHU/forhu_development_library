---
title: Places v1 on mobile (mobile#533)
status: archived     # active until State is done, then archived
updated: 2026-12-10
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# Places v1 on mobile (mobile#533)

## Status and resume point

- **State:** done (PR mobile#586 merged into `staging` 2026-12-09 and checked on a phone; the place-delete fix continues in [api#641](../../../fox-passport-republic-api/tasks/rmValdez/place-delete-removes-unused.md); Passport pull-to-refresh showing 4 of 6 stamps stays unconfirmed, a follow-up if seen again)
- **Done so far:**
  - Same v1 scope as the web (app#491), from the lead's plan (2026-12-07). Worktree `active_workspace/_wt-places-mobile`, branch `feat/places-v1` from `origin/staging` `f19eb3d` (the main clone holds others' uncommitted work); mobile#533 board `In progress` (rmValdez, 2026-12-07).
  - Implemented, see [architecture](../../deliverables/rmValdez/2026-12-07-places-v1/architecture.md). `dart format` clean; `flutter analyze` no new issues (18 infos already on `staging`); `flutter test` 2,288 passed. Live check on a local API passed (see QA outcomes). [PR mobile#586](https://github.com/FORHU/fox-passport-republic-mobile/pull/586) to `staging` (`Part of #533`) (rmValdez, 2026-12-07).
  - `/code-reviewer` on PR mobile#586: no blockers. Fixed the one rules gap it found: in Add a place, a city list that fails to load now shows "We couldn't load the cities." with Try again, instead of an empty City menu (mobile `AGENTS.md` section 6), with a widget test. Not changed (follow-ups if wanted): the sheet's `try/catch` in the widget (same pattern as `shared/matches`); a refused Place reported with an empty item name. Open question: an address not found is pinned at the city centre without saying so (same as the web's `PlaceForm`). On this machine `feat/places-v1` is in the main clone (no worktree). Checks: `gen-l10n` pass; `dart format` on `lib` and `test` pass (on `.` it crashes on a stale local `build/` folder, not the code); `flutter analyze` 18 infos, all already on `staging`; feature isolation pass; `flutter test` 2,289 passed (rmValdez, 2026-12-08).
- **Next steps:**
  1. Done 2026-12-09 on a phone (Realme RMX3231, debug build of `main` `4797c20` against dev, as `user@example.com`): My places lists places; Add a place → Android location prompt ("Only this time") → "Pinned where you are" → province/city pickers (Metro Manila, City of Pasig) → saved, owned by the Citizen with coordinates. The place was then deleted in the app and its row removed from dev with the owner's OK (coordinates confirmed gone). Passport after restart: 6 stamps incl. the Place stamp in the fox design, check-in reward sheet shown. Event Studio "Venue or place" not tried.
  1b. Finding: deleting a place only archives it (`archivedAt`); address and `lat`/`lng` stay (both required). Decided with the owner (2026-12-09): fix next, API only. `DELETE /places/:id` removes the row (address and coordinates) when no event, template, stamp, match request or location change uses it; otherwise archives as now (the address is still needed for upcoming events and stamps show name and city). Tests: unused place removed, used place archived, owner only. Clearing a used place's address after its events end is left for later (needs a retention rule). Issue api#641, task [place-delete-removes-unused](../../../fox-passport-republic-api/tasks/rmValdez/place-delete-removes-unused.md) (2026-12-09). Correction: no web or mobile code calls `DELETE /places/:id` (checked `main` and `staging`), so the "deleted in the app" above was not an in-app delete; how the place was archived is unconfirmed. Also: after a pull-down the Passport kept showing 4 stamps; an app restart showed 6 (not confirmed whether pull-to-refresh is missing or the swipe missed).
  2. Done 2026-12-10: worktree `_wt-places-mobile` removed on DESKTOP-RSF6OLI (it was on this machine, clean and merged); branch `feat/places-v1` kept (rmValdez, 2026-12-10).
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-mobile`: `feat/places-v1` (`f825a2d`, pushed, kept); PR mobile#586 merged.
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-mobile#533` (https://github.com/FORHU/fox-passport-republic-mobile/issues/533), closed (merged to staging). Epic api#517; web counterpart app#444 (PR app#491).
- **Blockers and open questions:** none.
- **Last verified:** 2026-12-10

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
