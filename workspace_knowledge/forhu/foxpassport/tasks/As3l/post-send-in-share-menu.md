---
title: Send a Republic post from the Share menu (web, app#385)
status: done
updated: 2026-11-26
created_by: As3l
updated_by: []
owner: As3l
---

# Send a Republic post from the Share menu (web, app#385)

## Status and resume point

- **State:** done (merged into `staging`)
- **Done so far:**
  - Explored the app and api. Send already works as a standalone button with `SharePostModal`. Decided with the developer: keep the button, add the menu item, and fix the picker, partial failure and blank preview. The API visibility check is out of scope. (As3l, 2026-11-26)
  - Linked app#385, moved it to In progress, and created branches from `origin/staging` in the app and api (As3l, 2026-11-26)
  - Built everything below, uncommitted on both branches (As3l, 2026-11-26):
    - api: `lastMessage.hasSharedPost` / `hasAttachments`;
    - web: "Send in message" in the Share menu, server search and the people you follow in the picker, partial-failure handling with retry, and "Sent a post" previews.
  - Tests added, checks run (see QA outcomes), and `/code-reviewer` passed with no blockers (As3l, 2026-11-26)
  - Changed by the developer after seeing it: the standalone Send button beside Share is removed, so Send is only in the Share menu. Its count is no longer shown in the action bar; the API still counts sends (As3l, 2026-11-26)
  - Also at the developer's request: Repost moved into the Share menu (after Send in message, not offered on a repost), and the Repost button and its count were removed from the action bar (As3l, 2026-11-26)
  - Added at the developer's request, folded into app#385: Republic feed videos autoplay in view, muted and looping, with a volume button at the bottom right. Checks passed (see QA outcomes) (As3l, 2026-11-26)
  - On the developer's request (`create pr`): committed and pushed both repos, and opened app#443 and api#514 to `staging`, both linked to app#385. Not merged (As3l, 2026-11-26)
  - the lead merged app#443 and api#514 into `staging`. app#385 is closed (completed); the board shows `Dev - Done`. Epic app#384 stays open (As3l, 2026-11-26)
- **Next steps:**
  1. Not done before the merge: a browser check on staging (see Testing requirements). CI passed on both PRs before the merge.
- **Working branches:**
  - library: `docs/As3l-foxpassport-workspace` (pull request: https://github.com/FORHU/forhu_development_library/pull/182, merged into `staging`);
  - `fox-passport-republic-app`: `feat/post-send-in-share-menu`, pushed; PR https://github.com/FORHU/fox-passport-republic-app/pull/443 (Merged into `staging`);
  - `fox-passport-republic-api`: `feat/post-send-in-share-menu`, pushed; PR https://github.com/FORHU/fox-passport-republic-api/pull/514 (Merged into `staging`).
- **PR mode:** `manual` for this task (overridden 2026-11-26: the developer asked for no automatic PRs; the project default is `auto`)
- **Issues:** `fox-passport-republic-app#385` (https://github.com/FORHU/fox-passport-republic-app/issues/385), board status `Dev - Done`, closed (merged to staging); epic app#384
- **Blockers and open questions:** none. The browser check wasn't run (the local api and database weren't running)
- **Last verified:** 2026-11-26

## Objective

Let web users send a Republic post to other users or group chats through messaging from the **Share** menu, with clear feedback, and make sure the recipient can open it.

## Affected repositories

- `fox-passport-republic-app`: Share menu item, recipient picker, send feedback, message previews.
- `fox-passport-republic-api`: last-message preview flags on the conversation list.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/As3l/2026-11-26-post-send-in-share-menu/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/As3l/2026-11-26-post-send-in-share-menu/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/As3l/2026-11-26-post-send-in-share-menu/diagrams.md)

## Requirements

- **In scope:**
  - "Send in message" and "Repost" items in the Share menu, replacing the Send and Repost buttons beside Share;
  - server search and the people you follow in the picker;
  - partial-failure feedback and retry;
  - "Sent a post" / "Sent an attachment" previews.
  - autoplaying videos in the `/republic` feed (see the section below).
- **Out of scope:**
  - the API visibility check on shared posts (it only checks that the post exists);
  - a notification for a sent post;
  - mobile (epic app#384 covers it separately).

## Autoplay feed videos (added 2026-11-26)

The developer asked for Instagram-style videos: a video plays by itself when it scrolls into view, with a volume button at the bottom right. Decided with the developer:
- **Branch and issue:** same branch, folded into app#385.
- **Where:** the `/republic` feed only. The saved page, post detail and profile are unchanged.
- **Which videos:** a single-video post, and the first video tile of a multi-item post (not one hidden under "+N").
- **Sound:** starts muted. Unmuting carries to the next videos until a reload.
- **Tapping the video:** still opens the full-screen viewer.
- **Playback:** loops. Nothing autoplays for reduced motion or data saver.

How it works:
- **Shared observer:** one module-level observer (`useFeedVideoAutoplay`) plays the most visible video that is at least half on screen, and pauses the rest.
- **Pausing:** feed videos pause while the viewer, the post detail or the composer is open (`useSuspendFeedAutoplay`), and while the tab is hidden.
- **Volume button:** `FeedVideo`'s button is "Mute" / "Unmute". Its click doesn't reach the tile, so it never opens the viewer.
- **Sound refused:** if the browser refuses playback with sound, the video falls back to muted.

## Acceptance criteria

See [deliverables.md](../../deliverables/As3l/2026-11-26-post-send-in-share-menu/deliverables.md#acceptance-criteria-385).

## Testing requirements

- **app:** `pnpm validate`, `type-check`, `lint`, `test` (run from uppercase `C:\`), `build`. New tests for `PostShareMenu`, `SharePostModal` and `messagePreview`.
- **api:** `pnpm validate`, `validate:rbac`, `lint`, `test`, `build`. A test for the list preview flags.
- **Browser:** send from both entry points, search a non-followed user, partial failure, the recipient's inbox, the chat card opening the post, and phone width.

## Dependencies and open questions

None. The web handles a missing `hasSharedPost` (older API), so the two PRs can merge in either order.

## Implementation notes

See the architecture. Other details:
- Each person's avatar in the picker is `aria-hidden`, so a screen reader reads just the name ("Ana", not "A Ana").
- The page-level wrapper is `src/app/republic/_components/SharePostModalWithFollowing.tsx`.

## QA outcomes

2026-11-26, As3l:

| Repo | Check | Result |
|---|---|---|
| app | `pnpm validate` | Passed |
| app | `pnpm type-check` | Passed |
| app | `pnpm lint` | Passed: 0 errors; 86 warnings, all in other files |
| app | `pnpm test` | 1313 of 1314 passed, including the new `sharePostModal` (6), `messagePreview` (3) and `PostShareMenu` (+2) tests. The one failure, `permissions.test.ts` "same names, same order", is pre-existing and unrelated: it compares the app with the local api checkout's permissions, and the two `staging` branches differ. It doesn't run in CI |
| app | `pnpm build` | Passed |
| api | `pnpm validate` | Passed |
| api | `pnpm validate:rbac` | Passed: no banned guards |
| api | `pnpm build` | Passed |
| api | `pnpm lint` | Pre-existing failure: 109 errors repo-wide, none in the changed files (eslint on them: clean) |
| api | Tests touching conversations (5 files, 97 tests), including the new `conversation-last-message-preview.spec.ts` | Passed |
| api | Full `pnpm test` | Blocked: the integration and HTTP specs (checkout, bidding, feed notifications) need a database that wasn't running |
| app | After removing the Send button: `type-check`, eslint on the changed files, and the republic, messages and app-layer tests (27 files, 162 tests) | Passed |
| app | After moving Repost: `type-check`, eslint on the changed files, and the republic, messages and app-layer tests (27 files, 162 tests) | Passed |
| app | Autoplay: `pnpm validate` | Passed |
| app | Autoplay: `pnpm type-check` | Passed |
| app | Autoplay: `pnpm lint` | Passed: 0 errors, the same 86 warnings in other files |
| app | Autoplay: `pnpm test` | 1331 of 1332 passed, including the new `useFeedVideoAutoplay` (8), `FeedVideo` (3) and `PostCard.media` video (+6) tests. The one failure is the same pre-existing `permissions.test.ts` |
| app | Autoplay: `pnpm build` | Passed |
| both | Browser check (Send, Repost and autoplay) | Pending: the local api and database weren't running |

## Known limitations

- The numbers of sends and reposts are no longer shown on a post. The API still records `sendsCount` and `repostsCount`.
- A followers-only or only-me post can still be sent, and its preview shows in the chat, because of the API gap above.

## Permanent documentation updated

- [Project architecture deliverables index](../../architecture.md)
