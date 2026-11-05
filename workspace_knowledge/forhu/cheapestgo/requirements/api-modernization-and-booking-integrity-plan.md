---
title: CheapestGo API Modernization & Booking Integrity Implementation Plan
status: active
updated: 2026-11-05
created_by: rmValdez
updated_by: [rmValdez]
---

# CheapestGo API Modernization & Booking Integrity Implementation Plan

Saved as `workspace_knowledge/forhu/cheapestgo/requirements/api-modernization-and-booking-integrity-plan.md`.

Multi-phase execution plan for strengthening database integrity, establishing authoritative booking ownership, securing financial workflows, modernizing identity via Better Auth, and decoupling heavy background processing.

---

## 1. Objectives & Guiding Principles

1. **Preserve & Strengthen, Don't Rewrite:** Keep the existing 4-tier layer contract (`Route → Controller → Service → Repository → Provider Client`) and current working TravelgateX, Duffel, and Mystifly integrations.
2. **One Authoritative Table Per Product:** Clear, non-competing reservation state ownership (`hotel_bookings`, `flight_bookings`, `golf_bookings`).
3. **Financial & Data Immutability:** Financial events (`booking_financial_events`, `refund_logs`) and guest histories remain permanently preserved, independent of user account lifecycle.
4. **Multi-Client Authentication Unification:** Unified authentication supporting both Next.js 15 HTTP-only cookies and Flutter mobile Bearer tokens via Better Auth.
5. **Decoupled Heavy Processing:** Move PDF generation, email dispatches, and 15-minute hold sweepers from Express HTTP threads to background workers.

---

## 2. Multi-Phase Implementation Roadmap

```mermaid
flowchart TD
    Phase1["Phase 1: Database & Prisma Alignment<br/>• Resolve missing golf_bookings<br/>• Compare live DB with schema.prisma<br/>• Validate constraints & generate types"]
    Phase2["Phase 2: Booking Ownership & Guest Policy<br/>• Assign single authority per product<br/>• Deprecate unified_bookings dual-writes<br/>• Formalize guest checkout & retention"]
    Phase3["Phase 3: Financial Integrity & Webhooks<br/>• Stripe webhook idempotency<br/>• Atomic state machine (Auth Hold → Confirm)<br/>• Automated void/refund on supplier decline"]
    Phase4["Phase 4: Identity Modernization (Better Auth)<br/>• Replace deprecated Lucia v3<br/>• Better Auth + Prisma Adapter<br/>• Bearer plugin for Flutter mobile"]
    Phase5["Phase 5: Background Worker Architecture<br/>• Worker process (worker.ts)<br/>• 15-min hold sweep cron offloading<br/>• Async PDF & confirmation email queues"]
    Phase6["Phase 6: Mobile Client Live Integration<br/>• Wire Flutter ApiTravelCatalog to Live Golf<br/>• Live hotel pre-book & Stripe card tokenization<br/>• Direct Bearer session token authentication"]

    Phase1 --> Phase2
    Phase2 --> Phase3
    Phase3 --> Phase4
    Phase4 --> Phase5
    Phase5 --> Phase6
```

---

## 3. Phase Breakdown & Deliverables

### Phase 1: Database & Prisma Harmonization (P0)

**Goal:** Establish 100% synchronization between PostgreSQL, `schema.prisma`, and repository code.

1. **Pull & Model `golf_bookings`:**
   - Execute `pnpm run db:pull` or define model `golf_bookings` in `prisma/schema.prisma` matching the live PostgreSQL table.
   - Refactor `GolfBookingsRepository` from raw SQL strings (`$queryRawUnsafe`) to typed Prisma operations while preserving atomic concurrency locks (`RETURNING spots_left`).
2. **Database Schema Audit:**
   - Audit all 70+ models for missing foreign keys, unique constraints (e.g. `pnr`, `booking_reference`, `payment_intent_id`), and timezone specs (`Timestamptz(6)`).
3. **Type Generation & Test Verification:**
   - Run `pnpm run db:generate` and ensure `pnpm run type-check` and `pnpm run test` pass cleanly.

**Deliverables:**
- Synchronized `prisma/schema.prisma` containing `golf_bookings`.
- Fully typed `GolfBookingsRepository`.
- 100% passing test suite.

---

### Phase 2: Booking Data Ownership & Guest Retention Model (P0 / P1)

**Goal:** Eliminate competing reservation records and secure historical audit retention.

1. **Define Single Source of Truth:**
   - **Hotels:** `hotel_bookings` is the sole write target for all V2 hotel reservations.
   - **Flights:** `flight_bookings` is the sole write target for all flight tickets and segments.
   - **Golf:** `golf_bookings` is the sole write target for curated tee-time reservations.
   - **Legacy Compatibility:** Treat `bookings` as a read-only table for historical V1 stays.
   - **Unified Aggregation:** Shift `unified_bookings` from fragile dual-write synchronization to read-time repository aggregation (`BookingsRepository.listForUser`).
2. **Guest Checkout & Account Lifecycle Decoupling:**
   - Formalize guest checkout by verifying fallback guest IDs (`MOBILE_GUEST_USER_ID`) across all environments.
   - Ensure foreign keys do not cascade-delete financial records (`ON DELETE NO ACTION` or `SET NULL`).

