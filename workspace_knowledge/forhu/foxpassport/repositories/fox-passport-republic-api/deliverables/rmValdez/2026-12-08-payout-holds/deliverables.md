---
title: Payout Holds Deliverables & Execution Plan
status: active      # active | completed | deprecated
updated: 2026-12-08
created_by: rmValdez
updated_by: []
---

# Payout Holds Deliverables & Implementation Plan

## 1. Deliverables Breakdown

Migration (`PayoutHold`), `PayoutHoldSvc` + repository, gate in `attemptTransfer`, admin routes, `onHold` for payees, permission, tests. Web/mobile admin screens are a follow-up.

## 2. Step-by-Step Implementation Process

- [x] Phase 0: approved by rmValdez (2026-12-08).
- [x] Phase 1: hand-written additive migration; `prisma generate`.
- [x] Phase 2: service + gate + routes + audit + permission (`validate`, `validate:rbac` passed).
- [x] Phase 3: payee `onHold`; admin list fields.
- [x] Phase 4: 14 tests; full suite on a local test database (4,044 passed, 0 failed; one Redis-dependent file not run here); build passed.
- [ ] Phase 5: PR to `staging`; apply the migration on dev with the next release.

## 3. Acceptance Criteria

From api#609, each with a test:

- [ ] Held payout never reaches Stripe; an already-claimed attempt is unaffected.
- [ ] Account hold blocks existing and new payouts until released.
- [ ] Amounts, statuses and ledger rows unchanged by place and release.
- [ ] Release sends each eligible payout once, even when run twice or racing a retry.
- [ ] Audit entries for place and release (admin, reason, target, time).
- [ ] `admin` allowed; `admin_secretary` and everyone else refused.
- [ ] Payee sees `onHold`, never the reason.
- [ ] Revenue-share payouts not held are paid as before.
