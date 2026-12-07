---
title: Guest Management Deliverables & Execution Plan
status: active
updated: 2026-12-02
created_by: rmValdez
updated_by: []
---

# Guest Management Deliverables & Implementation Plan

Design: [architecture.md](architecture.md). Plain-language guide: [diagrams.md](diagrams.md).

**Starts after** booking-payment reliability (api#562, api#563, api#559) is on `staging`, and once the open decisions in [architecture.md §6](architecture.md#6-open-decisions-need-answers-before-phase-1) are answered.

## 1. Deliverables Breakdown

1. **Invitations sent:** each guest on a booking gets an in-app or push invitation (and an email, if decided), with sent and answered times.
2. **Invitation page:** web and mobile, where a guest sees the event, accepts or declines, and gets their own QR.
3. **Host guest list:** the booker sees who accepted, declined or hasn't answered, and can resend.
4. **Guest stamps:** each checked-in guest with an account gets their own passport stamp.
5. **Tests:** the API integration tests, plus web and mobile tests for the new screens.

## 2. Step-by-Step Implementation Process

- [ ] **Phase 1: Contracts & Data Schema (API)**
  - [ ] Migration:
    - `booking_attendees.invitedAt`, `respondedAt` (additive);
    - `passport_stamps.attendeeId` (nullable, unique, FK);
    - `passport_stamps.bookingId` unique → plain index.
    - Down steps in the header.
  - [ ] Agree the API contract (architecture §5) with web and mobile; post it on their issues.
  - [ ] Create the issues: one API, one web, one mobile, under a Guest Management parent.

- [ ] **Phase 2: API**
  - [ ] Sending invitations:
    - `InvitationSvc.send(bookingId, hostId)`: host only, the booking confirmed (or as decided);
    - idempotent per guest (`invitedAt`);
    - in-app notification plus push, plus email if decided.
  - [ ] Public invitation read by `ticketCode`, minimal fields, with a rate limit.
  - [ ] `respondToInvite` sets `respondedAt`, notifies the host, and refuses after the event has started.
  - [ ] `PassportSvc.issueGuestStamp(attendeeId)`, reusing `issueStamp`'s rules:
    - called from `checkInAttendeeByTicketCode` and from booking completion;
    - idempotent;
    - no stamp for a guest without an account.
  - [ ] Integration tests:
    - send twice → one notification each;
    - accept or decline by a linked account, by a matching email, and by code;
    - a stranger is refused;
    - guest check-in → stamp;
    - a booking refunded or not confirmed → no stamp;
    - a second booking on the same event → no second stamp;
    - a seeded booking → no stamp.

- [ ] **Phase 3: Web and mobile**
  - [ ] The invitation page (web route + mobile deep link): accept or decline, then the guest's QR.
  - [ ] The booker's guest list: a status chip per guest, plus "Send invitations" and "Resend".
  - [ ] Notifications open the invitation page.
  - [ ] The guest's passport shows the stamp (no change expected; verify).
  - [ ] Component and widget tests for the page and the guest list.

- [ ] **Phase 4: Automated verification and quality gates**
  - [ ] API: `pnpm validate`, `validate:rbac`, `lint`, `build`, `test`.
  - [ ] Web: lint, type-check, test, build.
  - [ ] Mobile: `flutter analyze`, `flutter test`.

- [ ] **Phase 5: Staging review and delivery**
  - [ ] PRs to `staging` (API first, then web and mobile), `Closes #<issue>`.
  - [ ] CI passing; check the migration on `foxpassport_dev` with a read-only pre-check, as for api#522.
  - [ ] QA on dev: invite → accept → door check-in → the guest sees the stamp.
  - [ ] Delivery to `main` by hand.

## 3. Acceptance Criteria

- [ ] AC-1: Each guest on a confirmed booking is invited once, and resending never duplicates an invitation.
- [ ] AC-2: A guest can accept or decline on web and mobile; the booker sees each answer.
- [ ] AC-3: A guest's check-in gives that guest a stamp at the experience's Venue or Place, under the same rules as the booker's (confirmed, not refunded, real activity, one per event).
- [ ] AC-4: A guest without an account can answer, and gets their stamp only after signing up with the invited email.
- [ ] AC-5: A guest never sees other guests' details or the booking's payment.
- [ ] AC-6: All quality gates pass; existing booking, check-in and stamp tests are unchanged.
