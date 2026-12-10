---
title: Notification links that open the 404 page (app#383)
status: archived
updated: 2026-12-10
created_by: Luwijiiiiiiii
updated_by: [rmValdez]
owner: Luwijiiiiiiii
---

# Notification links that open the 404 page (app#383)

## Status and resume point

- **State:** done (PRs `fox-passport-republic-api#471` and `fox-passport-republic-app#420` merged into `staging` 2026-11-24; issue `app#383` closed; archived by rmValdez, 2026-12-10)
- **Done so far:** issue `fox-passport-republic-app#383` confirmed and moved to board `In progress`; branches `fix/notification-link-404s` created from `origin/staging` in app (`445e9df7`) and api (`194a73a`); root cause traced from the QA screenshot to notification links (API writes `/bookings/{id}`, `/partnerships/{id}`, `/invoices/{id}`; the app has none of them); deliverables package written (Luwijiiiiiiii, 2026-11-24)
- **Done so far (cont.):** Phase 1 checked: mobile `notification_route.dart` already maps both `/booking/<id>` and `/bookings/<id>`, so no mobile risk; one API spec asserts the old link (`tests/booking-host-decline.spec.ts:133`, expects `/bookings/b1`) and must change with the code (Luwijiiiiiiii, 2026-11-24)
- **Done so far (cont.):** owner confirmed the two destination calls (partnership to the dashboard; legacy invoice link opens nothing). API: helper `src/utils/notification-links.ts` and all 10 call sites, `tests/notification-links.spec.ts`, two specs updated for the new link. App: `notificationLink.ts` repairs `/bookings/`, `/host/bookings/`, `/partnerships/`, `/invoices/`; `/bookings/:id` redirect in `next.config.mjs`; 7 new tests. Checks run (see QA outcomes); changes are uncommitted in both clones (Luwijiiiiiiii, 2026-11-24)
- **Done so far (cont.):** with local Postgres and Redis up, full API suite passed (221 files, 3037 tests); app type-check and build passed once the stale `.next` output was regenerated; `/bookings/:id` and `/host/bookings/:id` answer 308 to `/booking/:id` on a running dev server; `/code-reviewer` found no blockers; merged `origin/staging` (api#465 fix) into the API branch, then re-ran all five API checks, green; both PRs opened to `staging`, not merged: app#420 (`Closes #383`, CI passed) and api#471 (`Refs`) (Luwijiiiiiiii, 2026-11-24)
- **Next steps:** the owner reviews and merges app#420 and api#471 (nothing is merged by us); then move app#383 on the board; optional signed-in click-through from the bell and the notifications page
- **Rule from the owner (2026-11-24):** never merge anything into `staging`; open the PR and stop. Library integration (`/checkpoint` step 8) is therefore not run for this task.
- **Working branches:** library: `docs/Luwijiiiiiiii-foxpassport-workspace` (pull request: none); `fox-passport-republic-app`: `fix/notification-link-404s`, clean; `fox-passport-republic-api`: `fix/notification-link-404s`, clean
- **PR mode:** `auto` (visibility: `ready`; project README default)
- **Issues:** `fox-passport-republic-app#383` (https://github.com/FORHU/fox-passport-republic-app/issues/383), board status `In progress`
- **Blockers and open questions:** none. Open for the owner: legacy `/invoices/{id}` notifications open nothing (no destination can be inferred); no 404 was found on Venue, Gear or Service detail routes, so a concrete failing listing URL from QA would be needed to extend scope.
- **Last verified:** 2026-12-10

## Objective

Clicking a notification must never open the 404 page. QA reported it on "Booking confirmed" for a seeded partner booking; the cause is the link stored with the notification, not the seeded data.

## Affected repositories

- `fox-passport-republic-api`: writes `metadata.link`; one shared helper, 10 call sites.
- `fox-passport-republic-app`: follows `metadata.link`; repairs legacy links, adds a redirect.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/Luwijiiiiiiii/2026-11-24-notification-link-404s/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/Luwijiiiiiiii/2026-11-24-notification-link-404s/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/Luwijiiiiiiii/2026-11-24-notification-link-404s/diagrams.md)

## Requirements

- **In scope:** FE and BE ("full coverage", decided 2026-11-24); every link the API writes resolves to an existing app route; notifications already stored are repaired by the app.
- **Out of scope:** building an invoice page; a data migration of stored notifications; mobile changes; Venue, Gear and Service listing 404s without a reproducing URL.

## Acceptance criteria

See [`deliverables.md`](../../deliverables/Luwijiiiiiiii/2026-11-24-notification-link-404s/deliverables.md) section 3 (AC-1 to AC-5) and the issue.

## Testing requirements

API: `pnpm validate`, `validate:rbac`, `lint`, `test`, `build`. App: `pnpm validate`, `lint`, `type-check`, `test`, `build`. Plus a click-through from the bell and the notifications page.

## Dependencies and open questions

Mobile reads the same `metadata.link`; check before merge (Phase 1).

## Implementation notes

The app resolves every notification destination in `src/shared/lib/notificationLink.ts` (used by `NotificationBell` and `NotificationListClient`), so one change there repairs both screens.

## QA outcomes

Run 2026-11-24, uncommitted changes.

**API (`fox-passport-republic-api`)**

| Check | Result |
|---|---|
| `pnpm validate` | Passed (329 files) |
| `pnpm validate:rbac` | Passed (0 banned guards; the 179 unguarded routes are the existing baseline report) |
| `pnpm lint` | Passed (0 errors, 6 existing warnings) |
| `pnpm build` | Passed (`prisma generate` + `tsc`). A bare `tsc --noEmit` before the generate failed on `favorite.repository.ts`: stale Prisma client, cleared by the generate |
| `pnpm test` | **Blocked**: no test Postgres or Redis (`ECONNREFUSED` on 6378, Prisma errors). `idempotency.integration`, `referral.integration` and one `rbac.http` test failed on that, many DB specs skipped. Not a pass. The specs touching this change ran and passed: `notification-links`, `booking-host-decline`, `supplier-decline`, `refund.supplier-not-replaced`, `booking.settle-for-review` (37 tests) |

**App (`fox-passport-republic-app`)**

| Check | Result |
|---|---|
| `pnpm validate` | Passed |
| `pnpm lint` | Passed (0 errors, 86 existing warnings) |
| `pnpm type-check` | **Blocked by stale build output**: errors only inside `.next/types` and `.next/dev/types`, which still name the removed `/calendar` page. Source alone (`tsc` with `.next` excluded) passed |
| `pnpm test` | 1208 of 1209 passed. **Pre-existing failure**: `permissions.test.ts` "same names, same order": the app lists `rewards:manage`, the API clone's `staging` does not. Unrelated to notifications |
| `pnpm build` | Compile passed (96s); the TypeScript step failed on the same stale `.next/dev/types`. Reported as failed, not passed |
| Redirect | `/bookings/:id` and `/host/bookings/:id` both registered (evaluated from `next.config.mjs`) |

**Update, same day, with the local test stack up:** API `pnpm test` is no longer blocked: 220 files / 3033 tests passed before merging `staging`, and 221 files / 3037 tests passed after (all five API checks green on the merged branch). App `pnpm type-check` and `pnpm build` passed after the dev server regenerated `.next/types`. App PR CI (`Lint, Build & Test`) passed.

**Not run:** a signed-in click-through from the bell and the notifications page.

## Known limitations

- A stored notification with an `/invoices/{id}` link is not clickable: the app has no invoice page and the id does not say what was paid for.
- Old stored `/partnerships/{id}` links open the dashboard list, not the proposal.

## Permanent documentation updated

None yet.
