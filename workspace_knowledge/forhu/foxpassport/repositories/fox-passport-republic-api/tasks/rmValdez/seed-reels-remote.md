---
title: Seed sample reels on dev through the API (seed:reels:remote)
status: done
updated: 2026-12-15
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# Seed sample reels on dev through the API (seed:reels:remote)

## Status and resume point

- **State:** done
- **Done so far:**
  - Created api #296 and the branch `feat/seed-reels-remote` from `origin/staging` (`9f742f3`). (rmValdez, 2026-11-10)
  - Proved the flow by hand on dev first (10, 20 and 30 s clips; a 35 s clip was refused). Those three hand-made posts (`fe7bd481`, `982444ae`, `187d3cec`) were deleted through the API afterwards. (rmValdez, 2026-11-10)
  - Added `prisma/seeder/reels-remote.seeder.ts`, the `seed:reels:remote` script and `tests/seed-reels-remote.spec.ts` (host guard, 8 cases). Commit `a3a6fb3`, PR #297 to `staging` (`Closes #296`), not merged. (rmValdez, 2026-11-10)
  - `/code-reviewer`: pass. One fix applied: a failed feed list now stops the run instead of posting duplicates. (rmValdez, 2026-11-10)
- **Next steps:** merge PR #297 by hand (closes #296). Run `SEED_API_URL=https://dev.foxpassport.com pnpm seed:reels:remote` whenever dev needs reels again.
- **Working branches:** `fox-passport-republic-api`: `feat/seed-reels-remote` (pushed, PR #297)
- **Issues:** `fox-passport-republic-api#296`, closed (merged to staging) 2026-11-16, board status `To QA` (set by the team, left as is). PR #297 merged into `staging` 2026-11-11.
- **Blockers and open questions:** none. ffmpeg must be on the PATH.
- **Last verified:** 2026-11-10

`done` means the acceptance criteria are met and the required verification was performed.

## Objective

Dev has no reels: `pnpm seed:reels` (#242) writes only to local MinIO, and Deploy Dev never runs seeds. Add a seeder that puts sample 9:16 reels on a running environment through the real API, so the Reels view can be tested on a phone against dev.

## Affected repositories

- `fox-passport-republic-api`: the new seeder script and its `package.json` entry.

## Requirements

- **In scope:** generate 10, 20 and 30 s 720x1280 clips with ffmpeg; sign in as seeded accounts; upload with `upload-direct` and create the feed posts; take the target from `SEED_API_URL`; refuse hosts other than localhost or `dev.` without `--force`; on a re-run, delete the seeder's own earlier `#seedreel` posts through the API.
- **Out of scope:** changes to the upload pipeline or feed API; direct DB or S3 writes; running seeds from Deploy Dev.

## Acceptance criteria

See api #296.

## Testing requirements

The 5 checks from the API `AGENTS.md`, plus a real run against dev (twice).

## Dependencies and open questions

- The seeded accounts and the shared seed password (the committed seed password (redacted)) must exist on the target.

## Implementation notes

- Video rules are in `src/utils/video.ts`: re-encode to 720x1280, at most 30 s (+0.5 s tolerance), about 3 MB per 30 s, and a poster frame.
- The mobile app uploads the same way (`republic_repository.dart`, `uploadMedia` then `createPost`).

## QA outcomes

- `pnpm validate`, `validate:rbac`, `lint`, `build`: pass. `pnpm test`: pass, 147 files, 1910 passed, 5 skipped (against a throwaway Postgres 16, since the local `_test` DB doesn't exist). PR CI `Lint, Build & Test`: pass.
- Ran against dev three times: each run left exactly 4 `#seedreel` reels (10, 15, 20, 30 s). The 31 s `--check-limit` clip was refused ("Videos can be at most 30 seconds. This one is 31 seconds."). `https://foxpassport.com` is refused without `--force`.

## Known limitations

- The clip generator, font list and `filterPath` are copied from `reels.seeder.ts`, not shared.
- The host guard accepts any `dev.*` host.
- Cleanup deletes any of the seed accounts' own posts containing `#seedreel`.

## Permanent documentation updated

None needed; usage is in the seeder's header comment and PR #297.
