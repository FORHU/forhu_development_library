---
title: Remove legacy supply roles (Gear, Talent, Performer Foxer) completely
status: done
updated: 2026-11-10
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# Remove legacy supply roles (Gear, Talent, Performer Foxer) completely

Saved in: `workspace_knowledge/forhu/foxpassport/tasks/rmValdez/retire-legacy-supply-roles.md`

## Status and resume point

- **State:** done
- **Done so far:**
  - Created api #273, app #258 and mobile #350, all on board #29 as `In progress`, Size S. Branch `fix/retire-legacy-supply-roles` created from `origin/staging` in all three repos. (rmValdez, 2026-11-09)
  - **API:** `RETIRED_APPLICATION_ROLES` and `retiredRoleError()` in `role-request.service.ts`. `submitApplication` throws for the three legacy roles, and the `/apply` controller returns 400 before any document is stored. Review, resubmission and existing holders' permissions are unchanged. New `tests/retired-supply-roles.spec.ts` (11/11 passing). (rmValdez, 2026-11-09)
  - **Web:** dropped the three legacy entries from `roleCatalog.ts`, which feeds onboarding, the user menu, `/earn` and the sitemap. The landing `ROLES` now has a single Provider entry, and `roleName()` still names the legacy roles. FloorPlan zones link to `/earn/provider`. Redirects `/earn/{gear,talent,performer}` → `/earn/provider`. `/foxer/apply` opens the Provider form for every `?type` except organizer. The dashboard Create menu applies as Provider. New `src/__tests__/roles/retiredSupplyRoles.test.ts` (8/8 passing); affected tests 100/100. (rmValdez, 2026-11-09)
  - **Mobile:** added `retiredRoleTypes` and `RoleCatalogEntry.isRetired`. `appliesInApp` (and onboarding's copy) no longer include the three, so `/roles/apply/<legacy>` redirects. Onboarding hides retired cards. The Roles page shows a retired card only to someone who holds that role or has an application for it, so resubmission still works. Tests updated in `role_application_test.dart` and `cancel_and_roles_test.dart`. (rmValdez, 2026-11-09)
  - Checks (rmValdez, 2026-11-09):
    - **API:** validate, validate:rbac, lint and build passed. In `pnpm test`, 1562 passed; 27 DB integration files are Blocked (no local `foxpassport_dev_test` database) and none touch role requests.
    - **Web:** validate, lint (0 errors; none of the 89 existing warnings are in changed files), type-check, test (757/757) and build all passed.
    - **Mobile:** format passed, isolation scan passed, `flutter test` passed (1386). `flutter analyze` has 0 errors and warnings; its 12 info notes are in untouched files, and the one in `role_catalog.dart` was fixed.
  - Ran `/code-reviewer` and fixed what it found (rmValdez, 2026-11-09):
    - **Web blocker 1:** removed the Talent, Performer and Gear tabs from `FoxerApplicationClient` (`PROVIDER_TABS`).
    - **Web blocker 2:** the three entries are back in `roleCatalog.ts` with `retired: true`. Added `OFFERED_ROLES`, which `/earn`, the sitemap, `RoleDocs` and the user menu now use, and `rolesShownTo()`, so onboarding still shows a retired role, with its resubmit link, to someone who holds it or applied for it.
    - **Mobile:** a retired card shows only for a pending, approved or sent-back request, not a rejected one.
    - Reran checks. Web: validate, lint (0 errors, 89 warnings, all already on staging), type-check, test (759/759) and build passed. Mobile: format, isolation and test (1386) passed; analyze has 0 errors and warnings and 12 info notes in untouched files. The API is unchanged since its run.
  - **Scope widened to full removal** at the developer's request, all on this branch. Ledger decision: rewrite `reward_events.path` only, logged as the one append-only exception (API ADR 0008). (rmValdez, 2026-11-09)
  - **API full removal done** (rmValdez, 2026-11-09):
    - Migration `20261109140000_move_legacy_supply_roles_to_provider` moves users, requests, applications (copied into `provider_foxer_applications`), passport paths (merged, level recomputed), specializations, badges and the ledger path. It can run more than once.
    - Migration `20261109140100_drop_legacy_supply_roles` checks nothing legacy remains, drops the three application tables, and rebuilds `RoleType` and `UserPath`.
    - Schema, permissions, XP paths, bidding, feed, leaderboard, review, search, users and specializations moved to providerFoxer. `toRoleTypes()` maps old filter names, directory search keeps the old aliases, and old-role applications get a 400 pointing to Provider. Seeders and tests updated; ADR 0008 added and `CONTEXT.md` updated.
    - Verified on a throwaway Postgres 15 (`docker fp-migtest`, port 55432): the full history plus legacy data migrated correctly, the data migration is safe to re-run, the SQL level curve matches `calculateLevel`, and `prisma migrate diff` from the DB to the schema is empty.
    - Checks against `fp_test` (built with `prisma migrate deploy`): validate, rbac, lint, test (133 files, 1762 passed, 5 skipped) and build all passed.
  - **Web full removal done** (rmValdez, 2026-11-09):
    - Removed the three roles from `ROLE_TYPES`, `FOXER_ROLES`, `ROLE_BADGE`, the catalog, landing page, labels and dashboards. The earlier retired-flag code was reverted, since nobody holds the old roles any more.
    - The application form now has only Provider and Organizer. Web `UserPath` gained `providerFoxer` (passport labels, colours, perks).
    - Getting-started shows one Provider tab. The studio access pages and copy now say "Provider".
    - Fixed along the way: compose-post now offers Providers gear and service posts; admin submissions now show `providerFoxerApplication`; BadgeCard now has a Provider label.
    - Checks: validate, lint (0 errors, 89 warnings, same as staging), type-check, test (756/756) and build passed.
  - **Mobile full removal done** (rmValdez, 2026-11-09):
    - Removed the roles from the catalog, the in-app application and its draft, the space role checks, XP paths (both Provider spaces use providerFoxer), the leaderboard role, performer-only wording and the role labels. 11 unused l10n keys removed and gen-l10n rerun.
    - Checks: format and isolation passed; analyze has 0 errors and warnings and 12 info notes, the same as staging; `flutter test` 1377 passed.
  - **Double-check pass** (rmValdez, 2026-11-09):
    - Fixed: old clients sending `?path=gearFoxer` to the rewards endpoints fell back to the Citizen wallet. `toUserPath()` now maps the old names to providerFoxer.
    - Fixed: approving a second open Provider application (two legacy applications became providerFoxer) pushed the role twice; approval now grants a role only if it isn't held.
    - Added tests: `tests/role-approval-once.spec.ts` and a path-mapping case.
    - Verified: sessions read roles from the DB (no Better Auth cookie cache); Redis caches clear within 60 to 300s; no text columns or raw SQL hold old names; app staging moved ahead 4 commits (venue fixes) with no conflict (merge-file check on `landing/journey/data.ts`).
    - Reran all checks. API: 134 files, 1765 passed, 5 skipped, plus validate, rbac, lint and build. Web: 756/756 plus validate, lint, type-check and build. Mobile: 1377 tests passed, plus format, analyze (12 info notes, same as staging) and isolation.
  - **Open items fixed** (rmValdez, 2026-11-09):
    - Leaderboard: `role=gear|gearFoxer`, `services|serviceFoxer` and `performers|performerFoxer` now rank Providers who list that kind (gear, non-performer services, performer services), so mobile PR #348 works unchanged. Test: `tests/leaderboard-provider-boards.spec.ts`.
    - Terms page and TermsPrivacyModal now list "Venue Foxer, Event Foxer, Provider, Organizer, or Investor"; terms "Last updated" is November 9, 2026. Needs owner sign-off in the PR.
    - Last stale comments and a test string cleaned up (mobile, API).
    - Final checks. API: 135 files, 1773 passed, 5 skipped, plus validate, rbac, lint and build. Web: 756/756 plus validate, lint (0 errors), type-check and build. Mobile: format, analyze (12 info notes, as on staging), isolation and tests passed.
  - **Staging synced** (rmValdez, 2026-11-09): API brought up to `e32c6fa` and web to `b7bbcf4d` (fast-forward; the uncommitted work was merged back in with no conflicts). Mobile had nothing new.
    - Migrations renamed to `20261109140000_*` and `20261109140100_*` so they run after staging's `20261109130000_add_default_event_item_fee_rule`. They apply cleanly on a fresh database, and the schema diff is empty.
    - Staging's Foxer leaderboard position (`foxer-score.service.ts` `BOARD_ROLES`) now picks only venueFoxer, eventFoxer and providerFoxer; its test was updated. The web `FoxerProfile` comments and test fixture now use Provider.
    - Staging's apply page now calls `requireAuth()`, so `retiredSupplyRoles.test.ts` mocks it.
    - Checks after the sync. API: 142 files, 1848 passed, 5 skipped, plus validate, rbac, lint and build. Web: 824/824 plus validate, lint (0 errors), type-check and build.
  - **Second staging pull and PRs** (rmValdez, 2026-11-09): API to `27635d4` (event pricing, no overlap); mobile to `c4b56c2` (Iyan's leaderboard #348 and #352). `app_en.arb` rebuilt from staging (now LF) minus our 11 keys; l10n regenerated. Iyan's `LeaderboardRole` still sends the old role names, which the API maps to Provider boards, so it is left as is.
    - Checks. API: 143 files, 1871 passed, 5 skipped, plus validate, rbac, lint and build. Mobile: gen-l10n, format, isolation pass; analyze 13 info notes, none in our files; 1419 tests pass.
    - PRs to `staging`, not merged: API https://github.com/FORHU/fox-passport-republic-api/pull/281 (CI pass), app https://github.com/FORHU/fox-passport-republic-app/pull/268, mobile https://github.com/FORHU/fox-passport-republic-mobile/pull/353.
- **Database check** (rmValdez, 2026-11-10):
  - dev.foxpassport.com runs `main` (now `e00e861`, without the migrations) on the EC2 host's database, from `/opt/forhu-dev/credentials/foxpassport.env`. `deploy-dev.yml` deliberately leaves `DATABASE_URL` out of the repo, and Deploy Dev runs `prisma migrate deploy` on each push to `main`.
  - Vercel has only `Preview` deployments of the API, including the `staging` head `5a93126`. Their `DATABASE_URL` is set in Vercel, and this machine has no Vercel CLI or access, so it is still unknown.
  - Running Deploy Dev with `ref=staging` is unsafe: the next push to `main` would redeploy old code onto a database whose `RoleType` no longer has the legacy values. Migrate the dev database by delivering `staging` to `main`, after a backup.
- **Released to dev** (rmValdez, 2026-11-10):
  - EddaCelis split the remaining work into board #29 issues FP-1 to FP-9 (api #285–#293, app #275–#277, mobile #365–#367), all assigned to rmValdez.
  - rmValdez approved the release (api #286) and chose to go without a backup, because dev is a test environment and there is no production database yet (api #287).
  - Delivery PRs api #295, app #278 and mobile #369 (`staging` to `main`) passed CI and were merged by hand at 04:58 UTC.
  - API Deploy Dev run 42759117928 succeeded. `prisma migrate deploy` applied 7 migrations, including `20261109140000` and `20261109140100`. App Deploy Dev run 42759137176 succeeded.
  - Smoke checks: `/api/health` is ok, `/earn/gear` redirects (308) to `/earn/provider`, and `/api/v1/leaderboard/foxers?role=providerFoxer&tab=most_booked` lists the seeded former Gear Foxer "Equipment Foxer Dela Rosa" as `providerFoxer`. `role=gear|services|performers` return without errors.
  - Closed api #285, #286, #287, #288 and #289, and app #275.
  - The API's Vercel check links to `clydeantoniowork-9415s-projects`, so Clyde Antonio's Vercel account makes the Preview builds.
- **FP-6a API and data checks passed** (rmValdez, 2026-11-10, api #290 closed):
  - A scan of all 147 public Foxers found no legacy roles (providerFoxer 129).
  - The former Gear Foxer kept 7,300 Provider XP (level 14) and their listings.
  - The old filter and board names map to Provider.
  - Signed in as the seeded admin (read-only): `/role-requests/list` and `/my` return 200 with `providerFoxerApplication` details and no P2021. The admin's three legacy roles merged into one `providerFoxer`.
  - The totals comparison with a backup was not possible, because none was taken.
  - The three clones are back on `staging`, fast-forwarded.
- **FP-6b web checks passed** (rmValdez, 2026-11-10, app #276 closed):
  - The seeded `gearfoxer@`, `servicefoxer@` and `performerfoxer@example.com` sign in as `providerFoxer` only. Gear kept 7,300 XP and Talent kept 5,200; Performer never had any XP in the seed.
  - 0 badges everywhere, including on non-migrated seed users, so the seed badges are simply not on dev.
  - The server-rendered HTML of 12 pages plus the sitemap has no legacy labels.
  - New Provider flow: signed up `fp6b-test@example.com`, which is left on dev and safe to delete. A `gearFoxer` application gets a 400. A `providerFoxer` application gets 201, the admin approved it, and the session became `providerFoxer`.
  - Low-priority finding: an API string `experience` causes a Prisma 500. The web form sends an integer, so users don't hit it.
- **Next steps:**
  1. FP-4c/FP-6c (mobile #365, #366): install the release APK built against `https://dev.foxpassport.com/api/v1` on the physical test phone. The build temporarily sets `BASE_URL` in the untracked `.env.dev`, then restores it. Smoke test: login, Provider onboarding, Provider profile.
  2. FP-7 (api #291): fix anything the checks find, on a new task branch from `staging`.
  3. FP-8: owner sign-off on the Terms wording (api #292). The web wording is already in (app #277), and mobile opens the web Terms page (mobile #367).
  4. FP-9 (api #293): confirm the results and submit the weekly report on Friday.
  - Done: PRs merged to `staging` 2026-11-09 (API #281, app #268, mobile #353, library #121 and #122); issues #273, #258, #350 closed and `Dev - Done`; test container `fp-migtest` removed.
  - Also today: fixed Iyan's mobile PR #351 conflict (`app_en.arb`, merge `78ad354`, 1529 tests pass); he merged it. Worktree `active_workspace/_wt-reward-sheets` can be removed.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-api`, `fox-passport-republic-app`, `fox-passport-republic-mobile`: `fix/retire-legacy-supply-roles` (pushed; API `6968aa8`, app `4684a022`, mobile `8e5681c`)
- **Issues:** `fox-passport-republic-api#273` (https://github.com/FORHU/fox-passport-republic-api/issues/273), `fox-passport-republic-app#258` (https://github.com/FORHU/fox-passport-republic-app/issues/258), `fox-passport-republic-mobile#350` (https://github.com/FORHU/fox-passport-republic-mobile/issues/350); board status `Dev - Done` (closed)
- **Blockers and open questions:** The drop migration is irreversible and locks six tables while it runs; deploy at a quiet time, with a backup.
- **Last verified:** 2026-11-10

`done` means the acceptance criteria are met and the required verification was performed.

## Objective

Follow-up to the provider-role consolidation (api #228, app #215, mobile #321). `providerFoxer` was added alongside the old supply roles, but new users could still apply for Gear, Talent and Performer Foxer. Offer only Provider for new supply applications, while anyone who already holds a legacy role (or has an application for one) keeps working. See `requirements/xp-and-coins.md` (legacy supply roles stay backward-compatible).

## Affected repositories

- `fox-passport-republic-api`: refuse new legacy applications.
- `fox-passport-republic-app`: hide legacy cards and links; redirect old URLs.
- `fox-passport-republic-mobile`: hide legacy cards and stop legacy in-app applications.

## Requirements

- **In scope:** new applications only.
- **Out of scope:** migrating existing legacy holders; removing legacy enum values, tables, permissions or form code; admin direct role assignment.

## Acceptance criteria

See the three issues' checklists.

## Testing requirements

- API: `pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test`, `pnpm build`.
- Web: `pnpm validate`, `pnpm lint`, `pnpm type-check`, `pnpm test`, `pnpm build`.
- Mobile: `dart format`, `flutter analyze`, feature isolation scan, `flutter test` (no `.arb` changes, so `gen-l10n` is not needed).
