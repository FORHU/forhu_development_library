---
title: Prevent duplicate refunds after ambiguous Stripe responses
status: blocked
updated: 2026-12-27
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
agent: Claude (sole agent from 2026-12-27 on rmValdez's instruction, because Codex is unavailable; Codex history preserved)
issues: [fox-passport-republic-api#786, fox-passport-republic-api#787, fox-passport-republic-api#788]
prs: [fox-passport-republic-api#791, fox-passport-republic-api#896]
---

# Prevent duplicate refunds after ambiguous Stripe responses

## Status and resume point

- **2026-12-27 (afternoon, Claude):** the owner's #791 finding was re-checked on `staging` `5b1331c5`. It is fixed: ambiguous outcomes keep their key, `retryRefund` accepts only failed rows, and the worker looks the refund up at Stripe before creating one. The requested test passes. The remaining gap (no test of the worker finding an accepted refund) is closed by test-only PR api#896, which fails when the lookup is disabled. Stripe is mocked throughout, so real Stripe acceptance and an independent financial review are still blocked.

- **Refresh (2026-12-27, Claude):**
  - **GitHub:** issues #786, #787 and #788 are now CLOSED. #791 is merged and released. Its last review is still the owner's CHANGES_REQUESTED (2026-12-16); no later approval or independent financial review is recorded.
  - **Simulated-response regression** re-run on API `staging` `5b1331c5` in a fresh isolated test DB, with Stripe mocked. These suites passed, as part of a 32-file / 256-test run with no failures:
    - refund.claims (timeout, 408 and lost-response outcomes stay pending)
    - booking.cancel-refund-once and event-checkout.concurrency
    - payout.currency and payout.item-refund
    - admin-itemized-refund and admin-manual-refund-cap
    - asset-booking.refund-in-full, refund-itemized-fks and refund.no-policy-full-refund
  - **Not passed: real Stripe sandbox acceptance**, because no test keys are configured locally.
  - **Blocked on:** Stripe test keys, and either an independent financial review or the owner clearing the CHANGES_REQUESTED review.
- **Synthetic regression refresh (2026-12-18):** on the isolated `foxpassport_d5_acceptance_test` DB, `refund.claims.spec.ts`, `booking.cancel-refund-once.spec.ts`, `payout.currency.spec.ts`, and `event-checkout.concurrency.test.ts` passed **21/21**. These suites mock Stripe; no sandbox request, real refund, or financial transaction occurred. This adds regression evidence for ambiguous responses, duplicate/concurrent prevention, retry behavior and currency handling, but does not replace a real Stripe sandbox check or the required independent financial review. Issues #786–#788 remain open. **Next:** coordinate the approved sandbox and independent review with Ian/owner; refresh GitHub status when access returns.

- **Acceptance refresh (2026-12-18):** API #791 is recorded as released; issues #786–#788 remain open. No Stripe sandbox was available or used in this session, and no refund request or financial transaction was made. Idempotency/ambiguous-response code has prior regression evidence, but concurrency and currency behavior were not newly verified. Independent financial review remains mandatory; Codex source review cannot replace it. **Next:** with Ian/owner approval and sandbox credentials, run synthetic idempotency, lost-response, duplicate, concurrency, and currency cases; retain issues open until independent review and acceptance.

- **Final reconciliation (2026-12-17):** PR #791's final merged head contains follow-up commit `9a332e30` that keeps timeout/408/409/5xx or unknown Stripe outcomes pending and includes the lost-response regression; API #813 released this code to `main`, and API Deploy Dev passed. The recorded `CHANGES_REQUESTED` review predates that corrective commit and is not an independent review of the corrected head. Issues #786–#788 remain OPEN and assigned to Ian. Their acceptance bullets are implemented on the merged PR head, but closure remains an owner/Ian decision; Codex did not modify their code or close them.
- **GitHub refresh (2026-12-17):** API #791 is merged and released to `main` via #813; API Deploy Dev succeeded on commit `f5c4e8c1`. The three tracking issues #786–#788 remain OPEN. The corrected head still has no independent financial review recorded. No merge or issue closure was performed by Codex; Ian’s historical contribution and ownership are preserved.

- **Current PR state (2026-12-17):** API PR [#791](https://github.com/FORHU/fox-passport-republic-api/pull/791) was merged into `staging`, then delivered to `main` in #813; API Deploy Dev passed. The prior `CHANGES_REQUESTED` review was on earlier head `1d67bb34`; no independent financial review of the corrected head is recorded. Issues #786, #787, and #788 remain open because automated issue closure was rejected for insufficient proof of their PR links; no issue state changed.
- **Next action:** coordinate an independent financial review of the deployed change and ask the owner whether to close tracking issues #786–#788.
- **State:** in progress; correction is implemented, verified, and pushed for review. The task remains open for independent financial review and owner decision.
- **Done so far:** Stripe transport/timeout, 408, 409, and 5xx outcomes leave the refund pending for reconciliation, preventing another retry from creating a new idempotency key; definite client rejections return it to failed. Added a regression for Stripe accepting a refund while the response is lost. (rmValdez, 2026-12-16)
- **Verification:** focused refund tests 6/6; full API suite 354 files / 4,532 tests; architecture, RBAC, build, scoped lint, exact-head GitHub CI and Vercel passed. CI completed in 7m27s.
- **Next steps:** obtain an independent financial review of [PR #791](https://github.com/FORHU/fox-passport-republic-api/pull/791); resolve any review findings; ask the owner for merge approval. Track zero-decimal currency support as a separate follow-up; it is outside this PR's scope.
- **Working branches:** library `docs/rmValdez-foxpassport-workspace` (this checkpoint; mid-task, no library PR); API `fix/refund-claims`, worktree `_wt-api-791`, clean at `9a332e30`.
- **PR mode:** manual for the feature PR; PR #791 is merged to `staging` and delivered to `main` in API PR #813 by the owner.
- **Issues:** API #786, #787, #788; PR #791 remains open.
- **Blockers and open questions:** independent financial review and owner decision; ambiguous pending refunds require reconciliation before any retry. Zero-decimal refund handling is separate.
- **Last verified:** 2026-12-16.

## Objective

Prevent a refund from being paid twice if Stripe accepted the refund but the response was lost before the API could record success.

## Affected repositories

- `fox-passport-republic-api`: classify ambiguous Stripe outcomes conservatively and keep the refund claim pending; prove duplicate retry is blocked.

## Deliverables & Architecture Reference

- [Architecture](../../deliverables/rmValdez/2026-12-16-refund-ambiguous-outcomes/architecture.md)
- [Execution plan](../../deliverables/rmValdez/2026-12-16-refund-ambiguous-outcomes/deliverables.md)
- [Diagrams](../../deliverables/rmValdez/2026-12-16-refund-ambiguous-outcomes/diagrams.md)

## Acceptance criteria

- Ambiguous provider outcomes do not restore a refund to a retryable failed state.
- A concurrent or subsequent retry cannot call Stripe again while the previous outcome is unresolved.
- A definite provider rejection remains safely retryable.
- Existing refund, authentication, and role behavior remains unchanged.
- Independent financial review and owner approval happen before merge.

## Known limitations

This fix does not reconcile an ambiguous pending refund automatically. Zero-decimal currencies remain an independent follow-up.
