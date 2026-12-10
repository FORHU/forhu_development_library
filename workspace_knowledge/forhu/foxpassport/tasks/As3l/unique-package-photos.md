---
title: Unique photos for seeded event packages
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Unique photos for seeded event packages

## Status and resume point

- **State:** done (merged into `staging`: `library#117` (2026-11-07), `api#267` (2026-11-09), `app#248` (2026-11-09); archived by rmValdez, 2026-12-10)
- **Done so far:**
  - Found the root cause and gave each of the 72 bulk packages its own cover (As3l, 2026-11-07).
  - Added the data migration and the drift spec (As3l, 2026-11-07).
  - Fixed the inconsistent card photo heights that came up during review (As3l, 2026-11-07).
  - Created issues api#266 and app#247 (As3l, 2026-11-07).
  - Opened PRs api#267 and app#248 (As3l, 2026-11-07).
- **Next steps:**
  1. Get review and approval on both PRs; reviewers merge them.
  2. After the dev deploy applies the migration, ask QA to retest "Package cards use their own photos". The browse cache can hold old results for up to 2 minutes.
  3. Close #266 and #247 once their PRs are merged into `staging`.
- **Working branches:**
  - library: `docs/As3l-foxpassport-workspace`. [Library PR #117](https://github.com/FORHU/forhu_development_library/pull/117), merged into `staging` (CI passed). Working tree clean.
  - `fox-passport-republic-api`: `fix/unique-package-photos`, pushed, clean. [PR #267](https://github.com/FORHU/fox-passport-republic-api/pull/267).
  - `fox-passport-republic-app`: `fix/unique-package-photos`, pushed, clean. [PR #248](https://github.com/FORHU/fox-passport-republic-app/pull/248).
- **Issues:**
  - `fox-passport-republic-api#266` (https://github.com/FORHU/fox-passport-republic-api/issues/266), board `Dev - Done`.
  - `fox-passport-republic-app#247` (https://github.com/FORHU/fox-passport-republic-app/issues/247), board `Dev - Done`.
- **Blockers and open questions:** none.
- **Last verified:** 2026-12-10

## Objective

QA (Low): searching Wedding / Cebu shows Beach, Cliffside and Garden Wedding Cebu with the same photo.
Each package should show its own photo.

## Affected repositories

- `fox-passport-republic-api`: seed data and a data migration.
- `fox-passport-republic-app`: the package result card's photo size. This came up during review: once the photos differed, the cards showed them at different heights.

## Requirements

- **In scope:**
  - every package in `BULK_TEMPLATE_DEFS` gets its own cover;
  - the already-seeded dev DB gets the same covers;
  - every package card photo is 4:3.
- **Out of scope:** the hand-picked templates, which already had their own images.

## Acceptance criteria

- The Wedding / Cebu search shows three different, fitting photos, all the same size.
- No two bulk packages share a photo.
- The dev DB is updated by the deploy without reseeding.

## Implementation notes

- **API cause:** `TEMPLATE_COVER_URLS` held one URL per `EventCategory`, and every bulk template took its category's URL. So 72 packages shared 5 photos.
- **API fix:**
  - `BULK_TEMPLATE_DEFS` moved to module scope and is now exported, with a new required `cover` field. `TEMPLATE_COVER_URLS` was removed.
  - Migration `20261107120000_unique_bulk_template_covers` updates the 72 `seed-file-bulk-<suffix>-1` rows in `files`. It's needed because `deploy-dev.yml` runs `prisma migrate deploy` but never the seed.
  - `tests/bulk-template-covers.spec.ts` keeps the seeder and the migration in sync.
- **Photos:**
  - Unsplash. All 72 return 200.
  - Each was viewed and matched to its package.
  - None repeats another photo in `event.seeder.ts`. Some appear in other seeders.
- **App cause:** in `PackageResults.tsx`, the `aspect-[4/3]` box can't shrink below its image, so portrait photos stretched it.
- **App fix:** the `<img>` is now absolutely positioned inside a `relative overflow-hidden` 4:3 box.

## QA outcomes

- **API**, run on the new branch from `staging`:
  - `validate`: passed.
  - `validate:rbac`: passed.
  - `test`: passed. 132 files; 1749 passed, 5 skipped.
  - `build`: passed.
  - `lint`: pre-existing failure. 2298 CRLF "Delete `␍`" errors in `src/` from the Windows checkout; the changed files show 0 errors.
- **API local DB:**
  - Reproduced the bug first.
  - The migration SQL updated 72 rows to 72 distinct URLs.
  - The browse endpoint then returned distinct photos for the three Cebu weddings.
- **App:**
  - `tsc --noEmit` on `src`: passed.
  - Full-project `tsc`: failed only on stale `.next/types` for `/cookies`, generated earlier on another branch.
  - ESLint and Prettier on the file: passed.
  - Landing tests: passed, 5 files and 70 tests.
  - Full test suite and build: skipped, because the change is localized styling.
- **Browser:** not run. No browser tool was available.
- **CI:** passed on both PRs. API #267: Lint, Build & Test, and Vercel. App #248: Lint, Build & Test. CI lint on Linux confirms the local lint failure is only Windows CRLF.

## Known limitations

- The local DB has the new covers, applied directly. `_prisma_migrations` doesn't record the migration, so `prisma migrate deploy` will apply it again locally, which is harmless.

## Permanent documentation updated

None needed. Seed data and one component.
