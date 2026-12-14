---
title: Booking confirmation notices — architecture
status: active
updated: 2026-12-14
created_by: rmValdez
updated_by: []
---

## How it works

Client confirmation and both Stripe paths call settlement. Only the transaction that changes the booking from pending to confirmed schedules notices.

## Integration

Uses existing authorization and database structures. No new routes or permission grants. [Flow](diagrams.md) · [Acceptance criteria](deliverables.md)
