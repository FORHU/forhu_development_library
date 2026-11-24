---
title: Redirect notifications to the relevant post or comment, web (api#451)
status: done
completed_at: 2026-11-24
updated: 2026-11-24
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Redirect notifications to the relevant post or comment, web (api#451)

## Status and resume point

- **State:** done (automated checks and CI pass; manual browser check not run yet)
- **Done so far:**
  - Issue linked and moved to `In progress`; branch created from app `origin/staging` `a4e32b6e`; deliverables package written (rmValdez, 2026-11-24).
  - `src/shared/lib/notificationLink.ts` (link from `target`, falling back to metadata; deleted post gives a toast). The bell and `/notifications` use it. The Republic page follows `postId`/`commentId` on every change and shows a toast on a failed load. `CommentSection` pages (50, up to 10 pages) until it finds the comment or reply, scrolls, highlights for 3 s, or shows a toast. Commit `e0824795` (rmValdez, 2026-11-24).
  - 15 new tests: `notificationLink.test.ts` (8), `CommentSection.focus.test.tsx` (5), `NotificationListClient.routing.test.tsx` (2) (rmValdez, 2026-11-24).
  - CI's first run failed: `smartBack`'s fallback timer from app#412 fired after test teardown. Fixed with a `window` guard plus fake timers in `previewBackButton.test.tsx` (commit `12266b41`). [app#417](https://github.com/FORHU/fox-passport-republic-app/pull/417) opened to `staging`, CI passing (rmValdez, 2026-11-24).
  - app#417 merged into `staging` (`ceea5718`); api#451 and epic api#449 closed and moved to `Merged at staging` (rmValdez, 2026-11-24).
- **Next steps:**
  1. Check by hand (local, or dev once `staging` is delivered to `main`) at desktop and phone width: a post, a comment, a reply, a deleted comment and a deleted post.
  2. Optional follow-ups: highlight the comment in the Flutter app; bring the app's `PERMISSIONS` in line with the API's `rewards:manage`.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-app`: back on `staging`; task branch `feat/notification-post-comment-routing` kept.
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-api#451` (https://github.com/FORHU/fox-passport-republic-api/issues/451), closed (merged to staging), board status `Merged at staging`; epic #449 closed (`Merged at staging`); depends on #450 (closed, merged to API `staging`).
- **Blockers and open questions:** none.
- **Last verified:** 2026-11-24

## Objective

Clicking a Republic notification on the web opens the post and, for a comment or reply, scrolls to it and highlights it, with a clear message when the content is gone.

## Affected repositories

- `fox-passport-republic-app`: notification click handling (bell and `/notifications`), the Republic deep link, comment focus.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/rmValdez/2026-11-24-notification-redirect-web/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/rmValdez/2026-11-24-notification-redirect-web/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/rmValdez/2026-11-24-notification-redirect-web/diagrams.md)

## Requirements

- **In scope:** the web app at desktop and phone widths; post, comment and reply targets; fallback for deleted content.
- **Out of scope:** the Flutter mobile app (it already opens the post with its comments; highlighting there is a follow-up); a standalone post page.

## Acceptance criteria

From api#451:

- A post notification opens the post.
- A comment notification opens the post and targets the comment.
- A reply notification opens the post and targets the reply.
- The target is highlighted, and the page scrolls to it.
- Fallback when the content is unavailable.
- Works on desktop and mobile layouts.

## Testing requirements

Unit tests for the link helper and component tests for `CommentSection` focus; `pnpm validate`, `pnpm lint`, `pnpm type-check`, `pnpm test`, `pnpm build`.

## Dependencies and open questions

api#450 (merged into API `staging` in api#452).

## Implementation notes

See [architecture.md](../../../../deliverables/rmValdez/2026-11-24-notification-redirect-web/architecture.md).

## QA outcomes

Run 2026-11-24 on `12266b41`:

- `pnpm validate`: passed.
- `pnpm type-check`: passed.
- `pnpm lint`: passed (0 errors; the 87 warnings are all in files this change doesn't touch).
- `pnpm build`: passed.
- `pnpm test`: locally 1195/1196 passed. The one failure was already there: `src/__tests__/data/permissions.test.ts` compares the app's `PERMISSIONS` with the local API clone, whose `staging` has `rewards:manage` (RR-8). That test is skipped in CI, where there's no API clone.
- CI on app#417: passed (`Lint, Build & Test`, 3m28s) after the timer fix; the first run failed with `window is not defined` from `navigation.ts`.
- Manual browser check: **not run yet**.

## Known limitations

- Not checked in a real browser yet.
- A post the viewer can no longer see (visibility changed) shows the same "no longer available" message as a deleted one.
- At most 10 pages (500 top-level comments) are searched for the target comment.

## Permanent documentation updated

Pending.
