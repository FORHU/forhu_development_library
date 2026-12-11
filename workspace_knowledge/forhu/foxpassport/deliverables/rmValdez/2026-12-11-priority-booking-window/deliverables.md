---
title: Verified Citizen priority booking window (api#675) - deliverables
created_by: rmValdez
updated_by: []
updated: 2026-12-11
---

# Deliverables: Verified Citizen priority booking window (api#675)

Repository: `fox-passport-republic-api`, branch `feat/priority-booking-window` (worktree `_wt-api-priority`, from `staging` af80ed8).

## Phase 0: approval
- [x] Owner decision 2026-12-11: verified Citizens in the priority window, then public; Early Bird removed; date rules ([architecture.md](architecture.md)).

## Phase 1: tests first
- [x] Pure rule and configuration validation specs.
- [x] `bookFromTemplate` refused before its window has no side effects (fails on `staging`).
- [x] Eligible / ineligible / legacy-perk / no-window / owner-only / concurrency specs.

## Phase 2: schema
- [x] `priorityOpenAt` on `EventTemplate`; migration (review SQL); `prisma generate`; `identityVerifiedAt` comment.

## Phase 3: code
- [x] `src/modules/booking/booking-window.ts`.
- [x] `BookingSvc.assertBookingWindow`; called first in `bookFromTemplate`; replaces the `early_bird` block in `createBooking`.
- [x] Template create/update accept both dates; merged validation; `HISTORY_FIELDS`; detail reads return them.

## Phase 4: verify and PR
- [x] `pnpm validate`, `validate:rbac`, `lint`, `test`, `build`.
- [x] `/code-reviewer`; PR to `staging` (`Closes #675`, PR mode `auto`): [api#690](https://github.com/FORHU/fox-passport-republic-api/pull/690), CI green.
- [x] Follow-up issues: web [app#538](https://github.com/FORHU/fox-passport-republic-app/issues/538), mobile [mobile#646](https://github.com/FORHU/fox-passport-republic-mobile/issues/646) (board `To-Do`).