**Deliverables:**
- Unified booking retrieval service aggregating `hotel_bookings`, `flight_bookings`, and `golf_bookings`.
- Zero orphaned or conflicting booking records.

---

### Phase 3: Financial Integrity & Failure Recovery (P0)

**Goal:** Ensure zero double-charges, resilient webhook handling, and automatic recovery on supplier failures.

1. **Webhook Idempotency:**
   - Verify that all Stripe webhook events (`payment_intent.succeeded`, `payment_intent.payment_failed`) are recorded and checked in `stripe_processed_events` before executing actions.
2. **Two-Phase Authorization State Machine:**
   - **Phase A (Auth Hold):** On checkout rate hold (15 minutes), place a manual capture authorization hold on the card.
   - **Phase B (Confirm & Capture):** Once the supplier (TravelgateX / Duffel / Golf course) confirms booking, capture payment and log financial breakdown.
   - **Phase C (Supplier Failure / Auto-Void):** If the supplier returns `SOLD_OUT` or times out, automatically void the authorization or issue an immediate refund, recording events in `refund_logs` and `booking_financial_events`.
3. **Financial Precision:**
   - Enforce `@db.Decimal(10, 2)` across all tax, fee, and total calculations to prevent float rounding errors.

**Deliverables:**
- Automated test suite simulating supplier rejection after payment authorization.
- Zero trapped customer funds on supplier failure.

---

### Phase 4: Identity Modernization (Better Auth + Bearer Plugin)

**Goal:** Replace deprecated Lucia v3 with Better Auth, enabling unified session cookies and mobile Bearer tokens.

1. **Port Better Auth Configuration:**
   - Adopt the Better Auth setup from `node-betterAuth-postg-template`:
     - Mount Better Auth router at `/api/auth/*`.
     - Configure `prismaAdapter(prisma, { provider: 'postgresql' })`.
     - Enable `plugins: [bearer()]` to accept `Authorization: Bearer <token>` from mobile apps and API clients.
2. **Unified Auth Middleware:**
   - Update `requireAuth` and `optionalAuth` to inspect Better Auth sessions, accepting both browser session cookies and mobile Bearer headers.
   - Map user roles (`admin`, `manager`, `user`, `guest`) to standard RBAC guards.
3. **Deprecate Lucia v3 Cleanly:**
   - Remove legacy `@lucia-auth` dependencies from `package.json`.

**Deliverables:**
- Fully operational `/api/auth/sign-in`, `/sign-up`, and `/get-session`.
- Single auth middleware servicing both Next.js 15 and Flutter mobile.

---

### Phase 5: Background Worker Architecture (`worker.ts`)

**Goal:** Decouple heavy I/O and scheduled tasks from the main Express HTTP server.

1. **Worker Process Setup:**
   - Introduce `worker.ts` alongside `server.ts` powered by a lightweight queue (RabbitMQ / BullMQ / Redis stream).
2. **Offload Heavy Tasks:**
   - **Hold Expiration Sweepers:** Move `GolfBookingsService.sweep` and hotel pre-book timeout monitors from HTTP crons to the worker process.
   - **Document Generation:** Move PDF receipts, boarding passes, and vouchers (`@react-pdf/renderer` / `pdfkit`) to asynchronous background tasks.
   - **Transactional Emails:** Offload booking confirmation and cancellation emails to `email.consumer.ts`.

**Deliverables:**
- Independent `pnpm run worker` script.
- Sub-100ms average HTTP response latency on checkout submissions.

---

### Phase 6: Mobile Client Live Integration (`cheapest-go-mobile`)

**Goal:** Connect the verified Flutter mobile app to live backend endpoints.

1. **Live Golf Integration:**
   - Wire `ApiTravelCatalog.coursesNear()` and `course()` to `/api/v2/golf/courses` and `/courses/:slug`.
2. **Live Hotel Pre-book & Rate Lock:**
   - Connect `HotelCheckoutView` to `POST /api/v2/hotels/prebook` and `/create-payment`.
   - Feed live TravelgateX rate shift warnings directly into the mobile alert modal.
3. **Direct Bearer Token Authentication:**
   - Replace temporary `X-Mobile-Api-Key` with native Better Auth session tokens stored in secure device storage (`flutter_secure_storage`).

**Deliverables:**
- Live travel search, rate locking, and booking flows fully functional on physical mobile hardware.

---

## 4. Responsibility Matrix

| Area | Primary Lead | Affected Repositories | Testing & Verification |
| :--- | :--- | :--- | :--- |
| **Prisma & DB Sync** | rmValdez | `cheapestgo-api-v2` | `vitest run`, `prisma validate` |
| **Booking Ownership & State Machine** | rmValdez | `cheapestgo-api-v2` | Booking lifecycle unit & integration tests |
| **Financial Integrity & Stripe** | rmValdez | `cheapestgo-api-v2` | Webhook mock tests, Stripe test mode |
| **Better Auth Migration** | rmValdez | `cheapestgo-api-v2`, `cheapestgo-app-v2` | Next.js cookie auth & Flutter token auth tests |
| **Background Worker** | rmValdez | `cheapestgo-api-v2` | Worker consumer unit tests |
| **Mobile Live Integration** | rmValdez | `cheapest-go-mobile` | `flutter test`, physical device verification |

