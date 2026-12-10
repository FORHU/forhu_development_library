---
title: Event group chat, voice only - architecture
status: in progress
created_by: eyyannnn
updated: 2026-12-10
---

# Architecture

- **Link:** `conversations.bookingId` (unique, cascade). It is the only guard needed against two chats for one event.
- **Members:** the citizen who booked, and guests with an account whose invitation or join is `accepted`. `EventChatSvc.sync` makes the chat match that list; join, leave, answer and guest removal call it, and a job every minute catches the rest.
- **End:** a cancelled booking or event, or `endAt` passed, deletes the chat and its messages. Check-in marks a booking `completed`, so status alone is not "over".
- **Voice only:** `POST /conversations/:id/voice` takes MP4/M4A, WebM or Ogg (checked from the bytes), up to 2 minutes and 5 MB, and stores mono AAC `.m4a`. Text, shared posts and edits answer 403.
- **Managed by the event:** leaving, removing, adding, renaming and the photo answer 403.
- **Blocks:** whoever blocked a member gets `BOOKING_CHAT_BLOCKED_MEMBER`; the blocked person is told nothing.
- **Clients:** `GET /bookings/:id/chat` answers `{conversationId}` to members, 404 otherwise; group conversations carry `bookingId`.
- **Collisions:** api#636 also edits `server.ts` and the invitation service; whichever merges second takes both.
