---
title: Post and comment notification routing data (api#450)
status: done
completed_at: 2026-11-24
updated: 2026-11-24
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Post and comment notification routing data (api#450)

## Status and resume point

- **State:** done
- **Done so far:**
  - Issue linked and moved to `In progress`; branch created from `origin/staging` `180cd0d`; deliverables package written (rmValdez, 2026-11-24).
  - Added `feed-notification-target.ts`; all 9 `feed:*` writers in `feed.service.ts` store `targetType` and `parentCommentId`, and `feed:comment_like` stores `postId`. `NotificationService.getForUser` and the socket push add a computed `target` (`available: false` for deleted content, one batched lookup per page) (rmValdez, 2026-11-24).
  - 11 unit tests (`tests/notification.feed-target.spec.ts`) and 8 integration tests (`tests/feed-notifications.integration.test.ts`). All 5 checks pass (QA outcomes below). Commit `8ad4ebf` pushed; [api#452](https://github.com/FORHU/fox-passport-republic-api/pull/452) opened to `staging` (rmValdez, 2026-11-24).
- **Next steps:**
  1. Done: api#452 merged into `staging` (`4d2599d`, 2026-11-24); #450 closed and moved to `Merged at staging` (rmValdez, 2026-11-24).
  2. Next: api#451 (web) consumes `target` (contract in the api#452 description).
  3. Optional follow-up issue: `feed:repost`, `feed:comment_like` and `feed:media_tag` messages show the actor's email instead of their name.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-api`: `staging` (synced to `4d2599d`); task branch `feat/notification-post-comment-routing` kept.
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-api#450` (https://github.com/FORHU/fox-passport-republic-api/issues/450), board status `Merged at staging`, closed; epic #449; FE follow-up #451.
- **Blockers and open questions:** none.
- **Last verified:** 2026-11-24

## Objective

Every Republic (`feed:*`) notification carries the post, comment and parent-comment references and a target type (post, comment or reply), and the notification list says when that content is gone, so the web and mobile clients can open the exact content (api#451).

## Affected repositories

- `fox-passport-republic-api`: notification metadata writers in `feed.service.ts`; the notification list and socket payload.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/rmValdez/2026-11-24-notification-post-comment-routing/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/rmValdez/2026-11-24-notification-post-comment-routing/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/rmValdez/2026-11-24-notification-post-comment-routing/diagrams.md)

## Requirements

- **In scope:** additive metadata (`targetType`, `parentCommentId`, and `postId` on comment likes); a computed `target` on list and socket payloads; deleted content gives `available: false`, never an error; existing `metadata` keys unchanged (mobile reads `postId` and `commentId`).
- **Out of scope:** schema changes; checking visibility per viewer; the client redirect (api#451); the email-in-message wording on `feed:repost` and `feed:comment_like`.

## Acceptance criteria

From api#450:

- Post notifications return the correct `postId`.
- Comment notifications return the `postId` and `commentId`.
- Reply notifications return the post and the parent comment.
- The shape is the same across all `feed:*` types.
- Deleted or unavailable content causes no API error.

## Testing requirements

Unit spec plus `tests/feed-notifications.integration.test.ts`; `pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test`, `pnpm build`.

## Dependencies and open questions

None blocking. api#451 depends on this contract.

## Implementation notes

See [architecture.md](../../../../deliverables/rmValdez/2026-11-24-notification-post-comment-routing/architecture.md).

## QA outcomes

Run 2026-11-24 on `8ad4ebf`, against the local test database (`localhost:5433/foxpassportrepublic_test`, 150 migrations applied). `DATABASE_URL` was set explicitly, because `.env` points at the shared remote dev host and no `.env.test.local` exists on this machine.

- `pnpm validate`: passed (328 files).
- `pnpm validate:rbac`: passed.
- `pnpm lint`: passed (0 errors; 6 warnings that were already in `venue.controller.ts`).
- `pnpm test`: passed, 218 files, 3022 tests.
- `pnpm build`: passed.
- CI on api#452: passed (`Lint, Build & Test`, 5m0s; Vercel preview deployed).

## Known limitations

- Visibility per viewer isn't checked. A post that later became followers-only reports `available: true`, and opening it returns 404 (client fallback in api#451).
- If the target lookup fails with a database error, the notification list fails with it (400).

## Permanent documentation updated

Pending.
