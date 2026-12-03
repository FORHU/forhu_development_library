---
title: Booking payments follow the total, architecture
status: active
updated: 2026-12-02
created_by: eyyannnn
updated_by: []
---

# Booking payments follow the total: architecture (api#559)

Private library only: details of the gap stay out of public issues, PRs and commits.

## Found (code read on `staging` 9a4bcaa, not reproduced yet)

- `POST /payments/create-intent` takes `amount` and `currency` from the caller and checks neither the caller nor the booking's total. Event, venue, gear and service bookings all pay through it (web, mobile, match).
- Event and venue bookings: a payment marked paid confirms the booking and approves its supplier lines (`PaymentSvc.updatePayment`, and `settleSucceededIntent` on the webhook) whatever its amount. `BookingSvc.confirmPayment` checks the intent with Stripe but not against the total.
- Gear and service bookings: `verifyItemPayment` compares the amount but accepts PHP or the listing's currency, so the number is compared across currencies.

## Change

- `src/constants/country-currency.ts`: country name to currency; unknown falls back to PHP (as today).
- Payable lookup (repository): a booking of any kind by id, with its owner, status, total, what is paid, its country (event: Place, else the included venue; gear or service: the listing) and its listings' currencies.
- `createPaymentIntent(data, viewer)`: the booking's citizen only (403); open and unpaid (409); due = total minus paid; currency from the country; a listing priced in another currency refuses (409 `CURRENCY_MISMATCH`); a sent amount or currency that differs refuses (409 `AMOUNT_MISMATCH`). Stripe gets the server's amount and currency, with an idempotency key so a second tap reuses the open intent.
- Coverage: a paid payment confirms the booking and approves its lines only when paid payments cover the total; otherwise recorded, `[PAYMENT-ATTENTION]` logged, booking left pending. Same on the webhook and the client confirm.
- `verifyItemPayment`: the expected currency only.

## Collisions

- Booking-change and event-change price differences mint their own intents (no `bookingId` metadata): untouched.
- Web sends `php` for items and checkout; mobile sends the booking's currency. Both match for Philippine listings; other countries need the clients to send the server's currency (or nothing).

## Limits

- 4 gear and 9 service listings in the Philippines are priced in USD on the local dev database: unpayable until repriced.
- Venues have no currency field: a venue's price is read in its country's currency.
