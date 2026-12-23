---
title: Event group chat with Foxer admins — deliverables
status: active
updated: 2026-12-23
created_by: Justieean
updated_by: []
---

# Event group chat with Foxer admins — deliverables

Architecture: [architecture.md](architecture.md). Issues: api#888, mobile#783. Branch `feat/event-chat-admins` in both repos.

## Deliverables

1. API: chat roles, Foxer membership, per-sender send rules, admin tools, and tests.
2. Mobile: composer by role, muted bar, pin/delete menu, pinned banner, members sheet, mute switch, and tests.

## Phases

1. **Contracts and schema (api).** The migration for `ConversationRole`, `adminsOnly` and `EventChatRemoval`, plus the payload fields `myRole`, `adminsOnly`, per-viewer `voiceOnly` and participant `role`.
2. **Server logic (api).**
   - `EventChatRepo` selects the organizer, active organizer appointments, approved transactions and removals.
   - `apply` computes roles and syncs them.
   - `voiceOnlyReason` is per sender, with the `adminsOnly` guard.
   - Admin checks on pin and delete.
   - `removeCitizen`.
   - `PATCH /:id/admins-only`.
3. **Mobile.**
   - Entity fields.
   - Composer by role.
   - Muted bar.
   - Message menu.
   - Pinned banner.
   - Members sheet.
   - Mute switch.
   - l10n.
4. **Verification.**
   - API: `tests/event-chat.http.spec.ts`, `tsc`, lint and the full suite.
   - Mobile: `flutter analyze` and the full `flutter test`.
   - The Pixel walk-through from the plan.
5. **Delivery.**
   - The api PR goes to `staging` after #878 merges; the mobile PR goes to `staging`.
   - Both only when Paul asks.

## Acceptance criteria

- [ ] When the booking is confirmed, the chat holds the organizer (owner), team, venue owner and approved suppliers (admins), plus the booker.
- [ ] Public joiners and accepted private guests join; pending or declined invites don't.
- [ ] A citizen's text is refused and their voice is accepted. A Foxer's text, image and voice are all accepted.
- [ ] Only admins pin, delete others' messages, remove citizens and mute. A muted chat refuses citizens' voice.
- [ ] A removed citizen isn't re-added by the sweep and stays on the guest list.
- [ ] A supplier who withdraws leaves the chat on the next sweep.
- [ ] The chat closes at the event's end or on cancel.
- [ ] Mobile shows the right composer, menu actions and members sheet for each role.
