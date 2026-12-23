---
title: Event chat on confirmation, architecture
created_by: eyyannnn
updated_by: []
---

# Architecture

No schema or endpoint change. The chat is still keyed by booking (`Conversation.bookingId`, cascade-deleted with it).

- **When it is made:** `EventChatSvc.apply` now makes it for a booking in `BOOKED_STATUSES` (`confirmed`, `active`) even with no guests; before, only once a guest was in.
- **Who calls it:** `PaymentSvc.settleBooking` (the single pending → confirmed path, paid or ₱0) calls `EventChatSvc.sync` after the held invitations go out. `sync` never throws.
- **Safety net:** `EventChatRepo.findToSweep(now, booked)` adds upcoming booked bookings with no chat, so the minute sweep makes chats for bookings confirmed before the change, and for any path that skips `settleBooking`.
- **App:** `GET /bookings/:id/chat` already syncs first, so the ticket's "Open group chat" card shows for the host at once. The chat page's empty state now names an event chat's purpose.

**Collisions (checked 2026-12-22):** no other open PR touches `event-chat/*`, `payment.service.ts` or `messages_chat_page.dart`. Of others' open PRs, only Justieean's mobile #768 shares a file (`app_en.arb`); test merges of #768, #769 and #770 into `staging`, in either order, are clean.
