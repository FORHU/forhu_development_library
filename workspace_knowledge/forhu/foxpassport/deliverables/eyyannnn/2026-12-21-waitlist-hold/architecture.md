---
created_by: eyyannnn
updated_by: []
updated: 2026-12-21
---

# Waitlist hold: architecture

**Issues:** api#865, mobile#744 · **PRs:** api#866, mobile#747

## Model
`Waitlist.offerExpiresAt DateTime?`: null while waiting in line; set to now + 2 h when a spot is held for that person. "Taken" spots on a package = bookings (not cancelled, summed guest counts) + live holds.

## API
- `WaitlistSvc.offerOpenSpots(templateId)`: in one transaction under `pg_advisory_xact_lock(hashtextextended('waitlist:<id>'))`: free = max − bookings − live holds; hold the next `free` waiting entries; then notify (`waitlist_spot_available`, metadata `offerExpiresAt`) and email with the end time. Called on a citizen's cancel (replaces `notifyFirstInLine`) and by the sweep.
- `WaitlistSvc.sweep()` (`jobs/waitlist-hold.job.ts`, every 5 min): delete lapsed holds (only the deleting instance notifies, `waitlist_hold_ended`), then offer for every package with waiting entries.
- `BookingSvc.bookFromTemplate`: `hasRoomFor` (holds for others count as taken); on success `WaitlistSvc.booked` removes the booker's entry.
- `GET /waitlist`, `GET /waitlist/me`: `offerExpiresAt` (null when none or lapsed). `GET /event-templates/browse/:id`: `currentAttendees` = taken spots.

## Mobile
- `WaitlistStatus.heldUntil/isHeld`, `WaitlistMembership.heldUntil`.
- Event page: `bookable` also when held; `waiting` only when not held; held notice with time.
- Bookings › Waitlist card shows the hold. Notification category and routing for `waitlist_hold_ended`.

## Collision analysis
- Several API instances: the advisory lock serialises offers per package; lapse removal is conditional (`offerExpiresAt <= now`), so one instance notifies.
- A holder booking while their hold lapses: the booking checks room first; the sweep may remove the entry after, which `booked` would have done anyway.
- Pre-existing: the capacity check before booking isn't in the booking transaction.
