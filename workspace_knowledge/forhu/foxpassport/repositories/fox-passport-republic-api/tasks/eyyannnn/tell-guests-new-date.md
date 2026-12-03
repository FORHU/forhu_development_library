---
title: Tell a booking's guests when its date changes (api#588)
status: done
updated: 2026-12-03
created_by: eyyannnn
updated_by: [eyyannnn]
owner: eyyannnn
---

# Tell a booking's guests when its date changes (api#588)

## Status and resume point

- **State:** done (merged into `staging` in api#589, 2026-12-03)
- **Done so far:**
  - Found in a loophole review: a booking moving to a new date told only the citizen, host and Suppliers, so guests and people who joined could turn up on the old date (eyyannnn, 2026-12-03)
  - Two paths move a booking's date: a venue approving an edit request on a direct venue booking (`BookingEditRequestSvc.applyChange`) and a citizen accepting a package event's reschedule (`EventRescheduleSvc.accept`) (eyyannnn, 2026-12-03)
  - Issue api#588 created and on board 29, with the developer's approval of the draft (eyyannnn, 2026-12-03)
  - Built on the api#586 branch: `booking-guest-notice.ts` refactored into one `tellGuests` with `tellGuestsCancelled` and `tellGuestsNewDate`; `sendGuestEventMovedEmail`; called after both date changes commit (eyyannnn, 2026-12-03)
  - tsc, eslint, validate, validate:rbac clean; date-change approval test added to `booking.cancel-tells-guests.http.spec.ts`, reschedule spec checks the new start; 52 related test files passed (545) (eyyannnn, 2026-12-03)
  - PR [api#589](https://github.com/FORHU/fox-passport-republic-api/pull/589) → `staging`, `Closes #588`, merge after api#586; board card Dev - Done (eyyannnn, 2026-12-03)
- **Next steps:**
  1. Merge api#586 first, then review and merge api#589 (manual).
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-api`: `fix/tell-guests-new-date` from `fix/tell-guests-when-cancelled` (worktree `active_workspace/fox-passport-republic-api-door-seeder`; pushed)
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** `fox-passport-republic-api#588` (https://github.com/FORHU/fox-passport-republic-api/issues/588), board status `Merged at staging`, closed (merged to staging)
- **Blockers and open questions:** guests with only a name can't be reached. Emails not sent for real (mocked). No phone push. Not tried in the apps.
- **Last verified:** 2026-12-03

## Objective

Nobody on a booking's guest list turns up on the old date after it moves.

## Acceptance criteria

- When a venue approves a new date, or a citizen accepts a package event's new date, each guest with an account who hasn't declined gets an in-app notice with the new day.
- A guest listed only by email gets an email.
- The citizen is not told twice; a declined guest is not told.
- A failed notice never undoes the change.
