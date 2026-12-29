---
title: Accurate claims and checkout terms
status: in progress
updated: 2026-12-29
created_by: rmValdez
updated_by: []
owner: rmValdez
assigned_agent: claude
priority: 1
dependencies: []
pr_mode: auto
---

# Accurate claims and checkout terms

## Status and resume point

- **State:** in progress; [app#643](https://github.com/FORHU/fox-passport-republic-app/pull/643) is open to `staging`. CI passed; Stripe test-mode check passed; waiting for a person's review. Not merged, not released.
- **Ordered by:** rmValdez, 2026-12-29 ("can we finish the easy parts?"). An exception to Claude's pause on the [agent board](../../../../agent-board.md); it touches none of Codex's branches.
- **Issue:** [app#642](https://github.com/FORHU/fox-passport-republic-app/issues/642), board status `In progress`.
- **Branch:** `fix/642-accurate-claims-checkout-terms`, `6111681f`, from `staging` `c5ffb56b`; worktree `active_workspace/_wt-cl-642-accurate-claims`. Lock: `claude`.
- **Next steps:**
  1. Review and merge [app#643](https://github.com/FORHU/fox-passport-republic-app/pull/643) (owner).
  2. After the merge: tick its boxes in the [legal readiness checklist](../../../../audits/legal-readiness-checklist.md) and release the lock.
- **Follow-ups:** [api#982](https://github.com/FORHU/fox-passport-republic-api/issues/982) consent records and [api#983](https://github.com/FORHU/fox-passport-republic-api/issues/983) ratings, both claimed by Codex; [mobile#829](https://github.com/FORHU/fox-passport-republic-mobile/issues/829) refund text, not claimed; [app#644](https://github.com/FORHU/fox-passport-republic-app/issues/644), [in its own PR](item-checkout-success.md).
- **Waiting for a decision:** the "FoxPassport Guarantee" text.

## Deliverables

[Architecture](../../../../deliverables/rmValdez/2026-12-29-accurate-claims-checkout-terms/architecture.md), [steps](../../../../deliverables/rmValdez/2026-12-29-accurate-claims-checkout-terms/deliverables.md), [plain-language guide](../../../../deliverables/rmValdez/2026-12-29-accurate-claims-checkout-terms/diagrams.md).

## QA

- Full Web suite: 2,415 passed, 1 failed; `permissions.test.ts` read an outdated local API checkout and passes (18 of 18) against API `staging`. An earlier partial run failed in many files and passed when repeated from the `C:/` path; the cause wasn't confirmed.
- The three new rating tests fail on the old code.
- Types, lint (0 errors), `pnpm validate` and `pnpm build` passed.
- Browser, with a stand-in API: the box works by keyboard on the event, venue and item checkouts. 
- **Real Stripe test mode, 2026-12-29:** event, venue, gear and service each showed the right policy, kept Pay blocked until the tick, were paid, and ended confirmed ([record](https://github.com/FORHU/fox-passport-republic-app/pull/643#issuecomment-8171680490)). Not covered: 3-D Secure, saved cards, phones, a listing with no policy.
