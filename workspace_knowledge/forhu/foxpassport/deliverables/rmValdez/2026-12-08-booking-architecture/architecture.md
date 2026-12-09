---
title: Booking Architecture (Proposed) Feature Architecture
status: active      # active | completed | deprecated
updated: 2026-12-08
created_by: rmValdez
updated_by: []
---

# Booking Architecture (Proposed) Feature Architecture

**Status: proposal, revision 3, not approved, nothing built.** Facts checked against `staging` on 2026-12-08: API `7b540a87`, web `5c01d95b`, mobile `f19eb3d`. No development issues or tasks are created from this until rmValdez approves it ([deliverables.md](deliverables.md)).

Revision 2 followed rmValdez's review (2026-12-08): four booking **methods**; **Request** is a **workflow**; no merging of booking tables. Revision 3 (same day) keeps the current architecture as the verified baseline (three booking domains, §2.0), checks what each status really means before mapping it (§4), documents the money lifecycle separately (§4.3) and the payout categories with their data (§4.4), lists compatibility requirements (§12), and shows current, proposed and transition views (§11).

## 1. Feature Overview & Objectives

One consistent booking experience that supports different business models without breaking what exists. A booking is described along six independent dimensions:

| Dimension | Values (proposed) | Answers |
|---|---|---|
| **Method** | Admission, Reservation, Experience, Package | What is being booked |
| **Workflow** | Instant confirmation, Approval required, Quotation required | How it gets confirmed |
| **Visibility** | Public, Private, Unlisted | Who can find and book it |
| **Payment terms** | Free, Paid in full, Deposit, Pay later | When and how much is paid |
| **Capacity & availability** | Quantity (individuals or a group), limits, dates and slots | How many, and when |
| **Lifecycle** | One shared set of states (§4) | Where the booking is |

A wedding, for example, is a **Package** (maybe including a **Reservation** of a Venue), with a **Quotation required** workflow, **Private** visibility and **Deposit** or **Pay later** terms. It is not a separate "request" category.

**Fixed rules kept:** every experience has exactly one location, a **Venue** (commercial, with a Mayor) or a **Place** (non-commercial, no Mayor, never booked directly). Neither the method nor the workflow decides which.

## 2. What exists today (verified)

### 2.0 Three booking domains (the baseline to preserve)

| Domain | What's in it | Shared foundation |
|---|---|---|
| **A. Event booking** | Package booking, direct venue booking, paid match requests | All become an `Event` + `Booking`: invoice ledger, guest list and tickets, QR check-in, Passport stamp, XP and reviews, event-line approvals by providers |
| **B. Item booking** | `ServiceBooking`, `AssetBooking` | Separate: own status fields, own payments, "confirm arrival", no guest list or stamps, own payout path |
| **C. Legacy match** | Old `/matches` records | Compatibility only: none created, old ones still listed and answered (§7) |


### 2.1 Booking records and entry points

Four booking records, and one request record that precedes a booking:

