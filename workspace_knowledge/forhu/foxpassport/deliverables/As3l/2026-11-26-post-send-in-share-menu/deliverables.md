---
title: Send a Republic post from the Share menu (web) — deliverables
status: active
created_by: As3l
updated_by: []
updated: 2026-11-26
---

# Send a Republic post from the Share menu (web) — deliverables

1. [x] Linked app#385 and moved it to In progress. Branches `feat/post-send-in-share-menu` from `origin/staging` in the app and the api.
2. [x] API: `hasSharedPost` / `hasAttachments` on the conversation list's `lastMessage`, plus a test.
3. [x] Web: the "Send in message" item in `PostShareMenu`, wired in `PostCard`. The standalone Send button is removed. Repost moved into the menu too, and its button was removed.
4. [x] Web: `SharePostModal` server search, and `SharePostModalWithFollowing` on the republic and saved pages.
5. [x] Web: `SharePostModal` partial-failure handling (`allSettled`, retry the ones that failed).
6. [x] Web: `messagePreviewText` in the conversation list, message requests and the new-message toast.
7. [x] Tests:
   - web: `PostShareMenu`, `SharePostModal` (search, success, partial failure), `messagePreview`;
   - api: the list preview flags.
8. [x] Checks (results in the task record's QA outcomes):
   - app: `pnpm validate`, `type-check`, `lint`, `test`, `build`;
   - api: `pnpm validate`, `validate:rbac`, `lint`, `test`, `build`.
8b. [x] Autoplay feed videos:
   - `useFeedVideoAutoplay` (shared observer, most visible ≥ 50%, suspend, hidden tab, reduced motion and data saver);
   - `useFeedVideoSound`;
   - `FeedVideo` with the volume button;
   - `PostCard` `autoplayVideos`;
   - the feed page wiring;
   - tests and checks.
9. [ ] Browser check (see the task record).
10. [ ] `/code-reviewer` (passed with no blockers, 2026-11-26), then the PRs to `staging` (closes #385), **only when the developer asks** (PR mode manual).

## Acceptance criteria (#385)

- [ ] The Share menu has a "Send in message" item. It opens the recipient picker (sign-in first if signed out).
- [ ] The picker lists recent chats, groups and the people you follow, and server search finds any user by name.
- [ ] Sending to one or more people delivers the post (with an optional caption) through messaging.
- [ ] The recipient sees "Sent a post" in the inbox and toast, and the chat card opens the post.
- [ ] Success, partial-failure and failure each give clear feedback. Failed recipients can be retried.
- [ ] Send and Repost appear only in the Share menu, not as their own buttons. A repost offers no Repost.
- [ ] The API's send count goes up only by the sends that succeeded.
- [ ] The menu and modal are usable at phone width and match the existing Share and messaging styles.
- [ ] In the `/republic` feed, a single video, or the first video tile not under "+N", plays muted and loops once half of it is on screen. It pauses when scrolled away, and only one plays at a time.
- [ ] A volume button at the video's bottom right switches sound on and off. Sound stays on for the next videos until a reload.
- [ ] Tapping the video opens the full-screen viewer. Feed videos pause while it, the post detail or the composer is open, and while the tab is hidden.
- [ ] No autoplay with reduced motion or data saver. The saved page and post detail are unchanged.
