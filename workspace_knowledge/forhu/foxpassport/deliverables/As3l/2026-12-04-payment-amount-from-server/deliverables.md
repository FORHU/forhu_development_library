---
title: Web checkout pays what the booking is due Deliverables
status: active
updated: 2026-12-04
created_by: As3l
updated_by: []
---

# Web checkout pays what the booking is due Deliverables

## 1. Steps

1. [x] Confirmed api#561 is on `staging` and the web hasn't been changed; found the API gaps (architecture §2) (As3l, 2026-12-04).
2. [x] Created `fix/payment-amount-from-server` in api (`1cc009f`) and app (`1dbb4b4f`) from `origin/staging` (As3l, 2026-12-04).
3. [x] **API:** `create-intent` returns `amount` and `currency` (As3l, 2026-12-04).
4. [x] **API:** rebuild the balance endpoint on `PayableRepo`, for the owner or an admin only (As3l, 2026-12-04).
5. [x] **API:** HTTP tests, then `pnpm validate`, `validate:rbac`, `lint`, `test` and `build` (As3l, 2026-12-04).
6. [x] **Web:** `createPaymentIntent` / `fetchBookingBalance` client changes (As3l, 2026-12-04).
7. [x] **Web:** the three checkouts stop sending their total, show the server's amount, and show the server's errors (As3l, 2026-12-04).
8. [x] **Web:** booking detail shows Left to pay and Pay the rest (As3l, 2026-12-04).
9. [x] **Web:** tests, then `pnpm validate`, `lint`, `type-check`, `test` and `build` (As3l, 2026-12-04).
10. [ ] Browser check with Stripe test cards (§4).
11. [x] Opened the PRs to `staging`: [api#612](https://github.com/FORHU/fox-passport-republic-api/pull/612) and [app#481](https://github.com/FORHU/fox-passport-republic-app/pull/481). Never merged by the agent (As3l, 2026-12-04).

## 2. Files

- API: `src/modules/payment/payment.service.ts`, `payment.controller.ts`, `tests/booking.payment-total.http.spec.ts`
- App:
  - `src/features/booking/api/bookings.ts`
  - `components/CheckoutClient.tsx`, `VenueCheckoutClient.tsx`, `ItemCheckoutClient.tsx`
  - `BookingDetailClient.tsx`
  - Tests next to them

## 3. Acceptance criteria

- [ ] `create-intent` responds with the `amount` and `currency` it charges.
- [ ] Balance matches what `create-intent` charges for event, venue, gear and service bookings. Anyone but the owner or an admin gets 403.
- [ ] No web checkout sends `amount` or `currency`.
- [ ] Checkout shows the server's amount and currency.
- [ ] 409 messages are shown word for word. "Try again" is hidden when retrying can't help.
- [ ] A payment that doesn't cover the booking doesn't land on the success page.
- [ ] A half-paid booking shows what's paid and what's left. **Pay the rest** charges exactly what's left and confirms the booking.

## 4. Browser check

1. Event checkout charges the booking's total.
2. Venue checkout opened with a wrong `total` in the URL still charges what's due.
3. Paying an already-paid booking shows "This booking is already paid."
4. On a half-paid booking, the detail page shows Left to pay, and Pay the rest confirms the booking.
