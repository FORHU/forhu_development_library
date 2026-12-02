---
title: Owner agrees before an event goes public, architecture
status: active
updated: 2026-12-02
created_by: eyyannnn
updated_by: []
---

# Owner agrees before an event goes public: architecture (api#578)

## Change

- **Migration (additive):** `public_event_agreements` (one row per party: role `venue_owner`/`event_foxer`, status `pending|agreed|declined|countered|expired`, proposed open spots and notes, reason, deadline, reminded, answered); listing `agreedAt`, `payBy`, `notes` (house rules). Existing listings backfilled as agreed.
- **Who agrees:** the Mayor of each venue on the booking (else the event's approved venue), and the template owner for a package; never the citizen. A Place has nobody to ask, so it's agreed at once.
- **`BookingVisibilitySvc.set`:** a new or changed public listing (name, description or open spots) asks everyone again (deadline `PUBLIC_AGREEMENT_HOURS`, 24); going private drops what was waiting. Nothing happens while `PUBLIC_EVENTS` is off.
- **`/v1/public-agreements`:** `GET /` (requests waiting for me), `POST /:id/agree|decline|counter`, `GET /booking/:bookingId` (citizen's view), `POST /booking/:bookingId/accept` (accept changed terms; everyone who had agreed is asked again).
- **Agreed:** `agreedAt`; an unpaid booking gets `payBy` (`PUBLIC_PAY_HOURS`, 24) and its `expiresAt`. Listed and joinable only once agreed (and paid, as before).
- **Payment:** `createPaymentIntent` refuses `AWAITING_AGREEMENT` and `PAY_DEADLINE_PASSED`.
- **Lapsing:** the stale-payment sweep holds a booking with an open agreement, or inside its time to pay.
- **Job (every 5 min, while on):** reminder once after `PUBLIC_AGREEMENT_REMINDER_HOURS` (12); past deadline = expired (listing removed, citizen told); unpaid past `payBy` = cancelled (`BookingRepo.cancelUnpaid`).
- **Decline or no answer:** the listing is removed, so the booking is private and can still be paid.

## Collisions

- api#581 (B) edits the same public-event and visibility files; the second to merge needs a merge.
- Notification dates are in Philippine time; no phone push service exists.
