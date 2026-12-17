---
title: Booking: price lines, Supplier answers and start time Architecture
status: active
updated: 2026-12-17
created_by: eyyannnn
updated_by: []
---

# Booking: price lines, Supplier answers and start time: architecture

`fox-passport-republic-mobile` (mobile#696, PR #697).

| Change | Where |
|---|---|
| Review price lines from `breakdown` (falls back to the old estimate without it) | `booking_flow_page.dart`, package quote |
| Supplier rows on Waiting for Suppliers from `venueTransactions` / `serviceTransactions` / `assetTransactions` | `BookingAwaitingSuppliersView` |
| Start time 10 AM to 9 PM, 6-hour run, shown on Review | date step |
