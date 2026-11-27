---
title: Pick several venue photos at once (mobile#499)
status: done
updated: 2026-11-27
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Pick several venue photos at once (mobile#499)

## Status and resume point

- **State:** done (code and automated checks; waiting for review and merge)
- **Done so far:**
  - From the QA backlog; card to In progress; branch `feat/venue-photos-multi` from `staging` in a worktree at `active_workspace/fox-passport-republic-mobile-photos` (eyyannnn, 2026-11-27)
  - Multi-photo picker for the room left (5 in all); `addPhotos` uploads in order with preview tiles and spinners; one failing is left out and counted, the rest kept (eyyannnn, 2026-11-27)
  - Controller and screen tests; analyze clean, isolation OK, `flutter test` 2012 passed (eyyannnn, 2026-11-27)
  - PR [mobile#547](https://github.com/FORHU/fox-passport-republic-mobile/pull/547) → `staging` (`Closes #499`), linked, card in Dev - Done; no conflict with mobile#546; CI `build_and_test` passed (eyyannnn, 2026-11-27)
- **Next steps:**
  1. Review of mobile#547; on merge, card to Merged at staging; remove the worktree.
  2. Next QA backlog: #501 (venue drafts: auto-save, keep progress and photos).
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-mobile`: `feat/venue-photos-multi` (pushed, worktree), clean
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** `fox-passport-republic-mobile#499` (https://github.com/FORHU/fox-passport-republic-mobile/issues/499), board status `Dev - Done`
- **Blockers and open questions:** none. Not tried on a phone.
- **Last verified:** 2026-11-27

## Objective

Venue owners pick several photos in one go, see them while they upload, and keep what is already there.

## Affected repositories

- `fox-passport-republic-mobile`: spaces (venue studio photos step).

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/eyyannnn/2026-11-27-venue-photos-multi/architecture.md)
- **Deliverables:** [`deliverables.md`](../../../../deliverables/eyyannnn/2026-11-27-venue-photos-multi/deliverables.md)
- **Diagrams:** [`diagrams.md`](../../../../deliverables/eyyannnn/2026-11-27-venue-photos-multi/diagrams.md)
