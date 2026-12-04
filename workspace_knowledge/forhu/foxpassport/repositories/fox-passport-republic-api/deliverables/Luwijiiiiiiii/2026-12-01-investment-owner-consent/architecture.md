---
title: Investment owner consent Feature Architecture
status: active      # active | completed | deprecated
updated: 2026-12-01
created_by: Luwijiiiiiiii
updated_by: []
---

# Investment owner consent Feature Architecture

Phase 1 of api#537 (API Flow Suggestions). Repository: `fox-passport-republic-api`, branch
`fix/537-investment-owner-consent`. Later phases (Investor as a Provider, Event Coordinator
as a Provider specialty under api#527, funding requests) get their own packages.

---

## 1. Feature Overview & Objectives

An investor's revenue share must never come out of a Venue's or Event's payout unless that
Venue's Mayor or Event's Owner agreed to it.

Verified on `staging` (8269225, 2026-12-01):

- `POST /v1/investments` accepts any `targetVenueId` or `targetEventId` with
  `revenueSharePercent` 0 to 100 (`investment.controller.ts:82`); `InvestmentSvc.createInvestment`
  checks only that the caller holds `investor` (or `investments:manage`).
- `PayoutSvc.resolveInvestorSplit` (`payout.service.ts:702`) takes every `active` investment
  on the target with a share above 0 and cuts it from the owner's amount, up to 100%. Called
  for venue lines (`:1084`) and the Event Foxer's commission (`:1104`).
- `PartnershipSvc.acceptProposal` (`partnership.service.ts:215`) is owner-checked but creates
  a `financial_capital` investment with no `revenueSharePercent`, so the agreed path pays
  nothing.

Decisions (Luwijiiiiiiii, 2026-12-01): acceptance is required only for investments with a
revenue share; existing shares pause until the owner accepts (no backfill); notifications
included; no client screen in this phase.

---

## 2. How The New Feature Works

- **Pending by default.** A new investment with a target and a share above 0 starts with
  `ownerAcceptedAt = null`. It is listed and visible as before, but pays nothing.
- **Owner decides.** The target's owner lists incoming investments and accepts (sets
  `ownerAcceptedAt`, `ownerAcceptedById`) or declines (status `declined`, out of circulation
  like `cancelled`).
- **Payout rule.** `resolveInvestorSplit` adds `ownerAcceptedAt: { not: null }` to its query.
  That single filter closes the bug for new and existing rows.
- **Proposal path.** A proposal of type `investment` may carry `revenueSharePercent`.
  Accepting it copies the share to the new investment and sets `ownerAcceptedAt` and
  `ownerAcceptedById` to the accepting owner, since acceptance is the consent.
- **Notifications** (`NotificationService.create`, string types like the role-request ones):
  owner on a new pending investment; investor on accept or decline.

---

## 3. How It Collides & Integrates With The Project

- **Data model:** additive migration only. `partner_investments` gains two nullable columns
  and two indexes; `partnership_proposals` gains one nullable column. Safe on populated
  tables; no rename, no NOT NULL.
- **Payouts:** behavior change. Investors with existing shares stop receiving
  `investor_revenue_share` payouts until owners accept; owners keep the full amount
  meanwhile. Intended (decision above).
- **Edits:** `PATCH /v1/investments/:id` cannot change `revenueSharePercent` or the target
  (not in its Joi schema), so an acceptance cannot be bypassed by a later edit. Keep it that way.
- **Cache:** list/map/detail reads go through `investmentCache` with a TTL; accept and decline
  must not leave stale status in owner-facing reads (`incoming` reads uncached).
- **RBAC:** new routes are authenticated and owner-checked in the service, like
  `acceptProposal`; they are added to the audited baseline in `tools/validate-rbac-guards.mjs`.
- **Clients:** no breaking response changes; responses gain fields. Owners need a screen to
  accept (web app or Partners app, later ticket); until then shares stay paused.
- **Other work in flight:** staging gained `20261127150000_venue_coverage_area`
  (catalog.prisma) since 8269225; no overlap. No open PR touches investment, partnership or
  payout code (checked 2026-12-01).
- **Out of scope:** public investment reads (proposal problem 4), caps on summed shares,
  role changes (phase 2).

---

## 4. Architectural Data Flow & Topology

### 4.1 Structural Component & Boundary Diagram

```mermaid
flowchart LR
  Inv[Investor] -->|POST /v1/investments| IC[investment.controller]
  Own[Mayor / Event Owner] -->|GET incoming, PATCH accept / decline| IC
  IC --> IS[InvestmentSvc]
  IS --> IR[(partner_investments)]
  IS --> N[NotificationService]
  Own -->|PATCH proposals/:id/accept| PS[PartnershipSvc]
  PS --> IR
  B[Event booking paid] --> PO[PayoutSvc.resolveInvestorSplit]
  PO -->|only ownerAcceptedAt set| IR
```

### 4.2 Runtime Sequence Diagram

```mermaid
sequenceDiagram
  participant I as Investor
  participant API
  participant O as Owner
  participant P as Payouts
  I->>API: POST /v1/investments (target, 10%)
  API-->>O: notification "investment waiting"
  P->>API: booking paid: split?
  API-->>P: pending, owner keeps 100%
  O->>API: PATCH /v1/investments/:id/accept
  API-->>I: notification "accepted"
  P->>API: next booking paid: split?
  API-->>P: investor 10%, owner 90%
```

---

## 5. Data Contracts & Interfaces

| Change | Contract |
| :--- | :--- |
| `PartnerInvestment.ownerAcceptedAt` | `DateTime?` |
| `PartnerInvestment.ownerAcceptedById` | `String?` → `User`, `onDelete: SetNull` |
| Indexes | `@@index([targetVenueId])`, `@@index([targetEventId])` |
| `PartnershipProposal.revenueSharePercent` | `Float?`, 0 to 100, only when `partnershipType = investment` |
| `GET /v1/investments/incoming` | auth; investments targeting Venues the caller is Mayor of or Events the caller owns; pending first |
| `PATCH /v1/investments/:id/accept` | auth; target owner only; not the partner; only `active` with a share and not yet accepted |
| `PATCH /v1/investments/:id/decline` | auth; target owner only; sets status `declined` |
| `POST /v1/investments` | 404 when the target Venue or Event does not exist |

---

## 6. Security, Permissions & Access Control

- Accept and decline: caller must be `venue.mayorId` or `event.organizerId` of the target;
  never the investment's `partnerId`; admins with `investments:manage` are not owners and
  cannot consent for them.
- `incoming` returns only investments aimed at what the caller owns.
- Money-safety invariant: no `investor_revenue_share` payout is created for an investment
  without `ownerAcceptedAt`.
