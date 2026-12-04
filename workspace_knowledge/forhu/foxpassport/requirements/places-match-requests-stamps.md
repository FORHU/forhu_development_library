---
title: Places, match requests, Provider Foxer and passport stamps (final product decisions)
status: active
created: 2026-11-26
created_by: rmValdez
updated: 2026-12-04
updated_by: [rmValdez]
---

# Places, match requests, Provider Foxer and passport stamps

Final product decisions given by rmValdez on 2026-11-26, recorded as given. They extend the [event venue rule](event-venue-rule.md): every event has a **Venue or a Place**. The architecture proposal is in [deliverables/rmValdez/2026-11-26-places-and-match-requests](../deliverables/rmValdez/2026-11-26-places-and-match-requests/architecture.md).

**Architecture approved on 2026-11-26** (part H). Implementation follows its phases.

## Core principles

- **Citizen:** takes part in experiences.
- **Provider Foxer:** the one marketplace provider role (Gear Foxer and Talent/Service Foxer consolidated).
- **Event Coordinator:** a responsibility or specialty under Provider Foxer, not a separate top-level account role.
- **Mayor:** owns or represents a commercial Venue.
- **Venue:** commercial event location. **Place:** non-commercial event location.
- **Event:** an organized experience with a required Venue or Place.
- **Supplier/Provider:** supplies services, equipment or other offerings by specialty.
- **Passport stamp:** a system-generated record of an eligible, verified Citizen experience.

1. Every event has a valid Venue or Place.
2. Every eligible attended experience can generate a passport stamp, at a Venue or a Place.
3. Stamps are experience-based, not package-only.
4. Private addresses stay protected.
5. Commercial Venue milestones stay distinct from private Place milestones.
6. Provider Foxer is the one role for gear, services and event coordination.
7. Fulfilling a service doesn't make a Provider the Event Owner.
8. One Citizen + one event = one stamp.
9. Attendance is verified before an attendance-based stamp is issued.

## A. The Place

1. **Stores:** name, full address, city, province or state, country, latitude and longitude, optional location notes, creator, created and updated times. Keep public location information separate from the private address; validate address and coordinates.
2. **Reuse:** saved to the account of the Citizen or Provider Foxer who created it, who can pick it again. Private by default, never publicly searchable; authorized participants get access when appropriate.
3. **Created by:** a Citizen (custom event or match request) or a Provider Foxer (packages, coordinating events). Permission-based, always tied to its creator.
4. **Admin review:** no separate approval; the normal package review applies. Admins can see the full address, coordinates and location details.
5. **Not bookable:** no bookings of its own, no rental price, no Mayor or owner, no commercial transactions. Venue and Place stay separate location types; only a Venue has a Mayor and commercial capabilities.
6. **Price:** ₱0. Location stays separate from pricing and payment.
7. **Address visibility:** public visitors and pending booking participants see name and city; confirmed authorized participants, the Event Coordinator, authorized admins, and assigned Providers/Suppliers (when needed for their service) see the full address. Enforced by the API, not only the apps.
8. **Stamp shows:** Venue or Place name and city; never a street address.
9. **Milestones:** a Place counts toward cities visited, not commercial venues visited.
10. **Editing:** before booking, the creator edits freely. After confirmation, the Event Coordinator or authorized Provider Foxer can request a change; changes are recorded, confirmed guests are notified, material changes need guest acknowledgement or a cancellation/refund option under the booking policy, history is kept, and the original location is never silently overwritten after attendance.

## B. Match requests

