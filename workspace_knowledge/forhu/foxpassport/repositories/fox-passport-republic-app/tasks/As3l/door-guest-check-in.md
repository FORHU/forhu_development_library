---
title: Door team guest list at check-in
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Door team guest list at check-in

## Status and resume point

- **State:** done (merged into `staging`: `app#473` (2026-12-04); archived by rmValdez, 2026-12-10)
- **Done so far:** confirmed the web had no guest check-in and the API supports it without changes (architecture §2). Branched from the latest `origin/staging` (`40f09cb7`). Implemented the door guest list, per-guest code field and camera scan, and friendly refusals; tests added (As3l, 2026-12-04).
- **Done so far (cont.):** committed `b71760f7`, pushed, opened [app#473](https://github.com/FORHU/fox-passport-republic-app/pull/473) to `staging` on request, before the browser check (As3l, 2026-12-04).
- **Next steps:** 1. Manual browser check with `pnpm seed:door-guests` (deliverables §3). 2. Lead review and merge of app#473 (manual). 3. Mark done once merged into `staging`.
- **Working branches:** library: `docs/As3l-foxpassport-workspace` (pull request: none); `fox-passport-republic-app`: `feat/door-guest-check-in` (pushed), clean
- **Pull request:** [app#473](https://github.com/FORHU/fox-passport-republic-app/pull/473), Open (awaiting review), CI "Lint, Build & Test" passed
- **PR mode:** `auto` (visibility: `ready`), inherited from the project README
- **Issues:** none (the developer chose not to create one)
- **Blockers and open questions:** none
- **Last verified:** 2026-12-10

## Objective

After a booking's code is accepted at check-in, the door team (event owner, their Organizers and Check-in Helpers, the venue's staff on the day) sees that booking's guests and checks each in with the guest's own code. No contacts shown; refusals are friendly.

## Affected repositories

- `fox-passport-republic-app`: check-in scanner (`src/app/creator-dashboard/_components/`) and `src/features/booking/`

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/As3l/2026-12-04-door-guest-check-in/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/As3l/2026-12-04-door-guest-check-in/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/As3l/2026-12-04-door-guest-check-in/diagrams.md)

## Requirements

- **In scope:** guest list under the booking scan result; guest check-in by typed or scanned code; open-list message; friendly refusals (including the existing booking scan's 403).
- **Out of scope:** API changes; the booking scan's repeat-scan wording (pre-existing).

## Acceptance criteria

See [deliverables.md §3](../../../../deliverables/As3l/2026-12-04-door-guest-check-in/deliverables.md#3-acceptance-criteria).

## Testing requirements

New feature across a shared component and the scanner: all five checks (`pnpm validate`, `pnpm lint`/ESLint, `pnpm type-check`, `pnpm test`, `pnpm build`).

## QA outcomes

- New tests: `doorErrors.test.ts` 7, `DoorGuestCheckIn.test.tsx` 8, `HostGuestList.test.tsx` +3 (8 total), `qrScannerCheckIn.test.ts` 2: **passed**.
- `pnpm validate`: **passed**. `pnpm type-check`: **passed**. `pnpm build`: **passed**.
- ESLint on the changed folders: **passed**, 0 errors; 1 `label-has-associated-control` warning in `ManualCodeEntry.tsx` is **pre-existing** (file not touched).
- `pnpm test`: 1518/1519. The one failure, `src/__tests__/data/permissions.test.ts`, is **pre-existing (environment)**: it compares against the local API clone, which is on `chore/jz-testing`, not `staging`; this change doesn't touch permissions.
- Manual browser check: **pending**.

## Permanent documentation updated

- none yet
