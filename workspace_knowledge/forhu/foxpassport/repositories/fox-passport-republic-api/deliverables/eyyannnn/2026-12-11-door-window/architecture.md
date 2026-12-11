---
title: 3-hour check-in window (api#597): architecture
created_by: eyyannnn
updated_by: []
---

# 3-hour check-in window (api#597): architecture

Two constants in `booking.service.ts` set the window: 3 hours before the start to 3 hours after the end (were 12). `assertDoorOpen` now also guards the booking's own code (`PATCH /bookings/check-in`), which releases the payout and used to work on any day. Guest codes and personal QRs already used it.

Collision check: tests that scanned outside the window needed their dates moved.
