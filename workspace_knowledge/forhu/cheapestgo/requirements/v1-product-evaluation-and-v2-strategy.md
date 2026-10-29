---
title: V1 Product Evaluation & V2 Strategic Alignment
status: active
updated: 2026-10-29
created_by: rmValdez
updated_by: [rmValdez]
---

# V1 Product Evaluation & V2 Strategic Alignment

Canonical strategy and implementation audit document connecting the external evaluation of the public V1 site (`cheapestgo.com`) with the V2 architecture, payment state machine, regional positioning, and mobile UX guarantees.

---

## 1. Summary of External Findings on V1

The October 29, 2026 evaluation assessed the public live website and identified key commercial and operational realities:

1. **Brand Presentation (6.5/10) & Weak Differentiation (5/10):** V1 presented generic OTAs language ("Precision Travel", "Operating system for modern voyagers") competing directly against global giants (Google Flights, Skyscanner, Booking.com) without a clear customer segment.
2. **Pricing Inconsistency (Critical Trust Deficit):** The About page claimed all service fees were included upfront in search prices, while the Help page stated booking service fees were added on top at checkout.
3. **Core Engineering Reality:** The true bottleneck of an online travel agency is not search or UI rendering, but **booking correctness, rate stability, and payment recovery**: supplier price shifts between search and checkout, duplicate charges, payment-to-supplier synchronization, and automated refunds.
4. **Strategic Focus Recommendation:** Pivot from a broad global clone to a **Southeast Asia regional travel specialist** (Manila, Clark, Cebu, Bali, Singapore, Bangkok) with transparent, price-first rate locking.

---

## 2. Regional Positioning: Core Corridor vs. Expansion Niches

To prevent strategic dilution, CheapestGo establishes a clear distinction between the primary regional focus and secondary high-margin segments:

### 2.1 Core Regional Corridor (Primary Strategy)
- **Destinations:** Manila (`MNL`), Clark (`CRK`), Cebu (`CEB`), Bali (`DPS`), Singapore (`SIN`), Bangkok (`BKK`).
- **Focus:** High-frequency Southeast Asian inter-island and regional routes, regional low-cost carriers (AirAsia, Cebu Pacific, Scoot) alongside full-service carriers (Singapore Airlines, Philippine Airlines).
- **Currencies:** Native checkout in Philippine Peso (`PHP`), Indonesian Rupiah (`IDR`), Singapore Dollar (`SGD`), Thai Baht (`THB`), and US Dollar (`USD`).
- **Target Audience:** Regional business commuters, digital nomads, and leisure travelers seeking transparent, lowest-fare guarantees without hidden add-ons.

### 2.2 Curated Getaways (Validated Niche Segment)
- **Destinations:** Bali oceanfront villas, Chiba/Tokyo country clubs, Dubai marina suites.
- **Role:** Specific, validated, high-margin customer segment (stay & play golf packages, luxury private villas). These are offered as curated packages in the app, but **do not** represent the mass-market regional core strategy.

---

## 3. Payment & Booking Distributed State Machine

Booking travel involves a distributed transaction across three autonomous systems: the **User**, **Stripe (Payment Gateway)**, and **Supplier (TravelgateX / Duffel)**. The state machine must handle failure modes deterministically without manual support intervention.

```
       [USER SEARCH]
             │
             ▼
   [PREBOOK / OFFER LOCK]
             │ (Rate & Inventory Guaranteed)
             ▼
   [PAYMENT INTENT CREATED]
             │
      ┌──────┴────────────────────────┐
      ▼                               ▼
[PAYMENT FAILED]              [PAYMENT CAPTURED]
      │                               │
      ▼                               ▼
[RELEASE HOLD]                [DISPATCH SUPPLIER BOOK]
 (Hold cancelled)                     │
                             ┌────────┴────────┐
                             ▼                 ▼
                     [BOOKING CONFIRMED] [BOOKING FAILED]
                             │                 │
                             ▼                 ▼
                      [SEND VOUCHER]    [AUTO-REFUND STRIPE]
                                         (Zero support needed)
```

