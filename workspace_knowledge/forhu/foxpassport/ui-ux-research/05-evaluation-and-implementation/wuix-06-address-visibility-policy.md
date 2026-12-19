---
title: Private place address visibility: policy proposal
status: proposed   # owner's proposed policy, reviewed against current code; nothing implemented; privacy-sensitive changes need owner approval
created_by: rmValdez
updated_by: []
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
| 2. "When necessary for attendance" | No time limit: visible from confirmation and still after the event (`completed`) | **Decide** a window, for example from confirmation (or N days before the start) until the event ends plus a grace period |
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

Proposed. Awaiting owner decisions on the questions in the table. No privacy-sensitive change will be implemented before approval.
