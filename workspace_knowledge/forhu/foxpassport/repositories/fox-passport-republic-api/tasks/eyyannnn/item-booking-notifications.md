---
title: Gear and service bookings send their notifications
status: in progress
created: 2026-12-28
updated: 2026-12-28
created_by: eyyannnn
owner: eyyannnn
updated_by: []
repositories: [fox-passport-republic-api]
---

# Gear and service bookings send their notifications

**Issues:** FORHU/fox-passport-republic-api#977 (in progress). No board status: the `gh` token lacks the `project` scope.
**PR mode:** auto
**Deliverables & Architecture Reference:** [2026-12-28-item-booking-notifications](../../../../deliverables/eyyannnn/2026-12-28-item-booking-notifications/deliverables.md)

## Objective

From the web-vs-mobile gap list (items 37 and 38): a gear or service Supplier is not notified of a paid booking or a reported problem, and nobody is notified when an admin settles a dispute.

## Status and resume point

- **State:** in review. [FORHU/fox-passport-republic-api#978](https://github.com/FORHU/fox-passport-republic-api/pull/978) to `staging` (Closes #977), branch `feat/977-booking-dispute-notifications`, commit bf355049, based on `origin/staging` 6b213d82. Prettier, eslint, `tsc` clean; full suite 412 files, 5,270 passed, 1 skipped (`auth.session-replace` excluded); the wiring and ruling tests fail without the change.
- **Next:** CI on #978, review and merge (not ours). After it merges into `staging`, the checkpoint closes #977 and marks this `done`. Open questions: a saved notice for admins when a dispute is filed; whether mobile shows the three new types.
- **Last verified:** 2026-12-28.
