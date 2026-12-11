---
title: Verified Citizen priority booking window (api#675) - architecture
created_by: rmValdez
updated_by: []
updated: 2026-12-11
status: approved (owner, 2026-12-11)
---

# Architecture: Verified Citizen priority booking window (api#675)

## Owner decision (2026-12-11)

- **Priority Access + Public Access. Early Bird removed.** No dependency on Level 1, Level 5, XP or perks (Citizen levels were retired by the rewards revision, [xp-and-coins.md](../../../requirements/xp-and-coins.md)).
- **Eligibility for the priority window:** a Citizen with a verified identity, reusing the existing mechanism (`User.identityVerifiedAt`, set when an admin approves an `IdentityVerification`). No new verification system.
- Paid membership: out of scope. Priority Access never bypasses payment.
- Legacy perk records (`early_bird`, `priority_access` in `Passport.perks`) are not deleted; they no longer grant any booking or payment privilege.

## Before (`staging` af80ed8)

- `EventTemplate.publicOpenAt` exists but no endpoint writes it.
- `BookingSvc.createBooking` (event path): before `publicOpenAt`, only `early_bird` perk holders can book.
- `bookFromTemplate` creates the Event and reserves inventory **before** calling `createBooking`, so a window refusal there would leave an Event and reservations behind.
- `User.identityVerifiedAt` is display-only (a "Verified" badge).

## After

### Data

One new nullable column on `event_templates`: `priorityOpenAt DateTime?`. `publicOpenAt` already exists. Migration adds a nullable column only: no backfill, no lock concern.

### Configuration rules (checked when the Event Foxer saves; 400 `BOOKING_WINDOW_INVALID`)

| Saved values | Result |
|---|---|
| neither date | allowed: current booking behaviour |
| `publicOpenAt` only | allowed: nobody books before it |
| `priorityOpenAt` and `publicOpenAt`, priority **earlier** | allowed |
| `priorityOpenAt` without `publicOpenAt` | refused |
| `publicOpenAt` on or before `priorityOpenAt` | refused |

Update validates the merged result (request values over stored ones), so clearing `publicOpenAt` while `priorityOpenAt` is stored is refused. Both dates can be cleared with `null`.

### Who may book now (`src/modules/booking/booking-window.ts`, pure)

`bookingWindowDecision(template, { identityVerified }, now)`:

- no `publicOpenAt`: open;
- `now >= publicOpenAt`: open (public window);
- `priorityOpenAt` set, `now >= priorityOpenAt`, and identity verified: open (priority window);
- otherwise refused, with the date it opens for this person (`priorityOpenAt` if verified and not yet reached, else `publicOpenAt`).

`BookingSvc.assertBookingWindow(userId, template)` reads `identityVerifiedAt` and throws 403 `BOOKING_NOT_OPEN`, message naming the date (and "verified members" when the priority window is open but the person isn't verified).

### Where it is checked

- `bookFromTemplate`: immediately after the template is loaded, before capacity, Foxer-blocked check, pricing, Event creation and reservations. A refusal has no side effects.
- `createBooking` event path: the inline `early_bird` block is replaced by the same check (defence in depth; that path books your own event only since api#672).

### Who configures

The package owner, through the existing `POST /event-templates` and `PUT /event-templates/:id` (owner already enforced in `updateTemplate`). Both accept `priorityOpenAt` and `publicOpenAt` (`Joi.date().iso().allow(null)`). Added to `HISTORY_FIELDS`. Not a review trigger.

### Read side

Template detail reads return both dates so web and mobile can show them.

## Unchanged

Payment, capacity, host approval, availability, inventory reservation, own-event authorization, cancellation. `priority_access` / `early_bird` perk rows stay in the database and in `PERK_THRESHOLDS` (separate migration decision); nothing reads them for booking.

## Tests

- Pure rule: every row of both tables above, eligible and ineligible Citizens, boundary instants.
- `bookFromTemplate` refused before its window: no Event created, no reservation, no payment call.
- Verified Citizen books in the priority window; unverified refused; both book after public.
- No window configured: booking behaves as before (regression).
- Legacy `priority_access` / `early_bird` holders without verified identity are refused in the priority window, and their booking is never confirmed unpaid.
- Concurrency: two bookings racing for the last capacity/inventory slot inside the priority window: the existing reservation guard still lets only one through.
- Owner-only configuration: another user's `PUT` is refused.

## Out of scope (follow-up issues)

- Web: the two date pickers in the package builder; opening dates on the package page.
- Mobile: opening dates on the package page; booking button state.

## Risks and notes

- Identity verification now unlocks a booking privilege, which makes ID documents more valuable. Their storage is still the open audit item SEC-03 (api#679, private bucket); this task doesn't change it.
- The `User.identityVerifiedAt` schema comment ("never a booking requirement") is updated to say it gates the priority window only.
