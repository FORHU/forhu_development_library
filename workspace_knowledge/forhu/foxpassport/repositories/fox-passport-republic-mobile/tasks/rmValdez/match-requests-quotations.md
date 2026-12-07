---
title: Match requests with Venue, Place and quotations on mobile (mobile#534)
status: done       # active until State is done, then archived
updated: 2026-12-07
created_by: rmValdez   # who created this task record
updated_by: []                  # everyone who changed it after it was created; add yourself, never remove anyone
owner: rmValdez        # who is working on it now; change it when someone takes over
---

# Match requests with Venue, Place and quotations on mobile (mobile#534)

## Status and resume point

- **State:** done (PR #584 merged into `staging` 2026-12-07, CI passed; not yet tried against a real API)
- **Done so far:**
  - Task started: `feat/match-requests-quotations` from `origin/staging` (`ec5acac`) in a separate worktree, `active_workspace/_wt-match-requests-mobile`, because the main mobile clone holds uncommitted mobile#581/#582 work on `test/e2e-integration-suite` (left untouched); mobile#534 moved to `In progress` (rmValdez, 2026-12-07).
  - Deliverables written from the web's app#445 design and the API on `staging` (rmValdez, 2026-12-07).
  - Phases 1–3 written (uncommitted) (rmValdez, 2026-12-07):
    - `lib/shared/matches/match_request.dart` (models, states, `MatchActions`, `buildMatchRequestBody`: future start, whole local days, one location), `match_requests_repository.dart` (every call; `pay` = `/pay` → Stripe sheet → `/bookings/:id/confirm` with the intent id; providers), `match_request_tile.dart`.
    - `lib/features/match_requests/`: list page (Sent / To answer), request page (summary, quotation, history, actions by viewer), decline-reason sheet, quotation sheet (own available services and gear, quantity, price; venue line added by the API).
    - `MatchRequestPage` sends to `/v1/match-requests`: package and Venue chips, gear and services hidden, own idea needs a Place (`/places/mine`, archived hidden), only Event Foxers. Legacy `FoxerRepository.sendMatch` and `MatchRequest` (foxer_profile) removed.
    - Entry points: Bookings → Requests (new on top, legacy under "Earlier requests"; quoted/accepted in "Needs you" and the tab badge); Event Foxer More row with badge; Venue More row only while something waits (keeps its one-screen layout); `MATCH_REQUEST_STATE_CHANGED` opens `/match-requests/:id`.
    - Copied the gitignored `.env.dev` / `.env.prod` into the worktree so `flutter test` builds its assets.
  - PR [mobile#584](https://github.com/FORHU/fox-passport-republic-mobile/pull/584) opened, CI `build_and_test` passed, merged into `staging` 2026-12-07 (`f19eb3d`); #534 closed, board `Dev - Done` (rmValdez, 2026-12-07).
  - Phase 4 checks passed (rmValdez, 2026-12-07): `flutter gen-l10n`; `dart format` clean; `flutter analyze` 18 infos, all pre-existing in untouched files; feature isolation: no new cross-feature imports (existing `home → notifications`, `passport → tickets`); `flutter test` 2,276 passed (new: `test/shared/matches/match_request_test.dart`, `test/features/match_requests/match_request_detail_page_test.dart`; rewritten match tests in `foxer_flow_test.dart`; new-list overrides in three Bookings tests).
- **Next steps:**
  1. Live check done 2026-12-07 (QA outcomes): the flow works; one API blocker, non-UUID user ids refused as `foxerId`. Fix: [api#618](https://github.com/FORHU/fox-passport-republic-api/issues/618), PR api#619 (CI passed, awaiting review), rechecked live. The "no paid step" note below was wrong: the hourly sweep records it. Places (app#444, mobile#533) wait until then, per the lead's plan (validate before expanding).
  2. After the next release: the same flow on the dev site.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-mobile`: `feat/match-requests-quotations` (worktree `active_workspace/_wt-match-requests-mobile`, commit `a195b01`, pushed); PR https://github.com/FORHU/fox-passport-republic-mobile/pull/584 merged into `staging`; branch kept, worktree removed 2026-12-07.
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-mobile#534` (https://github.com/FORHU/fox-passport-republic-mobile/issues/534), closed (merged to staging), board status `Dev - Done`. Epic api#517.
- **Blockers and open questions:** none blocking. Own ideas with an Event Foxer who has no services or gear can't be quoted (API v1 scope, open from app#445).
- **Last verified:** 2026-12-07

## Objective

Move the app's match flow to `/v1/match-requests`, as the web did in app#445: package, Venue or own idea at a Place; Mayor and Foxer steps; quotations; pay after acceptance.

## Affected repositories

- `fox-passport-republic-mobile`: models, repository, screens, entry points.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/rmValdez/2026-12-07-match-requests-quotations/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/rmValdez/2026-12-07-match-requests-quotations/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/rmValdez/2026-12-07-match-requests-quotations/diagrams.md)

## Requirements

- **In scope:** see [architecture.md](../../deliverables/rmValdez/2026-12-07-match-requests-quotations/architecture.md) sections 1–2; product decisions in [places-match-requests-stamps.md](../../../../requirements/places-match-requests-stamps.md).
- **Out of scope:** Place management (mobile#533), gear and service requests, mock-backend handlers.

## Acceptance criteria

See mobile#534 and [deliverables.md §3](../../deliverables/rmValdez/2026-12-07-match-requests-quotations/deliverables.md).

## Testing requirements

`flutter gen-l10n`, `dart format`, `flutter analyze` (0 issues), feature isolation scan, `flutter test`.

## Dependencies and open questions

- API `staging` has `/v1/match-requests` (api#525, api#526, api#608).

## Implementation notes

## QA outcomes

- 2026-12-07, live check against a local API on `staging` (`c41f062`, local database only, migrations applied there): a temporary test ran the app's own `MatchRequestsRepository` over real HTTP for a Citizen, an Event Foxer and a Mayor (test accounts `mr534-*@mr-test.local`); the test file was removed afterwards, nothing committed. Results:
  - A. Own idea at a Place: sent → `awaiting_foxer` → Foxer accepts → `awaiting_quote` → quotation from the Foxer's own service (₱1,500 + fees = ₱1,620) → Citizen accepts → pays (intent confirmed with a Stripe test card, ₱1,620; `/bookings/:id/confirm`) → `paid`. **Pass.**
  - B. Venue with a Mayor: `awaiting_mayor` → Mayor accepts → `awaiting_foxer` → Foxer declines with a reason → `declined`, reason in the history. **Pass.**
  - C. Request for today starts at the next full hour; Citizen cancels → `cancelled`. **Pass.**
  - D. Asking an account that isn't an Event Foxer is refused. **Pass.**
  - Each viewer's actions (`MatchActions`) matched the API's state at every step.
- **Blocker found (API, affects web and mobile):** `/match-requests` validates `foxerId` (and `templateId`, `venueId`, `placeId`, quotation `listingId`) as UUIDs, but accounts made by sign-up get Better Auth ids that are not UUIDs. Such an Event Foxer can't be sent any request: 400 `"foxerId" must be a valid GUID`, shown to the Citizen as that raw message. Only older seeded accounts have UUID ids (local: 151 UUID, 8 not). The run used a UUID copy of the test Foxer to test the rest. How many real Event Foxers on the shared database are affected: **Pending** (no access from this machine). Same check that refused seeded non-UUID package ids in the web test (2026-12-04).
- Not a bug (corrected 2026-12-07): the `accepted → paid` history step is written by the hourly match-request sweep (minute 25); the check read the history before it ran. Until then the API already reports the state as `paid`.
- 2026-12-07: `dart format` clean, `flutter analyze` no new issues, `flutter test` 2,276 passed. Not run against a live API yet.

## Known limitations

- No mock-backend handlers for `/match-requests`: with `useMock` the screens show their error state.
- Quotation amounts are shown in the platform currency (the API sends none on a quotation).
- The Mayor's inbox badge counts every request to answer, as Mayor or as Event Foxer.
- No Place management on mobile yet (mobile#533): the picker lists existing Places only.

## Permanent documentation updated
