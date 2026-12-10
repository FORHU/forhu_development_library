---
title: A paid event booking is cancelled and refunded only once (api#670) - architecture
created_by: rmValdez
updated_by: []
updated: 2026-12-10
---

# Architecture: A paid event booking is cancelled and refunded only once (api#670)

## Before

`cancelWithRefunds` refunded every paid payment at Stripe, then `cancelAndFreeDates`. No claim, no idempotency key: two cancels could both refund; a cancel and a check-in (`checkInAndSettle`, completes and pays out) could both happen.

## After

The paid branch claims first: `claimPaidCancellation` cancels the booking and frees its lines in one transaction, only if it is still live; otherwise 409 and no refund. `checkIn` completes only from a live status, so it can't follow the claim. Refunds carry an idempotency key. Same order as gear and services (`AssetBookingSvc.cancelWithRefund`).
