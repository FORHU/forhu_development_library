---
title: Remove the Calendar page (api#418)
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Remove the Calendar page (api#418)

## Status and resume point

- **State:** done (merged into `staging`: `app#368` (2026-11-23); archived by rmValdez, 2026-12-10)
- **Done so far:** Linked api#418 (filed in the API repo; the change is app-only) and moved it to In progress. With the developer's OK, discarded a stray whitespace-only change in `listingLabels.ts` on `fix/listing-status-badge-save`. Created `fix/remove-calendar-page` from `origin/staging` at `b46c6fd3`. (As3l, 2026-11-20) Implemented per deliverables.md: deleted `src/app/calendar/` and `UserCalendarWidget.tsx`, removed the user-menu item and the dashboard tour step, Next up spans the row, added the `/calendar` → `/booking` redirect (307) and dropped `/calendar` from robots. Added `src/__tests__/ui/userMenuNavLinks.test.tsx` (2 tests; both fail on the old menu). `/code-reviewer`: pass. Committed `74f1645c`, pushed, and opened PR #368 to `staging`, linked to api#418 via `addCloseIssueReferences`. (As3l, 2026-11-20)
- **Next steps:** 1. Browser check (list in deliverables.md acceptance criteria). 2. The lead reviews and merges PR #368 (manual).
- **Working branches:** library: `docs/As3l-foxpassport-workspace` (pull request: none); `fox-passport-republic-app`: `fix/remove-calendar-page` (from `origin/staging` at `b46c6fd3`), pushed; PR https://github.com/FORHU/fox-passport-republic-app/pull/368, Open (Awaiting review), CI pass (Lint, Build & Test, 3m14s).
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-api#418` (https://github.com/FORHU/fox-passport-republic-api/issues/418), board status `In progress`
- **Blockers and open questions:** none
- **Last verified:** 2026-12-10

## Objective

Remove the citizen Calendar page (`/calendar`) and every link to it, including the `/user` dashboard calendar widget, so bookings are seen in one place: `/booking`.

## Affected repositories

- `fox-passport-republic-app`: `src/app/calendar/` (deleted), `UserMenuNavLinks.tsx`, `UserCalendarWidget.tsx` (deleted), `UserDashboardClient.tsx`, `next.config.mjs`, `robots.ts`, `realtime.ts` (comment), a user-menu test.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/As3l/2026-11-20-remove-calendar-page/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/As3l/2026-11-20-remove-calendar-page/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/As3l/2026-11-20-remove-calendar-page/diagrams.md)

## Requirements

- **In scope:** `/calendar`, the user-menu link, the `/user` dashboard calendar widget and its tour step.
- **Out of scope (developer's decision, 2026-11-20):** `/creator-dashboard/calendar` and its links and widget; the API's `GET /calendar`.

## Acceptance criteria

See [deliverables.md](../../../../deliverables/As3l/2026-11-20-remove-calendar-page/deliverables.md#acceptance-criteria).

## Testing requirements

`pnpm type-check`, `pnpm lint`, `pnpm validate`, `pnpm test` (from an uppercase `C:\` cwd), `pnpm build`.

## QA outcomes

2026-11-20 (As3l):
- `pnpm type-check`: passed. `pnpm validate`: passed. `pnpm lint`: passed (0 errors, 86 pre-existing warnings, none in the touched files).
- `pnpm build`: passed after clearing a stale, gitignored `.next/dev/types` left by an earlier `next dev`, which still listed `/calendar`. The route list no longer has `/calendar`. `/creator-dashboard/calendar` is still built.
- New `userMenuNavLinks.test.tsx`: passed (2 tests). Both fail against the `staging` menu.
- Full `pnpm test`: 154 of 155 files passed. **Pre-existing failure:** `src/__tests__/data/permissions.test.ts` "same names, same order" (compares against the sibling API clone; unrelated).
- `next start`: `GET /calendar` → 307 (config redirect to `/booking`).
- Browser check: pending.
