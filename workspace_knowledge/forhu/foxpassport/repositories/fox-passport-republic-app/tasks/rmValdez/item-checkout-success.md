---
title: Item checkout success page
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

# Item checkout success page

## Status and resume point

- **State:** in progress; [app#645](https://github.com/FORHU/fox-passport-republic-app/pull/645) is open to `staging`, waiting for CI and a person's review.
- **Issue:** [app#644](https://github.com/FORHU/fox-passport-republic-app/issues/644), found while testing [app#643](https://github.com/FORHU/fox-passport-republic-app/pull/643). The bugs were already on `staging`.
- **Branch:** `fix/644-item-checkout-success`, `9130b54e`, from `staging` `c5ffb56b`; worktree `active_workspace/_wt-cl-644-item-checkout-success`. Lock: `claude`. Merges cleanly with app#643.
- **Next step:** after the merge, release the lock.
- **Deliverables:** shares the [checkout terms package](../../../../deliverables/rmValdez/2026-12-29-accurate-claims-checkout-terms/architecture.md); the fix is two small changes.

## What it fixes

1. After an ordinary card payment for gear or a service, checkout did nothing. It now opens the success page.
2. Checkout could show an empty Payment panel on opening or refreshing. It now asks for the payment again once the saved booking has loaded.

## QA

- Full Web suite 2,401 passed; types and validate passed; lint 0 errors. The 3 new tests fail on the old code.
- Real Stripe test payments, one gear and one service: success page shown, bookings confirmed and paid. Ten cold loads of item checkout all showed the card form.

## Repeating the live check

- Local API from `staging` on port 6012, Web on 6011, Redis database 1, database `foxpassportrepublic_claude_643_test` (a copy of `foxpassportrepublic_codex_qa`, migrated).
- Start the API without its scheduled jobs, so old queued emails and payouts in the copy don't run.
- Stripe test key only. The dev server's webhook also receives these test events; the bookings don't exist there.
