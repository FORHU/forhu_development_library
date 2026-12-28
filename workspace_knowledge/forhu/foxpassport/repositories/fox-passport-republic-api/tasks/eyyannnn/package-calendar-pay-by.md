---
title: Package calendar closes Supplier days, and private bookings show a pay-by deadline
status: in progress
created: 2026-12-28
updated: 2026-12-28
created_by: eyyannnn
owner: eyyannnn
updated_by: []
repositories: [fox-passport-republic-api]
---

# Package calendar closes Supplier days, and private bookings show a pay-by deadline

**Issues:** FORHU/fox-passport-republic-api#815 (in progress); follow-up FORHU/fox-passport-republic-mobile#826 (open). No board status: the `gh` token lacks the `project` scope.
**PR mode:** auto
**Deliverables & Architecture Reference:** [2026-12-28-package-calendar-pay-by](../../../../deliverables/eyyannnn/2026-12-28-package-calendar-pay-by/deliverables.md)

## Objective

Two additions the mobile booking screens need: the package calendar should close the days a service or gear Supplier can't do it, and a private package booking should say by when to pay.

## Status and resume point

- **State:** in review. [FORHU/fox-passport-republic-api#979](https://github.com/FORHU/fox-passport-republic-api/pull/979) to `staging` (Closes #815), branch `feat/815-package-calendar-pay-by`, commit 47fe6fd6, based on `origin/staging` 6b213d82. 17 integration tests (2 fail without the change); full suite 411 files, 5,272 passed, 1 skipped (`auth.session-replace` excluded); prettier, eslint, tsc clean; RBAC 173.
- **CI:** Lint, Build & Test and Vercel passed on #979 (2026-12-28).
- **Next:** review and merge of #979 (not ours). After it merges into `staging`, the checkpoint closes #815 and marks this `done`. The mobile follow-up (use `payBy` on the Bookings tab, "Every Supplier is free" in the picker) is [FORHU/fox-passport-republic-mobile#826](https://github.com/FORHU/fox-passport-republic-mobile/issues/826), not started; it waits for #979 to reach `staging`.
- **Known limits:** travel days not closed; calendar cache 5 minutes; `GET /bookings` (admin list) and guests carry no `payBy`.
- **Last verified:** 2026-12-28.
