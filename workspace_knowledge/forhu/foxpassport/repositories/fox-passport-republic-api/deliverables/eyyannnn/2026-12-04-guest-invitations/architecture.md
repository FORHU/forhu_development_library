---
title: Guest invitations (api#569) Feature Architecture
status: active      # active | completed | deprecated
updated: 2026-12-04
created_by: eyyannnn
updated_by: []
---

# Guest invitations (api#569) Feature Architecture

Issue: [api#569](https://github.com/FORHU/fox-passport-republic-api/issues/569), part of [api#568](https://github.com/FORHU/fox-passport-republic-api/issues/568). Plan it builds on: rmValdez's [guest management architecture](../../../../../deliverables/rmValdez/2026-12-02-guest-management/architecture.md). Branch: `feat/guest-invitations` from `staging`.

---

## 1. Feature Overview & Objectives

Adding a guest to a booking tells no one. The only way to answer (`PATCH /bookings/attendees/:id/respond`) takes the guest's `ticketCode`, which is also their door ticket, so it can't go in an emailed link.

This task makes the guest record (`BookingAttendee`) the one invitation record that every channel points to (in-app now, email in api#570, push later in api#572), with its own secure link token.

"Host" in the issue means the citizen who made the booking (`booking.userId`), the one who keeps the guest list.

## 2. How The New Feature Works

- **Sent when the list is locked** (decided 2026-12-03). `finalizeGuestList` (`POST /bookings/:id/finalize`) sends to every guest on the list who has no `invitedAt` yet. Locking again after a reopen sends only to the new guests, so nobody gets two. If the booking is still pending at lock, nothing is sent yet: invitations go out when the booking becomes confirmed with a locked list (decided 2026-12-04).
- **Per guest, on send:** a 32-byte random token; only its SHA-256 hash is stored, with `invitedAt` = now. The link works until the booking's start as it is at that moment, so a booking moved to a later date keeps its links (no stored expiry that could go stale; changed in review, 2026-12-04). The raw token exists only during the send, handed to the delivery step.
- **Delivery in this task:** a registered Citizen (`userId` set) gets an in-app notification (`BOOKING_INVITATION`). Email guests get their token through api#570's outbox, which plugs into the same delivery step; until then email guests are recorded as invited but receive nothing.
- **Resend:** the booker can resend one guest's invitation; this replaces the token (the old link stops working).
- **Reading by token:** `GET /v1/invitations/:token`, public: event name, date, city, the booker's first name, the guest's own status. Never other guests, contact details, payment, or a private Place's address before accepting.
- **Answering:** by token (`PATCH /v1/invitations/:token/respond`, no sign-in needed), or by a signed-in Citizen whose account or verified email matches (existing `PATCH /bookings/attendees/:id/respond`). Sets `respondedAt`. Refused once the event has started, for a removed guest, or for a replaced token. The booker gets a notification.
- **Removed guests:** a guest who was already invited is marked `cancelled` (kept so the link fails cleanly), with ticket and link cleared, and left out of every booking read, since the apps only know pending, accepted and declined; a guest never invited is deleted as today.
- **Registration:** a Citizen who verifies the invited email gets the email-only invitations linked to their account.
- **Claiming by link (decided 2026-12-04, A + B):** the invitation view returns `hasAccount` and, while no account holds it, the invited email masked (`inviteEmail`: "a***@company.com") so the page can say which email to sign up with. Answering by link while signed in claims the invitation for that account when none holds it, whatever its email: holding the link is the proof. Never the booker or someone already on the booking; the same answer again is how the app claims and sends the booker nothing new. Accepted risk: a forwarded link can be claimed.
- **Booker's view:** the booking's guest list carries each guest's `inviteStatus`, `invitedAt`, `respondedAt`.
- **Money:** a decline changes nothing on the booking total and refunds nothing.

## 3. How It Collides & Integrates With The Project

- **Schema (`booking.prisma`):** additive only. `InviteStatus` gains `cancelled`; `booking_attendees` gains `invitationTokenHash` (unique, nullable), `invitedAt`, `respondedAt`. All nullable, so no backfill and no lock risk beyond a quick `ALTER TYPE ... ADD VALUE` and `ADD COLUMN`.
- **`cancelled` guests must not count.** Every place that counts or lists attendees has to skip `cancelled`: capacity check in `addAttendees`, the door list and check-in, public-event spots (`public-event.repository.ts`), guest list views, admin and users repositories. This is the main risk; each reader of `booking.attendees` gets checked.
- **`ticketCode` stays** as the door ticket in this task. api#605 removes it later in favour of the personal QR. Answering by `ticketCode` in `respondToInvite` is dropped, since no screen calls it and the token replaces it (decided 2026-12-04).
- **Booking confirmation:** every path that moves a booking to `confirmed` (payment webhook, `confirmBooking`, status update) must call `sendForBooking` when the list is already locked. Finding all of them is part of Phase 2.
- **Notifications:** reuse `NotificationService.create`, fire-and-forget with a logged failure, as `removeAttendee` does.
- **api#570** depends on the delivery step defined here (raw token in, nothing stored in plaintext).
- **api#566 / public events:** joined guests (`joinedAt`) are not invited; they joined themselves. Sending skips them.
- **Layering:** new `invitation` module (`invitation.repository.ts`, `invitation.service.ts`, `invitation.controller.ts`, `invitation.routes.ts`); `BookingSvc.finalizeGuestList` calls `InvitationSvc.sendForBooking` after the lock commits.
- **RBAC:** the public token routes are unauthenticated by design (`optionalAuth`); they go on `validate-rbac-guards`' audited list. Booker-only actions are checked in the service.

## 4. Architectural Data Flow & Topology

### 4.1 Structural Component & Boundary Diagram

```mermaid
flowchart LR
  subgraph Booking module
    F[POST /bookings/:id/finalize] --> BS[BookingSvc.finalizeGuestList]
    R[DELETE /bookings/attendees/:id] --> RM[BookingSvc.removeAttendee]
  end
  subgraph Invitation module
    BS --> IS[InvitationSvc.sendForBooking]
    RS[POST /bookings/attendees/:id/invitation/resend] --> IS2[InvitationSvc.resend]
    G[GET /invitations/:token] --> IV[InvitationSvc.view]
    A[PATCH /invitations/:token/respond] --> IA[InvitationSvc.respond]
    IS --> D[deliver: in-app now, email in api#570]
    IS2 --> D
  end
  RM -->|invited before| C[status cancelled, token unusable]
  D --> N[NotificationService]
  IA --> N
  IS & IS2 & IV & IA --> DB[(booking_attendees)]
```

### 4.2 Runtime Sequence Diagram

```mermaid
sequenceDiagram
  participant B as Booker
  participant API
  participant DB as booking_attendees
  participant G as Guest
  B->>API: lock guest list
  API->>DB: guests without invitedAt: tokenHash, invitedAt
  API-->>G: in-app notification (email via api#570)
  G->>API: GET /invitations/:token
  API->>DB: find by SHA-256(token), check not cancelled, booking not started
  API-->>G: event, date, city, booker first name, own status
  G->>API: PATCH /invitations/:token/respond accepted
  API->>DB: inviteStatus, respondedAt
  API-->>B: notification "guest accepted"
```

## 5. Data Contracts & Interfaces

| Route | Auth | Body | Returns |
| :--- | :--- | :--- | :--- |
| `GET /v1/invitations/:token` | none | | `{ event: { name, startAt, city }, hostFirstName, status, address? }` (`address` only after accepting) |
| `PATCH /v1/invitations/:token/respond` | optional | `{ status: "accepted" \| "declined" }` | same as GET |
| `PATCH /v1/bookings/attendees/:id/respond` | session | `{ status }` | attendee (account or verified email must match; ticket code no longer accepted) |
| `POST /v1/bookings/attendees/:id/invitation/resend` | session, booker only | | `{ invitedAt }` |
| `POST /v1/bookings/:id/finalize` | session, booker only | | unchanged message, plus `invited: n` |

Errors: unknown, replaced or cancelled token → 404 `INVITATION_NOT_FOUND` (one answer, so a link reveals nothing); event started → 409 `INVITATION_CLOSED`.

## 6. Security, Permissions & Access Control

- Token: `crypto.randomBytes(32)` base64url, stored as SHA-256 hex; lookups compare hashes only. Never logged.
- A token answers for one guest only and shows only that guest's view.
- Private Place address (api#566 rules) only after `accepted`.
- Linking an account needs a verified email that matches; an unverified email links nothing.
- Resend is booker-only and replaces the token; rate limiting resends is left to api#570's outbox.
