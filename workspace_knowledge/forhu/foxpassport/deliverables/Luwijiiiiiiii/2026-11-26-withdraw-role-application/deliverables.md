---
title: Applicants can withdraw a pending role application (api#367), deliverables
status: active
updated: 2026-11-26
created_by: Luwijiiiiiiii
updated_by: []
---

# Deliverables: withdraw a role application (api#367)

## Phase 1: Contract and schema (api)

- [ ] `RequestStatus.withdrawn` and its migration; `prisma generate`
- [ ] `PATCH /role-requests/:id/withdraw`: 200 (own open request), 404 (missing or someone else's), 400 (decided, or decided in between)

## Phase 2: Server logic (api)

- [ ] `RoleRequestRepo.withdrawRequest` (conditional update) and `findPendingRequest` over the open statuses
- [ ] `RoleRequestService.withdrawApplication`, controller `withdraw`, route, RBAC allow-list entry
- [ ] `announceAdminQueueChanged()` after a withdrawal
- [ ] `tests/role-request-withdraw.spec.ts`: own pending, own revision_requested, someone else's, missing, decided, race lost, re-apply allowed after withdrawing, duplicate check covers revision_requested

## Phase 3: Clients

- [ ] App: Withdraw on the onboarding "Under Review" card and the resubmit page; admin table "Withdrawn" badge and filter; tests
- [ ] Mobile: endpoint, Withdraw on the Become a Foxer sheet and the onboarding pending card, ARB copy, tests

## Phase 4: Verification

- [ ] api: `pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test`, `pnpm build`
- [ ] app: `pnpm validate`, `pnpm lint`, `pnpm type-check`, `pnpm test`, `pnpm build`
- [ ] mobile: `flutter gen-l10n`, `dart format`, `flutter analyze`, feature isolation scan, `flutter test`
- [ ] Mirror each repo's `.github/workflows/` steps locally

## Phase 5: Delivery

- [ ] PRs to `staging` (api `Closes #367`; app and mobile reference api#367), CI green, never merged
- [ ] Board: api#367 → Dev - Done

## Acceptance criteria (api#367)

- The applicant can withdraw their own pending application; its status becomes `withdrawn`.
- Someone else's application → 404; an already decided one → 400.
- After withdrawing, the applicant can apply for the same role again.
- A withdrawn application no longer shows as pending in the admin's Role Applications list.
- The applicant's "We're reviewing your application" screen offers **Withdraw application** (app and mobile).
