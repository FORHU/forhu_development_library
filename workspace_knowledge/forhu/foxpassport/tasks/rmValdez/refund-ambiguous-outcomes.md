---
title: Prevent duplicate refunds after ambiguous Stripe responses
status: in progress
updated: 2026-12-16
created_by: rmValdez
updated_by: []
owner: rmValdez
agent: Codex (authorized correction; Ian's original implementation preserved)
issues: [fox-passport-republic-api#786, fox-passport-republic-api#787, fox-passport-republic-api#788]
prs: [fox-passport-republic-api#791]
---

# Prevent duplicate refunds after ambiguous Stripe responses

## Status and resume point

- **State:** in progress; correction is implemented, verified, and pushed for review. The task remains open for independent financial review and owner decision.
- **Done so far:** Stripe transport/timeout, 408, 409, and 5xx outcomes leave the refund pending for reconciliation, preventing another retry from creating a new idempotency key; definite client rejections return it to failed. Added a regression for Stripe accepting a refund while the response is lost. (rmValdez, 2026-12-16)
- **Verification:** focused refund tests 6/6; full API suite 354 files / 4,532 tests; architecture, RBAC, build, scoped lint, exact-head GitHub CI and Vercel passed. CI completed in 7m27s.
- **Next steps:** obtain an independent financial review of [PR #791](https://github.com/FORHU/fox-passport-republic-api/pull/791); resolve any review findings; ask the owner for merge approval. Track zero-decimal currency support as a separate follow-up; it is outside this PR's scope.
- **Working branches:** library `docs/rmValdez-foxpassport-workspace` (this checkpoint; mid-task, no library PR); API `fix/refund-claims`, worktree `_wt-api-791`, clean at `9a332e30`.
- **PR mode:** manual; existing PR #791 is open to `staging`; no merge.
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
