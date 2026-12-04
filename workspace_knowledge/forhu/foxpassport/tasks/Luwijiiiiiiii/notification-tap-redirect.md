---
title: Tapping a notification opens the page it is about
status: in review
updated: 2026-12-04
created_by: Luwijiiiiiiii
updated_by: []
owner: Luwijiiiiiiii
---

# Tapping a notification opens the page it is about

## Status and resume point

- **State:** in review (PRs api#604, app#464, mobile#578 open to `staging`, CI green, mergeable; not merged)
- **Done so far:** gap analysis; created api#600 at the developer's request; branches; deliverables (Luwijiiiiiiii, 2026-12-03). Developer decisions: removed guest gets a toast; role-dependent mobile targets do nothing; approved/rejected listings open their list; investments do nothing on mobile (Luwijiiiiiiii, 2026-12-03). Implemented API (central `withNotificationLink` on create and read), mobile (route map, push/go rule, toast), web (`notice` field); PRs opened (Luwijiiiiiiii, 2026-12-03). CI green and mergeable on all three PRs; api#600 at Dev - Done (Luwijiiiiiiii, 2026-12-04)
- **Next steps:**
  1. Owner reviews and merges api#604, app#464, mobile#578 into `staging` (never merged by us); then close api#600 if GitHub has not, move it to **Merged at staging**, and mark this task `done`.
  2. Address review comments on the same branches.
- **Working branches:** library: `docs/Luwijiiiiiiii-foxpassport-workspace` (pull request: none; mid-task checkpoint 2026-12-04); `fox-passport-republic-api`, `fox-passport-republic-app`, `fox-passport-republic-mobile`: `fix/600-notification-tap-redirect`, pushed, clean
- **Pull requests (Open, awaiting review):** https://github.com/FORHU/fox-passport-republic-api/pull/604 (Closes #600), https://github.com/FORHU/fox-passport-republic-app/pull/464, https://github.com/FORHU/fox-passport-republic-mobile/pull/578. All mergeable; GitHub CI green on all three (2026-12-04): api Lint, Build & Test + Vercel pass; app Lint, Build & Test pass; mobile build_and_test pass.
- **Local checks:** API lint/validate/rbac/build pass, notification+affiliation specs 90/90; full suite stopped at the developer's request (local test DB lacks staging migrations: `bookings.openPaymentIntentId`), left to CI. Mobile: format, analyze, isolation, 2241 tests pass. Web: lint/validate/type-check/build pass, 1500/1501 tests (`permissions.test.ts` sibling-API vocabulary drift, local-only, skipped in CI).
- **PR mode:** `auto` (visibility: `ready`; from the project README)
- **Issues:** `fox-passport-republic-api#600` (https://github.com/FORHU/fox-passport-republic-api/issues/600), board status `Dev - Done` (2026-12-04), size M
- **Blockers and open questions:** none
- **Last verified:** 2026-12-04

## Objective

Tapping a notification takes the user to the page it is about, where one exists, on web and mobile.

## Affected repositories

- `fox-passport-republic-api`: store `metadata.link` for every type with a page; fill missing links on read
- `fox-passport-republic-mobile`: map more web paths to screens in `notificationRoute()`
- `fox-passport-republic-app`: verify; it already follows any link

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/Luwijiiiiiiii/2026-12-03-notification-tap-redirect/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/Luwijiiiiiiii/2026-12-03-notification-tap-redirect/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/Luwijiiiiiiii/2026-12-03-notification-tap-redirect/diagrams.md)

## Requirements

- **In scope:** in-app notification taps (web bell, web `/notifications`, mobile Notifications list); old rows.
- **Out of scope:** push notifications (no push on mobile yet; api#572).

## Acceptance criteria

See api#600 and [deliverables.md §3](../../deliverables/Luwijiiiiiiii/2026-12-03-notification-tap-redirect/deliverables.md).

## Testing requirements

API: `pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test`, `pnpm build`. Mobile: format, `flutter analyze`, isolation scan, `flutter test`. Web if changed: validate, lint, type-check, test (uppercase `C:` cwd), build. Mirror `.github/workflows/` before PRs.

## Dependencies and open questions

See the status section.

## Implementation notes

Links are web paths (`src/utils/notification-links.ts` rule, app#383). Mobile translates them.

## QA outcomes

None yet.

## Known limitations

Push notifications are not covered.

## Permanent documentation updated

Project `architecture.md` deliverables index.
