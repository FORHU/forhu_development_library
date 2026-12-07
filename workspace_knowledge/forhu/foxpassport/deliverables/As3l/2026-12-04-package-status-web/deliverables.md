---
title: Event Foxer package status on the web Deliverables
status: active
updated: 2026-12-04
created_by: As3l
updated_by: []
---

# Event Foxer package status on the web Deliverables

## 1. Steps

1. [x] Confirmed the web has none of the mobile#509 feature and that the API already sends what it needs; found the read gap (architecture §2) (As3l, 2026-12-04).
2. [x] Created `feat/package-status-web` in api (`f21840f`) and app (`efb5f65f`) from `origin/staging` (As3l, 2026-12-04).
3. [x] **API:** owner, admin, Supplier or published reads for `GET /event-templates` and `/:id`, with the private answer fields removed for others.
4. [x] **API:** tests, then `pnpm validate`, `validate:rbac`, `lint`, `test` and `build` (lint and test have local-only failures; see the task's QA outcomes) (As3l, 2026-12-04).
5. [x] **Web:** line types and `packageStanding.ts`.
6. [x] **Web:** status line and "See status" on the events card.
7. [x] **Web:** status page.
8. [x] **Web:** "Packages waiting" card on the dashboard home.
9. [x] **Web:** tests, then `pnpm validate`, `lint`, `type-check`, `test` and `build` (As3l, 2026-12-04).
10. [ ] Browser check (§4).
11. [ ] PRs to `staging` (PR mode `auto`). Never merged by the agent.

## 2. Files

- API: `src/modules/event-template/event-template.controller.ts`, `event-template.service.ts`, a small access helper, tests.
- App:
  - `src/shared/api/event-templates.ts`, `src/features/event/api/event-templates.ts`
  - `src/features/event/lib/packageStanding.ts`
  - `src/features/dashboard/mappers/hostDashboard.ts`, `data/dashboardData.ts`, `components/EventsSection.tsx`, new `components/PackagesWaitingCard.tsx`
  - `src/app/creator-dashboard/events/[id]/status/page.tsx`, `src/features/event/components/package-status/PackageStatusClient.tsx`
  - `HostDashboardClient.tsx`, `MobileCreatorHome.tsx`
  - Tests next to them

## 3. Acceptance criteria

- [ ] A signed-in stranger gets 404 on another person's draft package, and only published packages from `?ownerId=<other>`.
- [ ] The owner and admins see everything. A Supplier on a line can read the package. Only the owner and admins see decline reasons, notes and request times.
- [ ] Each package in the events list shows its status line ("Draft · 2 of 3 Suppliers agreed · 1 declined", "Ready to send for review", "In review", "Live · 4 Suppliers agreed", "Rejected"). It is red when a required Supplier declined and amber when one expired.
- [ ] The status page lists each required Supplier (accepted, waiting with days left, declined with reason, or expired), then Send for review → Admin review → Live. Optional lines say "not needed to publish".
- [ ] Send for review appears only when every required Supplier accepted. The API's refusal is shown as sent.
- [ ] The home shows "Packages waiting" for packages waiting on a Supplier or the admin, and nothing when there are none.

## 4. Browser check

1. With `pnpm seed:declines` data, the events list shows declined in red and expired in amber.
2. The status page shows the reason and note for a declined line and days left for a waiting one.
3. Send for review on a ready package moves it to In review.
4. The home card lists waiting packages and disappears when there are none.
5. `/match/[foxerId]` still opens a package for a Supplier.