11. **Venue whose Mayor isn't a partner:** the Citizen pays only after the Mayor accepts. Citizen picks a Venue → submits → Mayor accepts or declines → if accepted, Citizen pays → payment confirms the booking. Acceptance alone is not a confirmed booking.
12. **Mayor's deadline:** 72 hours. Notify at once, remind before expiry, expire automatically, notify the Citizen, who can send another request.
13. **Own idea at a Place:** the Provider Foxer coordinating the experience sends a **quotation** (services and inclusions, itemized prices, supplier costs, fees, expiry date). Citizen describes the idea → picks or creates a Place → Provider reviews → sends quotation → Citizen accepts → pays → payment confirms. No payment before the Citizen accepts the quotation.
13a. **Who receives a match request (rmValdez, 2026-12-04):** only an **Event Foxer**. A match is a Citizen asking an Event Foxer, for every kind (package, venue, own idea); the Event Foxer sends the own-idea quotation from their own services and gear. This replaces "Provider Foxer" in item 13. Supplier invitations (an Event Foxer adding someone's venue, gear or service to a package) are a separate thing, not match requests.
13b. **Who sends a match request (rmValdez, 2026-12-04):** only a **Citizen**, an account with no Foxer role (`eventFoxer`, `venueFoxer`, `providerFoxer`) that isn't an admin. Investor and Event Coordinator are Provider Foxer specialties (the API requires `providerFoxer` for both), so they can't send either. The API enforces sender and recipient in the service layer and answers 403 to anyone else; the Mayor's venue approval and supplier invitations stay separate workflows.

| Account | Send | Receive |
|---|---|---|
| Citizen | Yes | No |
| Event Foxer | No | Yes |
| Venue Foxer (Mayor) | No | No |
| Provider Foxer, with any specialty (Event Coordinator, Investor, …) | No | No |
| Admin | No | No |
14. **Provider service match:** distinguish service fulfillment, event coordination, and event ownership/coordination assignment. A photographer, DJ or caterer fulfilling a service is not the Event Owner; a Provider assigned as Event Coordinator coordinates the event. Use the existing Provider Foxer role and category catalog; no Gear, Service or Event Coordinator account roles. Each booking records which specialty and responsibility apply.

## C. Rules and documents

15. **Direct Venue bookings:** live, and **stay live** (final decision Q1, superseding "keep disabled"). Preserve bookings, payments and the user experience; any change is reviewed first.
16. **API `CONTEXT.md`:** update in a separate small documentation PR (roles and terms, Venue, Place, consolidation, specialties, Venue/Place rule, stamps, Place privacy and editing, match request lifecycle, Mayor approval and expiry, Own idea quotation, service vs coordination, direct Venue booking status). Don't document unapproved or unbuilt features as existing capabilities.

## D. Waiting items

17. **Location name on event cards:** fix now, independent of the Place work. Include the Venue (later Place) name in event API responses; no private address on public cards; API tests.
18. **eyyannnn's api#426:** comment on the PR asking for a rebase on the latest `staging`.
19. **Play Store keystore:** follow up with Joel; confirm the Play App Signing setup before changing signing or generating replacement keys.

## E. Passport stamps

20. **Both Venues and Places generate stamps.** Eligible: a package at a Venue or at a Place; an Event Foxer's custom event at a Venue or a Place; a Citizen's custom event at their own Place; an experience coordinated by a Provider Foxer. A package is not the only source of a stamp.
- **When:** after verified attendance. Payment confirmation alone never issues an attendance-based stamp.
- **Shows:** Venue or Place name, city, event date, event identity, and location type (Venue or Place), with equal visual weight. Never a street address.
- **Milestones:**

| Milestone | Venue | Place |
|---|---|---|
| Experiences attended | Yes | Yes |
| Passport stamps collected | Yes | Yes |
| Cities visited | Yes | Yes |
| Commercial venues visited | Yes | No |
| Private places visited | No | Yes |
| Event participation history | Yes | Yes |

- **Duplicates:** one Citizen + one event = one stamp, enforced by a database constraint and idempotent issuance. Cancelled, refunded, fraudulent or unattended bookings get no stamp; reversals follow the reward rules.
- **Model:** the stamp references the event and its location (Event, Venue, Place, event location, booking, attendance, stamp), not a package.

## G. Seeded and test data (rmValdez, 2026-11-26)

The shared databases hold seeded/test data, not real user activity.
- Identify seeded records with a reliable seed marker or source.
- Seeded records never count as real bookings, attendance, passport stamps, Tokens, rewards, milestones, leaderboards or analytics.
- Don't delete seeded records blindly; some are needed for demos and testing.
- Verify real data separately before any migration or clean-up.
- Keep seed data isolated from real user-generated data wherever possible.

Found on `foxpassport_dev` (2026-11-26): the `seed-` id prefix marks seeded venues (153/155), packages (88/91), events (110/119), bookings (19/28) and stamps (19/19), but **not users** (0/170: seeded users are only recognisable by email, `@foxers.ph` 139 and `@example.com` 13) and not reward records. No code skips seed data in rewards, milestones, leaderboards or analytics today.

## F. Order of work

**Independent, now:** location name on event cards (issue and fix); comment on api#426; follow up with Joel; `CONTEXT.md` documentation PR.

**After architecture approval:** Place data model; Venue vs Place relationships; address privacy and authorization; stamp associations; milestone calculations; Place editing and location changes; match request lifecycle; Mayor approval and expiry; Own idea quotation; Provider specialties and Event Coordinator responsibility; attendance verification; stamp issuance and duplicate prevention.

**For review before implementation:** architecture proposal, database relationship diagrams, booking flow, match request flow, stamp lifecycle, permission and privacy rules, API / web / Flutter issues, migration and testing plan.

## H. Final decisions (2026-11-26)

Approved answers to the review questions; they supersede anything above that disagrees.

- **Q1** Direct venue bookings stay live and are part of the architecture; changes reviewed before deployment.
- **Q2** A successful, verified check-in is proof of attendance. An admin's financial review doesn't issue a stamp. No stamps for cancelled, refunded or disputed bookings. One stamp per Citizen per event, at a Venue or a Place.
- **Q3** A Citizen requesting services at their own Place stays the Event Owner; each Provider is a supplier; coordination is a separate responsibility for a Provider with the Event Coordinator specialty.
- **Q4** The Foxer receiving the request prepares the quotation: services and inclusions, itemized prices, fees, conditions, expiry. The Citizen accepts before paying.
- **Q5** Citizens submit Own idea requests; they can't create Provider packages.
- **Q6** Event Coordinator is a specialty under Provider Foxer. Existing Event Coordinators become Provider Foxers with that specialty, keeping IDs, credentials, bookings, appointments, assignments and history. No duplicate accounts; don't give the specialty to all Providers. Verify permissions and workflows, and review a migration and rollback plan first.
- **Q7** Recompute city milestones from genuine Venue and Place activity; Places never count toward commercial venue milestones; seeded activity excluded.
- **Q8** Treat records as seeded only after verifying them; exclude verified seeded activity from Tokens, stamps, achievements, milestones, leaderboards and analytics; keep seed data needed for demos and tests; never delete blindly; keep a reliable seed marker.
- **api#509 / #482:** no venue-only stamp constraint; a stamp has exactly one of Venue or Place (database rule). The venue deletion protection (`409 VENUE_IN_USE`) proceeds on its own. Don't close #482 or #477 until the replacement is merged and verified.
- **Order:** phase 0 documentation and existing protection; 1 Place foundation; 2 Venue-or-Place events; 3 stamps; 4 match requests; 5 Provider migration; 6 web and Flutter; 7 validation and release.
- **Rules:** preserve current behaviour unless approved; don't delete or overwrite real data without verification; reversible migrations where practical; small reviewable PRs; tests for every new rule; authorization and privacy in the API; keep historical bookings, payments, attendance and stamps; present significant architecture, migration and behaviour changes for review before merging. Where code conflicts with a decision, document it and propose a safe migration.
