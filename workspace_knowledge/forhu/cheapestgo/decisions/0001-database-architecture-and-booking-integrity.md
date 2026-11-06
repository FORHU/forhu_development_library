---
title: 0001 — Database architecture and booking integrity recommendation
status: active
updated: 2026-11-05
created_by: rmValdez
updated_by: [rmValdez]
---

# 0001 — Database Architecture and Booking Integrity Recommendation

Saved as `workspace_knowledge/forhu/cheapestgo/decisions/0001-database-architecture-and-booking-integrity.md`.

## 1. Executive Recommendation

**Recommendation: Retain the current architecture and strengthen its database integrity, booking ownership, and transaction reliability.**

CheapestGo API v2 already has a strong architectural foundation. Its four-layer architecture (`Route → Controller → Service → Repository`), Prisma integration, PostgreSQL database, repository pattern, service layer, and external provider integrations provide a solid structure for continued development.

A major architectural redesign is not necessary at this stage.

However, the database is not yet declared 100% aligned with the architecture. Remaining areas require verification and improvement, particularly Prisma model completeness, booking ownership, financial integrity, and booking lifecycle reliability.

The priority is to strengthen the existing implementation rather than introduce unnecessary complexity.

---

## 2. Priority Recommendations

### P0 — Critical

#### A. Complete Prisma Schema Alignment
- Investigate the missing `golf_bookings` model.
- Compare the actual PostgreSQL database against the Prisma schema.
- Verify all existing tables, columns, primary keys, foreign keys, unique constraints, indexes, and defaults.
- Ensure raw SQL queries remain compatible with the database schema.
- Run Prisma validation and generation (`prisma db pull` && `prisma generate`) after schema changes.

The goal is to maintain consistent database representation between PostgreSQL, Prisma, repositories, and application services.

#### B. Establish Clear Booking Data Ownership
Define the authoritative responsibility of each booking table:
- `hotel_bookings` — authoritative hotel reservation record.
- `flight_bookings` — authoritative flight reservation record.
- `bookings` — legacy v1 compatibility during the migration period.
- `unified_bookings` — cross-product booking representation or aggregation.

These responsibilities must be verified against the actual services and repositories. Avoid having multiple tables independently maintain conflicting authoritative reservation states.

#### C. Strengthen Financial Integrity
Verify and improve:
- Payment idempotency.
- Duplicate webhook protection.
- Payment intent uniqueness.
- Refund idempotency.
- Atomic payment and booking state transitions.
- Financial event history (`booking_financial_events`).
- Payment-to-booking reconciliation.
- Decimal precision (`@db.Decimal(10, 2)`) and currency-specific rounding.

A successful payment followed by a failed supplier confirmation must have a defined recovery and auto-refund/void process.

---

### P1 — Important

#### D. Clarify User and Booking Relationships
The current approach of retaining raw `user_id` UUID fields without Prisma relations is intentional for guest workflows, but the underlying database integrity policy must be explicit:
- Support guest checkout deliberately.
- Verify that any designated guest user, such as `MOBILE_GUEST_USER_ID`, exists in every required environment.
- Avoid cascading deletion of historical bookings and financial records.
- Consider nullable user references, `ON DELETE SET NULL`, or soft deletion where appropriate.
- Preserve booking ownership and audit history independently of account lifecycle.

#### E. Strengthen Booking Lifecycle Reliability
Review the complete booking lifecycle:
- Booking creation.
- 15-minute rate holds.
- Supplier pre-booking and confirmation.
- Price changes during checkout.
- Payment processing.
- Booking confirmation.
- Cancellation and refunds.
- Hold expiration.
- Supplier timeouts and failures.
- Retry and reconciliation processes.

Ensure that every important booking transition has a defined and testable outcome.

---

### P2 — Architectural Consistency

#### F. Standardize Database Access
- Continue enforcing the existing repository pattern.
- Gradually migrate direct Prisma queries from legacy routes, particularly `admin.route.ts`, `cron.route.ts`, and `internal.route.ts`, into their appropriate repositories.
- Keep refactoring incremental; avoid unnecessary churn on working functionality simply for cosmetic uniformity.

---

## 3. Recommended Implementation Sequence

```mermaid
flowchart TD
    P1["Phase 1: Database & Prisma Verification<br/>(Live DB vs Schema, golf_bookings pull)"] --> P2["Phase 2: Booking Ownership & Data Integrity<br/>(hotel vs flight vs legacy vs guest checkout)"]
    P2 --> P3["Phase 3: Financial Integrity<br/>(Stripe webhooks, atomic states, auto-refunds)"]
    P3 --> P4["Phase 4: Booking Lifecycle Reliability<br/>(15-min hold sweeps, timeout fallbacks, recovery)"]
    P4 --> P5["Phase 5: Repository Consistency<br/>(Incremental lifting of remaining route queries)"]
```

1. **Phase 1 — Database and Prisma Verification:**
   - Compare live PostgreSQL schema against `schema.prisma`.
   - Resolve missing `golf_bookings` model.
   - Audit indexes, constraints, and raw SQL compatibility.
2. **Phase 2 — Booking Ownership and Data Integrity:**
   - Establish single-source-of-truth ownership per product domain.
   - Formalize guest checkout and account retention rules.
3. **Phase 3 — Financial Integrity:**
   - Audit payment/refund workflows and webhook idempotency.
   - Validate atomic financial state transitions and recovery flows.
4. **Phase 4 — Booking Lifecycle Reliability:**
   - Test supplier timeout and failure scenarios.
   - Verify rate-hold sweepers and price revalidation prompts.
5. **Phase 5 — Repository Consistency:**
   - Incrementally lift direct route queries into repositories.

---

## 4. Target Architectural Principles

1. One authoritative reservation record per product domain.
2. Clear ownership and responsibility for every booking table.
3. Guest checkout without compromising database integrity.
4. Historical booking and financial records independent of account lifecycle.
5. Atomic inventory and payment operations.
6. Idempotent booking, payment, and supplier workflows.
7. Consistent repository-based database access.
8. Reliable booking state transitions and recovery procedures.
9. Controlled v1-to-v2 migration without breaking existing functionality.
10. No unnecessary architectural layers or overengineering.

---

## 5. Final Decision

**Proceed with targeted architectural improvements instead of a major redesign.**

Focus on data integrity, transaction safety, and operational reliability first. Preserve the existing working architecture while resolving model gaps (`golf_bookings`), standardizing booking ownership, and hardening financial workflows.

