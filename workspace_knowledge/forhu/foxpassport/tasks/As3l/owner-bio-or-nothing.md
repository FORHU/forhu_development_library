---
title: Venue owner card shows a bio or nothing
status: done
updated: 2026-11-09
created_by: As3l
updated_by: []
owner: As3l
---

# Venue owner card shows a bio or nothing

## Status and resume point

- **State:** done
- **Done so far:**
  - Issue created and set to In progress on Board #29. Task branches created from `staging` in both repos. (As3l, 2026-11-09)
  - API: Fox Partner seeder has a one-sentence `bio`, in both `update` and `create`. (As3l, 2026-11-09)
  - App: both "Listed by" blocks render the bio only when it's non-empty. `EMPTY_HOST_BIO` is removed. New test `src/__tests__/ui/venueHostBio.test.tsx`. (As3l, 2026-11-09)
  - Checks run, code review passed, PRs opened: app [#256](https://github.com/FORHU/fox-passport-republic-app/pull/256) and api [#272](https://github.com/FORHU/fox-passport-republic-api/pull/272). Both target `staging`, are not merged, and pass CI. (As3l, 2026-11-09)
- **Next steps:**
  1. The owner reviews and merges #256 and #272.
  2. Browser check on the Tagaytay Villa page after the seeder runs on dev.
- **Working branches:** library: `docs/As3l-foxpassport-workspace`, merged into `staging` by the `sync-workspace-knowledge` workflow (`2aed190`, no PR needed); `fox-passport-republic-app`: `fix/owner-bio-or-nothing` (PR #256, open, awaiting review); `fox-passport-republic-api`: `fix/owner-bio-or-nothing` (PR #272, open, awaiting review); working trees clean
- **Issues:** `fox-passport-republic-app#255` (https://github.com/FORHU/fox-passport-republic-app/issues/255), board status `Dev - Done`. App PR #256 closes it; API PR #272 references it.
- **Blockers and open questions:** none
- **Last verified:** 2026-11-09

## Objective

QA FAIL (Low): on the Tagaytay Villa venue page, the "Listed by Fox Partner" card shows empty quote marks `""`, because the seeded owner has no bio. Show the bio when there is one. When there isn't, show no quote line at all.

## Affected repositories

- `fox-passport-republic-app`: hide the bio line when it's empty.
- `fox-passport-republic-api`: give the seeded Fox Partner owner a bio.

## Requirements

- **In scope:** both "Listed by" blocks on the venue detail page; the Fox Partner seeder.
- **Out of scope:** other bio displays (Foxer profiles, the search Foxer cards); a bio editing UI.

## Acceptance criteria

- When the owner has a bio, the card shows it.
- When the owner has no bio, the card shows no quote line: no `""` and no placeholder.
- The seeded Fox Partner owner has a one-sentence bio.
- type-check, lint and the relevant tests pass.

## Testing requirements

- App: `pnpm type-check`, `pnpm lint`, relevant tests (a localized change).
- API: `pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test`, `pnpm build`.

## Dependencies and open questions

None.

## Implementation notes

- This replaces the BUG-27 placeholder ("This host hasn't added a bio yet.") from [multi-module-small-defects](multi-module-small-defects.md).
- The API already returns `mayor.bio`, and the app trims it into `host.bio` (`src/shared/lib/server/data.ts`).
- Cause of the QA report: `origin/main` still renders `&quot;{host.bio}&quot;` with no guard. The BUG-27 placeholder is on `staging` only, so QA saw `""`.

## QA outcomes

- **App:** `pnpm type-check` passed. `pnpm lint` passed (0 errors; 89 existing warnings in untouched files). `pnpm test` passed (107 files, 752 tests), plus the new `venueHostBio.test.tsx` (3 tests). `validate` and `build` skipped: localized change. CI "Lint, Build & Test" passed.
- **API:** `validate`, `validate:rbac` and `build` passed. `pnpm test` passed on the re-run (132 files; 1749 passed, 5 skipped); the first run had one timeout in `password-policy.spec.ts`, which passed 14/14 on its own. `pnpm lint` failed locally, but not because of this change: 2298 "Delete `␍`" errors from the CRLF checkout in `src/`. Prettier and ESLint on the seeder show 0 errors. CI "Lint, Build & Test" and Vercel passed.
- **Local seed:** `seedPartners` against the local DB; `partner@example.com` and the Tagaytay Villa's `mayor.bio` return the new bio.
- **Browser check:** pending.

## Known limitations

- No direct test for the top owner card in `VenueDetailClient.tsx`. It uses the same check as the tested `HostBio`.
- The dev DB gets the bio only when the seeder next runs there.

## Permanent documentation updated

None yet.
