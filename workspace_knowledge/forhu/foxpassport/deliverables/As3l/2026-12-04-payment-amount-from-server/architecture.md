---
title: Web checkout pays what the booking is due Feature Architecture
status: active
updated: 2026-12-04
created_by: As3l
updated_by: []
---

# Web checkout pays what the booking is due Feature Architecture

This work is in `fox-passport-republic-api` and `fox-passport-republic-app`, on branch `fix/payment-amount-from-server` in each. The api branch was created from `origin/staging` at `1cc009f` and the app branch at `1dbb4b4f`. No issue is linked; the developer chose not to create one. It follows api#559, which PR api#561 closed when it merged to `staging` on 2026-12-02.

## 1. Overview and objective

Since api#561, the server decides what a booking payment charges: the booking's total less what is already paid, in the currency of the country where the booking happens. The web still sends its own total with `currency: "php"`. This work does three things:

- Makes the web pay what the server says is due.
- Shows the server's refusals word for word.
- Lets a citizen see and pay what's left on a half-paid booking.

## 2. Existing state (verified 2026-12-04 on `origin/staging`)

### API

`POST /v1/payments/create-intent`:
- The body takes `bookingId` (required), plus `amount`, `currency` and `description`, all optional. `amount` and `currency` are only checked against what's due.
- It returns `{success, data: {clientSecret, paymentIntentId}}`, with **no amount or currency**.
- Errors come back as `{success:false, message, code}`:
  - 403 `FORBIDDEN`: "You can only pay for your own booking."
  - 409 `NOT_PAYABLE`: "This booking can't be paid now." or "This booking is already paid."
  - 409 `CURRENCY_MISMATCH`
  - 409 `AMOUNT_MISMATCH`: "The amount to pay is X CUR." X is a plain JS number.
  - 409 `AWAITING_SUPPLIERS`, `AWAITING_AGREEMENT` and `PAY_DEADLINE_PASSED`.
  - 400 `BAD_REQUEST` while a venue is still waiting for approval.

`PayableRepo.find(bookingId)` (`payment/payable.repository.ts`):
- Returns `{kind, userId, open, total, paid, country, listingCurrencies}` for event, venue, asset and service bookings.
- Currency comes from `currencyForCountry(country)` in `utils/currency.ts`; an unknown country gives PHP.

`GET /v1/payments/booking/:bookingId/balance` (`PaymentSvc.getRemainingBalance`):
- Reads `booking.event.totalAmount`.
- Counts only the booking's own invoice.
- Hardcodes `"PHP"`.
- Works only for event bookings.
- Checks no ownership.
- Is cached under `payments:balance:<id>`.
- **No web or mobile code calls it.**

`POST /bookings/:id/confirm` answers every error as 400 `{success:false, message}`. A short payment gives "This payment does not cover the booking", and the booking stays `pending`.

### Web

`createPaymentIntent` in `features/booking/api/bookings.ts` is called 6 times:
- `CheckoutClient`: event and template bookings, plus Match.
- `VenueCheckoutClient`: the total comes from the URL query.
- `ItemCheckoutClient`: gear and services.

Each call sends the client's `totalAmount` and `currency: "php"`. Errors are read from `err.response.data.message`. There is no amount-due data and no way to pay the rest.

## 3. Design

### API (small, additive)

- `create-intent` adds `amount` (major units, through `fromStripeAmount`) and `currency` to `data`. This is what the PaymentIntent actually charges.
- Balance is rebuilt on `PayableRepo.find`. It returns `{totalAmount, paidAmount, remainingBalance, currency, payable}`, so it always matches what `create-intent` would charge.
  - Only the booking's citizen or an admin can read it. For event bookings, sales appointees also keep access (`assertCanViewBookingPayments`).
  - Everyone else gets 404, the endpoint's existing rule, so an id doesn't reveal whether the booking exists.
  - It is **not cached**: gear, service and event-checkout payments don't retire the booking cache namespace, so a cached balance could be stale.

### Web

- `createPaymentIntent({bookingId, description?})`. `bookingId` is required and no amount or currency is sent. It returns `{clientSecret, paymentIntentId, amount, currency}`.
- Each checkout's summary and `StripePaymentForm` show the server's `amount` and `currency`. The confirm calls send that amount.
- Errors go through `getApiErrorMessage` and `apiErrorCode` (`shared/lib/apiError.ts`). `NOT_PAYABLE`, `CURRENCY_MISMATCH` and `FORBIDDEN` hide "Try again" and show a link to the booking instead.
- If confirm says the payment didn't cover the booking, the user goes to the booking detail page, not the success page.
- Booking detail shows "Paid X · Left to pay Y" for a pending half-paid booking, with a **Pay the rest** button that opens the matching checkout.

## 4. Collision analysis

- **Mobile:** both API changes only add fields, and mobile doesn't call the balance endpoint, so nothing changes there. Mobile still needs its own item 7 work.
- **Open web PRs on checkout:** none found. `feat/venue-closed-days-web` (app#479) and `feat/venue-coverage-area-web` (app#477) don't touch checkout.
- **Caching:** checkout and booking pages stay dynamic. The API balance cache key is unchanged, and its invalidation is checked in the API tests.

## 5. Known limits

- A payment Stripe finishes later (status `processing`) can show the old balance until the webhook runs.
- The confirm endpoint still has no error `code`, so the web recognises the short-payment case by its message.
