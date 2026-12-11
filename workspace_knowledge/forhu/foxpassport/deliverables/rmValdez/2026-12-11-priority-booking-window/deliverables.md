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
- [ ] Pure rule and configuration validation specs.
- [ ] `bookFromTemplate` refused before its window has no side effects (fails on `staging`).
- [ ] Eligible / ineligible / legacy-perk / no-window / owner-only / concurrency specs.

## Phase 2: schema
- [ ] `priorityOpenAt` on `EventTemplate`; migration (review SQL); `prisma generate`; `identityVerifiedAt` comment.

## Phase 3: code
- [ ] `src/modules/booking/booking-window.ts`.
- [ ] `BookingSvc.assertBookingWindow`; called first in `bookFromTemplate`; replaces the `early_bird` block in `createBooking`.
- [ ] Template create/update accept both dates; merged validation; `HISTORY_FIELDS`; detail reads return them.

## Phase 4: verify and PR
- [ ] `pnpm validate`, `validate:rbac`, `lint`, `test`, `build`.
- [ ] `/code-reviewer`; PR to `staging` (`Closes #675`, PR mode `auto`).
- [ ] Follow-up issues: web (builder dates, package page), mobile (package page).
