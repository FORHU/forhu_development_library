---
title: Guests told when the system cancels - architecture
status: in progress
created_by: eyyannnn
updated: 2026-12-10
---

# Architecture

Every place that cancels an unpaid booking on its own calls the existing `tellGuestsCancelled` (api#585): the payment sweep (`PaymentSvc.sweepExpiredPayments`), the public agreement sweep's two lapses, and the booking reminder sweep (unpaid at start time).

- Told only when that sweep really closed the booking, so a second run tells nobody twice.
- Best effort: the helper logs and never throws.
- The booker is left out by `findGuestsToTell`; their own notices are unchanged.
- No schema, route or message change.
- Collisions: none with api#636 or api#640 files expected.
