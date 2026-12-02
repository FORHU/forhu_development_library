---
title: Guest Management Feature Architecture
status: active
updated: 2026-12-02
created_by: rmValdez
updated_by: []
---

# Guest Management Feature Architecture

**Status: draft for review.** Nothing here is built yet. The open decisions in section 6 need answers before Phase 1 starts. Phase 2 of the booking roadmap; Phase 1 (payment reliability: api#562, api#563, api#559) comes first.

**Owner:** api#569, #570, #571 and #573 assigned to eyyannnn (Ian) by rmValdez, 2026-12-02; web app#456 and mobile#569 unassigned.

**Issues:** parent [api#568](https://github.com/FORHU/fox-passport-republic-api/issues/568): invitations [api#569](https://github.com/FORHU/fox-passport-republic-api/issues/569), emails with retries [api#570](https://github.com/FORHU/fox-passport-republic-api/issues/570), web [app#456](https://github.com/FORHU/fox-passport-republic-app/issues/456), mobile [mobile#569](https://github.com/FORHU/fox-passport-republic-mobile/issues/569), guest stamps [api#571](https://github.com/FORHU/fox-passport-republic-api/issues/571), reminders and push [api#572](https://github.com/FORHU/fox-passport-republic-api/issues/572). Later: Event Foxer letter [api#573](https://github.com/FORHU/fox-passport-republic-api/issues/573), ₱0 bookings [api#574](https://github.com/FORHU/fox-passport-republic-api/issues/574), split payment [api#575](https://github.com/FORHU/fox-passport-republic-api/issues/575), overnight stays [api#576](https://github.com/FORHU/fox-passport-republic-api/issues/576).

**Decided 2026-12-02 (supersedes section 2.3 where they differ):** invitations are a shared capability, with one record per guest for every channel (in-app, email, shareable link, later push). Registered Citizens and external email guests are both supported from the start; external guests have limited access until they register. The invitation link uses its own secure, expiring token, never the door `ticketCode`. Emails are sent through an outbox with retries (api#570). A private Place's address is never shown before a guest accepts. Push needs new setup (none exists) and comes later (api#572).

## 1. Feature Overview & Objectives

- **Purpose:** A Citizen who books an event for a group (a package booking, or tickets for several people) can invite each guest, see who is coming, and have every guest checked in and stamped individually. Today only the booker gets a passport stamp, and guests are never told they were invited.
- **Payment stays single-payer.** The booker pays for everyone, as now. Split payment, free RSVP and organizer-sponsored arrangements are Phase 3 and out of scope here.
- **Scope:** `fox-passport-republic-api`, `fox-passport-republic-app` (web), `fox-passport-republic-mobile`.

## 2. How It Works

### 2.1 What already exists (verified on `staging`, 2026-12-02)

| Piece | Where | State |
| :--- | :--- | :--- |
| Guest record | `BookingAttendee` (`prisma/schema/booking.prisma`): name, email, phone, optional `userId`, `invitedById`, `inviteStatus` (pending/accepted/declined), `isDraft`, `ticketCode` (unique), `checkedIn` | Exists |
| Add / remove guests | `POST /bookings/:bookingId/attendees`, `PUT /bookings/:id/attendees`, `DELETE /bookings/attendees/:id` | Exists; web and mobile use them |
| Lock / reopen the list | `POST /bookings/:id/finalize`, `/reopen-guests` (sets `isGuestListLocked`, flips `isDraft`) | Exists |
| Answer an invitation | `PATCH /bookings/attendees/:id/respond` (`optionalAuth`; by attendee id or ticket code; links the guest's account when their verified email matches) | API only; **no app screen calls it** |
| Per-guest QR | `ticketCode` `TKT-…` per attendee | Exists |
| Per-guest check-in | `PATCH /bookings/attendees/check-in` → `checkInAttendeeByTicketCode` (organizer or `booking:check-in` on the event) | Exists; door guest list on mobile (mobile#566) |
| Stamp | `PassportSvc.issueStamp(bookingId)`, run when the **booking** completes | **Booker only** |

### 2.2 What's missing

1. **Sending the invitation.** Adding a guest notifies no one. Nothing emails a guest or puts the invitation in a FoxPassport account's notifications.
2. **An invitation screen.** A guest can't see the invitation, or accept or decline it, on web or mobile.
3. **Guest stamps.** `PassportStamp.bookingId` is `@unique`, so one booking can hold one stamp. A guest's check-in never calls `issueStamp`.
4. **Host view of answers.** The booker can't see at a glance who accepted, declined or hasn't answered.

### 2.3 Proposed design

- **Invitation = the existing `BookingAttendee`.** No new invitation table. An invitation is *sent* when the guest list is finalized (or, if decided, as soon as a guest is added to a confirmed booking). Add `invitedAt DateTime?` and `respondedAt DateTime?` so the app can show "sent" and "answered", and resending is idempotent.
- **Delivery:**
  - The guest has a FoxPassport account (linked `userId`, or a verified email that matches): an in-app notification plus push, through `UserNotificationSvc`.
  - Email-only guest: an email with a link carrying the `ticketCode`. The link opens an invitation page. Answering needs no account (as `respondToInvite` already allows), but **a stamp needs an account**: the page invites them to sign up, and the verified email links them.
- **Invitation page (web and mobile):** event name, date, Venue or Place, host, Accept / Decline, and (once accepted) the guest's own QR.
- **Guest stamps:** a guest earns a stamp when **their own** QR is checked in. The other rules are the booker's, unchanged:
  - the booking is confirmed or completed, with no refund;
  - the activity is real, not seeded;
  - one stamp per passport per event;
  - the location is the approved venue line, else the event's Place.

  Schema change:
  - add `PassportStamp.attendeeId String? @unique` (a FK to `booking_attendees`);
  - replace `bookingId @unique` with a plain index (a booking can then hold the booker's stamp plus one per guest);
  - keep `@@unique([passportId, eventId])`.
- **When a guest is stamped:** at guest check-in if the booking is already `completed`, or when the booking completes, for every guest already checked in. Both paths call one `PassportSvc.issueGuestStamp(attendeeId)`, which is idempotent.

## 3. How It Collides & Integrates With The Project

- **Affected layers:**
  - **API:**
    - the `booking` module (attendee service and controller);
    - `passport` (the stamp rules);
    - `notifications`;
    - the email sender;
    - a new migration.
  - **Web:**
    - the invitation page;
    - guest-list status on the booking detail (`BookingDetailClient`, `BookingConfigurationClient`).
  - **Mobile:**
    - the invitation page and deep link;
    - the "who can come" step (`who_can_come_step.dart`) showing answers;
    - the door guest list (mobile#566), already per guest.
- **Shared dependencies:**
  - **`PassportSvc.issueStamp`** and the stamp-per-experience rules (api#522). Guest stamps must reuse its location and seed checks, not copy them.
  - **The reward grant:** `attend_event` XP and coins currently go to the booker only. Decide whether guests earn them (section 6).
  - **Check-in authorization (`AppointmentAccess`):** unchanged.
- **Collisions and risks:**
  - **The stamp migration is not purely additive:** it drops the unique index on `passport_stamps.bookingId`. It's safe for existing rows (an index can always be relaxed), but it needs review and down steps.
  - **#562 and #563 change the same booking-confirmation code.** Phase 1 must merge first, so the guest-stamp rule depends on one settlement rule.
  - **Capacity and price:**
    - A decline doesn't refund or lower the booking total. The booker paid for the headcount, and declined seats are not resold. This must be stated in the UI.
    - Adding guests after payment stays governed by the existing guest-list lock.
  - **Privacy:**
    - a guest sees only the event, the host's name and their own ticket;
    - never the other guests' contact details, the booking total, or the host's payment.
  - **Spam or abuse:** invitations are capped at the booking's `guestCount`, and resending is rate-limited.
- **Boundaries:** controller → service → repository (checked by `pnpm validate`). New routes are added to `tools/validate-rbac-guards.mjs` only when they authorize in the service (as `respondToInvite` does).

## 4. Data Flow

```mermaid
sequenceDiagram
  participant H as Booker (host)
  participant API
  participant N as Notifications / Email
  participant G as Guest
  participant D as Door staff
  participant P as PassportSvc
  H->>API: add guests, finalize list
  API->>N: invitation per guest (invitedAt)
  N-->>G: notification / email link (ticketCode)
  G->>API: PATCH /bookings/attendees/:id/respond (accepted)
  API-->>H: guest list shows "accepted"
  D->>API: check in guest QR (ticketCode)
  API->>P: issueGuestStamp(attendeeId)
  P-->>G: stamp (booking confirmed, real activity, one per event)
```

## 5. Contracts (draft)

- `POST /v1/bookings/:id/invitations/send`: booker only. Sends to guests not yet invited; returns the per-guest `invitedAt`.
- `GET /v1/invitations/:ticketCode`: public, minimal (event, date, location, host name, own status). No other guests.
- `PATCH /v1/bookings/attendees/:id/respond`: exists; sets `respondedAt`.
- `GET /v1/bookings/:id`: attendees gain `inviteStatus`, `invitedAt` and `respondedAt` (already on the row).
- Passport: a guest's stamp appears in their passport like any other; `stamp.attendeeId` is set.

## 6. Open Decisions (need answers before Phase 1)

1. **When are invitations sent:** on finalize only, or as soon as a guest is added to a paid booking?
2. **Must a guest accept to get in?** Can an unanswered guest still be checked in at the door, or only an accepted one?
3. **Do guests earn XP and coins** as well as the stamp, or the stamp only (the reward budget is per booking fee)?
4. **Email-only guests:** is an email invitation in scope now, or in-app only for guests with accounts?
5. **Ticket purchases for others** (an event ticket for several people): same invitation flow, or tickets only?