### 3.1 Failure Scenario Matrix & Automated Resolution

| Failure Scenario | Trigger Condition | State Transition | Automated Resolution Action |
| :--- | :--- | :--- | :--- |
| **Scenario A: Payment Succeeds, Booking Fails** | Rate expired during checkout, or supplier inventory sold out before commit. | `PAYMENT_CAPTURED` → `BOOKING_FAILED` → `AUTO_REFUND_TRIGGERED` → `REFUNDED` | Automated, immediate Stripe refund initiated via `stripe.refunds.create` with idempotency key `refund_{bookingId}`. Webhook notifies user: *"Inventory no longer available; full refund of $X has been automatically issued to your card."* |
| **Scenario B: Supplier Confirms, Payment Fails** | Provisional reservation held, but card declined, 3DS authentication dropped, or insufficient funds. | `BOOKING_INITIATED` → `PAYMENT_FAILED` → `SUPPLIER_CANCEL_TRIGGERED` → `CANCELED` | System automatically dispatches cancellation to TravelgateX/Duffel within the provider's free cancellation hold window (typically 15–30 min) to prevent unpaid supplier liability. |
| **Scenario C: Webhook Delivered Twice (Duplicate Delivery)** | Stripe sends retry event `payment_intent.succeeded` after network timeout. | `PAYMENT_CAPTURED` (Processed) → Duplicate received | The database enforces a unique constraint on `stripe_event_id` in the `processed_webhooks` table. The duplicate event is recorded and acknowledged with HTTP 200 immediately without re-triggering supplier booking or balance changes. |
| **Scenario D: User Double-Taps "Pay Now"** | Client-side rapid tap on payment submission button. | `CHECKOUT_IN_PROGRESS` → Duplicate request | Client disables CTA upon first tap; API requires `idempotencyKey = hash(userId + offerId + cartTimestamp)`. Second request returns existing payment intent without creating a second charge. |

---

## 4. Distinct Supplier Workflows: Hotels vs. Flights

Hotel inventory and flight inventory follow fundamentally different provider architectures. Both must enforce the same consumer-facing price guarantee, but their technical flows are separated:

### 4.1 Hotel Workflow (TravelgateX / TGX)
1. **Search (`GET /api/v2/hotels/search`):** Queries TGX GraphQL cluster for destination properties, returning room boards, indicative rates, and cancellation policies.
2. **Prebook Rate Lock (`POST /api/v2/hotels/prebook`):** Executes live TGX `hotelPreBook` mutation. Verifies price stability. If the supplier changes the price by > 0%, the client receives an authoritative quote with explicit breakdown: `authoritativePrice`, `taxes`, `serviceFee`, and `refundableTag` (e.g., `RFN`). A rate lock is valid for 15 minutes.
3. **Stripe Payment Intent (`POST /api/v2/hotels/create-payment`):** Mints Payment Intent locked to `authoritativePrice + serviceFee`.
4. **Confirm Booking (`POST /api/v2/hotels/book`):** Committed strictly upon verified `payment_intent.succeeded` webhook or client sync. Executes TGX `hotelBook` mutation. Generates hotel voucher and booking reference.

### 4.2 Flight Workflow (Duffel / Mystifly)
1. **Offer Request (`POST /api/v2/flights/search`):** Creates a Duffel `offer_request` with origin, destination, cabin class, and passenger counts.
2. **Offer Inspection & Hold (`GET /api/v2/flights/offers/:id`):** Duffel holds airline inventory with a strict `expires_at` timestamp. Retrieves baggage allowances, slices, passenger identity document requirements, and seat maps.
3. **Payment Intent Creation:** Creates Stripe Payment Intent matching Duffel `total_amount + platform_markup`.
4. **Order Commitment (`POST /api/v2/flights/orders`):** Calls Duffel `orders.create` using the locked `offer_id` and passenger information. Generates airline PNR and e-ticket numbers. If ticketing fails, the order is cancelled and Stripe refund is executed immediately.

