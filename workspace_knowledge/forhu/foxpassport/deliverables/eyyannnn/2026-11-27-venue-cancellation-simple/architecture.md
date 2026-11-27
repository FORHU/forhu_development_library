---
title: Flexible or Non-refundable cancellation, architecture
status: active
updated: 2026-11-27
created_by: eyyannnn
updated_by: []
---

# Flexible or Non-refundable cancellation: architecture (mobile#502)

- `lib/shared/policies/cancellation_terms.dart`: `CancellationTerms` (flexible or non-refundable; `toJson`; `fromPolicy`, read like the web: a Non-Refundable name, or the policy's earliest rule), `cancellationTermsText`, `cancellationDeadline`.
- `VenueDraft.cancellation` is sent next to any old policy id; the API's `CancellationPolicySvc.resolvePolicy` reads the type first and makes or reuses a policy. `VenueDetail` reads `cancellationPolicy`.
- Studio: `_CancellationChoice` (radio-style cards, chips for refund and deadline, a preview line).
- Booking: `BookingRepository.cancellationTerms` (GET `/venues/:id`) and `venueCancellationProvider`; the review uses them, else the old general line (samples). Event packages are unchanged.
- No API change.
