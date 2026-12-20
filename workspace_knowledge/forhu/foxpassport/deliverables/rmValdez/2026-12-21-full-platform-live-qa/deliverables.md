---
title: FoxPassport Full-Platform Live QA Execution Plan
status: active
updated: 2026-12-21
created_by: rmValdez
updated_by: []
---

# FoxPassport Full-Platform Live QA Execution Plan

## 1. Deliverables

1. Coverage matrix for authentication, roles, Places, bookings, invitations, pricing, providers, payments, tickets, rewards, administration and notifications.
2. Reproducible live UI journeys with role, revision, API/DB evidence and screenshots.
3. Finding log separating defects, risks, owner decisions, blocked cases and open-PR retests.
4. Prioritized report and cross-PC resume point.

## 2. Verification Process

### Phase 1: Requirements and baseline
- [x] Read current ownership board and relevant approved requirements.
- [x] Pin exact API, Web and Mobile commits; use isolated Codex worktrees and data.
- [ ] Reconcile coverage against all approved acceptance requirements.

### Phase 2: Core journeys
- [x] Exercise private address authorization, invitation claims, booker decisions, revocation and removal.
- [x] Reproduce Web package, service and gear price discrepancies and retest local quote PRs.
- [ ] Complete provider acceptance, fulfillment, withdrawal and quotation where safe.
- [ ] Complete ticket generation, QR/check-in, stamp and rewards mutation journeys.
- [ ] Complete safe administration and investor journeys.

### Phase 3: Cross-platform
- [x] Complete Mobile sign-in/search/venue privacy smoke and invitation deep-link acceptance check.
- [ ] Verify Mobile invitation/ticket/check-in and compare relationships across Web and API.
- [ ] Verify client-visible ownership, approval, revocation and booking-change state.

### Phase 4: Financial integrity and negative testing
- [x] Compare package/service/gear quote UI against API previews on API #852 and Web #616.
- [ ] Verify booking persistence, invoice/payable equality and payment with approved Stripe sandbox.
- [ ] Verify paid cancellation/refund and settlement using synthetic transactions.
- [ ] Continue privacy, authorization, concurrency and stale-state negative cases.

### Phase 5: Evidence and completion
- [x] Preserve exact revisions, isolation evidence and screenshots in the canonical report.
- [ ] Mark each scenario with evidence and PASS, FAIL, BLOCKED, NOT TESTED or NOT APPLICABLE.
- [ ] Publish prioritized findings and recommended ownership.
- [ ] Issue final QA verdict after executable scenarios are covered; do not imply release approval.

## 3. Acceptance Criteria

- [ ] Each approved requirement maps to positive and relevant negative/authorization tests.
- [ ] No blocked or untested case is marked passed.
- [ ] Confirmed defects cite exact revision and evidence; QA changes no business rule.
- [ ] Runtime and test data are isolated from Claude, shared development and production.
- [ ] Final report includes evidence, limitations and a non-release-signoff verdict.
