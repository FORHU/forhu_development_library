---
title: Send a Republic post from the Share menu (web) — architecture
status: active
created_by: As3l
updated_by: []
updated: 2026-11-26
---

# Send a Republic post from the Share menu (web) — architecture

Task: [post-send-in-share-menu](../../../tasks/As3l/post-send-in-share-menu.md) · Issue: fox-passport-republic-app#385 (epic app#384)

## Scope

app#385 asks for a **Send** option under the Republic post's **Share** menu:
- pick a recipient or conversation;
- send the post through messaging;
- the recipient can open it;
- success and failure feedback.

What was there before (`origin/staging`, 2026-11-26):

| Where | Before |
|---|---|
| `PostCard` action bar | A standalone **Send** button opens `SharePostModal` through the `renderShareModal` prop (features can't import each other) |
| `PostShareMenu` | Copy link; Share to Facebook Page (own public video) |
| `SharePostModal` (`features/messages`) | Picks from existing chats + `followingUsers`, client-side name filter only. `startConversation` → `sendMessage({ sharedPostId })` per recipient, using `Promise.all` |
| Feed and saved pages | Don't pass `followingUsers`, so the picker shows only existing chats |
| Chat (`ChatPanel`) | Renders `message.sharedPost` as a card linking to `/republic?postId=<id>` |
| Inbox preview, message requests, new-message toast | Show `lastMessage.content` / `message.content`, which is blank for a post sent with no caption |
| API `GET /conversations` | Last message selects only `{ content, senderId }` |

## Design

**Web (fox-passport-republic-app)**
- `PostShareMenu` gets an optional `onSendInMessage` and renders a first item, **"Send in message"**. `PostCard` passes `handleSendClick`, which sends signed-out users to sign-in and opens the modal. The standalone Send button beside Share is removed, and with it the visible send count (the API still records `sendsCount`).
- Repost also moved into the menu: `PostShareMenu` gets `onRepost`, rendered after Send in message. `PostCard` passes `handleRepostClick` (sign-in first, then `RepostComposer`), and omits it on a repost. The Repost button and its visible count are removed; the API still records `repostsCount`.
- **`SharePostModal`:**
  - Server search: debounced 300ms, 2+ characters, `searchMentionCandidates` from `@/shared/api/feed`, results merged as `user:<id>`, uncached.
  - Sending uses `Promise.allSettled`:
    - all sent: success toast, `onSent(n)`, close;
    - some failed: warning naming who failed, `onSent(ok)`, stays open with only the failed recipients selected;
    - all failed: error, stays open.
- The app layer adds `src/app/republic/SharePostModalWithFollowing.tsx`, which supplies `followingUsers` via `useFollowing` (same as `ChatWindowsWrapper`). It's used in the republic feed, post detail and saved pages.
- `messagePreviewText` (`features/messages/messagePreview.ts`): content, else "Sent a post", else "Sent an attachment". Used by the conversation list, message requests and `MessageSocketBridge`.

**API (fox-passport-republic-api)**
- `ConversationRepo` last-message select adds `sharedPostId` and `attachmentUrls`. `ConversationService` returns `lastMessage.hasSharedPost` and `hasAttachments`.
- There is no schema change, no new route and no access-control change.

## How it fits the project

- **Feature boundaries:** `republic` never imports `messages`; the app layer composes them. `messages` may import `shared` (`searchMentionCandidates`). Checked by `pnpm validate`.
- **Caching:** messaging data stays uncached (`staleTime: 0` for the search).
- **Counting:** `sendsCount` is still incremented per message by the API. The web adds only the sends that succeeded.
- **Backward compatible:** the new `lastMessage` fields are optional on the web, so the web works whichever ships first.
- **Known, out of scope:** the API checks only that a shared post exists, not who may see it (followers / only-me posts). This was decided with the developer on 2026-11-26 and is left for a separate issue.

```mermaid
sequenceDiagram
  participant U as Sender (web)
  participant M as SharePostModal
  participant API as API /conversations
  participant R as Recipient (web)
  U->>M: Share ▸ Send in message (or Send button)
  M->>API: GET /feed/mentions/search?q= (debounced)
  U->>M: select people, optional caption, Send
  loop each recipient (allSettled)
    M->>API: POST /conversations {otherUserId}
    M->>API: POST /conversations/:id/messages {sharedPostId, content}
    API-->>R: socket new_message (sharedPost)
  end
  M-->>U: toast success / partial / error, onSent(ok)
  R->>R: inbox "Sent a post"; card opens /republic?postId=
```

## Autoplay feed videos (added 2026-11-26)

**Before:** a feed video was a muted still frame with ▶ (`VideoPlayBadge`). Tapping it opened `ImageLightbox`, which plays it with controls.

**Design (app only):**
- **`hooks/useFeedVideoAutoplay.ts`:** the same shape as `usePostViewTracker`.
  - One module-level `IntersectionObserver` with thresholds 0, 0.25, 0.5, 0.75 and 1 keeps each registered video's visible ratio.
  - `pick()` plays the most visible video at ≥ 0.5 (ties go to the one nearer the top) and pauses every other.
  - `useSuspendFeedAutoplay(active)` counts open overlays.
  - `visibilitychange` pauses on a hidden tab.
  - `canAutoplay()` is false for reduced motion, `navigator.connection.saveData`, or no IntersectionObserver (tests), so nothing changes there.
- **`store/useFeedVideoSound.ts`:** zustand `{ muted }`, memory only. If playback with sound is refused (`NotAllowedError`), it falls back to muted.
- **`components/FeedVideo.tsx`:**
  - `<video loop playsInline preload="metadata">`, with `el.muted` synced from the store, and the ▶ badge while not playing.
  - The bottom-right "Mute" / "Unmute" button stops propagation.
- **`PostCard`:**
  - `autoplayVideos` (feed variant only) chooses `autoplayIndex`: the only item if it's a video, else the first video tile not under "+N".
  - `useSuspendFeedAutoplay(lightboxIndex !== null)`.
- **`app/republic/page.tsx`:** passes `autoplayVideos` to the feed cards only, and suspends while `activePost` (the detail) or the composer is open.

**Fits the project:**
- Feature-local: no cross-feature imports, and `pnpm validate` passes.
- Cards are never unmounted (the feed isn't virtualized), so videos keep `preload="metadata"` and only one plays.

```mermaid
flowchart LR
  S[Scroll] --> IO[Shared observer: visible ratio per video]
  IO --> P{Most visible at least 50%?<br/>no overlay, tab visible}
  P -- yes --> PLAY[Play it, muted unless unmuted] --> PAUSE[Pause every other]
  P -- no --> NONE[Pause all]
```
