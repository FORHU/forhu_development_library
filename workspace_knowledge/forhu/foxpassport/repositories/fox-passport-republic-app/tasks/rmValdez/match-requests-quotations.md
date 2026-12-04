---
title: Match requests with Venue, Place and quotations on web
status: active     # active until State is done, then archived
updated: 2026-12-04
created_by: rmValdez   # who created this task record
updated_by: []                  # everyone who changed it after it was created; add yourself, never remove anyone
owner: rmValdez        # who is working on it now; change it when someone takes over
---

# Match requests with Venue, Place and quotations on web

## Status and resume point

- **State:** in progress, paused until [api#613](https://github.com/FORHU/fox-passport-republic-api/pull/613) (api#608, who may send and receive match requests) merges to `staging` (rmValdez, 2026-12-04)
- **Done so far:**
  - Task started: `feat/match-requests-quotations` from `origin/staging` (`40f09cb7`) in a separate worktree, `active_workspace/_wt-match-requests-web`, because the main app clone holds uncommitted e2e work on `test/e2e-feature-suite` (left untouched); app#445 moved to `In progress` (rmValdez, 2026-12-04).
  - Deliverables package written from the API on `staging` (routes, schema, validation) and the current web match code (rmValdez, 2026-12-04).
- **Next steps:**
  0. After api#613 merges: merge `origin/staging` into the worktree branch; the UI shows sending only to Citizens and lists only Event Foxers as recipients (requirements 13a, 13b). The worktree has no `node_modules` yet (`pnpm install` there before running it).
  1. Phase 1: API response shapes and notification type read and recorded in architecture section 5 (rmValdez, 2026-12-04). Decide the open questions in [architecture.md](../../deliverables/rmValdez/2026-12-04-match-requests-quotations/architecture.md) section 7 with rmValdez.
  2. Phase 2: API client and hooks; phase 3: UI ([plan](../../deliverables/rmValdez/2026-12-04-match-requests-quotations/deliverables.md)).
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-app`: `feat/match-requests-quotations` (worktree `active_workspace/_wt-match-requests-web`, not pushed, clean).
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-app#445` (https://github.com/FORHU/fox-passport-republic-app/issues/445), board `In progress`. Epic api#517.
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
