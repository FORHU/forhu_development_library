---
title: Booking confirmation notices — deliverables
status: active
updated: 2026-12-14
created_by: rmValdez
updated_by: []
---

## [api #707](https://github.com/FORHU/fox-passport-republic-api/issues/707)

1. Confirm the issue on staging.
2. Client confirmation and both Stripe paths call settlement. Only the transaction that changes the booking from pending to confirmed schedules notices.
3. Check tests/payment-settlement.integration.test.ts.
4. Record evidence in the [release tracker](../../../../../release-tracker.md). Seek owner review for any code changes.

## Acceptance

A guest receives one email and one notification. A distinct organizer receives one notification. A replay produces no new notices.
