---
title: Private place address visibility: policy proposal
status: approved   # owner approved the API authorization contract 2026-12-19 with 60-minute admin grants; implementation open (api#840 first)
created_by: rmValdez
updated_by: [rmValdez]
created: 2026-12-19
---

# Private place address visibility: policy proposal

Raised by WUIX-06 (Task 3: "Who can see the garden's address?"). This proposal sets the owner's policy against what the API, Web and Mobile do today (`staging`, 2026-12-19), and lists what each repository would need to change. **Nothing has been implemented.** Each change touching who can see an address needs the owner's approval first.

## Owner's proposed policy (2026-12-19)

1. The creator (owner) and authorized event organizers can access the exact address.
2. Confirmed and paid attendees can access it when necessary for attendance.
3. Unbooked Citizens and public visitors cannot access the exact address.
4. Public listings show only approximate location.
5. Access respects booking entitlement and authorization.

## What the system does today (verified in source, not assumed)

**API: one central rule plus two separate ones.**

- **Central rule** in `src/modules/place/place-view.ts` (api#519). `placeForViewer` / `canSeePlaceAddress` return the full Place (street address, coordinates, notes) to:
  - the creator;
  - admins with `queue:read`;
  - the Event Owner (`organizerId`);
  - Event Coordinators (an appointment with `event:message-attendees`; Check-in Helpers excluded);
  - the booker of a booking on the event in `confirmed`, `active` or **`completed`** status (`place.repository.ts` `findEventParticipation`);
  - any Supplier with an `approved` gear, service or venue line on the event.

  Everyone else gets name, city, province and country. Used by `GET /places/:id`, `GET /places/event/:eventId` and the location-change history (`listEventChanges`).
- **Public listings and package reads** embed a Place only through `PUBLIC_PLACE_SELECT` (id, name, city, state, country). This covers event templates, event requests, waitlist and passport stamps. No coordinates are copied into public fields.
- **Separate rule 1, public events** (`public-event.service.ts` `where`/`toDetail`): the listing never carries the address. The detail returns it to anyone who has **joined**, and joining an open public event is instant for any signed-in Citizen.
- **Separate rule 2, invitations** (`invitation.service.ts`):
  - Invitations go out only once a booking is `confirmed`.
  - The invitation page (`GET /invitations/:token`, no sign-in needed) and the PDF letter show the address once the invite is **accepted**. The link itself is the credential, so anyone it is forwarded to can accept it and see the address.
  - The "guest going" email includes the address, so the address stays in the inbox after any later change.
- **Ticket reads** (`booking.place.ts`): the Directions spot and address come from a booked **venue** or the package template, only once `confirmed`. **A Place is not included**, so a confirmed booker of an event held at a private Place gets no address or directions on the ticket.

**Web:**
- Shows the address only on the owner's My places page and on the invitation ticket (after acceptance).
- It never calls `GET /places/event/:eventId`.
- My places tells owners **"Only you see their addresses."** That is **not accurate today**: confirmed bookers, invited guests who accepted, public-event joiners, the event owner and coordinators, approved suppliers and reviewing admins can all see it.

**Mobile:** shows the address on the owner's places, the invitation page (after acceptance) and the public event page (after joining). It never calls `GET /places/event/:eventId`.

## Policy against current behaviour

| Policy point | Today | Gap / decision needed |
|---|---|---|
| 1. Creator and authorized organizers | Creator, Event Owner and Event Coordinators: yes. **Also** admins with `queue:read` and approved Suppliers | **Decide:** may approved Suppliers see it (gear or service delivery needs a location)? May reviewing admins see it, and should that access be logged? |
| 2. Confirmed and paid attendees | Booker of a `confirmed`/`active`/`completed` booking; invited guests after accepting; public-event joiners | **Decide:** (a) do invited guests of a paid booking count as attendees? (b) do free public-event joiners count, given anyone can join and leave? (c) ₱0 bookings are confirmed without payment (api#574, open). Do they count as "paid"? |
| 2. "When necessary for attendance" | No time limit: visible from confirmation and still after the event (`completed`) | **Decide** a window, for example from confirmation (or N days before the start) until the event ends plus a grace period. **Decided:** 24 hours after the scheduled end time |
| 3. Unbooked Citizens and visitors cannot see it | Listings: enforced. But a forwarded invitation link reveals it after accepting, without sign-in, and any Citizen can join a free public event to get it | **Decide:** require sign-in (an account bound to the invite) before showing an invitation's address? Host approval or limits for public-event joins? |
| 4. Public listings approximate only | Name, city, province, country; no coordinates or map pin | Met. Risk: the Place **name** is free text and public, so an owner could type the address into it. Proposed: a hint and a validation warning on the place form |
| 5. Entitlement and authorization respected | Three separate rules (central, public events, invitations). Ticket reads ignore Places | Consolidate into one server-side entitlement check. Give entitled attendees the Place address through it |

## Changes this would need (none started)

**API (Codex):**
1. One entitlement function (extend `canSeePlaceAddress`) used by public events, invitations, tickets and the place endpoints, so the rule lives in one place.
2. Apply the decided attendee set and time window (booker, invited guests, public joiners, ₱0 bookings).
3. Ticket reads return the Place address and spot to entitled viewers through `placeForViewer`, so attendees of a private-place event can find it.
4. Invitations: show the address only to the bound, signed-in guest, if decided; decide whether the "guest going" email keeps the address.
5. Optional: an audit log entry when an admin opens a private address.
6. Integration tests for every viewer type and status, and for the time window.

**Web (Claude):**
1. Ticket or booking detail shows the Place address and directions when the API returns them.
2. My places privacy sentence rewritten to match the approved policy, for example: "Only you, the event's hosts and confirmed guests see the exact address, and only when they need it." Not changed until approved; app#603 keeps the current sentence.
3. Place form hint: don't put the street address in the name.

**Mobile (Codex):** ticket shows the Place address and directions when returned. Invitation and public-event screens follow the API (no logic change if the API enforces the rule). Place-form name hint.

## Status

Owner decisions recorded below (2026-12-19). The API authorization contract was approved the same day with 60-minute admin grants. api#840 goes first; app#605 and mobile#733 follow once its PR defines the response fields.

## Owner decisions (2026-12-19)

1. Suppliers receive address access only when assigned and operationally required.
2. Admin reviewers receive temporary, purpose-bound and audited access.
3. Confirmed paid, free and ₱0 bookings all qualify for attendee address access.
4. Accepted invitations must be associated with authenticated accounts.
5. Attendee access expires 24 hours after the scheduled event ends (the event's **scheduled end time**, not actual completion; confirmed by the owner).
6. Cancelled or revoked attendance entitlement immediately removes access.
7. Public listings must never expose exact addresses or coordinates.

The My places privacy line was corrected to describe authorized sharing (app#603, merged as app#604, `d91a7600`). It now reads: "A place's exact address is shared only with people taking part in an event there (its hosts, confirmed guests and assigned suppliers) and with FoxPassport reviewers when needed. Everyone else sees only its name and city." That is true today and under the approved policy.

## API authorization contract (approved 2026-12-19)

**Contract approved (2026-12-19)** by the owner, with admin grants fixed at 60 minutes, as written below. **Correction (2026-12-19):** the Event Foxer keeps access only while responsible for the event and its operational follow-up, and an Event Coordinator only while assigned; role membership alone does not grant indefinite access. There is no separate Event Owner role ("Event Owner" in earlier drafts meant the Event Foxer). The attendee 24-hour grace period is unchanged. It is tracked in api#840.

| Viewer | Full address (street, coordinates, notes) | Window |
|---|---|---|
| Place creator | Yes | Always |
| Event Foxer (the event's organizer, `organizerId`) | Yes, only while responsible for the event and its operational follow-up | Ends when that responsibility ends; role membership alone never grants indefinite access |
| Event Coordinator (appointed; not Check-in Helpers) | Yes, while assigned to the event | Ends when the assignment ends |
| Assigned Supplier | Only with an `approved` line on that event, and only while operationally necessary | From approval until 24 hours after the event's **scheduled end time**; none once the line is cancelled, rejected or replaced |
| Attendee: booker of a `confirmed` or `active` booking (paid, free or ₱0) | Yes | From a valid confirmed booking until 24 hours after the event's **scheduled end time** |
| Attendee: invited guest | Only if the invitation was accepted while signed in and is bound to that account, on a qualifying booking | Same as the booker |
| Attendee: joined public-event guest | Yes while joined | Same; leaving removes it |
| Admin reviewer | Only through an explicit grant with a stated purpose and reference, time-limited to 60 minutes and expiring automatically, with an audit record of who, when, why and which Place | 60 minutes, then expires automatically; every grant and use is audit-logged. `queue:read` alone no longer grants it |
| Anyone else, including an invitation link opened without a bound account | No: name, city, province, country only | n/a |

## Final attendee access rule (confirmed by the owner, 2026-12-19)

- Access begins when the attendee has a valid confirmed booking or accepted invitation.
- Access expires 24 hours after the event's **scheduled end time**. It never depends on actual completion, because an event can run late or never be marked completed, and access must not depend on an organizer updating its status.
- Cancellation or revocation removes access immediately.
- A reschedule updates the scheduled end time the window uses.
- Event Foxer and assigned Event Coordinator access stays responsibility-bound, separate from attendee access.

The contract is confirmed; Claude's handoff of api#840 and Codex's ownership are accepted. No other contract changes are authorized.

Rules:
- The decision is made on every request from current booking, invitation, line and role state. A cancelled, declined, refunded, left or revoked entitlement loses access at once.
- One server function makes the decision. The central `place-view.ts` rule, public-event `where`/`toDetail`, invitation `whereOf` and the ticket reads all use it.
- Every response that can carry the full address sends `Cache-Control: private, no-store`.
- API responses return the decision only as data present or absent. Clients never decide.

**Added 2026-12-20:** the owner's decisions D1 to D8 settle the open points and win where they differ from the table above: [decisions](../../audits/api-840-review-checklist.md#owner-decisions-d1-to-d8-2026-12-20).

## Security review scope (required before merge of any implementation)

| Area | Current state (verified 2026-12-19) | Required |
|---|---|---|
| Invitation links | Bearer token, 32 random bytes; page and PDF letter show the address after acceptance without sign-in | Address only to the bound, signed-in account; the token alone shows public fields |
| Email payloads | The "guest going" email includes the address; it goes through the email outbox, so the address is likely stored there (to confirm) | No exact address in email bodies (link to the app instead); review retention of existing outbox rows |
| Caching | Invitation PDF is `private, no-store`; place, public-event and ticket responses set no cache header; Web My places page is dynamic | `private, no-store` on every address-bearing response; no Web or CDN caching of them; no long-lived client cache in Mobile |
| Signed links | S3 presigned GET/PUT exists for files; Places have no files; the PDF letter is served directly | Any directions or map link built from coordinates is generated only for entitled viewers and never cached or shared publicly |
| Public Place names | Free text, public in listings, cards, stamps and profiles | Hint on Web and Mobile forms; API rejects a name containing the street address line |

## Implementation tasks (To-Do; contract approved)

| Repo | Issue | Owner |
|---|---|---|
| API | [api#840](https://github.com/FORHU/fox-passport-republic-api/issues/840): one authorization rule, admin grants and audit, cache headers, email payloads, name validation, tests | Codex |
| Web | [app#605](https://github.com/FORHU/fox-passport-republic-app/issues/605): ticket address and directions when returned, sign-in prompt for invitations, Place name hint, no caching | Claude |
| Mobile | [mobile#733](https://github.com/FORHU/fox-passport-republic-mobile/issues/733): ticket address and directions when returned, sign-in prompt, Place name hint, no long-lived address cache | Codex |

Registered for implementation: api#840 lock handed off claude → codex, authorized by rmValdez (2026-12-19).
