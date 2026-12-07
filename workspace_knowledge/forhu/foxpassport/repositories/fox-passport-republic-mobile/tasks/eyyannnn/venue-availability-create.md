---
title: Closed days in venue creation (mobile#506)
status: done
updated: 2026-11-27
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Closed days in venue creation (mobile#506)

## Status and resume point

- **State:** done for the agreed scope (code and automated checks; waiting for review and merge). #506 stays partly open: weekly opening days, hours and time slots need the API.
- **Done so far:**
  - Scope chosen by eyyannnn: the closed-days calendar (eyyannnn, 2026-11-27)
  - Availability step between Pricing and Review: tap a day to close it, again to open it; a new venue sends `blockedDates`; a saved venue closes and opens days at once through `/venues/:id/blocked-dates` and shows booked days (eyyannnn, 2026-11-27)
  - Tests; analyze clean, isolation OK, `flutter test` 2012 passed (eyyannnn, 2026-11-27)
  - PR [mobile#551](https://github.com/FORHU/fox-passport-republic-mobile/pull/551) → `staging` (`Part of #506`), linked, card in Dev - Done; CI `build_and_test` passed (eyyannnn, 2026-11-27)
- **Next steps:**
  1. Review of mobile#551; on merge, card to Merged at staging; remove the worktree.
  2. Weekly opening days and hours need an API field that booking checks: raise with the API team.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-mobile`: `feat/venue-availability-create` (pushed, worktree `active_workspace/fox-passport-republic-mobile-availability`), clean
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** `fox-passport-republic-mobile#506` (https://github.com/FORHU/fox-passport-republic-mobile/issues/506), board status `Dev - Done`
- **Blockers and open questions:** hours and time slots wait for the API. Not tried on a phone.
- **Last verified:** 2026-11-27

## Objective

Venue owners choose the days their venue is closed while creating it; booking already refuses those days.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/eyyannnn/2026-11-27-venue-availability-create/architecture.md)
- **Deliverables:** [`deliverables.md`](../../../../deliverables/eyyannnn/2026-11-27-venue-availability-create/deliverables.md)
- **Diagrams:** [`diagrams.md`](../../../../deliverables/eyyannnn/2026-11-27-venue-availability-create/diagrams.md)
