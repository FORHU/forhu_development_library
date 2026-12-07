---
title: Removing someone who joined a public event gives the spot back and tells them (api#590)
status: done
updated: 2026-12-03
created_by: eyyannnn
updated_by: [eyyannnn]
owner: eyyannnn
---

# Removing someone who joined a public event gives the spot back and tells them (api#590)

## Status and resume point

- **State:** done (merged into `staging` in api#591, 2026-12-03)
- **Done so far:**
  - Found in a loophole review: removing a person who joined a public event didn't return their spot, didn't tell them, and worked after the event started (eyyannnn, 2026-12-03)
  - Issue api#590 created and on board 29, with the developer's approval of the draft (no guest removed after the start, invited guests included) (eyyannnn, 2026-12-03)
  - Built: `BookingRepo.removeAttendee` gives a joiner's spot back in the same transaction; `BookingSvc.removeAttendee` refuses after the start (409) and sends `PUBLIC_EVENT_REMOVED` to a joiner (no link: they can't open the host's booking); `findAttendeeById` includes the event name (eyyannnn, 2026-12-03)
  - tsc, eslint, validate, validate:rbac clean; 3 new tests in `tests/booking.guest-list.http.spec.ts`; 24 booking and public event test files passed (249). Worktree's Prisma client regenerated for `staging` (eyyannnn, 2026-12-03)
  - PR [api#591](https://github.com/FORHU/fox-passport-republic-api/pull/591) → `staging`, `Closes #590`; board card Dev - Done (eyyannnn, 2026-12-03)
- **Next steps:**
  1. CI on api#591; review and merge (manual). api#584 and api#586 change other parts of the same booking files.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-api`: `fix/host-removes-joined-guest` from `origin/staging` (worktree `active_workspace/fox-passport-republic-api-public-events`, reused after api#567 merged; pushed)
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** `fox-passport-republic-api#590` (https://github.com/FORHU/fox-passport-republic-api/issues/590), board status `Merged at staging`, closed (merged to staging)
- **Blockers and open questions:** the apps may still offer Remove after the start (the API now refuses it). Not tried in the apps.
- **Last verified:** 2026-12-03

## Objective

A person who joined a public event is never silently taken off it, and the event never loses a place.

## Acceptance criteria

- Removing someone who joined gives their spot back and sends them an in-app notice.
- Removing an invited guest changes no open spots and sends no notice.
- No guest can be removed once the event has started.
