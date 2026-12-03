---
title: Close a guest list and show it to the host (mobile#563)
status: done
updated: 2026-12-02
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Close a guest list and show it to the host (mobile#563)

## Status and resume point

- **State:** done (code and automated checks; waiting for review and merge, after mobile#560 and api#551)
- **Done so far:**
  - Close and reopen, host's view, and a way in from the booked event and the calendar; 797 targeted tests passed; analyze clean (eyyannnn, 2026-12-01)
  - Full suite 2147 passed; PR [mobile#564](https://github.com/FORHU/fox-passport-republic-mobile/pull/564) → `staging`, linked, CI passed, trial merges with #560 and #562 clean (eyyannnn, 2026-12-01)
- **Next steps:**
  1. Review of mobile#564, merge after mobile#560 and api#551; phone check.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-mobile`: `feat/close-guest-list` (worktree `active_workspace/fox-passport-republic-mobile-close-guests`, on top of `feat/booking-guest-list`, `1bcaf31`, pushed, clean)
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** `fox-passport-republic-mobile#563` (https://github.com/FORHU/fox-passport-republic-mobile/issues/563), board status `Merged at staging`
- **Blockers and open questions:** no screen for the door team: [mobile#565](https://github.com/FORHU/fox-passport-republic-mobile/issues/565) created 2026-12-02 (To-Do, Size M; booking code first, then its list; guests checked in only with their own code). PRs #560, #562, #564 and api#542, #548, #551 merged 2026-12-01; cards moved to Merged at staging 2026-12-02. Not tried on a phone.
- **Last verified:** 2026-12-01

## Objective

The citizen can close and reopen a guest list, and the event's host can see a closed one.

## Affected repositories

- `fox-passport-republic-mobile`: shared guests, booked event page, calendar.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/eyyannnn/2026-12-01-close-guest-list/architecture.md)
- **Deliverables:** [`deliverables.md`](../../../../deliverables/eyyannnn/2026-12-01-close-guest-list/deliverables.md)
- **Diagrams:** [`diagrams.md`](../../../../deliverables/eyyannnn/2026-12-01-close-guest-list/diagrams.md)
