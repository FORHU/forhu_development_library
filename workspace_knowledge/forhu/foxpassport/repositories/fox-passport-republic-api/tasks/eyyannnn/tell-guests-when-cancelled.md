---
title: Tell a booking's guests when it is cancelled (api#585)
status: done
updated: 2026-12-03
created_by: eyyannnn
updated_by: [eyyannnn]
owner: eyyannnn
---

# Tell a booking's guests when it is cancelled (api#585)

## Status and resume point

- **State:** done (merged into `staging` in api#586, 2026-12-03)
- **Done so far:**
  - Found in a loophole review: a citizen's cancellation and a host's decline told only the citizen, the host and Suppliers, so guests and people who joined a public event kept a ticket that no longer works (eyyannnn, 2026-12-03)
  - Issue api#585 created and on board 29, with the developer's approval of the draft (auto-cancels of unpaid bookings left out) (eyyannnn, 2026-12-03)
  - Built: `src/modules/booking/booking-guest-notice.ts` (`tellGuestsCancelled`, best effort), `BookingRepo.findGuestsToTell` (not declined, never the citizen), `sendGuestEventCancelledEmail`; called from `notifyBookingCancelled` (both branches of `cancelWithRefunds`) and the host decline. `isDraft` only means the list isn't closed, so draft guests are told too (eyyannnn, 2026-12-03)
  - tsc, eslint, validate, validate:rbac clean; new `tests/booking.cancel-tells-guests.http.spec.ts` (2), host-decline spec checks it; 33 related test files passed (304). Worktree's Prisma client regenerated for `staging` (eyyannnn, 2026-12-03)
  - PR [api#586](https://github.com/FORHU/fox-passport-republic-api/pull/586) → `staging`, `Closes #585`; board card Dev - Done (eyyannnn, 2026-12-03)
- **Next steps:**
  1. CI on api#586; review and merge (manual). api#584 touches the same two booking files in other places.
  2. Follow-ups: [api#596](https://github.com/FORHU/fox-passport-republic-api/issues/596) tells guests when the system cancels an unpaid booking (To-Do); the guest emails go through the outbox in [api#570](https://github.com/FORHU/fox-passport-republic-api/issues/570) (acceptance item added 2026-12-03).
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-api`: `fix/tell-guests-when-cancelled` from `origin/staging` (worktree `active_workspace/fox-passport-republic-api-door-seeder`, reused after api#565 merged; pushed)
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** `fox-passport-republic-api#585` (https://github.com/FORHU/fox-passport-republic-api/issues/585), board status `Merged at staging`, closed (merged to staging)
- **Blockers and open questions:** guests with only a name can't be reached. The email was not sent for real (mocked in tests). No phone push. Not tried in the apps.
- **Last verified:** 2026-12-03

## Objective

Nobody on a cancelled booking's guest list turns up with a ticket that no longer works.

## Acceptance criteria

- When the citizen cancels or the host declines, each guest with an account who hasn't declined gets an in-app notice.
- A guest listed only by email gets an email.
- The citizen is not told twice; a declined guest is not told.
- A failed notice never fails the cancellation.
