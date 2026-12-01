---
title: Private or public when booking, off by default (mobile#561)
status: done
updated: 2026-12-01
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Private or public when booking (mobile#561)

## Status and resume point

- **State:** done (code and automated checks; waiting for review and merge, after mobile#560 and api#548)
- **Done so far:**
  - "Who can come?" step behind `PUBLIC_EVENTS` (off); saved after booking with a retry (eyyannnn, 2026-12-01)
  - 175 targeted tests passed; analyze, format and isolation clean (eyyannnn, 2026-12-01)
  - Full suite 2143 passed; PR [mobile#562](https://github.com/FORHU/fox-passport-republic-mobile/pull/562) → `staging`, linked, CI passed (eyyannnn, 2026-12-01)
- **Next steps:**
  1. Review of mobile#562, merge after mobile#560 and api#548; keep `PUBLIC_EVENTS` off.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-mobile`: `feat/booking-visibility` (worktree `active_workspace/fox-passport-republic-mobile-visibility`, on top of `feat/booking-guest-list`, pushed, clean)
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** `fox-passport-republic-mobile#561` (https://github.com/FORHU/fox-passport-republic-mobile/issues/561), board status `Dev - Done`
- **Blockers and open questions:** keep `PUBLIC_EVENTS` off: the owner's agreement before payment isn't built. The calendar legend on the dates step overflows at 360 wide with large text (existing). Not tried on a phone.
- **Last verified:** 2026-12-01

## Objective

A citizen can choose private or public while booking, hidden until public events are agreed.

## Affected repositories

- `fox-passport-republic-mobile`: booking flow, shared visibility, app config.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/eyyannnn/2026-12-01-booking-visibility/architecture.md)
- **Deliverables:** [`deliverables.md`](../../../../deliverables/eyyannnn/2026-12-01-booking-visibility/deliverables.md)
- **Diagrams:** [`diagrams.md`](../../../../deliverables/eyyannnn/2026-12-01-booking-visibility/diagrams.md)
