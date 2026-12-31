---
title: Mobile vouchers, event links, Android and changes after payment
status: active
created_by: rmValdez
updated_by: [rmValdez]
updated: 2027-01-01
owner: rmValdez
assigned_agent: codex
priority: 1
dependencies: []
---

# Mobile vouchers, event links, Android and changes after payment

## Status and resume point

- **State:** in progress, paused by the owner on 2027-01-01 about 01:50. The voucher step is on `staging`. No code is written yet for the next steps.
- **Assigned agent:** Codex (owner, 2027-01-01: Codex does all remaining work; Claude handed over)
- **Done so far:**
  - The API's `staging` checks passed after api#1025 (rmValdez, 2027-01-01).
  - Vouchers for venues, gear and services on Mobile, [mobile#850](https://github.com/FORHU/fox-passport-republic-mobile/pull/850), merged through [mobile#851](https://github.com/FORHU/fox-passport-republic-mobile/pull/851) (rmValdez, 2027-01-01). Not tried on an emulator or a phone.
  - The API server image builds again and CI checks it, [api#1027](https://github.com/FORHU/fox-passport-republic-api/pull/1027), merged to `staging` (rmValdez, 2027-01-01). An upgrade of the December 17 version with sample data applied all 44 migrations.
- **Start from `staging`:** API `fd197635`, Web `d5317b11`, Mobile `d8de984d`.
- **Next steps, in order:**
  1. **Event links.** Make a `fix/event-links` branch from `staging` in the API and one in Web; neither exists yet. The list is in "Dead links" below.
  2. **Every other event link,** on Web, Mobile and in emails: does it hold a package's id or a booked event's id?
  3. **Unreachable panels.** Write down what `EventPaymentPanel` and `EventLineItemsPanel` are for before removing or restoring them.
  4. **Android emulator.** Use the virtual device `FoxPassport_QA_4096`. Don't run two at once: this PC may not have the memory. Then scenario 15 in the [pricing checks](../../deliverables/rmValdez/2026-12-31-all-inclusive-pricing/deliverables.md), plus a voucher booking.
  5. **Changes after payment, in a browser with Stripe test cards:** an added Provider, a price increase, a partial refund, and what each Supplier is due.
  6. **Vouchers:** test that one held by an unpaid booking is free again after that booking expires. Reserving, using, cancelling and simultaneous use already have tests.
- **Released to `main` by the owner, 2027-01-01:** [api#1028](https://github.com/FORHU/fox-passport-republic-api/pull/1028), [app#641](https://github.com/FORHU/fox-passport-republic-app/pull/641) and [mobile#828](https://github.com/FORHU/fox-passport-republic-mobile/pull/828). API and Web are live on the dev server; the database updates were applied, without a backup (owner's choice). Pages were opened signed out only: signing in, booking and paying on dev are not tested. Nobody has confirmed that the dev API uses a Stripe test key.
- **Android release:** waits for approval in GitHub. The runs of December 17 (`49970132568`) and December 21 (`50718210619`) are ahead of it with old versions: cancel them, don't approve them. Better after the Mobile venue payment is explained.
- **Working branches:** none open. Library: `docs/rmValdez-foxpassport-workspace`.
- **PR mode:** `auto`
- **Issues:** none
- **Locks:** none held. Claim `api#event-links` and `app#event-links` before starting.
- **Blockers:** none for the steps above. Real-phone tests need a person.
- **Last verified:** 2027-01-01

## Dead links

Web's `/event/<id>` opens packages (`EventTemplate`) only. A booked event has a different id, so the page isn't found. `/events/<id>` doesn't exist.

| Where | Links to | Problem |
|---|---|---|
| API `src/utils/emails/waitlist.ts`, the "a spot is free" email | `/events/<package id>` | No such page. Should be `/event/<package id>` |
| API `src/modules/payment/event-checkout.service.ts`, the cancellation notification | `/event/<booked event id>` | Wrong kind of id |
| Web `src/app/creator-dashboard/_components/OrganizerAttention.tsx` | `/event/<booked event id>` | Wrong kind of id |
| Web `src/features/appointment/components/OrganizingSection.tsx` | `/event/<booked event id>` | Wrong kind of id |

Possible right pages for an organizer: `/creator-dashboard/suppliers/<booked event id>` or `/booking?tab=received`. Still to check: `PostCard.tsx`, `favoriteCard.ts`, `JourneyHero`, `EventCard` and `MatchConfig` on Web, and Mobile's links.

The two panels sit in Web's `EventDetailView.tsx` and show only for a booked event, which that page can't open. So customers never see them.

## Android on the first PC

The SDK is in `C:\Android\Sdk`, with an emulator, Android 36 and one virtual device, `Pixel_7_API_36`, which Codex uses. An earlier note that no emulator was installed was wrong. `flutter doctor` says some Android licences aren't accepted; builds work without them. The owner accepts licences, not an agent.

## Objective

Same voucher features in the app as on Web, no dead event links, and payments tried on Android and after changes to paid bookings.

## Affected repositories

- `fox-passport-republic-api`, `fox-passport-republic-app`, `fox-passport-republic-mobile`

## Deliverables

[Architecture](../../deliverables/rmValdez/2026-12-31-all-inclusive-pricing/architecture.md) and [steps and checks](../../deliverables/rmValdez/2026-12-31-all-inclusive-pricing/deliverables.md) of all-inclusive pricing.

## Acceptance criteria

- A voucher gives the same price on Mobile and Web, and is counted once.
- No email, notification or page links to an event page that isn't there.
- Price, checkout and paid booking match on an Android emulator.
- After a change to a paid booking, the customer pays or gets back only the difference, and Supplier amounts add up.

## Not allowed

`main`, deployment, real money, production data, turning on the single service fee, and changes to reward, sponsorship, Token or fee policies.
