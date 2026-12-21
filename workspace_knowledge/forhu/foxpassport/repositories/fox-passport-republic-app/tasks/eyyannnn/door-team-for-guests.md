---
title: Guests see who runs the door, and who checked them in (app#511)
status: done
updated: 2026-12-21
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Guests see who runs the door, and who checked them in (app#511)

## Status and resume point

- **State:** done (app#519 merged into staging; the browser check was not done; closed 2026-12-21)
- **Done so far:**
  - Branch `feat/door-team-for-guests` from latest `origin/staging` in the clone `fox-passport-republic-app-notif`; card moved to In progress (eyyannnn, 2026-12-10)
  - `DoorTeamSection` in `src/shared/components/door-team`, on the booking page and the invitation page; wording matches the mobile app. 91 tests (door team, invitation, booking page, notifications), validate, eslint, tsc pass (eyyannnn, 2026-12-10)
  - Whole suite (1840 tests) and build passed; committed, pushed, PR app#519 opened, card moved to Dev - Done (eyyannnn, 2026-12-10)
- **Next steps:** check in a browser that a guest sees who runs the door; then mark done.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-app`: `feat/door-team-for-guests` from `origin/staging` (pushed; PR app#519)
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** `fox-passport-republic-app#511` (https://github.com/FORHU/fox-passport-republic-app/issues/511), closed, board status `Merged at staging`
- **Blockers and open questions:** the data comes from api#636, not yet merged; until then the section does not appear.
- **Last verified:** 2026-12-10

## Objective

A guest knows who runs the door, so a stranger with a phone can't pass as the door team.

## Deliverables & Architecture Reference

[deliverables/eyyannnn/2026-12-10-door-team-for-guests](../../../../deliverables/eyyannnn/2026-12-10-door-team-for-guests/)
