---
title: api#840 review checklist - private place addresses
status: active
updated: 2026-12-20
created_by: rmValdez
updated_by: [rmValdez]
---

# api#840 review checklist: private place addresses

Used to build and review [api#840](https://github.com/FORHU/fox-passport-republic-api/issues/840). Preparation only: written before any api#840 code.

- **Source of truth:** the owner's decisions and contract of 2026-12-19, in api#840 and the [address visibility policy](../ui-ux-research/05-evaluation-and-implementation/wuix-06-address-visibility-policy.md). D1 to D8 below add to them.
- **Current behaviour read from:** `FORHU/fox-passport-republic-api` `origin/staging` @ `fd2b5b73ba6802eb27713ff9c07e5830e63ebc0e`, fetched 2026-12-20.
- "Address" means street, coordinates and notes. "Public fields" means name, city, province and country.
- **[D1] to [D8]** mark items that depend on a decision below.

## Owner decisions D1 to D8 (2026-12-20)

**Response contract approved by the owner on 2026-12-20** for app#605 and mobile#733, including `event.place` and the five `addressStatus` values. This is not approval to merge or deploy. Later decisions on claiming and package pins, audits, recovery and release order: [release readiness](api-840-release-readiness.md).

These add to the contract approved on 2026-12-19. Where they differ, these win.

| # | Decision |
|---|---|
| D1 | `completed` bookings qualify, with the same window: 24 hours after the scheduled end |
| D2 | Event Foxers and assigned Event Coordinators keep access until 7 days after the scheduled end, while still responsible or assigned. Removal, reassignment or cancellation ends it at once. Owning the Place is separate and stays valid. Suppliers do not get the 7 days |
| D3 | Full admins only. A grant is for one admin and one Place, needs a purpose and a reference, expires after 60 minutes, and is audited when granted and when used. No renewal, transfer or sharing. Losing the admin role ends it |
| D4 | If a required admin address audit can't be saved, the address is refused. Other logging is unchanged |
| D5 | No private address, coordinates or notes in PDF invitations, email bodies or permanent invitation exports. Eligible guests open it signed in |
| D6 | Earlier Places are authorized on their own: access to the current address gives nothing on previous ones. Internal history is kept. Admin grants apply to history too |
| D7 | Private Places only. Venue addresses behave as before |
| D8 | Accepted invitations stay accepted, and guests never accept twice. The address needs a signed-in, linked account. Count affected guests of upcoming events before release and recommend how to tell them |

Also required:
- Access comes from a relationship to the event or Place, never from a role alone.
- Cancellation, revocation and removal override any time window.
- Rescheduling recalculates the windows.
- No leak through nested objects, history, invitation responses, exports or public Place names.
- `Cache-Control: private, no-store` stays required.
- API, Web and Mobile releases are coordinated so current guest journeys keep working.
- The owner approves the final response contract before app#605 or mobile#733 starts. No merge, deployment or release without the owner.

## The questions behind D1 to D8 (decided above)

**Status (2026-12-20): all eight decided by the owner, as recommended.** The contract is silent or conflicts with the code on these.

| # | Question | Why it matters | Recommendation |
|---|---|---|---|
| D1 | Does a **`completed`** booking keep attendee access until 24 hours after the scheduled end? | The contract lists only `confirmed` and `active`. Check-in sets the booking to `completed` (`booking.repository.ts:1050`), so as written a guest loses the address **at the door** | Yes. It also fits the rule that access never depends on completion. `pending`, `cancelled` and `disputed` get nothing |
| D2 | When does the **Event Foxer's** "operational follow-up" end? | No end is defined, so it can't be built or tested | 7 days after the scheduled end, as Event Coordinators already have (`EVENT_ORGANIZER_GRACE_MS`); at once if the event is cancelled |
| D3 | **Who may create an admin grant**, and does a second person approve it? | The contract fixes purpose, 60 minutes and audit, but not who grants. `queue:read` is also held by `admin_secretary`, a role meant to work the queues without seeing who anyone is (`permissions.ts`) | Only the `admin` role, through a new permission that secretaries don't get. An admin grants it to themselves for one Place, with a purpose and reference. No second approver. A new grant is needed after 60 minutes |
| D4 | If the **audit record can't be saved**, is the address refused? | Today `recordAudit` logs the failure and carries on | Yes, refuse. Otherwise "every grant and use is logged" is not true |
| D5 | May the **PDF invitation letter** contain the address? | A saved file can't be revoked or expire | No: public fields and a link to the app, as for emails |
| D6 | Who sees **old addresses in the location-change history**? | Everyone entitled to the current Place also gets the full address of earlier Places, which may be someone else's home | Each viewer sees an old Place's address only if entitled to that Place; otherwise public fields |
| D7 | Does the rule cover **Places only**, not Venues? | Invitations and public events use the same code for both | Places only. Venues are businesses with public listings; their behaviour stays as it is |
| D8 | Guests who **already accepted without an account** lose the address until they sign in and claim the invitation. Tell them? | Follows from decision 4, but affects real guests of upcoming events | Apply to everyone; the page explains why to sign in. No mass email |

## 1. Who sees the address (approved)

- [ ] One server function decides; `place-view.ts`, public events, invitations and ticket reads all use it.
- [ ] Creator: always.
- [ ] Event Foxer (`organizerId`): only while responsible **[D2]**. The role alone gives nothing.
- [ ] Event Coordinator: while assigned; ends when the assignment ends. Check-in Helpers never.
- [ ] Supplier: an `approved` line on that event, until 24 hours after the scheduled end.
- [ ] Attendee: booker, bound invited guest, or joined public-event guest (sections 2 and 3).
- [ ] Admin: only with an active grant (section 5). `queue:read` alone gives public fields.
- [ ] An admin secretary can't create or use a grant **[D3]**.
- [ ] Everyone else, signed out included: public fields only.

## 2. Bookings, payment and invitations (approved)

- [ ] Paid, free and ₱0 bookings are treated alike; payment status is not checked separately.
- [ ] `confirmed`, `active` and `completed` **[D1]** qualify; `pending`, `cancelled` and `disputed` don't.
- [ ] An invited guest needs all of: accepted, bound to the signed-in account, and a qualifying booking.
- [ ] A signed-in account that holds the link but is not the bound guest sees public fields.
- [ ] A matching email alone is not enough until the invitation is bound.
- [ ] An account with another verified email is bound only after the booker approves it (decided 2026-12-20).
- [ ] A declined or removed guest sees public fields, even with an old link.

## 3. Public events and invitation links (approved)

- [ ] Public listings never carry an address or coordinates.
- [ ] Public event detail: address only while joined; leaving removes it.
- [ ] The link token alone never returns the address, even after acceptance. Today it does (`invitation.service.ts`, `toView`).
- [ ] The letter follows the same rule on both routes, for the host too **[D5]**.
- [ ] The answer to an accept or a join follows the rule as well.

## 4. Expiry, cancellation and rescheduling (approved)

- [ ] Attendee and Supplier access ends 24 hours after `Event.endAt`, whatever the event's status.
- [ ] Just inside, exactly at and just after the 24 hours are tested with a fixed clock.
- [ ] Every request decides from current data; no cached decision.
- [ ] Cancelled, refunded, declined, left, rejected or replaced: gone on the next request.
- [ ] A cancelled event removes access for attendees and Suppliers.
- [ ] A reschedule moves the window, both earlier and later. Both reschedule paths are covered (`event-reschedule.service.ts`, `booking-edit-request.service.ts`).
- [ ] After a change of Place, access follows the new Place **[D6]**.

## 5. Admin grants and audit (approved)

- [ ] A grant records who, which Place, the purpose and the reference; an empty purpose is refused.
- [ ] It lasts 60 minutes from creation, checked against the clock on each request, and can't be extended.
- [ ] It covers one Place and one admin **[D3]**.
- [ ] Creating, using and being refused a grant are all audit-logged **[D4]**.
- [ ] Audit records don't contain the address.
- [ ] Package review still works on public fields without a grant.

## 6. Responses and caching (approved)

- [ ] The address is present or absent; clients never decide.
- [ ] Ticket and booking reads include the Place address and spot for entitled viewers. Today they ignore Places (`booking.place.ts`).
- [ ] Field names and empty values are written in the PR for the owner's contract approval.
- [ ] `Cache-Control: private, no-store` on every response that **can** carry an address, including when it doesn't: Place, public event, invitation, ticket, location history, letter and admin reads. Today only the letter has it.
- [ ] Map or directions links are built only for entitled viewers.
- [ ] No address in error messages, server logs or socket events.

## 7. Emails, notifications and Place names (approved)

- [ ] No private Place address in any email; "You're going" links to the app. Today it carries the address (`invitation.service.ts`, `guestEmail`).
- [ ] Emails still waiting to be sent at release don't go out with one. Sent and failed rows already clear their contents; waiting rows do not.
- [ ] Notifications keep to name and city.
- [ ] A Place name containing its own street address is refused with a clear message, on create and edit.

## 8. Tests (approved, unless marked)

- [ ] Every viewer type against every status, through the HTTP routes.
- [ ] Revocation for each entitlement: allowed first, then refused.
- [ ] Paid, free and ₱0 bookings; a forwarded link; the wrong account; a removed guest.
- [ ] Rescheduling, the 24-hour edge, and grant expiry.
- [ ] Cache header checked on every route in section 6.
- [ ] A Supplier, Foxer or Coordinator of **another** event gets public fields.
- [ ] Recommendation: one test that fails if a new query selects `addressLine`, `lat` or `lng` from a Place outside the shared rule.
- [ ] Recommendation: each new test is seen to fail without its rule.

## 9. Web (app#605) and Mobile (mobile#733)

- [ ] Both start only after the owner approves the response fields.
- [ ] Show the address and directions only when returned; nothing otherwise.
- [ ] An accepted invitation without a bound account asks the guest to sign in **[D8]**.
- [ ] Place forms say the name is public and show the API's refusal.
- [ ] No stored copy: Web doesn't cache it; Mobile drops it once the API stops returning it.
- [ ] **Release order:** invitation pages in the Web and Mobile versions already in use must cope with a missing address before the API change is released.

## Recommendations (not in the contract)

- A short message on tickets after the window closes, instead of the address simply vanishing.
- Rate limits on creating admin grants.

## Review limits

Claude builds and reviews api#840 while Codex is suspended, so the review is not independent. For a privacy change, a second person such as Ian should look at the authorization rule and its tests before merge.