| Flow today | Records | Entry points | Method · workflow (proposed) |
|---|---|---|---|
| Package booking | `Booking` on an `Event` built from an `EventTemplate` | `POST /bookings/from-template`, `/bookings/draft` (web event page, mobile) | Package · Instant (provider and venue lines may still need confirmation) |
| Direct venue booking | `Booking` + an `Event` created on the fly (`BookingSvc.createBooking`, `venueId && !eventId`) | Web `/booking/venue` → `POST /bookings/draft` with a venue; API also accepts `POST /bookings/create`; mobile venue booking (`/bookings/venue-price-preview`) | Reservation · Instant, or Approval required when made public (venue owner agrees first) |
| Service booking | `ServiceBooking` (`ItemBookingStatus`, own `Payment`s) | `POST /service/bookings` (web, mobile) | Reservation · Instant (provider confirms arrival) |
| Gear booking | `AssetBooking` (`ItemBookingStatus`, own `Payment`s) | `POST /asset/bookings` (web) | Reservation · Instant |
| Match request | `MatchRequest` (`package` / `venue` / `own_idea`); Event + Booking only once paid | `/match-requests` (web, mobile) | Package or Reservation · Approval required (Mayor, 72 h) and/or Quotation required |
| Legacy match | `POST /matches` made an Event and charged at once | Old ones still read and answered (§7) | Being replaced by match requests |
| Public event join | `BookingAttendee` on someone's `Booking`, own `ticketCode`, free | `POST /v1/bookings/public/:id/join`; mobile browses `/events/browse`; **off** unless `PUBLIC_EVENTS=true` / `publicEventsEnabled`; no web browse or join yet | Admission (free) · Instant, on a booking made Public |
| Custom experience | An email to support (app#503, in review) | Web event page | Quotation required, outside the app |

Supporting pieces: tickets are `Booking.ticketCode` and `BookingAttendee.ticketCode` (QR check-in, `booking:check-in`); guest lists and invitations (api#569); `Waitlist` per package; `BookingEditRequest` (dates and guests, for all three booking tables).

### 2.2 Status sets in use

| Record | Status field | Values |
|---|---|---|
| `Booking` | `BookingStatus` | pending, confirmed, active, cancelled, completed, disputed |
| `ServiceBooking`, `AssetBooking` | `ItemBookingStatus` + `PaymentStatus` | pending, confirmed, active, completed, cancelled, disputed · pending, processing, paid, failed, cancelled, refunded, partially_refunded |
| `Event` | `EventStatus` + `RequestStatus` | draft, pending, ongoing, completed, cancelled · pending, approved, rejected, revision_requested, withdrawn |
| Event lines (venue, service, gear) | `TransactionStatus` | pending, pending_provider_confirmation, approved, rejected, cancelled |
| `MatchRequest` | `MatchRequestState` | awaiting_mayor, awaiting_foxer, awaiting_quote, quoted, accepted, paid, declined, expired, cancelled |

## 3. The dimensions, today vs. proposed

### 3.1 Methods

| Method | Today | Proposed |
|---|---|---|
| Admission | Free join of open spots on a Citizen's own booked event (behind the switch). No ticket prices or ticket inventory. | Organizer-run admission, free or paid (§5) |
| Reservation | Direct venue, service and gear bookings | Same flows, under one name and the shared lifecycle |
| Experience | None | Scheduled sessions with per-session capacity (§6) |
| Package | Event Foxer packages, booked whole | Same |

### 3.2 Workflows

| Workflow | Today | Proposed |
|---|---|---|
| Instant confirmation | Paid item bookings; package bookings once lines are approved | One setting per bookable thing |
| Approval required | Mayor's 72 h answer (match requests); venue owner agreement for public events; provider confirmation of lines | Same, under one name; who approves stays per domain |
| Quotation required | Match request quotations (api#526); custom experience by email | Same; email stays the outside-the-app route |

### 3.3 Visibility

| | Today | Proposed |
|---|---|---|
| Private | Default for every booking: guests by invitation | Same |
| Public | A booked event marked public (`BookingPublicListing`, venue owner agrees), behind the switch. Separately, `EventTemplate.isPublic` means "listed in the catalog". | One meaning: anyone eligible can find and book. Keep "listed in the catalog" as its own flag. |
| Unlisted | Only for services (`canSeeUnlistedService`) | Reachable by link, not listed (§8.1) |

### 3.4 Payment terms

| | Today | Proposed |
|---|---|---|
| Free | ₱0 bookings; public joins | Same |
| Paid in full | Stripe (PaymentIntent or event checkout on one ledger, api#562/563) | Same |
| Pay later | Match requests (agreed first, paid last); public listings (`payBy`) | One rule: a pay-by time, then expiry |
| Deposit | Not built: `paymentType: "deposit"` is accepted and ignored; Venue `depositRequirements` is free text | §8.2 |

### 3.5 Capacity & availability

Today: `guestCount` and the attendee list on `Booking`; `maxAttendees` on packages; `openSpots` on public listings; `quantity` on gear; venue and Foxer calendars and unavailability. Proposed: keep quantity as a number on the booking (a group is a quantity, not a type); add per-session capacity for Experience (§6) and ticket inventory for Admission (§5).

## 4. Shared lifecycle, without merging tables

**Approach:** a shared **lifecycle contract** (common states and transitions) that each domain maps onto, as a behavioural contract, not a common database model. Tables, statuses, payments and responsibilities stay where they are.

### 4.1 What the statuses really mean (verified in code)

Same names don't mean the same thing:

| State | Event booking (`Booking`) | Item booking (`ServiceBooking` / `AssetBooking`) |
|---|---|---|
| `confirmed` | Paid (`BookingRepo` confirm on payment), or a priority guest | Paid (`confirmPayment`) |
| `active` | "Arrival confirmed" (`BookingRepo.confirmArrival`, only from `confirmed`) | "Arrival confirmed" (`confirmArrival`, only from `confirmed`): same meaning |
| `completed` | **Checked in**: the QR scan sets `checkedIn` and `completed` together (`BookingRepo.checkIn`); also the Event Owner or appointed staff marking it, or an admin review "attended" (`settleForReview`). The booker can't. It means *attended*, not "the event has ended". Triggers the Event's status sync, payouts and the stamp. | **Service delivered**: set by the listing's owner (the provider) or by an admin resolving a dispute; the booker can't. Triggers payouts. No check-in, no stamp. |
| `cancelled` | Several paths (host decline, no-show review, cancellation, expiry) | Booker or provider cancels; admin dispute resolution "cancelled" refunds in full |
| `disputed` | **Never set anywhere** (only read in guards) | **A real flow**: the booker disputes (`dispute`, with reason and time); an admin resolves to `completed` (pays out) or `cancelled` (full refund) |

Consequences for the contract:

- "Completed" needs two shared meanings: **Attended** (event bookings) and **Fulfilled** (item bookings). Merging them would break stamps, XP and the Event status sync, which key on attendance.
- "Disputed" is not an ordinary booking state: on item bookings it is the start of a money decision (§4.3); on event bookings it is unused. Card disputes (`charge.dispute.*`, `PaymentDispute`) are a separate, money-side record.
- In code, event booking status changes are typed with the item booking enum (`afterStatusChange(booking, ItemBookingStatus.completed)`) because the values overlap; the contract must not rely on that.

### 4.2 Proposed shared states (illustrative until approved)

| Shared state | Event booking | Item booking | Match request |
|---|---|---|---|
| Requested | (n/a) | (n/a) | awaiting_mayor, awaiting_foxer |
| Quoting | (n/a) | (n/a) | awaiting_quote, quoted |
| Awaiting payment | pending (unpaid) | pending + payment pending | accepted |
| Confirmed | confirmed | confirmed | paid (→ its Booking) |
| Arrived | active | active | (its Booking) |
| Attended | completed (checked in) | (n/a) | (its Booking) |
| Fulfilled | (n/a) | completed | (n/a) |
| Cancelled | cancelled | cancelled | declined, expired, cancelled |

Disputes and refunds are **not** lifecycle states here; they live in the money lifecycle (§4.3).

### 4.3 Money lifecycle (separate from the booking lifecycle)

| Step | Event booking | Item booking |
|---|---|---|
| Charge | `Invoice` + `Payment`, one outstanding balance (api#562); PaymentIntent or event checkout | Own `Payment` rows per booking |
| Confirm | Payment confirms the booking (`settleBooking`, api#587/602) | Payment confirms the booking |
| Refund | `Refund` per booking, invoice item or event line; cancellation policy | `Refund` per booking; full refund on dispute resolved "cancelled" |
| Dispute | Card disputes (`PaymentDispute`, webhook); no booking dispute | Booking dispute → admin resolution; plus card disputes |
| Payout | At `completed` (attended): `createPayoutsForEventBooking`, one payout per event line plus the Event Foxer's markup | At `completed` (fulfilled) or admin resolution: `createPayoutsForAssetBooking` / `createPayoutsForServiceBooking` |
| Hold | Payout holds (api#609, in review) apply to every payout | Same |
| Reverse | `reversePayoutForSource` claws back on a refunded event line (admin refunds, event checkout cancellation) | Not used: item refunds (`refundInFull`) refund through Stripe only. They normally come before a payout exists (item payouts are created at completion); a refund after completion is not covered by that path (gap, not verified further) |

### 4.4 Payout categories: inventory and risk

| `PayoutSourceType` | Written by | `sourceId` points at |
|---|---|---|
| `event_asset_transaction` | `createPayoutsForEventBooking` **and** `createPayoutsForAssetBooking` | An `EventAssetTransaction` (event domain) **or** an `AssetBooking` (item domain) |
| `event_service_transaction` | `createPayoutsForEventBooking` **and** `createPayoutsForServiceBooking` | An `EventServiceTransaction` **or** a `ServiceBooking` |
| `event_venue_transaction` | `createPayoutsForEventBooking` | An `EventVenueTransaction` |
| `event_host_markup` | `createPayoutsForEventBooking` | A `Booking` |
| `investor_revenue_share` | investor split | (revenue-share source) |
| `sponsorship` | sponsorships | (sponsorship source) |

- **Coupling:** the category alone doesn't say which table `sourceId` is in. Anything that resolves a payout's source by category (reports, reversals, settlement checks) must try both tables, or misreads item-booking payouts. The uniqueness rule (`sourceType`, `sourceId`, `providerId`) holds only because ids are UUIDs.
- **Historical data (checked 2026-12-08):** dev (`foxpassport_dev`) has **no payouts at all** (read-only query, 0 rows). Production was not checked: its counts per category and domain are required before any change.
- **Rule:** existing payout rows are never rewritten. If new categories are added (for example item-booking ones, or tickets), old rows keep theirs and readers map both, a backward-compatible mapping, not a data migration.

## 5. Paid Admission: implications

Not built. What it needs, mapped to what exists:

| Concern | Exists today | Needed |
|---|---|---|
| Ticket pricing | No ticket price anywhere | Ticket types per event (name, price, currency, sale window) |
| Inventory | `maxAttendees`, `openSpots` | Count per ticket type; reservation during checkout with expiry so two buyers can't take the last ticket (pattern exists: the per-booking lock and open-attempt check of api#562) |
| Attendee records | `BookingAttendee` with its own `ticketCode` | One attendee per ticket; name required? (decision) |
| Payment | One balance per `Booking` | Buyer's booking holds N tickets; same ledger |
| Refunds | `Refund` per booking or line | Per ticket, against the cancellation policy |
| Check-in | QR check-in per booking and per attendee (`booking:check-in`) | Same, per ticket |
| Payouts | Per line of an Event | A new payout source for ticket revenue to the Event Owner; platform fee rule for tickets |
| Passport stamps | One per Citizen per Event (`@@unique([passportId, eventId])`), keyed on a `Booking` | Each checked-in attendee with an account earns one; needs a rule for stamps keyed on an attendee, not only the booker |
| Permissions | `booking:check-in` for Event Foxers and admins | Who may create ticketed events and set prices (decision) |

Launch priority is a separate decision.

## 6. Experience vs. Package

| | Package (today) | Experience (proposed) |
|---|---|---|
| Unit | One Event per booking, built from a package | A session: a scheduled occurrence (date, time, duration) |
| Who books | One Citizen for their own guests | Many individual participants into the same session |
| Capacity | The booking's `guestCount` | Per session, shared by everyone booking it |
| Availability | Dates checked against Venue and Foxer calendars | Published sessions (one-off or recurring); a session sells out |
| Location | Venue or Place | Venue or Place (Place only if the session isn't open to strangers: decision, for address privacy) |
| Attendance | Guest list, check-in, stamp | Participant list per session, check-in, stamp |

Close to Admission in mechanics (many participants, per-unit price), different in nature (a session of an activity, not entry to an event). Not to be implemented yet.

## 7. Legacy `/matches`: dependency inventory

The old flow is no longer created anywhere; what remains reads and answers existing ones.

| Repo | Where | Uses | Notes |
|---|---|---|---|
| API | `src/modules/match/` (routes: `POST /`, `GET /my`, `GET /client-inbox`, `PATCH /:id/accept`, `PATCH /:id/decline`), mounted at `/v1/matches` in `src/routes/index.ts` | All five | Only `routes/index.ts` imports it |
| API | `tests/match-pricing.http.spec.ts` | `/v1/matches` | Test coverage to keep or move |
| Web | `src/shared/api/matches.ts` (`createMatch`, `getMyMatches`, `acceptMatch`, `declineMatch`), re-exported by `src/features/match/api/matches.ts` | accept and decline used by `usePassport.ts` | `createMatch` and `getMyMatches` have no callers |
| Web | `src/features/gamification/api/passport.ts` (`getClientMatchRequests` → `GET /matches/client-inbox`) | Passport "Matches" tab, "Client Inbox" for Event Foxers (`PassportMatchesTab.tsx`) | Live screen |
| Mobile | `ApiEndpoints.matchesMine` in `lib/shared/matches/match_request_item.dart` (`myMatchRequestsProvider`, `GET /matches/my`) | Passport page and Tickets page | Live screens |
| Mobile | `ApiEndpoints.matches` | Mock interceptor only | No live `POST` |
| Not legacy | `/event-templates/matches/*` (package team building) and `/match-requests` | — | Must not be removed with it |

**Migration requirements:** (1) decide what happens to existing legacy matches still open (answer, expire or migrate into match requests); (2) web Passport tab and Client Inbox read and answer `/match-requests` instead; (3) mobile Passport and Tickets read `/match-requests/mine`; (4) then remove the web and mobile callers, then the API module and its test, behind a check that no open legacy matches remain.

**Regression risks:** Event Foxers losing their Client Inbox; Citizens' Passport and Tickets lists going empty or doubling during the switch; open legacy matches that were paid but never answered; links in notifications pointing at old screens.

## 8. Proposed capabilities: rules, limits, dependencies

### 8.1 Unlisted

- **Rules:** not in search, catalog, maps, sitemap or recommendations; anyone with the link may view and book, subject to the usual eligibility; the owner can switch between Public, Private and Unlisted.
- **Limits:** a link can be shared on; Unlisted is not access control. Private stays the only way to restrict who books.
- **Dependencies:** every listing query (catalog, search, map, sitemap, recommendations, feed); SEO (noindex); the existing service rule (`canSeeUnlistedService`) as the model.

### 8.2 Deposit

- **Rules:** a deposit amount or percentage set by whoever prices the booking; the balance due by a set time before the event; what happens if the balance isn't paid (cancel, keep the deposit per policy).
- **Limits:** cancellation policies and refunds must say what happens to a deposit; payouts can't release money for unpaid balances.
- **Dependencies:** the one-outstanding-balance ledger (api#562) already supports a partly paid booking paying "only the rest"; reminders; cancellation policy rules; payouts (when the provider is paid: on deposit or on full payment).

## 9. Impact on existing areas

| Area | Impact of the proposal |
|---|---|
| Payments | No change to the ledgers; the contract reads them. Deposit and paid tickets add rules on the same ledger. |
| Payouts | Unchanged for existing flows; tickets need a payout source; deposits need a release rule. |
| Settlement | The single settlement rule (api#587/602) stays; new methods must settle through it. |
| Passport stamps | Keyed on `Booking` and one per Citizen per Event; Admission and Experience need stamps for attendees and participants (§5, §6). Item bookings earn none today. |
| Attendance | Check-in exists for `Booking` and attendees; item bookings use "confirm arrival". The contract's "Completed" must not conflate the two. |
| Permissions | `booking:check-in`, `bookings:read:all`, `template:manage` today; new permissions for creating ticketed events and sessions (decision). Unlisted and Private enforced on the server. |

## 10. Other findings

- `VenuePackage` is in the schema but unused by any code (a candidate for Reservation of a Venue's own packages, or removal).
- API `CONTEXT.md` still says Place is "decided, not built" and "Every Event has a Venue"; both are out of date.

## 11. Diagrams

Solid boxes exist today; dashed boxes (`:::proposed`) are proposed only.

### 11.1 Current architecture (verified, `staging`)

```mermaid
flowchart LR
  classDef legacy fill:#444,stroke:#999,color:#fff
  subgraph A[Event booking domain]
    PK[Package /bookings/from-template, /draft] --> EV[Event]
    DV[Direct venue /bookings/draft + venue] --> EV
    MR[Match request /match-requests] -- paid --> EV
    EV --> BK[Booking]
    BK --> GL[Guest list + tickets]
    BK --> CI[QR check-in] --> ST[Stamp, XP, review]
    EV --> LN[Event lines: venue, service, gear]
    BK -.optional.-> PL[Public listing, switch off] --> JN[Free joins]
  end
  subgraph B[Item booking domain]
    SV[/service/bookings/] --> SB[ServiceBooking]
    GR[/asset/bookings/] --> AB[AssetBooking]
    SB & AB --> AR[Confirm arrival]
    SB & AB --> DS[Dispute → admin]
  end
  subgraph C[Legacy match domain]
    LM[/matches: read and answer old ones/]:::legacy
  end
```

### 11.2 Proposed architecture (lifecycle contract over the existing domains)

```mermaid
flowchart TB
  classDef proposed stroke-dasharray: 5 5
  M[Method: Admission / Reservation / Experience / Package]:::proposed
  W[Workflow: Instant / Approval / Quotation]:::proposed
  S[Settings: visibility, payment terms, capacity]:::proposed
  M & W & S --> C[Shared lifecycle contract: Requested → Quoting → Awaiting payment → Confirmed → Arrived → Attended or Fulfilled / Cancelled]:::proposed
  C -- maps onto --> D1[Event booking domain: Booking]
  C -- maps onto --> D2[Item booking domain: ServiceBooking, AssetBooking]
  C -- maps onto --> D3[MatchRequest]
  F[Money lifecycle: charge, confirm, refund, dispute, payout, hold, reverse] --- D1 & D2
```

### 11.3 Transition architecture (how today moves toward the proposal)

```mermaid
flowchart LR
  classDef proposed stroke-dasharray: 5 5
  T0[Today: three domains, four status sets] --> T1[1. Contract defined: mapping only, no schema change]:::proposed
  T1 --> T2[2. Screens and reports read the contract]:::proposed
  T2 --> T3[3. Legacy /matches migrated: web Passport tab, mobile Passport and Tickets → /match-requests, then API module removed]:::proposed
  T3 --> T4[4. Payout source mapping made explicit, history untouched]:::proposed
  T4 --> T5[5. New methods and settings one at a time: Admission, Experience, Unlisted, Deposit]:::proposed
```

### 11.4 Money flow (today)

```mermaid
flowchart LR
  subgraph Event booking
    I[Invoice + Payment, one balance] --> BC[Booking confirmed]
    BC --> AT[Attended: checked in] --> PO1[Payouts per event line + Event Foxer markup]
    I -.refund.-> RF1[Refund per booking, item or line]
  end
  subgraph Item booking
    P2[Own Payment rows] --> IC[Item confirmed] --> FU[Fulfilled or dispute resolved] --> PO2[Payout per item booking]
    FU -.resolved cancelled.-> RF2[Full refund]
  end
  PO1 & PO2 --> H{Payout hold? api#609}
  H -- no --> TR[Stripe transfer]
  RF1 -.-> RV[Reverse payout for refunded event line]
```

## 12. Compatibility requirements

Whatever is approved must keep these working exactly as today:

1. Passport stamps: one per Citizen per Event, issued at check-in on an event booking.
2. QR check-in for bookings and guests, and "confirm arrival" for item bookings.
3. Guest lists, invitations and per-guest tickets.
4. The payment ledger: one outstanding balance per event booking (api#562), item bookings' own payments.
5. Settlement (api#587/602), refunds, reversals and payout holds (api#609).
6. Existing payout rows and their categories, unchanged (§4.4).
7. Old legacy matches readable and answerable until migrated (§7).
