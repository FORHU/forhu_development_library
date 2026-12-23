---
title: Event group chat with Foxer admins — architecture
status: active
updated: 2026-12-23
created_by: Justieean
updated_by: []
---

# Event group chat with Foxer admins — architecture

Issues: api#888, mobile#783. Stacked on api#877 / #878 (eyyannnn, chat opens at confirmation). Builds on api#645 (`src/modules/event-chat/`).

## How it works

- **One chat per booking.** It is a group `Conversation` with `bookingId` set, made by `EventChatSvc.apply`. The chat opens when the booking is `confirmed`/`active` (api#878) and is deleted at `endAt` or when the booking or event is cancelled. A 1-minute sweep (`src/jobs/event-chat.job.ts`) enforces both.
- **Members are worked out on every sync, never edited by hand:**

  | Role | Who |
  | :--- | :--- |
  | `owner` | `Event.organizerId` |
  | `admin` | active `Appointment` (kind `organizer`) on the event; `providerId` of `approved` venue, service and asset transactions on the booking |
  | `member` | the citizen who booked, plus guests with `inviteStatus = accepted` (public joiners and accepted private invites), minus `EventChatRemoval` rows |

  A Foxer role wins when someone fits two rows.
- **Sending:** `member` sends voice only (`GROUP_VOICE_ONLY`). `owner` and `admin` send text, images and voice. With `Conversation.adminsOnly` on, a `member` gets `403 CHAT_ADMINS_ONLY`.
- **Admin tools** (owner and admins only, in booking chats):
  - pin (`setPinnedMessage`);
  - delete any message (`deleteMessage`);
  - remove a citizen (`DELETE /:id/participants/:userId` writes `EventChatRemoval` and then syncs);
  - mute (`PATCH /:id/admins-only`, which posts a system message).

## Schema (one migration)

- `enum ConversationRole { owner admin member }`; `ConversationParticipant.role @default(member)`.
- `Conversation.adminsOnly Boolean @default(false)`.
- `EventChatRemoval { bookingId, userId, removedById, createdAt }`, primary key `(bookingId, userId)`. It belongs to the booking, so it outlives the chat row.

## How it collides with the project

- **api#878 (eyyannnn, open):** it edits the same `event-chat.*` files, `payment.service.ts` and the spec. This branch is stacked on `feat/event-chat-on-confirm` and goes to `staging` after #878 merges.
- **mobile#770 (eyyannnn, open):** it edits `messages_chat_page.dart` and `voice_chat_test.dart`. Merge `staging` and resolve whichever merges second.
- **`voiceOnlyReason`** is also used by private citizen chats (api#657). Only the `bookingId` branch changes.
- **`removeGroupMember`, rename and photo** keep `assertNotEventChat`. Only removal gets an event-chat path.
- **Pin and delete in other group and 1:1 chats** are unchanged.
- **Web app:** not covered. Admins there still see a voice-only chat, but the per-viewer `voiceOnly` keeps it safe.
- **Shortcut:** Foxer changes (appointments, transactions) reach the chat on the next sweep, within a minute. Only booking confirmation syncs immediately.

## Data flow

```mermaid
sequenceDiagram
  participant Pay as PaymentSvc.settleBooking
  participant Job as event-chat.job (1 min)
  participant Svc as EventChatSvc.apply
  participant DB as Postgres
  participant App as Mobile
  Pay->>Svc: sync(bookingId) on confirm
  Job->>Svc: sweep()
  Svc->>DB: booking + guests + organizer + team + suppliers − removals
  Svc->>DB: create / add / remove / set role
  Svc-->>App: socket DATA_INVALIDATE / GROUP_REMOVED
  App->>DB: GET conversation (voiceOnly per viewer, myRole, adminsOnly)
  App->>DB: send text (admin) or voice (member)
```
