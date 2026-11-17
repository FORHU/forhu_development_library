---
title: Gear booking quantity, 1 to 999 Architecture
status: active
updated: 2026-11-16
created_by: eyyannnn
updated_by: []
---

# Gear booking quantity, 1 to 999: architecture

Issue: mobile#382. API branch `fix/hiring-quantity-max`, mobile branch `fix/hiring-quantity-input`, both from `staging`.

## How it works

- **API.** `bookingQuantity()` in `asset-booking.controller.ts` is `Joi.number().integer().min(1).max(BOOKING_QUANTITY_MAX).required()` with `BOOKING_QUANTITY_MAX = 999`. Both `POST /v1/asset/bookings` and `GET /v1/asset/bookings/price-preview` use it, so a decimal, zero, a negative number, text, a missing value or more than 999 returns 400 naming `quantity`. The service still checks stock (`quantity > asset.quantity`).
- **Mobile.** The gear quantity in `ItemBookingPage` was a read-only `_Stepper` capped at 99. It is now `_QuantityStepper`: a `TextField` with a numeric keyboard, `digitsOnly` plus `_MaxIntFormatter(999)` (a number above the maximum keeps the previous text). A valid entry calls `_change`, which reprices. An empty or zero entry shows "Enter a number from 1 to 999" and does not change the booked quantity; leaving the field restores it. Plus and minus remain and drive the same value.

## How it integrates

- Same limit on both sides (999). The app also enforces it as you type, but the API does not rely on that.
- No migration, no schema change. Only gear (asset) booking; services have no quantity.

```mermaid
flowchart LR
  A[Type or tap plus/minus] --> B{1 to 999?}
  B -- yes --> C[Quantity updated, price recalculated]
  B -- no --> D[Message shown, booked quantity unchanged]
  C --> E[API: whole number 1 to 999 or 400]
```
