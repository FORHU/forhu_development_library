---
title: Profile Republic Activity interactions (api#427)
status: done
updated: 2026-11-25
created_by: Luwijiiiiiiii
updated_by: [Luwijiiiiiiii]
owner: Luwijiiiiiiii
---

# Profile Republic Activity interactions (api#427)

## Status and resume point

- **State:** done
- **Done so far:**
  - Studied the issue and current code; scope agreed: inline comments in the card, 6 emoji reactions on comments (feed too), profile post visibility fix, reaction button shows only the emoji (Luwijiiiiiiii, 2026-11-25)
  - Branches created from `origin/staging`; deliverables package written; issue moved to In progress (Luwijiiiiiiii, 2026-11-25)
  - api implemented: `CommentLike.type` + migration `20261125100000_comment_reaction_type`, `POST /feed/:id/comments/:commentId/reaction`, `/like` kept for mobile, `myReaction` on comments, comment reaction notification by name (was email), per-viewer visibility-filtered profile posts with `myReaction`, RBAC allow-list entry, specs (Luwijiiiiiiii, 2026-11-25)
  - app implemented: ReactionButton (no tinted container, `size="sm"`), comment emoji reactions in CommentSection, `ProfilePostActions`/`LivePostCount` composed into the profile via `renderPostActions`/`renderPostCount` (text cards, media viewer, tiles), tests (Luwijiiiiiiii, 2026-11-25)
  - Developer reported a new post not showing on the passport until a manual refresh. Two causes: the API cached profile posts for 120 s inside `publicProfile:<id>` (already removed by this branch) and the app kept `["publicCitizenProfile", id]` for 2 min with no invalidation after posting. Profile query is now live (`staleTime: 0`, refetch on mount and window focus) + regression test (Luwijiiiiiiii, 2026-11-25)
  - Developer verified the profile flow in the browser; then tested two accounts (regular + incognito) and found no cross-account live updates. Agreed scope: live new posts on the passport + live comment and reaction counts (posts and comments). Implemented: `feed:new` now carries `authorId`; new socket events `post:reactions_count` and `comment:reactions_count` (public posts only, numbers only); app subscribes to those plus the existing but unused `post:comments_count`; shared stats store applies them (one ref-counted subscription); open comment lists patch reaction counts and refetch when the comment count changes; the passport refetches when its owner posts publicly (Luwijiiiiiiii, 2026-11-25)
  - Local dev and test databases migrated (`prisma migrate deploy`, 11 pending incl. this task's) (Luwijiiiiiiii, 2026-11-25)
  - Code review: fixed a double-notification race (previous comment reaction now read inside the repository transaction) and profile refetches not updating counts already in the shared store (`syncFromServer` with the request start time) (Luwijiiiiiiii, 2026-11-25)
  - Developer verified everything in the browser, including two accounts live. Committed, pushed, PRs opened to `staging` (not merged): api [#474](https://github.com/FORHU/fox-passport-republic-api/pull/474), app [#425](https://github.com/FORHU/fox-passport-republic-app/pull/425); CI "Lint, Build & Test" passed on both (Luwijiiiiiiii, 2026-11-25)
  - The owner merged api#474 and app#425 into `staging`; api#427 is closed and on `Merged at staging` (Luwijiiiiiiii, 2026-11-25)
- **Next steps:** after `staging` reaches `main`, move api#427 to `To QA`.
- **Working branches:** library: `docs/Luwijiiiiiiii-foxpassport-workspace` (pull request: [library#172](https://github.com/FORHU/forhu_development_library/pull/172), synced into `staging` by the repo's sync-workspace-knowledge workflow on push); `fox-passport-republic-api`: `feat/profile-activity-interactions`, pushed, clean; `fox-passport-republic-app`: `feat/profile-activity-interactions`, pushed, clean
- **PR mode:** `auto` (visibility: `ready`), inherited from the project README
- **Issues:** `fox-passport-republic-api#427` (https://github.com/FORHU/fox-passport-republic-api/issues/427), closed (merged to staging), board status `Merged at staging`; PRs api#474, app#425 merged into `staging`
- **Blockers and open questions:** none
- **Last verified:** 2026-11-25

## Objective

Let users react to posts, comment, reply and react to comments directly in a profile's Republic Activity tab, synchronized with the main feed.

## Affected repositories

- `fox-passport-republic-api`: `CommentLike.type` migration, comment reaction endpoint, `myReaction` on comments, viewer-aware and visibility-filtered profile posts.
- `fox-passport-republic-app`: interactive profile activity cards and media viewer, comment reactions, reaction button restyle.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/Luwijiiiiiiii/2026-11-25-profile-activity-interactions/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/Luwijiiiiiiii/2026-11-25-profile-activity-interactions/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/Luwijiiiiiiii/2026-11-25-profile-activity-interactions/diagrams.md)

## Requirements

- **In scope:** issue api#427 expected results; comment emoji reactions on the feed as well; profile post visibility; ReactionButton restyle (no tinted container).
- **Out of scope:** mobile UI (mobile keeps working through `/like`); per-emoji breakdown on comments; profile post pagination beyond the latest 10.

## Acceptance criteria

See [deliverables.md §3](../../deliverables/Luwijiiiiiiii/2026-11-25-profile-activity-interactions/deliverables.md#3-acceptance-criteria).

## Testing requirements

- api: `pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test`, `pnpm build`.
- app: `pnpm validate`, `pnpm lint`, `pnpm type-check`, `pnpm test`, `pnpm build`.

## Dependencies and open questions

- The app depends on the API changes (new endpoint, `myReaction` fields); the app falls back to `isLikedByMe` when `myReaction` is absent.

## Implementation notes

- Mobile uses `POST /feed/:id/comments/:commentId/like` and `isLikedByMe`; both stay.
- The public profile is cached per profile (`publicProfile:<idOrUsername>`), so per-viewer posts are loaded after the cache.

## QA outcomes

2026-11-25, local (Windows; run Vitest from an uppercase `C:\` working directory, otherwise `vi.mock` ids don't match and every mocked spec fails):

- **api** `pnpm validate`: passed. `pnpm validate:rbac`: passed after allow-listing the new route. `pnpm lint`: passed (0 errors; 6 warnings, none in touched files). `pnpm build`: passed.
- **api** `pnpm test`: 2738 passed, 12 failed, 406 skipped; 52 files failed, all specs that need the local Postgres (Docker not running: connection errors, then fixture-dependent TypeErrors/500s). **Blocked** for those, including `feed-notifications.integration.test.ts` (comment-like notification). New/changed specs pass: `feed.comment-reactions`, `users.public-profile`, `users.profile-posts`, `feed.comments-count-broadcast`.
- **app** `pnpm validate`, `pnpm lint` (0 errors; 86 warnings, none in touched files), `pnpm type-check`, `pnpm build`: passed.
- **app** `pnpm test`: 1223 passed, 1 failed — `permissions.test.ts` (API `staging` has `rewards:manage`, app `staging` doesn't): **pre-existing**, unrelated.
- After Docker was started: migrations applied to local dev and test databases (`feed_post_comment_likes.type` is `ReactionType NOT NULL DEFAULT 'like'`); **api `pnpm test`: 229/229 files passed, 3159 tests passed, 5 skipped** (incl. `feed-notifications.integration.test.ts`).
- app profile freshness fix: `PublicCitizenProfileView.test.tsx` 20/20 passed, `tsc` clean.
- After the live-update changes: **api** validate, validate:rbac, lint (0 errors), build passed; test 228/230 files, 3163 passed — 3 failures were timeouts in `better-auth.brute.spec.ts` and `password-policy.spec.ts` while the machine ran both suites and builds at once; rerun alone 36/36 passed. **app** validate, lint (0 errors), type-check, build passed; test 1233 passed, 1 failed (`permissions.test.ts`, pre-existing).
- Manual browser check: profile flow verified by the developer. Two-account live check initially showed no updates: the developer's local app `.env` had `NEXT_PUBLIC_SOCKET_URL=http://192.168.1.59:6002` (another machine; this one is 192.168.1.47), so no socket ever connected. Changed locally to `http://localhost:6002` (git-ignored file). Retest after restarting the app dev server: pending.

## Known limitations

- Live updates cover public posts only (the events reach every socket) and need a signed-in socket; followers-only and only-me posts refresh on mount and tab focus.
- Post edits and deletes are not pushed live to other viewers' passports.
- Comments show the total reaction count and the viewer's own emoji, not a per-emoji breakdown.
- Mobile shows a web user's non-like comment reaction as a plain like.
- Locally, `NEXT_PUBLIC_SOCKET_URL` must reach the API; a teammate's LAN address silently disables everything live.

## Permanent documentation updated

- Project [architecture.md](../../architecture.md) deliverables index.
- Feature design: [deliverables architecture.md](../../deliverables/Luwijiiiiiiii/2026-11-25-profile-activity-interactions/architecture.md) (comment reactions, per-viewer profile posts, live socket events, passport freshness).
