---
title: Saved cards, architecture
status: in progress
created_by: eyyannnn
updated_by: []
---

# Saved cards: architecture

**Issues:** FORHU/fox-passport-republic-api#879, FORHU/fox-passport-republic-mobile#772 (planned; confirmed by the owner 2026-12-22).

## Today

Every payment asks for the whole card. The API makes each Stripe payment without a Stripe customer, so Stripe has nothing to keep a card under. `User.stripeCustomerId` is in the schema but no code sets or reads it (checked on `staging`, 2026-12-22). The 17 Dec plan for the Pay screen left "Save this card for next time" out for this reason ([ask-host-replacement](../2026-12-17-ask-host-replacement/architecture.md)).

Six places make a Stripe payment, each of which needs the customer and the save option:

| Where | What | Kind |
|---|---|---|
| `payment.service.ts` (`POST /payments/create-intent`) | booking payment on the phone | PaymentIntent |
| `booking-edit-request.service.ts` | price difference for a booking change | PaymentIntent |
| `event-edit.service.ts` | price difference for an event edit | PaymentIntent |
| `stripe-adapter.ts` `createCheckout` | booking checkout on the web | Checkout Session |
| `stripe-adapter.ts` `createWalletCheckout` | voice packages and Tokens on the web | Checkout Session |
| `stripe-adapter.ts` `createWalletIntent` | voice card sheet on the phone (test builds only) | PaymentIntent |

## Design

- **Customer:** one Stripe customer per user, made the first time it is needed and kept in `User.stripeCustomerId`. Two payments at once must not make two customers (create under a row lock, or an idempotency key built from the user id).
- **Saving:** only when the payer ticks "Save this card for next time". The PaymentIntent then gets `customer` and `setup_future_usage: "on_session"`; a Checkout Session gets `customer` and `saved_payment_method_options.payment_method_save: "enabled"` (Stripe's page shows its own save box).
- **Paying with a saved card:** the request names the card (`paymentMethodId`). The API checks it belongs to the payer's customer, then creates the PaymentIntent with `customer` and `payment_method`; the app confirms it, and 3-D Secure still shows when the bank asks.
- **Managing:** `GET /payments/cards` (brand, last 4 digits, expiry) and `DELETE /payments/cards/:id` (detaches the card in Stripe; another user's card answers 404). Both go on the RBAC allow-list (`src/types/permissions.ts`, `validate:rbac`).
- **Card data:** card numbers never reach FoxPassport. Stripe keeps them; the API stores only the customer id and returns only brand, last 4 and expiry.
- **Not included:** charging a saved card while the payer is away (`off_session`), a default card, and a web page to manage cards (the web's Stripe page already offers saved cards once the customer is passed).

## App (mobile)

- Pay screens with the card field (event booking, Provider booking, the card pay sheet for price differences and voice) get the save box, off until ticked.
- With saved cards, Pay lists them first; picking one pays without typing; "Use another card" opens the card field. Expired cards show as expired and can't be picked.
- The wallet (`rewards/presentation/pages/wallet_page.dart`) gets a "Saved cards" section with Remove (asks first).
- The gateway (`shared/payments/stripe_payment_gateway.dart`) confirms a saved card by its id (`PaymentMethodParams.cardFromMethodId`).

## Collisions (checked 2026-12-22)

No other open PR touches the payment code. rmValdez's open api#873 (event-edit price differences settled by the webhook) works in `event-edit.service.ts`: coordinate the event-edit payment there.
