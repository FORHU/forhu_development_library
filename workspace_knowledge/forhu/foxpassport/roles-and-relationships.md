---
title: Roles and how they work together
status: active
created: 2026-11-26
created_by: rmValdez
updated: 2026-12-14
updated_by: [rmValdez]
---

# FoxPassport roles and how they work together

Everything a person can be on FoxPassport, what each can do, and how they meet in one event. Checked against the code on `staging` on 2026-11-26 (API, web and mobile). Where the code and an older document disagree, the code wins and the gap is listed in [section 9](#9-where-older-documents-are-out-of-date). The Coordinator and Investor descriptions incorporate the accepted API ADR 0005 update and ADR 0013. Domain words follow the API's `CONTEXT.md`; this page adds the relationships and flows around them.

## 1. The picture in one paragraph

A **Citizen** books an **event package**. The package is built by an **Event Foxer**, who puts together a **venue** listed by a **Venue Foxer** and gear, services or live acts listed by **Provider Foxers**. Every package has a venue. Each supplier accepts or declines being in the package, then an **admin** approves it and it goes public. When a Citizen books it, FoxPassport takes the payment, the event happens, guests are checked in by the Event Foxer's team (**Event Coordinators** and **Check-in Helpers**), the guest gets a **passport stamp**, and each supplier and the Event Foxer is paid out through Stripe. Reviews feed every Foxer's **Paws** rating; Citizens earn **Tokens**.

## 2. Two kinds of role

Every account has exactly one **system role** and any number of **supply roles**.

| | System role (`SystemRole`) | Supply role (`RoleType`) |
|---|---|---|
| What it governs | Running the platform | Taking part in the marketplace |
| Values | `user` (everyone), `admin_secretary`, `admin` | `providerFoxer`, `venueFoxer`, `eventFoxer`, `investor` |
| How many | One | None, one or several at once (additive) |
| How you get it | Set by an admin | Apply, send documents, an admin approves |

A **Citizen** is simply an account with no supply role (`roleType: []`). Gaining a supply role never removes Citizen abilities: a Venue Foxer still books events as a Citizen.

What a person may do is decided by the API only (`src/types/permissions.ts`): system role grants plus every supply role's grants, plus anything an **Appointment** or a **venue partnership** gives on one specific event or venue. Web and mobile never decide permissions themselves.

## 3. The roles

| Name people see | Code | Who they are | What they can do (permissions) | How they earn |
|---|---|---|---|---|
| **Citizen** | no `RoleType` | Everyone who signs up | Browse, book packages and listings, join waitlists, review, post on the Republic feed, follow, favourite, earn and spend Tokens | — (they pay) |
| **Provider Foxer** | `providerFoxer` | Supplies things and people. Four kinds of work, shown as subsections: **Equipment & Gear**, **Talent & Services** (catering, design, photography, staff), **Live Entertainment** (DJ, band, MC, stage acts), and **Event Coordinator** (applied for separately, see below) | `asset:manage`, `service:manage`, `performer:manage`, `bid:submit-asset`, `bid:submit-service`, `promotions:manage-own`, `payouts:onboard` | Their listing price, when booked directly, through a package line, or through an accepted bid |
| **Venue Foxer** | `venueFoxer` | Owns or runs venues. Called the **Mayor** of each venue they own | `venue:manage`, `promotions:manage-own`, `payouts:onboard` | Their venue price, when a package with their venue is booked, or a direct venue booking |
| **Event Foxer** | `eventFoxer` | Builds and runs events: bundles a venue plus Providers into one bookable package. Called the **Event Owner** of each event they create | `template:manage`, `bid:manage`, `booking:check-in`, `payouts:onboard` | Their **commission**: one percentage they set, charged on each supplier's price |
| **Event Coordinator** | `providerFoxer` with `event_coordinators` specialty | A Provider Foxer vetted through background clearance and admin review, eligible for a Venue or Event **Appointment** | Coordinator permissions come from the active Appointment (section 4) | Paid by the Event Owner or Mayor; not a FoxPassport payout line |
| **Check-in Helper** | no role | Anyone a Mayor or Event Owner adds to scan guests in | `booking:check-in` on that event or venue only | — |
| **Investor** | `investor` and `providerFoxer` | An approved Provider Foxer who also funds inventory hubs, venues or events. The Investor role is incompatible with Venue Foxer and Event Foxer. | Provider permissions plus Investor actions such as `partnership:propose` and registering investments | Their partnership terms |
| **Admin secretary** | `admin_secretary` | Reviews queues and moderates | `admin:access`, `queue:read`, `queue:decide`, `content:moderate` | — |
| **Admin** | `admin` | Runs the platform | Everything in the admin list: users and roles, categories, cancellation policies, all bookings and payments, refunds and disputes, fees, promotions, rewards settings, moderation, investments, check-in | — |

Retired roles: **Gear Foxer**, **Service (Talent) Foxer** and **Performer Foxer** were folded into Provider Foxer on 9 Nov 2026 (API ADR 0008). **Event Manager** as a label for the Event Foxer was tried on 23 Nov and is no longer shown: web and mobile both say **Event Foxer**.

## 4. Titles that come from a relationship, not a role

These are not roles anyone applies for. They describe a person's link to one venue, event or package.

| Title | Who | Rule |
|---|---|---|
| **Mayor** | The Venue Foxer who owns a venue | Exactly one per venue. Only the Mayor sets its price and makes or ends Appointments on it |
| **Event Owner** | The Event Foxer who created an event (`Event.organizerId` in code, a legacy name) | Exactly one per event. Only they agree prices with suppliers, accept bids, and receive the commission |
| **Supplier** | The Mayor of the event's venue and every Provider in it (or bidding to be) | Accepts or declines being in a package; can decline a booking with a reason |
| **Appointed Event Coordinator** | A vetted Event Coordinator the Owner or Mayor appointed | On an **event**: check in, approve bookings, message guests and suppliers, manage bids (not accept), view sales. On a **venue**: check in, calendar, approve partnerships, reply, edit the listing, view bookings. Either side can start it (invite or request); it's active once the other accepts; either can end it |
| **Check-in Helper** | Anyone added for the door | Check-in only. An Event Coordinator is never also a Check-in Helper |
| **Venue partner** | An Event Foxer with an **approved partnership** (affiliation) on a venue | With `template:attach` the venue joins their packages at once at the agreed price; with `calendar:block` they can hold dates |
| **Shared Inbox** members | The Owner or Mayor plus current Coordinators | One conversation space per event or venue with guests (and, for an event, its suppliers); replies show who sent them |

## 5. How everyone is connected

```mermaid
flowchart LR
  subgraph People
    C[Citizen]
    PF[Provider Foxer]
    VF[Venue Foxer]
    EF[Event Foxer]
    EC[Event Coordinator]
    CH[Check-in Helper]
    AD[Admin / Admin secretary]
    PA[Investor with Provider role]
  end
  subgraph Listings
    V[Venue]
    G[Gear / Service / Live act]
  end
  subgraph Events
    P[Package - EventTemplate]
    E[Event + Booking]
  end
  VF -- Mayor of --> V
  PF -- lists --> G
  EF -- Event Owner, builds --> P
  V -- required line --> P
  G -- optional or required lines --> P
  EF -. partnership .-> V
  P -- booked by --> C
  C -- books --> E
  P -- spawns --> E
  EC -. appointed to .-> E
  EC -. appointed to .-> V
  CH -. checks guests in .-> E
  AD -- approves roles, venues, packages --> P
  AD -- approves --> V
  PA -. proposals .-> V
  PA -. proposals .-> E
  C -- books directly --> G
  C -- books directly --> V
```

## 6. The flows, step by step

### 6.1 Becoming a Foxer
1. A Citizen picks a role on onboarding and fills its application (business details, tax ID, valid ID, police clearance, business permit, selfie; Event Foxers add a bio and optional portfolio). Providers choose at least one **specialty** (sub-category) and may have many.
2. It's a **role request**: `pending`, then an admin `approved`, `rejected`, or flags specific documents.
3. Identity documents are a separate **identity verification**; only an approved ID shows the **Verified** tag.
4. Approval adds the applicable role to `roleType`. For Event Coordinator, approval vets the Provider specialty through a Provider application or a separate Coordinator application for an existing Provider. The specialty cannot be self-assigned from the profile. Losing the specialty or Provider role ends active Appointments. To be paid, the Foxer finishes **Stripe Connect** payout setup (`payouts:onboard`).
5. **Specializations** show on profiles and listings: claimed (up to 3 per role, from the application) and earned (automatic after 3 completed bookings in a category with 4.0+ rating).

### 6.2 Listing a venue, gear or a service
- **Venue** status: `draft` (only a name needed) → `pending` (sent for review) → `available` once an admin approves; `rejected`, or `archived` instead of deleted. The Mayor sets the price; staff lists no longer include "Event Coordinator" (they're appointed instead).
- **Gear and services**: Providers create them in the Listing Studio; they can be booked on their own or added to packages. A Provider can only be booked for one thing at a time.
- Every reservation (packages, bids, direct bookings) goes through one availability check, so a listing can't be double-booked.

### 6.3 Venue partnerships (Event Foxer and Mayor)
- An Event Foxer applies to a venue, or the Mayor invites them. The Mayor (or a Coordinator with `venue:approve-affiliations`) approves, rejects or later revokes.
- An approved partnership can carry an **agreed price** and permissions: `template:attach` (the venue joins packages straight away) and `calendar:block`.
- Without a partnership, any live venue can still be added to a package; its Mayor gets a request instead (below).

### 6.4 Building a package (Event Foxer)
1. The Event Foxer creates a **package** (`EventTemplate`, starts as `draft`, shown as "Open"). They add **exactly one venue** and any gear, services and live acts. Each non-venue line can be **required** or **optional**; **the venue is always required** (event venue rule, epic api#477).
2. Every Supplier added gets a **request** (`pending`). They accept, or decline with a reason and note. Approved partners and the Foxer's own listings join as accepted. Requests not answered in **3 days** expire, with a reminder before; the Event Foxer can **swap** a supplier or offer a **new price**. A Supplier can also leave later.
3. **Open packages**: while a package is being built, Venue and Provider users (never Citizens) can see it and **apply** with one of their listings for a spot; the Event Foxer accepts (the listing joins as an accepted line) or declines with a reason.
4. **Submit for review** (`pending`) only when every required Supplier accepted **and** a venue that is taking bookings is in the package. Otherwise the API refuses (`VENUE_REQUIRED`, or it names who is still waiting).
5. An **admin approves** (`published`, public) or rejects. `archived` takes it down.

### 6.5 Booking a package (Citizen)
1. The Citizen picks dates and guest count, and may leave out **optional** lines (never the venue). Price = each supplier's price + **platform fee** (admin-set per category, on suppliers' prices only) + **processing fee** (3% by default) + the Event Foxer's **commission** on each supplier's price.
2. The API creates, in one step, an **Event** (`pending`), a **Booking** (`pending`) and one **supplier transaction** per line (venue, gear, service), each reserved against availability.
3. **Checkout** with Stripe. The Stripe webhook confirms the booking (`confirmed`), or marks failures and refunds.
4. Suppliers can still **decline a booked event** with a reason (a venue can also block the day). The Event Foxer then swaps or reschedules within a replacement deadline; conflicts are flagged.
5. Citizens can propose **edits** (guests, dates) and Event Foxers can propose **reschedules**; the other side approves.
6. A full event offers a **waitlist** and an "Ask the Event Foxer" chat. The [Citizen waitlist](deliverables/rmValdez/2026-12-14-citizen-waitlist/architecture.md) is partially implemented. Citizens can join, check membership or leave per package. Membership does not guarantee space, confirm a booking or charge anyone. The target journey adds availability notices and a time-limited claim before normal booking and payment. An expired claim releases capacity once for the next eligible Citizen.
7. The event runs: `ongoing`, then `completed` (its status follows its bookings). Guests are **checked in** by the Owner, appointed Coordinators or Check-in Helpers. Each attended booking gets a **passport stamp**, which always names its venue.
8. After the event: **payouts** to each Supplier and the Event Foxer's commission through Stripe Connect. Refunds and disputes are handled by admins.

### 6.6 Other ways to book
- **Match request**: on the match page a Citizen picks an Event Foxer and one of their packages; the API creates the event, a pending booking and supplier lines together. The Event Foxer accepts or declines it in their client inbox. Open decision: how a venue is added to a match request that has no package (it can't be accepted now).
- **Direct bookings**: Citizens book a Provider's gear (`AssetBooking`) or service (`ServiceBooking`) on its own, and a venue directly (a `Booking` with a venue and no event). Citizens can request changes to these; the owner approves.
- **Bids**: an event's open supply slots are listed; Providers **bid**. The Event Owner accepts (sets the agreed price); Coordinators can view and reject.

### 6.7 Investor
An existing Provider Foxer can apply to become an Investor. Approval adds `investor` alongside `providerFoxer`. Investors can continue listing and operating as Providers, send partnership proposals, and record investments. Revenue sharing requires the recipient owner's consent. Remove Investor before revoking Provider. Role writes and database constraints enforce the Provider prerequisite and the exclusion of Venue Foxer and Event Foxer.

### 6.8 Admins
- **Queues**: role requests, identity documents, venues, packages and events (approve or reject; approving a package publishes it and notifies).
- **Platform settings**: categories, cancellation policies, platform fees per category, promotions, reward amounts and targets (all set in the database, no deploy), moderation of the Republic feed.
- **Money**: all bookings and payments, refunds, disputes, payouts and chargebacks.
- **Users**: create, edit, assign roles, delete (refused while the user owns a venue that's in a package, booking or stamp, api#482).
- **Admin secretary** sees the queues, decides on them, and moderates; nothing else.

## 7. Rewards and community (who gets what)

| Thing | Who | How it works |
|---|---|---|
| **Tokens** (stored as `coins`) | Citizens | Earned from achievements, milestones, challenges, referrals and daily login; spent on discounts, vouchers and **perks**. Never expire. Some are held until the account's first attended paid booking |
| **Paws** | Foxers | A Foxer's star rating from reviews, drawn as paws. Fewer than a set number of reviews shows "New" |
| **Foxer leaderboard** | Foxers | Ranked by Paws ("#3 Venues in Manila"). The Citizen leaderboard and XP, levels and ranks were removed (2026-11-11) |
| **Milestones** | Citizens | Booked events, attended events, cities, venues, reviews, Big Spender; each tier pays once and upgrades the badge |
| **Passport and stamps** | Citizens | One stamp per attended booking, with its venue |
| **Reviews** | Citizens about Foxers and listings | Sub-ratings and helpful votes; feed the Paws |
| **Promotions and vouchers** | Admin (any), Venue and Provider Foxers (their own listings) | Discount codes |
| **Republic feed, follows, favourites, blocks** | Everyone | Social layer; admins can post for anyone and moderate |

The canonical rewards spec is [requirements/xp-and-coins.md](requirements/xp-and-coins.md).

## 8. Rules worth remembering

1. **Every event has a venue.** Packages can't be submitted, published or booked without one; the venue is never optional; stamps always name their venue; a venue in use can't be deleted ([event-venue-rule.md](requirements/event-venue-rule.md)).
2. **Only the Mayor** sets a venue's price and appoints on it. **Only the Event Owner** agrees supplier prices, accepts bids and earns the commission.
3. **Commission** is one percentage per Event Foxer, charged on supplier prices; an event keeps the rate it was created with. **Platform** and **processing** fees are added on top as their own lines and never paid out.
4. Supply roles **add** to being a Citizen; they never replace it.
5. **Permissions come from the API only.** Web and mobile show or hide things, but the API decides.
6. A role alone never gives power over someone else's event or venue; an **Appointment** or a **partnership** does.
7. A Provider is booked for **one thing at a time**.

## 9. Where older documents are out of date

| Document | Says | Code on `staging` (2026-11-26) |
|---|---|---|
| API `CONTEXT.md` (updated 2026-08-27) | Venue Foxers have no standalone booking path | Direct venue bookings exist (`Booking` with a venue and no event; `BookingEditRequest` targets them). `Pending`: confirm this is still intended |
| API `CONTEXT.md` | Organizer | Vetted Provider specialty under ADR 0005. Any legacy `organizer` value is compatibility data and grants no Coordinator permissions |
| API `CONTEXT.md` | Lists `user`/`admin` only | `admin_secretary` exists |
| API `CONTEXT.md` | Investor is a normal role | Investor also holds Provider Foxer under ADR 0013 and cannot hold Venue Foxer or Event Foxer |
| Deliverable 2026-11-23 (roles naming) | Event Foxer shown as "Event Manager" | Web and mobile show **Event Foxer** |

## 10. Sources

- API: `prisma/schema/*.prisma` (enums `RoleType`, `SystemRole`, statuses), `src/types/permissions.ts` (all grants), `CONTEXT.md`, `src/modules/` (one folder per domain), [ADR 0005](https://github.com/FORHU/fox-passport-republic-api/blob/staging/docs/adr/0005-organizer-role-and-appointments.md), ADR 0008 (retired supply roles), and [ADR 0013](https://github.com/FORHU/fox-passport-republic-api/blob/staging/docs/adr/0013-investor-is-a-provider.md).
- Web: `src/shared/data/roleCatalog.ts`, `src/shared/constants/roles.ts`, `docs/RBAC.md`, `docs/ROLE_FLOWS.md`, `docs/roles-and-spaces.md`.
- Mobile: `lib/shared/roles/role_catalog.dart`.
- Library: [architecture.md](architecture.md), [event-venue-rule.md](requirements/event-venue-rule.md), [xp-and-coins.md](requirements/xp-and-coins.md).
