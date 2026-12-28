---
title: A package request keeps the price the customer was shown
status: in progress
created: 2026-12-28
updated: 2026-12-28
created_by: eyyannnn
owner: eyyannnn
updated_by: []
repositories: [fox-passport-republic-api]
---

# A package request keeps the price the customer was shown

**Issues:** FORHU/fox-passport-republic-api#973 (in progress). No board status: the `gh` token lacks the `project` scope.
**PR mode:** auto
**Deliverables & Architecture Reference:** [2026-12-28-package-request-agreed-total](../../../../deliverables/eyyannnn/2026-12-28-package-request-agreed-total/deliverables.md)

## Objective

From the code review of api#907: a package request that could not be priced when asked kept no `agreedTotal`, so a price rise after acceptance was charged without the 409 `PRICE_CHANGED` warning.

## Status and resume point

- **State:** in review. [FORHU/fox-passport-republic-api#974](https://github.com/FORHU/fox-passport-republic-api/pull/974) to `staging` (Closes #973), branch `fix/973-package-request-agreed-total`. Prettier, eslint, `tsc` clean; match-request, package-billing and event-request suites 75 passed; full suite 410 files, 5,257 passed, 1 skipped (`auth.session-replace` excluded). The new test fails without the fix.
- **Next:** CI on #974, review and merge (not ours). After it merges into `staging`, the checkpoint closes #973 and marks this `done`. Lock released on the PR hand-off.
- **Other review findings, not fixed:** the refund shortfall on cancellation is only logged (about 12 open refund PRs rework that code, so a comment is better than an edit); Suppliers can't reply to gear and service reviews (needs a product decision); the feed ignores blocks (known, needs its own issue).
- **Last verified:** 2026-12-28.
