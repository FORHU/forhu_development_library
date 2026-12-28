---
title: Pull the 2026-12-28 staging updates (packages, sessions, refunds, seeds)
status: active
updated: 2026-12-28
created_by: rmValdez
updated_by: []
applied_by: [rmValdez, eyyannnn]
---

# Pull the 2026-12-28 staging updates (packages, sessions, refunds, seeds)

Saved as `library_updates/2026-12-28-staging-package-pricing-sessions.md`.

**Project:** FoxPassport. **For:** Ian (eyyannnn) and Paul Justin (Justieean) first, then everyone who works on the API, Web or Mobile.

## What changed

Ten pull requests were merged to `staging` on 2026-12-28. Nothing went to `main` and nothing was deployed.

| What | In plain words | API | Web | Mobile |
|---|---|---|---|---|
| Package pricing (api#858) | An Event Foxer sells a package **per day** or **per event** | [#907](https://github.com/FORHU/fox-passport-republic-api/pull/907) | [#633](https://github.com/FORHU/fox-passport-republic-app/pull/633) | [#807](https://github.com/FORHU/fox-passport-republic-mobile/pull/807) |
| Separate days (app#634, mobile#810) | A customer can book a service on separate days and pays only for those days | Already in | [#635](https://github.com/FORHU/fox-passport-republic-app/pull/635) | [#812](https://github.com/FORHU/fox-passport-republic-mobile/pull/812) |
| Changing sessions (api#910) | A booking with several sessions can be changed one session at a time | [#918](https://github.com/FORHU/fox-passport-republic-api/pull/918) | | |
| Weekly and longer rates (api#916) | Sessions in the same week share one weekly charge | [#919](https://github.com/FORHU/fox-passport-republic-api/pull/919) | | |
| Replacement order (api#914) | Replacement Suppliers are listed by what they cost for the event | [#920](https://github.com/FORHU/fox-passport-republic-api/pull/920) | | |
| Refunds after a replacement (api#922) | Cancelling refunds the right amount after a Supplier was replaced | [#923](https://github.com/FORHU/fox-passport-republic-api/pull/923) | | |
| Realistic seed data (api#892, by Ian) | Seeded venues and events read like real ones; new `pnpm seed:demo` | [#893](https://github.com/FORHU/fox-passport-republic-api/pull/893) | | |

## Words to know

- **Per event package:** the Event Foxer sets one selling price (`eventPrice`). The customer pays it once, however long the event is.
- **Per day package:** the price is charged for every day. This is the default, and all existing packages stay per day.
- **Session:** one separate day (or time) inside a service booking.
- **`PACKAGE_REPRICE_REQUIRED` (409):** the package price can't cover its Suppliers for those dates, so the booking is refused until the Event Foxer changes the price or items.
- **`PRICE_CHANGED` (409):** the total changed since the customer saw it. Nothing was charged; show the new total and ask again.

**The rule behind it (owner, 2026-12-28):** Suppliers are always paid by their own rate for the time reserved. The package owner covers that cost. The customer's agreed price never goes up silently. Take every price from the API; never work it out in Web or Mobile.

## Steps for each developer

1. In each code repository, get the latest `staging` and merge it into your open branches.
2. **API:** run `pnpm install`, then `pnpm db:setup` on your local database. There are two new migrations: `20261227110000_package_billing` and `20261228090000_edit_request_sessions`.
3. **API, if you seed:** use a fresh database or remove the old "Bulk Test Venue" rows, because the new venues get new ids.
4. **Web and Mobile:** run them against an API on the new `staging`. An older API refuses the new package fields.
5. **Please review.** No person has reviewed the money changes yet, only automated tests and an AI review. Comment on the pull request, even though it is merged:
   - **Ian (eyyannnn):** API #907, #918, #919 and #923.
   - **Paul Justin (Justieean):** Mobile #807 and #812. They touch the event studio, package page and booking screens your redesign uses.
6. Add your login to `applied_by` at the top of this file.

## Still open

- [api#921](https://github.com/FORHU/fox-passport-republic-api/issues/921): some partners are missing from very long replacement lists.
- [api#924](https://github.com/FORHU/fox-passport-republic-api/issues/924): an admin can't refund only a replaced Supplier's line.
- **Before `main`:** the money changes need a human review. Published per-day packages with an hourly Supplier must also be counted, because some can't be booked until they are repriced.
- **Not tested:** iOS, real Stripe payouts, and real Stripe refunds after a replacement.

## Done when

Your local `staging` is current in the repositories you use, the API migrations are applied, and your login is in `applied_by`.
