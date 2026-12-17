---
title: Ask the host Deliverables & Execution Plan
status: active
updated: 2026-12-17
created_by: eyyannnn
updated_by: []
---

# Ask the host: deliverables and plan

1. `Ticket.hostId` from `event.organizerId`, kept in the saved copy.
2. `DirectChatRepository.startWithUser` in `lib/shared/messages`.
3. "Ask the host" button on the notice and the proposal; toast on failure.
4. Supplier list, "What happens next", "If you accept" on the replacement card.
5. "Message the host" for package bookings on You're booked and Request sent.
6. Widget tests (`test/features/tickets/replacement_ask_host_test.dart`); `dart format`, `flutter analyze`, isolation check, full `flutter test` on Flutter 3.47.7.
7. Commit on `feat/ask-host-replacement`, PR to `staging` with `Closes #706`.
