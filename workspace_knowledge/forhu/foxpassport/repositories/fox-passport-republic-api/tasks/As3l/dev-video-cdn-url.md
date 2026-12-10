---
title: Pass VIDEO_CDN_URL to the dev container
status: archived     # active until State is done, then archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Pass VIDEO_CDN_URL to the dev container

## Status and resume point

- **State:** done (merged into `staging`: `api#314` (2026-11-11); archived by rmValdez, 2026-12-10)
- **Done so far:**
  - Found why new dev uploads stopped playing after the main deploy (see Findings). (As3l, 2026-11-11)
  - Opened api#313 and set it to In progress on the board. (As3l, 2026-11-11)
  - Added `VIDEO_CDN_URL` to the "Publish project env to Parameter Store" step of `.github/workflows/deploy-dev.yml`: it is in the step's `env:` and in the omit-when-unset loop. (As3l, 2026-11-11)
  - Committed only `deploy-dev.yml` (1f559ce), pushed it, and opened PR #314 to `staging` (https://github.com/FORHU/fox-passport-republic-api/pull/314). CI passed: Lint, Build & Test, and Vercel. (As3l, 2026-11-11)
  - PR #314 merged into `staging` (2026-11-11 06:39 UTC); issue #313 closed; board moved to `Dev - Done`. (As3l, 2026-11-12)
- **Next steps:**
  1. The owner decides when `staging` goes to `main`; dev deploys from `main`.
  2. After the deploy: upload a video on dev and check that its link is on `d2uywbslpln2xw.cloudfront.net` and answers 206. Then mark this task done.
  3. DB owner: rewrite the 2 broken posts' `mediaUrls` (see Known limitations).
- **Working branches:** library: `docs/As3l-foxpassport-workspace`; `fox-passport-republic-api`: `fix/dev-video-cdn-url` (pushed, PR #314 merged into staging). The seeder files that rode along are now carried on `feat/facebook-video-share` (see [republic-media-seeder](republic-media-seeder.md)).
- **PR mode:** `auto` (default)
- **Issues:** `fox-passport-republic-api#313` (https://github.com/FORHU/fox-passport-republic-api/issues/313), closed (merged to staging), board status `Dev - Done`. It supersedes #309, which was reverted.
- **Blockers and open questions:** reaching dev needs a staging → main delivery, which is the owner's call.
- **Last verified:** 2026-12-10

## Objective

New videos uploaded on dev should get a CloudFront link that plays, and keep getting one after every deploy to `main`.

## Affected repositories

- `fox-passport-republic-api`: dev deploy workflow.

## Requirements

- **In scope:** `VIDEO_CDN_URL` written into the dev container env by `deploy-dev.yml`.
- **Out of scope:** `AWS_S3_VIDEO_BUCKET` (videos share `AWS_S3_BUCKET` on dev); rewriting stored links; S3 or CloudFront policy.

## Acceptance criteria

- Deploy Dev succeeds.
- A new dev upload's link is on the `VIDEO_CDN_URL` host and answers 200/206.

## Testing requirements

The repo's 5 checks, YAML parse, and a dry run of the env loop. A live check follows the deploy.

## Findings

- `getVideoUrl` (`src/utils/s3.ts`) builds the link once, at upload time, and the post stores it in `Post.mediaUrls`. It uses `VIDEO_CDN_URL` when set, otherwise the private bucket address (403).
- Repository variable `VIDEO_CDN_URL=https://d2uywbslpln2xw.cloudfront.net` was set at 05:30 UTC. That is the same host as `S3_CDN_URL` and `CLOUD_FRONT_DOMAIN`.
- The workflow writes a fixed env list and runs `put-parameter --overwrite` on every deploy. Before this fix, `VIDEO_CDN_URL` was not on that list.
- Timeline (2026-11-11, UTC): at 05:31 an upload got a CloudFront link (206). At 05:43 Deploy Dev ran on `main` (`ba2056a`) and rewrote the env without `VIDEO_CDN_URL`. At 05:56 and 05:57, posts `6a46f51f-39a1-4d08-8298-0573aea42243` and `157cf332-56a8-47aa-ae3f-bfa16aae2456` got bucket links (403). Their keys answer 206 through CloudFront.

## QA outcomes

- YAML parse (js-yaml): passed. Env loop dry run: writes `VIDEO_CDN_URL=…` when it is set, nothing when it is empty.
- `pnpm validate`: passed. `pnpm validate:rbac`: passed. `pnpm build`: passed.
- `pnpm lint`: pre-existing failure. There are 1,170 prettier CRLF errors in `booking.controller.ts`, `cancellation-policy.controller.ts` and `venue.controller.ts`, caused by `core.autocrlf=true` on this machine. These files are not touched by this task.
- `pnpm test`: pre-existing failure. 30 files and 9 tests fail because the local DB schema is behind (`ColumnNotFound`). Tests don't read the workflow.
- PR #314 CI: Lint, Build & Test passed (3m24s); Vercel passed. Lint and tests pass in CI, which confirms the local failures come from this machine.
- `/code-reviewer`: not run (the diff is 5 lines in one workflow file).

## Known limitations

The 2 posts above keep their bucket links. To fix them, replace `https://fox-passport-republic-staging.s3.ap-southeast-1.amazonaws.com/` with `https://d2uywbslpln2xw.cloudfront.net/` in their `mediaUrls`.

## Permanent documentation updated

None yet.
