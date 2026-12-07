---
title: Investment owner consent Deliverables & Implementation Plan
status: active      # active | completed | deprecated
updated: 2026-12-01
created_by: Luwijiiiiiiii
updated_by: []
---

# Investment owner consent Deliverables & Implementation Plan

Phase 1 of api#537. Design: [architecture.md](architecture.md).

---

## 1. Deliverables Breakdown

- Migration: owner acceptance on investments, revenue share on proposals, two indexes.
- Payout fix: unaccepted investments take no revenue share.
- Owner endpoints: incoming list, accept, decline.
- Proposal path carries the share and records consent.
- Notifications for owner and investor.
- Tests and an updated RBAC baseline.

---

## 2. Step-by-Step Implementation Process

### Phase 1: Contracts & Data Schema
- [ ] Add fields and indexes to `prisma/schema/investment.prisma`; back-relation on `User`.
- [ ] Hand-check the generated SQL (additive only); timestamp after `20261127150000`.
- [ ] `pnpm exec prisma generate`.

### Phase 2: Core Server Logic & API Endpoints
- [ ] `PayoutSvc.resolveInvestorSplit`: filter `ownerAcceptedAt: { not: null }`.
- [ ] `InvestmentSvc.createInvestment`: target must exist; notify the target's owner when a share is set.
- [ ] `InvestmentSvc.listIncoming / acceptInvestment / declineInvestment` with owner checks; repository queries.
- [ ] Controller handlers and routes (`/incoming` before `/:id`); RBAC baseline entries.
- [ ] Proposals: Joi `revenueSharePercent` (investment only); `acceptProposal` copies it and sets acceptance.

### Phase 3: Frontend Client & UI Components
- Not in this phase. Owner accept screen is a follow-up (web app or Partners app #6).

### Phase 4: Automated Verification & Quality Gates
- [ ] Unit: `resolveInvestorSplit` ignores unaccepted rows.
- [ ] Validation: proposal `revenueSharePercent` bounds and type rule.
- [ ] Integration: accept/decline owner-only, partner cannot accept own, proposal carries share.
- [ ] `pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test`, `pnpm build` (CI order: lint, validate, validate:rbac, build, test).

### Phase 5: Staging Review & Delivery Gate
- [ ] `/code-reviewer`, then a PR to `staging` that says "Part of #537" instead of `Closes`, so the epic stays open for phases 2–4.
- [ ] CI green, board card to Dev - Done; never merge.
- [ ] Tell owners/QA: existing revenue shares pause until accepted.

---

## 3. Acceptance Criteria

- [ ] No `investor_revenue_share` payout for an investment without `ownerAcceptedAt`.
- [ ] Only the target's Mayor or Event Owner can accept or decline; the partner cannot.
- [ ] Accepting a proposal of type `investment` produces an accepted investment with the proposal's share.
- [ ] Creating an investment with a missing target fails with 404.
- [ ] Owner and investor are notified.
- [ ] All five API checks pass locally and in CI.
