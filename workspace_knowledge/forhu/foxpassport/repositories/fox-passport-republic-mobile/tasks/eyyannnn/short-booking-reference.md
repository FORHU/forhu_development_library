---
title: Shorten and centre the booking reference (mobile#496)
status: done
updated: 2026-11-27
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Shorten and centre the booking reference (mobile#496)

## Status and resume point

- **State:** done (code and automated checks; waiting for review and merge)
- **Done so far:**
  - From the QA backlog; screen found from the QA screenshot (item booking "You're booked"); card to In progress; branch `fix/short-booking-reference` from `staging` in a worktree at `active_workspace/fox-passport-republic-mobile-reference` (eyyannnn, 2026-11-27)
  - A bare booking id shows as `#` + 8 characters; ticket codes unchanged; centred on its own line; display only (eyyannnn, 2026-11-27)
  - Unit and widget tests; analyze clean, isolation OK, `flutter test` 2011 passed; merges cleanly with all my open mobile PRs (eyyannnn, 2026-11-27)
  - PR [mobile#550](https://github.com/FORHU/fox-passport-republic-mobile/pull/550) → `staging` (`Closes #496`), linked, card in Dev - Done; CI `build_and_test` passed (eyyannnn, 2026-11-27)
- **Next steps:**
  1. Review of mobile#550; on merge, card to Merged at staging; remove the worktree.
  2. Separately: mobile#536 and #538 conflict on one import in `role_application.dart`; after the first merges, merge `staging` into the other and keep both imports.
  3. Next QA backlog: #506 (availability in venue creation), then #502 (check the API's cancellationType first).
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-mobile`: `fix/short-booking-reference` (pushed, worktree), clean
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** `fox-passport-republic-mobile#496` (https://github.com/FORHU/fox-passport-republic-mobile/issues/496), board status `Dev - Done`
- **Blockers and open questions:** none. Not tried on a phone.
- **Last verified:** 2026-11-27

## Objective

A booking reference people can read: short, centred, and still tied to the full booking.

## Affected repositories

- `fox-passport-republic-mobile`: booking (item and venue/event confirmations).

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/eyyannnn/2026-11-27-short-booking-reference/architecture.md)
- **Deliverables:** [`deliverables.md`](../../../../deliverables/eyyannnn/2026-11-27-short-booking-reference/deliverables.md)
- **Diagrams:** [`diagrams.md`](../../../../deliverables/eyyannnn/2026-11-27-short-booking-reference/diagrams.md)
