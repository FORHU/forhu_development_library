---
title: Venue owner agrees before an event goes public, payment waits (api#578)
status: done
updated: 2026-12-03
created_by: eyyannnn
updated_by: [eyyannnn]
owner: eyyannnn
---

# Venue owner agrees before an event goes public, payment waits (api#578)

## Status and resume point

- **State:** done (merged into `staging` in api#582, 2026-12-03)
- **Done so far:**
  - Started from `staging` (api#567 and api#561 merged; api#559 closed) while C waits on api#581 and mobile#573 (eyyannnn, 2026-12-02)
  - Built: migration and models, parties, request on save, agree/decline/counter, accept terms (others re-asked), listing/joining/payment wait for agreement, lapse hold, 5-minute sweep (reminder, expiry, time to pay) (eyyannnn, 2026-12-02)
  - Fixed (2026-12-03, found in a loophole review): after a decline or no answer the booking used to be cancelled at the next booking read, because its 30-minute payment had long expired, so "Book as private" and the app's "Ask again" failed. Now the citizen has the time to pay (`PUBLIC_PAY_HOURS`) to book as private or ask again: the payment sweep leaves the booking alone for that window, the agreement sweep then cancels it and sends `PUBLIC_EVENT_DECIDE_LAPSED`, and the payment sweep can take it after the window if the agreement sweep is off. Expiry now records `answeredAt`; one decline drops the other party's open request (no second "didn't answer" notice); the decline and no-answer notices give the deadline; the citizen view returns `decideBy`. No migration. 4 new HTTP tests; tsc, eslint, validate and validate:rbac clean; payment, booking and public event tests 292 passed; full suite 3796 passed; pushed as `de89fc5` (eyyannnn, 2026-12-03)
  - validate, validate:rbac, lint (0 errors), build passed; new spec 12 tests; with public-events, visibility, payment-total, awaiting-suppliers, match-pricing and guest-list specs 81 passed (eyyannnn, 2026-12-02)
  - PR [api#582](https://github.com/FORHU/fox-passport-republic-api/pull/582) → `staging`, `Closes #578`; CI passed (eyyannnn, 2026-12-02)
- **Next steps:**
  1. Review and merge of api#582 (merge with api#581 for whichever lands second).
  2. C (mobile#570) once api#581 and mobile#573 merge; E (mobile#571) after this merges.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-api`: `feat/public-event-agreement` (worktree `active_workspace/fox-passport-republic-api-agreement`)
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** `fox-passport-republic-api#578` (https://github.com/FORHU/fox-passport-republic-api/issues/578), board status `Merged at staging`, closed (merged to staging)
- **Blockers and open questions:** overlaps api#581 in the public-event and visibility files (second to merge needs a merge). Timings are the unconfirmed defaults (24 h answer, 12 h reminder, 24 h to pay), as env settings. No phone push. Not tried in the apps.
- **Last verified:** 2026-12-03

## Objective

A public event is listed only after the venue owner (and the Event Foxer for a package) agrees, and the citizen pays only after that.

## Affected repositories

- `fox-passport-republic-api`: new `public-agreement` module and job, visibility, payment, public-event, a migration.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/eyyannnn/2026-12-02-public-event-agreement/architecture.md)
- **Deliverables:** [`deliverables.md`](../../../../deliverables/eyyannnn/2026-12-02-public-event-agreement/deliverables.md)
- **Diagrams:** [`diagrams.md`](../../../../deliverables/eyyannnn/2026-12-02-public-event-agreement/diagrams.md)
