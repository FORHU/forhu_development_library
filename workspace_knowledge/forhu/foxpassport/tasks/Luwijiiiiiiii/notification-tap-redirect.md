---
title: Tapping a notification opens the page it is about
status: done
updated: 2026-12-04
created_by: Luwijiiiiiiii
updated_by: [Luwijiiiiiiii]
owner: Luwijiiiiiiii
---

# Tapping a notification opens the page it is about

## Status and resume point

- **State:** done. All PRs merged into `staging` by the owner: first PRs api#604, app#464, mobile#578 (2026-12-04 03:46 UTC); follow-ups api#611, app#480, mobile#583 (extra scope below). api#600 closed (merged to staging), board Merged at staging.
- **Done so far:** gap analysis; created api#600 at the developer's request; branches; deliverables (Luwijiiiiiiii, 2026-12-03). Developer decisions: removed guest gets a toast; role-dependent mobile targets do nothing; approved/rejected listings open their list; investments do nothing on mobile (Luwijiiiiiiii, 2026-12-03). Implemented API (central `withNotificationLink` on create and read), mobile (route map, push/go rule, toast), web (`notice` field); PRs opened (Luwijiiiiiiii, 2026-12-03). CI green and mergeable on all three PRs; api#600 at Dev - Done (Luwijiiiiiiii, 2026-12-04). First PRs merged into `staging` by the owner; extra scope found while testing the package-request notification added on the same branches (Luwijiiiiiiii, 2026-12-04)
- **Next steps:**
  1. When `staging` is merged into `main`, move api#600 to **To QA**.
  2. Act on QA outcomes in a new branch only if QA reopens or files a new issue.
- **Working branches:** library: `docs/Luwijiiiiiiii-foxpassport-workspace` ([library PR #191](https://github.com/FORHU/forhu_development_library/pull/191) to `staging`, left for the owner); `fox-passport-republic-api`, `fox-passport-republic-mobile`: `fix/600-notification-tap-redirect`, clean, fully merged; `fox-passport-republic-app`: branch merged, clone now on `fix/483-seo-launch-readiness`
- **Pull requests (merged into `staging` by the owner):** api [#604](https://github.com/FORHU/fox-passport-republic-api/pull/604) (Closes #600), [#611](https://github.com/FORHU/fox-passport-republic-api/pull/611); app [#464](https://github.com/FORHU/fox-passport-republic-app/pull/464), [#480](https://github.com/FORHU/fox-passport-republic-app/pull/480); mobile [#578](https://github.com/FORHU/fox-passport-republic-mobile/pull/578), [#583](https://github.com/FORHU/fox-passport-republic-mobile/pull/583).
- **Local checks:** API lint/validate/rbac/build pass, notification+affiliation specs 90/90; full suite stopped at the developer's request (local test DB lacks staging migrations: `bookings.openPaymentIntentId`), left to CI. Mobile: format, analyze, isolation, 2241 tests pass. Web: lint/validate/type-check/build pass, 1500/1501 tests (`permissions.test.ts` sibling-API vocabulary drift, local-only, skipped in CI).
- **PR mode:** `auto` (visibility: `ready`; from the project README)
- **Issues:** [api#600](https://github.com/FORHU/fox-passport-republic-api/issues/600), closed (merged to staging), board status Merged at staging
- **Blockers and open questions:** none
- **Last verified:** 2026-12-04 (all six PRs MERGED into `staging`)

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

## Extra scope (found while testing; QA retest)

Found while testing the package-request (PACKAGE_INVITE) notification as a venue Mayor. Same ticket and branches, per the one-ticket rule.

- **Match Status for Suppliers (web):** a user with one list sees it at once under a heading, with no switcher; with several, it opens on the first list they can see. Before, a Mayor landed on an empty "Client Inbox" they could not use.
- **Package plan preview (api, web, mobile):** new `GET /event-templates/matches/:matchId/preview?type=venue|asset|service` (`venue:manage`, `asset:manage` or `service:manage`; only the invited Supplier, else 404). Returns the package (name, description, place, guests, images, cancellation policy, host) and every item with its status. The only price is the Supplier's own; no other prices, markup or fees. Web: clicking a request (or **Review**) opens a side panel with the plan, and Accept/Decline sit in it. Pending rows show Review instead of inline Accept/Decline. Mobile: the invite review screen shows the plan; Join/Decline still work if it fails to load.
- **Styling (web):** incoming cards aligned (fixed-width status badge), no coloured left edge; heading no longer overlaps the list; decline dialog restyled to the app theme (lime radio and selection, app button shapes); plan panel uses theme colours so it follows light mode.
- **Web Event Studio follows api#459:** any live venue can be added. A partner's (or the host's own) is tagged "Joins at once"; any other "Sends a request", and saving asks its Mayor (the API already did this; web still blocked it with "Apply to this venue first"). The venue list loads every page (it loaded only the newest 50, so most venues were missing). Blueprint health says "Venue attached"; saving with a non-partner venue says the Mayor was asked and review waits for their answer. Affiliations page copy updated to say approval makes you partners.
- **Found, not fixed:** a pre-existing access issue on an event-template read route, outside this scope; reported to the repository owner privately, not in PRs or docs.

**QA retest:** as host on web, add a non-partner venue in Event Studio and save; as its Mayor, the notification opens Match Status; click the request, check the plan, then Accept, and Decline with a reason. Same on mobile from the invite screen. A Supplier with one list sees no switcher.

## QA outcomes

None yet.

## Known limitations

Push notifications are not covered.

## Permanent documentation updated

Project `architecture.md` deliverables index.
