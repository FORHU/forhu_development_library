---
title: Guest invitations (api#569) Deliverables & Execution Plan
status: active      # active | completed | deprecated
updated: 2026-12-04
created_by: eyyannnn
updated_by: []
---

# Guest invitations (api#569) Deliverables & Implementation Plan

Design: [architecture.md](architecture.md). Repository: `fox-passport-republic-api`, branch `feat/guest-invitations`.

---

## 1. Deliverables Breakdown

- Additive migration on `booking_attendees` and `InviteStatus.cancelled`.
- `invitation` module: send on lock, resend, read by token, answer by token.
- `respondToInvite` by signed-in account only (ticket code path dropped).
- Removing an invited guest marks them `cancelled`; every attendee reader skips `cancelled`.
- Linking email invitations when a Citizen verifies that email.
- Booker's guest list shows `inviteStatus`, `invitedAt`, `respondedAt`.
- Notifications: invited Citizen, booker on each answer.
- Tests for every acceptance criterion.

## 2. Step-by-Step Implementation Process

### Phase 1: Contracts & Data Schema
1. `booking.prisma`: `cancelled` in `InviteStatus`; `invitationTokenHash String? @unique`, `invitedAt DateTime?`, `respondedAt DateTime?`.
2. Hand-check the generated SQL (additive only), then `pnpm exec prisma generate`.

### Phase 2: Core Server Logic & API Endpoints
1. `invitation.repository.ts`: find by token hash (with booking, event, venue/place, booker first name), set token, set answer.
2. `invitation.service.ts`: `sendForBooking`, `resend`, `view`, `respond`, `linkByVerifiedEmail`; one `deliver(attendee, rawToken)` step (in-app now).
3. `BookingSvc.finalizeGuestList` calls `sendForBooking` after the lock.
4. `BookingSvc.removeAttendee`: invited → `cancelled` and token cleared; never invited → delete.
5. Audit every `attendees` reader for `cancelled` (capacity, door list, check-in, public events, views, admin, users).
6. `respondToInvite`: drop the ticket-code lookup; set `respondedAt`; refuse after start and for `cancelled`; notify the booker.
7. Link on email verification (Better Auth hook where verified email is set).
8. Routes, controller with Joi, `validate-rbac-guards` baseline for the public token routes.

### Phase 3: Frontend Client & UI Components
Not in this task: web invitation page app#456, mobile#569. Write the contract into the web handoff when merged.

### Phase 4: Automated Verification & Quality Gates
Tests: sending twice → one invitation; replaced or removed-guest token → refused; booking moved later → link still works; stranger → refused; private address hidden before accepting; after start → refused; decline leaves totals alone; cancelled guests don't count toward capacity or the door list; verified email links, unverified doesn't.
Run `pnpm validate`, `pnpm validate:rbac`, `pnpm lint`, `pnpm test` (PowerShell, `C:\` path), `pnpm build`.

### Phase 5: Staging Review & Delivery Gate
PR to `staging` with `Closes #569` (PR mode auto, ready), card to Dev - Done; the repository owner decides the merge.

## 3. Acceptance Criteria

As in [api#569](https://github.com/FORHU/fox-passport-republic-api/issues/569), with "sending" happening when the booker locks the guest list.