---

## 5. Implementation Evidence & Verification Status

To ensure clear distinction between **Implemented**, **Verified in Tests**, and **Planned** functionality:

| Strategic Countermeasure | Technical Component | Status | Relevant Endpoint / File | Verification / Test Suite | Outstanding Gaps |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Transparent Pricing (No Surprise Fees)** | Total price display contract & FX converter | **Verified in Tests** | `cheapest-go-mobile/lib/shared/utils/currency.dart`<br>`cheapestgo-app-v2/src/lib/pricing-tolerance.ts` | `widget_test.dart` (Currency tests pass)<br>`pricing-tolerance.test.ts` (Vitest passes) | Needs integration test ensuring hotel search card price equals checkout total. |
| **Server-Verified Prebook Rate Lock** | Prebook quote parser & validation | **Verified in Tests** | `cheapest-go-mobile/lib/features/hotels/contracts/hotels_contract.dart`<br>`cheapestgo-api-v2/src/controllers/hotels.controller.ts` | `widget_test.dart` (`PrebookQuote.fromJson` verified) | E2E test verifying TGX prebook response when price increases during checkout. |
| **Consolidated Trips & Saved Stays** | Merged Bookings and Local Saved Stays store | **Verified in Tests** | `cheapest-go-mobile/lib/features/trips/views/trips_view.dart`<br>`cheapest-go-mobile/lib/main.dart` | `widget_test.dart` (renders Shell, tab toggles)<br>Architecture scanner (0 violations) | Backend `GET /api/v2/mobile/trips` mock integration test on physical device. |
| **Interactive 3D Globe & Dome Nav** | Bezier dome bar & 3D Vector Globe canvas | **Verified in Tests** | `cheapest-go-mobile/lib/app/router/globe_bottom_nav.dart`<br>`cheapest-go-mobile/lib/features/map/views/map_view.dart` | `widget_test.dart` (Globe button & dome verified)<br>Manual test on Realme RMX3231 | None. Navigation and 3D globe render smoothly at 60fps. |
| **Automated Payment Failure Recovery** | Distributed two-phase commit & auto-refund | **Planned** | `cheapestgo-api-v2/src/services/stripe.service.ts`<br>`cheapestgo-api-v2/src/controllers/webhook.controller.ts` | Pending Playwright/Vitest end-to-end integration test | Auto-refund on TGX prebook expiration requires live mock harness. |
| **Regional Corridor Fare Comparison** | Duffel & TGX Southeast Asia route indexing | **Implemented** | `cheapest-go-mobile/lib/features/flights/views/flights_view.dart`<br>`cheapestgo-api-v2/src/services/duffel.service.ts` | Tested via `test-duffel-live.mjs` script | Needs automated Playwright E2E spec across MNL-SIN and CRK-DPS routes. |
| **Minimalist Design Tokens & Glass Card** | Frosted glass cards, hairline borders, AppColors | **Verified in Tests** | `cheapest-go-mobile/lib/shared/theme/tokens/`<br>`cheapest-go-mobile/lib/shared/components/glass_card.dart` | `widget_test.dart` (GlassCard & AppColors extension pass) | None. Fully integrated into Explore, Hotels, Flights, and Trips views. |

---

## 6. Next Steps for Implementation

1. **Playwright E2E Test Suite:** Implement `e2e/booking-recovery.spec.ts` to simulate payment-success/booking-fail scenarios against mock provider stubs.
2. **Prebook Expiry Toast in Mobile:** In `hotel_checkout_view.dart`, if the prebook lock expires (>15 mins), show a non-blocking dialog: *"Your rate lock has expired. Updating to latest live rate..."* before charging the card.
3. **Flight Booking Error Boundary:** In `flight_checkout_view.dart`, handle Duffel seat/baggage inventory exhaustion with instant status feedback.
