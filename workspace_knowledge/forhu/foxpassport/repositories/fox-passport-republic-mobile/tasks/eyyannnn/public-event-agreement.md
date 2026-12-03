---
title: Venue owner and Event Foxer agree before an event goes public (mobile#571)
status: done
updated: 2026-12-03
created_by: eyyannnn
updated_by: [eyyannnn]
owner: eyyannnn
---

# Venue owner and Event Foxer agree before an event goes public (mobile#571)

## Status and resume point

- **State:** done (local checks passed; CI on mobile#576 running at checkpoint; waiting for review and merge)
- **Done so far:**
  - Stacked on mobile#575 (C), as for C (eyyannnn, 2026-12-02)
  - Found: the booking flow paid first and saved who can come after, so a public booking would be paid before any owner was asked; changed so it sends a request instead (eyyannnn, 2026-12-02)
  - Built: shared agreements data, owner requests (agree, change terms, decline), citizen agreement page (every state), booking flow request, payDue, notification routes; fixed in testing: a status overflowing on a narrow phone, and the decline sheet's controller disposed while closing (eyyannnn, 2026-12-02)
  - Added to the same PR (2026-12-03, by the developer's choice): "Ask again" and "Find another venue" on the didn't-answer screen (26). The API drops the terms when a request runs out, so "Ask again" opens the "Who can come?" step in a sheet (moved to `lib/shared/visibility/` so both features can use it) and saving a public listing asks everyone afresh; "Find another venue" opens Search on Venues. Neither shows after a decline or once paid. Analyze clean; 3 new tests; 83 targeted tests passed (eyyannnn, 2026-12-03)
  - Analyze (0 issues), format and isolation clean; new tests 19; booking visibility test updated (10); two string keys collided with Spaces ones and were renamed; full suite 2228 passed (eyyannnn, 2026-12-02)
  - PR [mobile#576](https://github.com/FORHU/fox-passport-republic-mobile/pull/576) → `staging`, `Closes #571`, stacked on mobile#575; CI running (eyyannnn, 2026-12-02)
- **Next steps:**
  1. CI on mobile#576; review; merge after mobile#573, mobile#575 and api#582.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-mobile`: `feat/public-event-agreement` (worktree `active_workspace/fox-passport-republic-mobile-agreement`, from `origin/feat/public-event-people`, `09ca73f`, pushed)
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** `fox-passport-republic-mobile#571` (https://github.com/FORHU/fox-passport-republic-mobile/issues/571), board status `Dev - Done`
- **Blockers and open questions:** merge order mobile#573, mobile#575, then this; API api#582. Owners reach requests only through notifications (no menu entry yet). Not tried on a phone.
- **Last verified:** 2026-12-03

## Objective

Choosing Public sends the venue owner (and Event Foxer) a request they answer in the app; the citizen pays only once everyone agreed.

## Affected repositories

- `fox-passport-republic-mobile`: shared agreements, public events pages, booking flow, payments, notifications.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/eyyannnn/2026-12-02-public-event-agreement-mobile/architecture.md)
- **Deliverables:** [`deliverables.md`](../../../../deliverables/eyyannnn/2026-12-02-public-event-agreement-mobile/deliverables.md)
- **Diagrams:** [`diagrams.md`](../../../../deliverables/eyyannnn/2026-12-02-public-event-agreement-mobile/diagrams.md)
