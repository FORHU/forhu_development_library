---
title: Send and show a Supplier's decline reason and note (architecture)
status: active
updated: 2026-11-25
created_by: eyyannnn
updated_by: []
---

# Send and show a Supplier's decline reason and note

Issue: mobile#513. Stacked on mobile#512 (the decline sheet); uses api#476 (PR api#488).

## Design

- `BookingDeclineReason` carries the API spelling (`apiValue`, `parse`) and `needsNote` (only `other`). `BookingDecline` gains `note` and `body` (`reason`, plus `note` when it isn't blank).
- `BookingDeclineSheet`: a note field (max 300, `bookingDeclineNoteMax`), required for "Something else"; Decline stays disabled until it is filled.
- `SpacesRepository.reviewVenueRequest(decline:)` sends `reason`/`note` on reject; `declineBookedItem(decline:)` sends them with `cause` on decline.
- `BookedSupplier.declineReason` / `declineNote`, read from the booked-event response (`ApiEndpoints.bookedEvent`); the booked-event page shows "Declined: <reason>" and the note in quotes, falling back to the old wording when absent.

## Collisions and order

- api#488 must be deployed before this ships: the current API's Joi schema rejects unknown keys on `review`.
- Merges after #512; until then the PR also shows #512's commit.
- The needs-attention rows on the Overview keep their wording (out of scope).
