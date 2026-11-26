---
title: Event venue rule on web and mobile (app#427)
status: done
updated: 2026-11-26
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Event venue rule on web and mobile (app#427)

## Status and resume point

- **State:** done
- **Done so far:**
  - Checked teammates' work: nobody else on app#427; nearby work listed in the architecture (rmValdez, 2026-11-26).
  - Issue moved to `In progress`; branches created from `staging`; deliverables written (rmValdez, 2026-11-26).
  - Web: no Optional toggle on the venue line; venue always sent as required; publish and edit stop with the API's message when the venue can't be attached; booking never offers to remove the venue; venue name shown with the city on the public event page and (once the API sends it) on event cards. Two tests added to `useHostEventEdit.test.ts` (rmValdez, 2026-11-26).
  - Mobile: Event Studio has no Optional switch on the venue and saves it as required; a venue read from the API is never optional; booking never excludes it; venue name shown on the public event page. Two tests updated, one added (rmValdez, 2026-11-26).
  - Checks, web: validate pass, lint pass, type-check pass, build pass, tests 1302 pass / 1 pre-existing failure (`permissions.test.ts` compares with the API clone, which has one more permission from RR-8). Mobile: analyze 0 errors/warnings (14 pre-existing infos, none in changed files), format clean, 1958 tests pass, no cross-feature imports, gen-l10n not needed (no copy changes). Code review: no blockers (rmValdez, 2026-11-26).
  - Committed (app `a37d4790`, mobile `a913d66`), pushed, PRs opened to `staging`: [app#440](https://github.com/FORHU/fox-passport-republic-app/pull/440) (`Closes #427`), [mobile#528](https://github.com/FORHU/fox-passport-republic-mobile/pull/528) (rmValdez, 2026-11-26).
- **Next steps:** none. Delivered: app#440 and mobile#528 merged to `staging` 2026-11-26; app#427 closed, board `Merged at staging`. Follow-up (not in this task): API package list to send the venue's `name` for event cards.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-app`: `feat/event-venue-rule` from `staging` `5c5aff22`; `fox-passport-republic-mobile`: `feat/event-venue-rule` from `staging` `da54c8d`. merged to `staging` (kept).
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-app#427` (https://github.com/FORHU/fox-passport-republic-app/issues/427), closed, board `Merged at staging`. Epic `fox-passport-republic-api#477`.
- **Blockers and open questions:** none.
- **Last verified:** 2026-11-26

## Objective

Web and mobile follow the [event venue rule](../../requirements/event-venue-rule.md): a package's venue is never optional or removable, a failed venue attach stops the save, the API's `VENUE_REQUIRED` message is shown, and the venue shows wherever the event's location is public.

## Affected repositories

- `fox-passport-republic-app`: Event Builder, event edit, booking configuration, public event pages.
- `fox-passport-republic-mobile`: Event Studio, booking, public event pages.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/rmValdez/2026-11-26-event-venue-rule-clients/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/rmValdez/2026-11-26-event-venue-rule-clients/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/rmValdez/2026-11-26-event-venue-rule-clients/diagrams.md)

## Requirements

- **In scope:** app#427's four acceptance criteria, web and mobile.
- **Out of scope:** API changes (api#504), database constraints (api#482), a venue for match requests with no package (open decision on the epic task).
