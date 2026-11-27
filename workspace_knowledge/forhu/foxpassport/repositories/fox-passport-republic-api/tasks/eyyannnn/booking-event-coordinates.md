---
title: Booking: return the event's lat/lng on a confirmed booking
status: done
updated: 2026-11-27
created_by: eyyannnn
updated_by: [eyyannnn]
owner: eyyannnn
---

# Booking: return the event's lat/lng on a confirmed booking

## Status and resume point

- **Closed 2026-11-27 (eyyannnn):** status set to `done`. Every pull request below is merged into `staging` (checked on GitHub 2026-11-27). Phone checks and live-API checks are left to QA. Any follow-up ideas listed below are not part of this task.

- **State:** in review. PR #387 to `staging` (`Closes #283`) opened 2026-11-18 after merging `staging` into the branch; CI (lint, build, test) passes. The two owner rules below are still assumptions, stated in the PR. (eyyannnn, 2026-11-18)
- **Done so far:**
  - Checked the API: `GET /bookings/upcoming` (`BookingRepo.findUpcomingByUserId`, `include: { event: true }`) returns the Event scalars only. `Event` has no `lat`/`lng`; they are on `EventTemplate` (`prisma/schema/event.prisma`) and on `Venue` (`prisma/schema/catalog.prisma`). (eyyannnn, 2026-11-10)
  - Issue created and put on board 29 as In progress, Size S. (eyyannnn, 2026-11-10)
  - `src/modules/booking/booking.place.ts` (pure `placeOf` / `withPlace`): the booked venue's spot, else the event template's, else null; null for every status but `confirmed`. `BookingRepo.findByUserId` and `findUpcomingByUserId` load the venue line (reserving statuses, `included`) and the template's lat/lng; `BookingSvc.getUserBookings` / `getUpcomingBookings` map through `withPlace`, so the answer adds `event.lat` / `event.lng` and drops the helper rows. (eyyannnn, 2026-11-10)
  - Cache: no change needed. Every booking write goes through `BookingRepo.retiring`, which bumps the cache version, so a pending-to-confirmed change cannot serve old coordinates; a test pins it. (eyyannnn, 2026-11-10)
  - `tests/booking.place.spec.ts`: 16 tests. Ran the real query on the local dev database: pending and cancelled give null, confirmed event packages give the template's spot. No confirmed venue booking existed in the three accounts sampled, so venue-first is covered by unit tests only. (eyyannnn, 2026-11-10)
- **Next steps:**
  1. Get the owner's answer on the two rules below; adjust `booking.place.ts` if they differ.
  2. Commit, push and open the PR to `staging` (`Closes #283`) when the user says so; then tell mobile (PR #364, merged) the fields are live.
  3. Decide what to do about the issue text: it says "single-booking read" and "only the owner"; only the two ticket reads changed, and `/bookings/user/:userId` is also open to admins with `bookings:read:all`, as before.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; API: `feat/booking-event-coordinates` (from `origin/staging` `5a93126`; committed as `f93edba` "feat(booking): send event coordinates on a user's bookings" on 2026-11-11, working tree clean, not pushed).
- **Issues:** `fox-passport-republic-api#283` (https://github.com/FORHU/fox-passport-republic-api/issues/283), board status `In progress`, Size S.
- **Blockers and open questions:**
  - Source order (venue, then template) is my assumption; confirm with the repository owner if an event can have both.
  - Reveal rule is `confirmed` only; confirm that "after booking" in the app's location card does not mean pending too.
- **Last verified:** 2026-11-10. `pnpm validate`, `validate:rbac`, `lint`, `build` pass; `pnpm test` 1726 pass, 9 fail, 188 skipped. The same 9 fail on a clean `origin/staging` (7 files: auth and DB integration specs; `users.commissionPct` missing in the DB they use), so they are pre-existing, not from this change.

## Objective

Mobile Directions opens the phone's maps app at the exact spot, but the booking response has no coordinates, so it falls back to a name and town search. Return the event's coordinates on a confirmed booking.

## Affected repositories

- `fox-passport-republic-api`: the booking read and its repository query. Mobile already reads the fields (`fox-passport-republic-mobile` PR #364).

## Requirements

- **In scope:** `event.lat` and `event.lng` on the upcoming-bookings read and the single-booking read the app uses; `confirmed` only; cache stays correct.
- **Out of scope:** street address text; public catalog responses; mobile changes.

## Acceptance criteria

See issue #283.

## Testing requirements

`pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test`, `pnpm build`, plus new tests for confirmed with venue, confirmed with only template, confirmed with neither, and pending.

## Dependencies and open questions

Mobile PR #364 (merged into `staging` 2026-11-10) is the consumer; it works without this change.

## Implementation notes

None yet.

## QA outcomes

- `pnpm validate`: passed. `pnpm validate:rbac`: passed. `pnpm lint`: passed. `pnpm build`: passed.
- `pnpm test`: 9 failed, 1726 passed, 188 skipped. Pre-existing: the same 9 tests fail on a clean `origin/staging` worktree (adhoc-marketplace.http, admin-itemized-refund, auth.role-input, auth.session-replace, availability.integration, backfill-eventfoxer-commission, better-auth.brute). New `tests/booking.place.spec.ts` (16) passes.
- Real query on the local dev database: ran, results as in Done so far.

## Known limitations

None yet.

## Permanent documentation updated

None yet.
