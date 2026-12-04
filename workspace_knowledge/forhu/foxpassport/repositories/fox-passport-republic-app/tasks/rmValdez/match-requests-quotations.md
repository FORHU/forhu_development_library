---
title: Match requests with Venue, Place and quotations on web
status: archived     # active until State is done, then archived
updated: 2026-12-04
created_by: rmValdez   # who created this task record
updated_by: [rmValdez]
owner: rmValdez        # who is working on it now; change it when someone takes over
---

# Match requests with Venue, Place and quotations on web

## Status and resume point

- **State:** done ([PR app#485](https://github.com/FORHU/fox-passport-republic-app/pull/485) merged to `staging` 2026-12-04; issue #445 closed, board `Dev - Done`)
- **Done so far:**
  - Task started: `feat/match-requests-quotations` from `origin/staging` (`40f09cb7`) in a separate worktree, `active_workspace/_wt-match-requests-web`, because the main app clone holds uncommitted e2e work on `test/e2e-feature-suite` (left untouched); app#445 moved to `In progress` (rmValdez, 2026-12-04).
  - Deliverables package written from the API on `staging` (routes, schema, validation) and the current web match code (rmValdez, 2026-12-04).
  - Decisions (rmValdez, 2026-12-04), recorded in [architecture.md](../../deliverables/rmValdez/2026-12-04-match-requests-quotations/architecture.md) section 7: a new inbox `/match-requests` and `/match-requests/[id]`; legacy Passport matches stay read-only; gear and service styles hidden; package, venue, own idea at a Place only; the web notification opens `/match-requests/[id]`, mobile keeps the Passport.
  - Worktree fast-forwarded to `staging` `62ce5346` (today's merges); dependencies installed there.
  - Phases 1–3 written (uncommitted): types `features/match/types/matchRequest.ts`; client `features/match/api/matchRequests.ts` (every step, `listMyPlaces`, `listQuotableListings`: the Foxer's own available services and gear, fetched in the match feature since features can't import each other); hooks `useMatchRequests.ts` (keys under `["match-requests", …]`, every step refreshes the lists and the request); `MatchConfig` sends to `/v1/match-requests` (styles: packages, else the Event Foxer's venues; a non-Event Foxer sees that they can't take a request; own idea needs a Place from `PlacePicker`; price line says a quotation comes first; legacy checkout and success modal removed), body built by `lib/buildMatchRequest.ts`; inbox and request pages with `lib/matchRequestView.ts` deciding each viewer's actions (Mayor allow/decline, Foxer accept/decline and `QuoteBuilder`, Citizen accept/decline quotation, pay through `/checkout` with the booking's draft ids, cancel until payment starts); `MATCH_REQUEST_STATE_CHANGED` opens `/match-requests/[id]`; a link to the new inbox on the Passport matches tab.
  - Tests: `buildMatchRequest`, `matchRequestView`, `MatchRequestDetailClient` (7), notification link (2 new); match, notification and passport tests 57/57 passing.
  - Known limits: quotation amounts show in the platform currency (the API sends no currency on a quotation; checkout shows the real one); no web page to add a Place yet (app#444), so the picker points to the mobile app.
  - Real test (2026-12-04), this branch's web on a second local server against a second local API: own idea at a Place sent, accepted, quoted (₱1,620 with fees), accepted, paid to checkout at the quoted total; Stripe payment not completed. Bugs it found, fixed with tests: a request for today started at midnight (the API refuses a past start; now the next full hour); a venue quotation with only the venue couldn't be sent; dates read in UTC (a day early at midnight); checkout showed a default time.
  - Checks on the final code: `validate`, `lint` (0 errors), `type-check`, `test` (225 files, 1,642 tests), `build` passed; commit `eb616b0a`; PR app#485 merged, combined `staging` CI passed.
- **Next steps:** none in this task. Open for rmValdez: own ideas with an Event Foxer who has no services or gear can't be quoted (API v1 scope); package and venue requests with seeded non-UUID ids are refused by the API's UUID check (API follow-up). Mobile mobile#534 is next in the epic.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-app`: `feat/match-requests-quotations` (merged via PR app#485; branch and worktree `active_workspace/_wt-match-requests-web` kept, with a gitignored local `.env`).
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-app#445` (https://github.com/FORHU/fox-passport-republic-app/issues/445), board `Dev - Done`, closed (merged to staging). Epic api#517.
- **Blockers and open questions:** none blocking. Testing end to end on the dev site needs the shared staging migrations (see [payment-settlement](../../../../tasks/rmValdez/payment-settlement.md)) and a release.
- **Last verified:** 2026-12-04

## Objective

Move the website's match flow from the legacy `POST /v1/matches` (creates the Event and charges at once) to `/v1/match-requests`: a package, Venue or Place is required, the Mayor and Foxer agree first, own ideas get a quotation, and the Citizen pays only after accepting. This also brings match notifications to the website.

## Affected repositories

- `fox-passport-republic-app`: match page, request page, inbox, quotation builder, Place picker, notification links.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/rmValdez/2026-12-04-match-requests-quotations/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/rmValdez/2026-12-04-match-requests-quotations/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/rmValdez/2026-12-04-match-requests-quotations/diagrams.md)

## Requirements

[places-match-requests-stamps.md](../../../../requirements/places-match-requests-stamps.md) (approved 2026-11-26).

- **In scope:** match request submit (package, Venue, Place), request page, Mayor and Foxer inbox, quotations (send, accept, decline), pay after acceptance, notification links, a minimal Place picker.
- **Out of scope:** Place management (app#444), mobile (mobile#534), API changes, removing the legacy API endpoints.

## Acceptance criteria

- Match page sends a package id, a Venue or a Place; can't send without a location.
- Own idea with a Place; quotation view, accept and decline; pay after acceptance.
- Foxer inbox shows waiting for the Mayor, quotation sent, expired.
- No new match goes through `POST /v1/matches` from the web.

## Testing requirements

Hook and component tests for the submit body per kind, location rule, quotation accept and decline, pay with and without `clientSecret`; `pnpm validate`, `lint`, `type-check`, `test`, `build`.

## Dependencies and open questions

- API api#525 and api#526: merged to API `staging`.
- Open questions: [architecture.md](../../deliverables/rmValdez/2026-12-04-match-requests-quotations/architecture.md) section 7.

## Implementation notes

## QA outcomes

## Known limitations

## Permanent documentation updated
