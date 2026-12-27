---
title: FoxPassport full-platform independent live QA audit
status: in progress
created_by: rmValdez
updated_by: [rmValdez]
updated: 2026-12-21
reviewed_api: 34f465141482d0cbd0aac30c297778423d03a35d
reviewed_web: 33eb0d5dcb54d19821c00a51666b780fb82815d0
reviewed_mobile: 0c9b714418463d75b54c7b4496992abbe4c5ed50
---

# FoxPassport full-platform independent live QA audit

This is the consolidated live QA record as of 2026-12-21. It includes the initial cross-platform review, Private Place/invitation journeys, Mobile and booking smoke checks, package/service pricing evidence, and continued payment, check-in, refund, Admin and investor checks. The record distinguishes complete UI journeys from API/DB checks, smoke coverage, and blockers. It is not a release sign-off.

## Selected live evidence

- [Package two-date configuration showing ₱48,600](evidence/full-platform-live-qa-2026-12-21/qa-package-date-config.png) and [created booking detail showing ₱97,200](evidence/full-platform-live-qa-2026-12-21/qa-package-booking-detail.png); [post-cancellation state](evidence/full-platform-live-qa-2026-12-21/qa-package-cancelled.png).
- [Service booking configuration showing the one-time service as hourly](evidence/full-platform-live-qa-2026-12-21/qa-service-selected-price.png).
- [Gear rental configuration](evidence/full-platform-live-qa-2026-12-21/qa-gear-date-selected.png).
- [Private Place pending-claim privacy state](evidence/full-platform-live-qa-2026-12-21/qa-live-pending-claim-address.png), [accepted invitation](evidence/full-platform-live-qa-2026-12-21/qa-live-invitation-accepted.png), and [removed invitation](evidence/full-platform-live-qa-2026-12-21/qa-live-invitation-removed.png).
- [Mobile venue detail privacy state](evidence/full-platform-live-qa-2026-12-21/mobile-venue-detail2.png).

Screenshots show synthetic QA accounts and local isolated runtime data. The original working checkpoint remains in the QA Web worktree.

---

# FoxPassport live QA checkpoint

Updated: 2026-12-21 (local QA session)

## Revisions and isolation

| Component | Required and reviewed commit | Runtime / isolation | State |
|---|---|---|---|
| API #841 | `34f465141482d0cbd0aac30c297778423d03a35d` | `localhost:6002`; PostgreSQL `localhost:5433/foxpassportrepublic_codex_qa`; Redis reports `up` | Runtime healthy; exact requested revision |
| Web #606 | `33eb0d5dcb54d19821c00a51666b780fb82815d0` | `http://localhost:6021` | HTTP 200; exact requested revision |
| Mobile #737 | `0c9b714418463d75b54c7b4496992abbe4c5ed50` | Pixel emulator `emulator-5554`, Android API 36; API base `10.0.2.2:6002` | Booted and live app installed; exact requested revision |

No Claude API on port 6012 was used. Automated test DB is `foxpassportrepublic_codex_test`; live UI data is in the separate runtime DB above. Synthetic accounts/data only. No implementation source was changed.

## Live journey coverage

| Scenario | Status | Evidence / observed result |
|---|---|---|
| Web registration and sign-in | PASS | Created synthetic Citizen via Web UI, completed verification/profile setup; authenticated session used for subsequent journeys. |
| Create private Place via Web form | BLOCKED | `/user/places` form rendered; save stayed unavailable after address/geolocation attempts because map address resolution returned “We couldn’t find that address on the map.” No code or external geocoding configuration was changed. |
| Private Place owner visibility | PASS | Created synthetic Place through API with supplied coordinates; owner’s authenticated Web `/user/places` displayed its name and street. |
| Unrelated Citizen Place access | PASS | Separate authenticated Citizen GET to Place ID returned 404 without address; response carried `Cache-Control: private, no-store`. |
| Private Place attached to a package event | PASS | Created a separate synthetic Place as Event Foxer, attached it to a newly created package, created a Citizen event request and approved it through the Admin API. A zero-value confirmed Booking fixture was then inserted transactionally into the isolated runtime DB because the zero-price package path itself created no Booking row. Real API guest-add, finalize, invitation, claim, decision, and place-read actions then verified: creator sees full address; requester before booking and unrelated Citizen see public-only; matching-email accepted guest sees full address; different-email claim holder sees no address before approval and full address after booker approval. Responses used `private, no-store`. The fixture insertion is documented and is not evidence that checkout was completed. |
| Unauthenticated private Place/booking reads | PASS | API GETs to `/places/mine`, `/places/event/<zero UUID>`, `/bookings/<zero>/invitation-claims`, and `/places/<zero>` returned 401 and `private, no-store`. |
| Unauthorized address-grant escalation | PASS | Direct authenticated API POST attempts as Citizen, Investor/Provider, and Admin Secretary against a synthetic Place grant endpoint each returned 403; no grant was created. |
| Web role restrictions and role dashboards | PASS (smoke) | Citizen opening `/foxer/create-event` saw the role restriction; Event Foxer booking list, Venue Foxer and Provider Creator Studio routes loaded; provider service/listing drafts loaded. |
| Investor and administration role pages | PASS (smoke) | Investor UI opened `/republic/investments`. Admin and Admin Secretary authenticated through Web UI. Admin loaded `/admin/refunds` read-only page; Secretary was redirected to `/admin`. No refund action was submitted. |
| Seed booking detail | PASS (smoke) | Citizen opened `seed-booking-birthday-01`; booking, invoice, guest list, ₱75,000 total, and venue/door-team information rendered. |
| Matching-email invite acceptance | PASS | Booker added invite through Web; verified matching account saw in-app invitation notification; authenticated acceptance returned 200; refreshed booker booking showed accepted and linked guest. |
| Different-email invite acceptance | PASS | Web invitation page opened under a separate verified account. Browser clicked the intentional passport-cover “Open invitation” control, then “I’m going”; response PATCH returned 200 and confirmation rendered. Booker's claim lookup found pending claim; approval returned 200; refreshed booking showed accepted, linked user, invited email preserved. |
| Different-email claim rejection | PASS | Separate synthetic guest invited via Web; another verified account’s token response created one pending claim; booker decline returned 200; refreshed booking retained accepted invitation but no linked user and preserved invited email. |
| Notification synchronization | PASS | Invitee notification appeared in the authenticated notifications page after Web guest invitation. |
| Mobile sign-in/profile/search | PASS (smoke) | Android app launched at exact SHA; synthetic login and profile wizard completed; Search screen reached. Real taps switched Events/Venues/Foxers and Map/List; venue/event recommendation cards rendered from seeded data. |
| Mobile venue details and address privacy | PASS (smoke) | Opened seeded `Partner Tagaytay Villa` from the live venue list. Detail page showed city/municipality and the explicit “Exact location provided after booking” privacy state; no exact street address was rendered. The booking CTA was not submitted. Screenshot: `mobile-venue-detail2.png` in the Mobile QA worktree. |
| Mobile direct venue booking review | PASS (pre-payment only) | Started the 4-step booking UI, chose a two-day range, viewed capacity, Private/Public access options, cancellation text and ₱84,000 total. Stopped at the review/continue-to-payment boundary. No payment request was submitted; DB query found 0 bookings for the synthetic Citizen on the selected date. |
| Invitation UI obstruction initially suspected | NOT A DEFECT | Browser hit testing initially found the revealed-card button covering the underlying CTA. Clicking the visible passport-cover control completed its intended reveal animation and exposed usable acceptance controls; full live journey then succeeded. |
| Invitation removal, old-link revocation, and letter export | PASS | Reopened the guest list and removed a synthetic guest using the visible Web confirmation. DB showed the attendee as `cancelled`, unlinked; the original link for that exact invitation returned `404 INVITATION_NOT_FOUND`, and its invitation-letter endpoint returned 404 JSON (no PDF bytes). |
| Private Place access removal | PASS | Removed the approved different-email guest from the synthetic private event through the Web booking page. The guest’s subsequent Place read no longer contained the address (`private, no-store`); the old response token and letter endpoint both returned 404. |
| Invitation exports | NOT TESTED | Need inspect any export/download path for restricted address leakage. |
| Authorized Private Place access through booking relationship | PASS (synthetic booking fixture) | Matching-email guest accepted invitation and received exact address; different-email guest received it only after booker approval, then lost it after removal. Booking fixture was inserted into isolated QA DB, so this is authorization verification, not proof of booking checkout. |
| Registration terms checkbox timeout | PASS / INVESTIGATION CLOSED | Live Web registration succeeded after reading/scrolling required terms and privacy content; no overlay or accessibility failure reproduced. |

## API automated evidence carried forward

The prior local targeted private-place HTTP suite was reported as **103/103 passing** at the exact API revision above. The full API suite has not been completed in this QA session and is not claimed as passing. No automated Web/Mobile suite is claimed here.

## Confirmed findings

At the original checkpoint, no application defect was confirmed. Subsequent live package booking and service price-preview testing confirmed Web price-display inconsistencies (recorded below); no wrong payment was observed because no payments were submitted. The earlier suspected invitation-button obstruction was disproved by the intended cover-reveal action. The Web Place form geocoding issue remains an environment blocker in this local setup, not an established application defect.

## Coverage still open

Continue with Private Place access/revocation/export and mobile invitation/ticket flows first, then events/venue/package and standalone gear/service bookings, match/quotation, payment/cancellation/refund, ticket/QR/check-in/stamps, investor/rewards/community, administration, realtime, and concurrency/idempotency. Cross-platform parity and full-suite verification remain pending.

Current combined live QA verdict: **PENDING — PARTIALLY VERIFIED**. This checkpoint records executed scenarios only; it is not a release-readiness sign-off.

## Follow-up live Mobile invitation verification (2026-12-20)

| Scenario | Status | Evidence / observed result |
|---|---|---|
| Mobile invitation deep-link with latest resend | PASS (fresh invite resolution; prior failure was stale QA email parsing) | At exact Mobile SHA `0c9b714418463d75b54c7b4496992abbe4c5ed50`, Android logged `GET http://10.0.2.2:6002/api/v1/invitations/:token`. A controlled helper parsed the newest SMTP transcript block for the exact recipient, computed the application SHA-256 token hash, and compared it with the isolated DB row. Recipient matched, invitation was pending, and the exact hash matched the persisted token; repeating the API GET returned 200. The earlier parser selected an older matching message. No application defect confirmed. |

### Resend link investigation closed — QA harness stale-message selection

A follow-up read-only verification used the application's SHA-256 hash mechanism and exact recipient, compared the newest email token with the persisted `bookingAttendees.invitationTokenHash`, then repeated `GET /invitations/:token`: exact hash matched and API returned 200. The earlier helper had selected a stale same-recipient message. Remove this from application-defect counts; no owner remediation indicated. The same fresh token was opened on the Android emulator, returned 200 in the app, and the guest tapped “I’m going”; the UI showed “You’re going,” while the persisted attendee status changed to `accepted`. Because the app was signed out and the invitation was not linked to a user, it withheld the private address as expected. No screenshot artifact was retained for this accepted invitation; Android API and persisted attendee-state evidence were captured during the live run.

### Zero-price booking investigation

The earlier test created an event request and approved it; it did not execute the package booking endpoint. Therefore the absent Booking row does not establish that the zero-price package workflow failed. Reviewed API `booking.service.ts` shows a booking is created in the package booking path and, when `totalAmount <= 0` and provider approval is not required, `confirmFreeBooking` is called. The approved workflow still needs a fresh live Web run to verify its UI transition and persisted state. Current finding: **not reproduced / not yet verified**, no application defect claimed. Manually seeded booking fixture remains excluded as booking journey evidence.

## Live public package booking and cancellation journey (2026-12-21)

| Stage | Status | Evidence |
|---|---|---|
| Citizen discovers package | UI interaction verified | Signed into Web as synthetic Citizen `user@example.com`; `/packages` rendered 24 packages and prices. Opened “Fiesta Birthday Cebu 2” at `/event/seed-template-bulk-birthday-cebu-4`; detail showed venue, location privacy, cancellation policy, package estimate and Reserve. |
| Configure dates and create booking | API + DB persistence verified; UI price discrepancy confirmed | Actual Reserve flow opened `/booking/config?templateId=seed-template-bulk-birthday-cebu-4`. Selected Jan 10–11, 2027 and one guest, then clicked “Proceed to Payment.” Browser proxy returned `POST /bookings/from-template` 201. DB row `87fa296c-a93a-4bfd-9c7b-cabc53f1535f` was pending, unpaid, for synthetic Citizen `bd863c75-5cc8-49ec-b282-d30aae9405c4`, with total `97200.00`. No payment request was submitted. The configuration UI showed total ₱48,600 after the two dates were selected, while the created booking and its detail/invoice showed ₱97,200. Screenshots: `qa-package-date-config.png`, `qa-package-payment-stage.png`, `qa-package-booking-detail.png`. |
| Booking detail / invoice | UI + API verified | Authenticated GET `/bookings/:id` returned 200. Web detail showed pending payment, Jan 10–12 dates, ₱97,200, guest capacity, invoice breakdown and Pay now. Stripe/payment fields were null; no checkout/payment was attempted. |
| Citizen cancels unpaid booking | Complete for unpaid cancellation only | In Web, opened Cancel Booking, reviewed 100%/₱0 estimate (₱0 paid), and confirmed. `POST` cancellation response was 200; UI showed “Your booking ... has been cancelled.” DB status became `cancelled`, paid=false, total unchanged; notification table recorded `BOOKING_CANCELLED`. Reopening package configuration queried availability 200 with `bookedDates: []`, showing the cancelled dates were released. Screenshot: `qa-package-cancel-confirm.png`, `qa-package-cancelled.png`. Refund processing for a paid booking remains untested. |

### Confirmed package price disclosure finding

**P1 — package configuration total differs from the amount created.** The Citizen selected Jan 10–11 for “Fiesta Birthday Cebu 2”; the final configuration showed ₱48,600. Clicking Proceed created a booking for ₱97,200 (`POST /bookings/from-template` 201; authenticated detail GET 200; DB corroborated). No payment was submitted. The booking UI did disclose ₱97,200 after creation, before payment, but the prior confirmation step understated the amount by 50% and the booking CTA remained in “Creating booking…” during the one-second observation. Web code at `src/features/booking/components/BookingConfigurationClient.tsx:162` derives displayed total from package amount and fee; API persisted the server-computed two-day amount. Screenshots: `qa-package-date-config.png`, `qa-package-payment-stage.png`, `qa-package-booking-detail.png`. Report as a confirmed price transparency defect; investigate frontend date-pricing calculation/refresh against server-computed totals before charging. Implementation untouched.

The rendered Booking detail showed end date Jan 12 even though configuration selected checkout Jan 11 (API `endAt` resolves to Jan 12 00:00 Asia/Manila). This is recorded as a date-label discrepancy for owner review; intended event-duration semantics need confirmation from approved requirements before classifying it as a business-rule defect.

## Full-platform journey matrix (current QA state)

| Journey | Current coverage level | State |
|---|---|---|
| A — Public event | Package discovery, detail, booking creation, API/DB verified; no payment, host completion, ticket, stamp, review or settlement | PARTIAL |
| B — Direct venue booking | Venue discovery/detail and pre-payment configuration smoke only; no submitted direct venue booking | PARTIAL |
| C — Standalone provider service | Live discover/detail/config verified; stopped before submission on 3× pricing unit discrepancy | PARTIAL |
| D — Standalone gear | Live discover/detail/config and availability API verified; date selection surfaced overlapping Citizen venue booking warning; no gear booking/payment submitted | PARTIAL |
| E — Multi-role match and quotation | None | NOT TESTED |
| F — Cancellation/refund | Real unpaid booking cancelled; status, notification and availability restoration verified; paid refund not tested | PARTIAL |
| G — Provider withdrawal and price review | Read-only route smoke only | NOT TESTED |
| H — Investor revenue share | Investor page smoke only; arrangement/payout/withdrawal not tested | NOT TESTED |
| I — Foxer application/admin | Admin and Secretary authentication and role-page restrictions smoke only; no application/documents/decision | PARTIAL |
| J — Republic/passport/rewards | Seed booking passport/door team smoke only; stamp, review, token, challenge and leaderboard actions not tested | NOT TESTED |

Coverage levels are not interchangeable: this checkpoint distinguishes UI smoke, UI interaction, API response, DB persistence, complete end-to-end journey and automated regression. No Journey A–J is yet fully complete.

## Standalone Provider service journey (2026-12-21)

| Stage | Status | Evidence |
|---|---|---|
| Discover and inspect service | UI + API verified | Authenticated Citizen opened `/search?type=service`; live API returned 200 and page showed 274 services. Opened Provider Ana Reyes and “Dessert Buffet” at ₱8,000 one-time. Service browse API returned `id=seed-service-sf-60-b`, `price=8000`, `billingRate=one_time`. |
| Enter standalone service booking | UI + availability and price-preview API verified; stopped before create/payment | Opened `/booking/service/seed-service-sf-60-b`; availability API returned 200. Selected Dec 28, 2026; Web displayed ₱8,000/hr × 3 hours + ₱400 fee = ₱24,400. For the same service and a three-hour interval, the live API price-preview returned 200 with items ₱8,000, fee ₱400, total ₱8,400. No booking-create/payment request was submitted. Screenshot: `qa-service-selected-price.png`. |

### Confirmed service pricing consistency finding

**P1 — standalone service billing unit changes between discovery and booking.** The live service browse response and search card say Dessert Buffet is ₱8,000 `one_time`; after a live date selection, Web displayed ₱8,000/hr × 3 hours + ₱400 fee = ₱24,400. A same-interval live API preview returned ₱8,000 items + ₱400 fee = ₱8,400. This is a ₱16,000 (about 2.9×) quote discrepancy before booking submission. Web listing renders the API unit at `src/features/match/components/FoxerProfile.tsx:568`; booking logic treats only `per_session` / `per_event` as flat-session units and multiplies all other rates by duration at `src/app/booking/_components/ServiceBookingClient.tsx:115-124`, then shows the stored rate label at line 312. API browse and preview returned 200. No payment or booking was created. Do not interpret this as an approved pricing-rule change; owner should verify the service billing contract and make the listing and checkout use the same authoritative unit.

Journey C remains incomplete: no provider acceptance, payment, fulfillment, completion or review was executed. The pricing mismatch is recorded for Claude; unrelated QA continues.

## Standalone gear journey (2026-12-21)

| Stage | Status | Evidence |
|---|---|---|
| Discover listing | UI + API verified | `/search?type=gear` showed 126 gear listings. API `GET /asset/browse` returned 200; first listing was `seed-partner-asset-generator`, “Partner Backup Generator 3kVA,” ₱18,000/day. |
| Open rental configuration | UI + availability API verified | Authenticated Citizen opened `/booking/asset/seed-partner-asset-generator`; asset detail and availability API returned 200. UI showed rental period, delivery/pickup choice, quantity, days, fees and proceed CTA. Selecting Dec 27, 2026 twice set a one-day range and showed a warning that the Citizen already had a venue booking at Grand Palace Hall. UI said this overlap “won’t stop the booking.” No gear booking or payment was submitted. Screenshot: `qa-gear-config.png`, `qa-gear-date-selected.png`. |

Journey D remains incomplete: no provider acceptance, inventory contention between separate users, fulfillment, cancellation/refund or payment was tested. The single-account venue-overlap warning is observed behavior, not classified as a defect without an approved rule that the booking should be blocked.

## Current live QA state

The QA runtime remains isolated (`localhost:6002`, PostgreSQL `foxpassportrepublic_codex_qa` on `localhost:5433`, Redis up, Web `localhost:6021`, Android emulator `emulator-5554`). Exact API/Web/Mobile SHAs above remain the reviewed revisions. The screenshot and scripts are QA artifacts only; no production implementation was modified. Broader live feature coverage remains incomplete; do not interpret this checkpoint as release approval.

## Pricing contract investigation (read-only, 2026-12-21)

Reviewed exact local heads: API `34f465141482d0cbd0aac30c297778423d03a35d`, Web `33eb0d5dcb54d19821c00a51666b780fb82815d0`, Mobile `0c9b714418463d75b54c7b4496992abbe4c5ed50`.

| Product | Current contract/source | Client representation and QA status |
|---|---|---|
| Package/event | API merge `f3c0f1c47d95e86dd5764c35210f4d08907a832b` includes api#426. `bookingDays` prices each started 24-hour period (1–60 days); `bookFromTemplate` passes that period count into `PricingSvc.calculateEventBreakdown` (`booking.service.ts` around 1816–1832). The per-day breakdown includes selected template lines, commission/fees and processing fees; optional excluded assets/services/venues are removed before totals. Guest count does not multiply the daily package price in this contract. | Web `BookingConfigurationClient.tsx:162` computes package amount + fee without multiplying by selected days; observed ₱48,600 for the two selected event days, then API persisted ₱97,200. Mobile source in the reviewed head multiplies package quote and each fee line by `selection.days` (`booking_repository.dart:92–101`, `booking_flow_page.dart:1389–1401, 1557–1582`); that is consistent by source inspection, but the same two-day package was not live-tested on Mobile. |
| Standalone service | API enum persists `hourly`, `daily`, `weekly`, `monthly`, `yearly`, `one_time`. `calculateBillingPeriods` defines the period rules; `one_time` always returns 1 (`utils/pricing.ts:9–42`). `priceServiceBooking` uses `price × periods × quantity` and computes discount/fees server-side (`service-booking.service.ts:143–218`). Service create accepts only the API enum. | Live DB/API confirmed Dessert Buffet price 8,000, `one_time`. A same-date, three-hour live preview returned items 8,000 + fee 400 = ₱8,400. Web UI after selecting a date showed ₱8,000/hr × 3 hours + ₱400 = ₱24,400. Root cause: `ServiceBookingClient.tsx:115–129` only recognizes `per_session`/`per_event`; every API `BillingRate` other than those dead/legacy labels falls through to hourly. Other available `daily` service records are also affected; Web service studio exposes Hour/Day/Week/Month/Year/One Time (`listingBuilderData.ts:62–95`). No booking/payment was created. |
| Standalone gear | API `calculateItemsTotal` uses `price × quantity × periods` with the same `BillingRate` rules (`utils/pricing.ts:39–42`); availability/inventory is checked separately. | Web inventory Studio maps Per Item/Day to `daily`, and Per Item/Event or Flat Rate to `one_time` (`useInventoryBuilder.ts:220–224`), but `AssetBookingClient.tsx:105–113` always calculates price × quantity × calendar days and labels it `/day`. The live daily listing matched for one day; a multi-day one-time listing would diverge from API. This is source-confirmed, not yet reproduced live. Mobile `ItemBookingRepository.price` calls the API asset/service preview in online mode and submits quantity/dates without an amount; source appears aligned, not yet parity-tested live. |
| Direct venue | API calculates periods by venue `billingRate`, applies its capacity/extra-guest rule, discount, platform fee and persists the server total. Web and Mobile each have venue preview calls; Mobile uses API preview for real venues. | Only pre-payment venue configuration was live-tested. Duration, extra guests, discounts and final invoice/payment parity remain unverified. |
| Match quotation | API validates listed service/gear lines, applies quantity only to gear, adds venue pricing on the server, calculates category/platform/processing fees and snapshots the quote. The approved API architecture says Foxer-entered service/gear line prices are for the whole event; a venue line uses venue listing rate and event dates. Accepted snapshot is what the Citizen pays (`match-request.service.ts:421–429` and quote acceptance path; API quotation architecture §3.4). | No live quote journey was executed; Web/Mobile display, accepted amount, invoice and settlement parity remain unverified. |
| Invoice, checkout and payment | The amount-due path uses `PayableRepo` total minus amounts paid; `createPaymentIntent` uses that server result. Booking APIs do not accept a client total for service/asset creation; payment intent ignores client-supplied amounts. | Package booking detail rendered the ₱97,200 dynamic invoice; no persisted invoice/payment row or checkout request was created in this QA run. No live payment amount is claimed. Paid refunds were not tested. |

### Confirmed root cause and shared pattern

The two findings do **not** show the API charging the wrong amount. Package and item pricing are authoritative on the API and are reflected in booking/payment calculations. The common architectural weakness is that Web independently calculates pre-confirmation summaries from partial unit knowledge instead of rendering a quote from the same authoritative pricing calculation. For packages it omits the per-day multiplier; for services it treats all supported units except hourly as hourly; for gear it treats all listings as daily. That creates a materially inaccurate amount before the server re-prices the booking. Server-authoritative payment prevents the observed UI mismatch from itself changing the amount charged, but does not meet the requirement to show the final payable amount before confirmation.

Additional source-level contract risk: Web Service Studio maps its visible `Other` unit to billing rate `other` (`listingBuilderData.ts:88–97`), while the API enum and create validator accept only `hourly`, `daily`, `weekly`, `monthly`, `yearly`, and `one_time`. No `Other` listing was submitted in QA; confirm whether this option should be removed or supported by an owner-defined rate model before treating it as a user-facing defect.

### Pricing rule and documentation status

- Current API behavior and merged API history implement packages as priced for each started day. The 48,600 observed is the one-day estimate including the displayed fee; 97,200 is the two-day API booking total. The selected dates Jan 10–11 produce a booking interval Jan 10 18:00 to Jan 12 00:00 Asia/Manila, counted as two billable periods by the current API rule.
- Mobile’s reviewed package preview multiplies the one-day quote by billable days; no live two-day Mobile quote was captured.
- One-time service/gear pricing is explicitly one billable period in the API; duration still controls the scheduled reservation interval. Whether a one-time service’s selected hours should affect schedule length is a product semantics question, but they must not multiply its one-time price under the current API contract.
- The Library task `tasks/eyyannnn/event-booking-supplier-decline.md` still describes api#426 as draft pending Web per-day display/team agreement (dated 2026-11-27), while the exact reviewed API history contains merge commit `f3c0f1c4`. This is a Library status/documentation drift. I did not update the shared Library because no verified Library write lock was held.

## Remediation proposal (no implementation performed)

1. **Web quote source:** expose/reuse API price-preview endpoints for package date range and all item types. Use the same pure pricing service in preview and create, returning a typed quote with currency, unit, periods, quantity, included/optional lines, discount, platform/processing fees and final total. The booking create transaction must revalidate the same inputs and either return an unchanged quote or an explicit changed-price response before payment.
2. **Client presentation:** remove Web-local package/service/gear subtotal formulas for real listings. Render API quote lines and final total in the configuration, booking confirmation, invoice and checkout. Keep explicitly labelled estimates only for offline/sample items. Map the persisted API billing enum to customer wording in one shared typed mapping.
3. **Mobile consistency:** preserve API preview as the authority for standalone services/gear and test it against package day multiplication. Avoid a second formula drifting from API line breakdown; if local math remains as an estimate, label it and reconcile before confirmation.
4. **Invoice/payment/refund integrity:** keep invoice snapshots tied to the accepted booking quote; verify invoice gross equals booking total, payable balance equals invoice less paid, Stripe amount equals API due, and refund caps use actual captured payment/policy. No payment/refund change is proposed without regression evidence.
5. **Tests:** add API tests for every billing enum, one-time duration invariance, hourly/daily/week/month/year period rounding, quantity, package days 1/2/max 60, optional lines, discounts and all fees; integration assertions that preview == created booking == invoice == payable amount. Add Web tests for two-day package total and every service/gear unit, including legacy records; Mobile tests for two-day package and one-time/daily item preview parity; browser/API regression for the final amount shown before confirmation and changed-price races.

### Owner decisions to record before remediation

1. Confirm/record whether per-day package pricing from merged api#426 is the approved customer rule (the dated Library task note and merged code are out of sync).
2. Confirm that one-time service duration is scheduling-only and not a pricing multiplier, whether Web's visible `Other` billing unit has a supported price meaning, and how multiple non-contiguous service dates are represented (the current Web selector allows individual days, while API price/create receive a start/end range).
3. Confirm expected fallback UX when the API quote is unavailable: block confirmation or show a clearly labelled estimate and require re-quote; no client estimate should be treated as the payment amount.

This record was synchronized into the Development Library on 2026-12-21 under the verified Library lock. No production implementation code was changed.

## Continued live QA — payments, check-in, refunds, administration and investors (2026-12-21)

All live checks below used the exact API/Web revisions in the table at the top and synthetic Codex QA accounts/data. No implementation source was changed.

| Scenario | Status | Live evidence / limit |
|---|---|---|
| Event Foxer check-in scanner | PASS (page smoke) | Signed in as synthetic Event Foxer `multi.host@example.com`, opened `/creator-dashboard/check-in`; UI exposed guest QR scan, upload/snap, and live camera modes. Camera was not started and no attendee was checked in. |
| Check-in authorization denial | PASS (negative API) | As synthetic Citizen `user@example.com`, fetched that account’s personal-code endpoint (HTTP 200) and attempted `PATCH /bookings/check-in/person` for its booking’s event. API returned HTTP 403 `FORBIDDEN`, “Unauthorized — you are not the host of this event.” No successful check-in was recorded. |
| Payment data/runtime boundary | BLOCKED for payment execution | Verified live DB was `foxpassportrepublic_codex_qa`. Its 3 rows include two seeded `paid` records with placeholder provider refs `pi_seed_birthday_01` and `pi_seed_corporate_01`, plus the canceled unpaid package QA row; none is a fresh successful Stripe test payment. I did not create an intent or call the provider. No new checkout/payment result is claimed. |
| Admin refund screen | PASS (read-only screen) | Signed in as synthetic Admin `admin@example.com`, opened `/admin/refunds`; the UI rendered the itemized asset/service refund form and whole-booking dispute section and stated “No open disputes.” No refund action was submitted. Isolated `refunds` table count was 0. |
| Admin confidential-document request | BLOCKED (local configuration) | During authenticated Admin navigation, `GET /api/proxy/role-requests/list` returned HTTP 500 with `No storage bucket configured for confidential documents.` This is a QA environment configuration blocker; no evidence here establishes a production defect. |
| Investor hub | PASS (page smoke) | Signed in as synthetic Investor `investor@example.com`, opened `/republic/investments`; API `/investments/map` returned 200 and UI rendered equipment hubs/map. Financial Capital was labelled “Coming Soon.” No investment was registered. Revenue-sharing, payout and withdrawal journeys remain untested. |
| Rewards and investor earnings | NOT TESTED | No verified user-facing route/action for these flows was established in this pass; guessed URLs returned a generic 404 and are not counted as defects. |

The seeded paid rows have placeholder provider references, so they are unsuitable for a genuine refund test. Payment, paid cancellation/refund, payout settlement, successful check-in, QR scan confirmation, and investor financial journeys remain **PENDING/BLOCKED**, not passed. No live payment, refund, check-in mutation, or investment action was made.


### Additional live pricing verification (2026-12-21)

#### Daily standalone service
At the exact reviewed Web revision, authenticated Citizen UI opened service seed-service-gf-41-a (Backdrop Frame Set). Isolated QA database records the service at PHP 5,000 per day. Booking configuration rendered PHP 5,000 per hour, defaulted to three hours, and showed PHP 15,000 before fees. Authenticated API preview for 2026-12-28 10:00-13:00 UTC returned HTTP 200: PHP 5,000 items plus PHP 250 platform fee = PHP 5,250. Web overstates the quote by PHP 9,750. No booking or payment was submitted. Screenshot: [daily service configuration](evidence/full-platform-live-qa-2026-12-21/qa-daily-unit-current.png).

#### One-time standalone gear
Authenticated Citizen UI opened Acrylic Welcome Sign (seed-asset-gf-46-decorations), recorded in isolated QA DB at PHP 4,000 one-time. Selecting Dec 27-29 yielded a two-day rental. Web labelled it PHP 4,000 per day and showed PHP 8,000 items plus PHP 200 fee = PHP 8,200. Authenticated API preview for 2026-12-27 18:00-2026-12-29 00:00 UTC returned HTTP 200: PHP 4,000 items plus PHP 200 platform fee = PHP 4,200. Web overstates the quote by PHP 4,000. No booking or payment was submitted. Screenshot: [two-day one-time gear configuration](evidence/full-platform-live-qa-2026-12-21/qa-one-time-gear-multiday-current.png).


#### Daily gear control case
Authenticated Citizen UI selected Dec 27-29 and quantity 2 for the PHP 8,500/day 120-Inch Foldable Projection Screen. Web displayed two days times two units = PHP 34,000, with no fee. Authenticated API preview for the same interval and quantity returned HTTP 200 with PHP 34,000 total and no fee. No booking/payment was submitted. Ordinary daily gear quantity and duration arithmetic matched the API; the one-time gear mismatch is billing-unit-specific. Screenshot: [daily gear two-day quantity configuration](evidence/full-platform-live-qa-2026-12-21/qa-daily-gear-multiday-quantity-current.png).


## Independent quote PR QA (2026-12-21)

Reviewed local open PR commits: API #852 59497ff213bd00599962991e37f1b74c2457d148; Web #616 15c1bef5a8bb3c52aaf3c7120a7fcefae4c051d5. Both branches were already available locally. Test execution used temporary git archive source snapshots and existing QA dependencies; Claude implementation worktrees remained unchanged (tracked status clean).

### Automated verification
- Web exact-commit itest run src/app/booking/_components/__tests__/bookingPrices.test.tsx: 10 passed. This includes one-time service, stale quote/retry, changed price, optional package lines, and hourly gear behavior.
- API exact-commit itest run tests/price-quotes.integration.test.ts: 17 passed against dedicated oxpassportrepublic_codex_test on local PostgreSQL. API module initialization used a dummy sk_test_codex_qa_dummy constructor string; no payment action or provider transaction was performed.
- Both PR CI checks are recorded as passed in the current Library pricing deliverable; remote CI was not independently queried in this local QA pass.

### Live Web plus API quote verification
The temporary exact-PR runtime used Web http://localhost:6022, API http://localhost:6003, Redis DB 1, and the separate synthetic Codex QA runtime DB oxpassportrepublic_codex_qa. The services were stopped after testing. Authenticated account was synthetic Citizen user@example.com. No booking create, checkout, payment, or provider action was submitted.

- **QA-001 / T2 package, two dates:** selected Jan 10-11, 2027. UI showed two periods and total PHP 97,200. Authenticated package price-preview returned HTTP 200 with periods 2, package subtotal PHP 92,700, fee PHP 4,500, total PHP 97,200. Pre-confirmation display matches quote. Screenshot: [two-day package quote](evidence/full-platform-live-qa-2026-12-21/qa-pr616-package-two-day-quote.png).
- **QA-002 / T4 one-time service:** Dessert Buffet, PHP 8,000 one-time, three-hour schedule. UI displayed PHP 8,000 per booking, one billed period, PHP 400 fee, total PHP 8,400. Authenticated API preview returned HTTP 200 with the same amount. Screenshot: [one-time service quote](evidence/full-platform-live-qa-2026-12-21/qa-pr616-one-time-service-quote.png).
- **Daily service control:** Backdrop Frame Set displayed PHP 5,000 per day for one scheduled date, plus PHP 250 fee, total PHP 5,250; API preview returned the same. Screenshot: [daily service quote](evidence/full-platform-live-qa-2026-12-21/qa-pr616-daily-service-quote.png).
- **T9 one-time gear, quantity 2:** Acrylic Welcome Sign displayed PHP 4,000 per booking x 2, one billed period, PHP 400 fee, total PHP 8,400 for the multi-date reservation. API preview returned the same. Screenshot: [one-time gear quantity quote](evidence/full-platform-live-qa-2026-12-21/qa-pr616-one-time-gear-quantity-two-quote.png).
- **T9 daily gear, quantity 2:** 120-Inch Foldable Projection Screen, Dec 27-29. UI and API both counted three inclusive daily periods and quoted PHP 51,000 with no fee. Screenshot: [daily gear quantity quote](evidence/full-platform-live-qa-2026-12-21/qa-pr616-daily-gear-quantity-two-quote.png). The isolated runtime had no hourly gear listing; hourly gear has a passing component test only.

### Finding disposition
QA-001 package display, QA-002 service unit, and the one-time gear multiplier are independently verified as corrected on the open API #852 / Web #616 commits for the exercised quote flows. They are not fixed on staging yet because the PRs remain unmerged. Payment, booking persistence, checkout amount, and refund behavior remain untested because Stripe sandbox credentials are unusable. Owner pricing decisions B1-B9 remain pending; this verification approves no business-rule change. The full-platform audit remains in progress and the other journeys/blockers in this report remain open.


## Match request live QA (2026-12-21)

Authenticated synthetic Citizen user@example.com opened Ana Reyes Provider profile and chose Match. The UI correctly stated that Providers cannot receive match requests because requests go to Event Foxers; it directed the Citizen to book her service instead.

The Citizen then opened the actual Event Foxer Hugo Host match flow and chose the custom idea path. For a future Dec 27-29, 2026 range, the UI showed three days and allowed the availability step to advance to the description/review page. On review, Send Match Request was disabled because a Place was not selected. The Add a Place action opened a new Place form; existing saved Places were not offered in that control. With the isolated Web missing its Mapbox token, no geocoding result was available. No Place was saved, no match request was submitted, and no quotation, booking, or payment occurred. Screenshot: [match request review](evidence/full-platform-live-qa-2026-12-21/qa-match-request-review.png).

The Weekend preset displayed a start date of Dec 20, 2026, one day before this QA date (Dec 21), and end date Dec 22. The request did not pass the required Place step, so API acceptance and expected preset behavior remain unverified. Track this as a potential date-selection risk, not a confirmed defect, until the approved date rule is checked.

Match request and quotation journey remains **BLOCKED / NOT COMPLETED** by the Place selection and Mapbox configuration.


### Live listing coverage limits (2026-12-21)
In isolated runtime DB oxpassportrepublic_codex_qa, available listings were: services 76 daily and 230 one-time; assets 110 daily and 16 one-time; venues 139 daily. No available hourly, weekly, monthly, or yearly service/asset listing exists for live UI quote verification. The Web package search displayed 24 packages and no zero-price package; zero-price package behavior remains unverified, not classified as unsupported.

### Republic comment lifecycle (2026-12-21)

- On exact Web #606 commit `33eb0d5dcb54d19821c00a51666b780fb82815d0`, authenticated synthetic Event Foxer `multi.host@example.com` used the live UI to publish a Republic post (HTTP 201), open its detail, and submit a comment (HTTP 201); the comment rendered in the page.
- The same account deleted the parent post through the UI (HTTP 200). A read-only query against the isolated `foxpassportrepublic_codex_qa` DB then found zero matching post and comment rows.
- Screenshot: [Republic post and comment lifecycle](evidence/full-platform-live-qa-2026-12-21/qa-republic-comment-lifecycle.png).
- Verdict: PASS for create/comment/delete lifecycle and cascade cleanup in this synthetic local scenario. Other feed permissions, concurrent comments, notification behavior, and moderation remain untested.

### Citizen Passport read-only navigation (2026-12-21)

- At Web #606 `33eb0d5dcb54d19821c00a51666b780fb82815d0`, synthetic Citizen `user@example.com` signed in via the live UI and opened `/user/passport`. The page rendered the Citizen profile, 0/2 Citizen Perks, Leaderboard, Achievements, Rewards & Wallet, Badges and Match Status; its Match Status panel showed no client requests. Browser response monitoring recorded no HTTP responses >=400 during this successful journey.
- Screenshot: [Citizen Passport](evidence/full-platform-live-qa-2026-12-21/qa-live-citizen-passport.png).
- Verdict: PASS for Passport landing-page navigation and visible section inventory only. Rewards, badges, achievements, leaderboard, and Match Status actions/data remain untested.
- A separate attempt to click the visible Rewards & Wallet item did not produce a result within the browser automation timeout. It is recorded as NOT TESTED; no application defect is inferred from the harness timeout.

### Citizen Rewards & Wallet read-only view (2026-12-21)

- At Web #606 `33eb0d5dcb54d19821c00a51666b780fb82815d0`, authenticated synthetic Citizen `user@example.com` opened Passport and clicked the visible Rewards & Wallet button. The live page rendered 0 spendable tokens, 0 pending escrow, 0 lifetime earned and an empty coin ledger, plus redemption cap and token value guidance. Browser response monitoring recorded no HTTP responses >=400.
- Screenshot: [Rewards & Wallet](evidence/full-platform-live-qa-2026-12-21/qa-live-rewards-page.png).
- Verdict: PASS for read-only rewards wallet display. No token earn/release/reversal or voucher redemption action was performed. Cross-check against persisted wallet/ledger data and a full booking-earned-token flow remain untested.
- The earlier untested entry for this view is superseded by this read-only page result; reward mutations remain untested.

### Citizen Achievements and Badges read-only views (2026-12-21)

- At exact Web #606 `33eb0d5dcb54d19821c00a51666b780fb82815d0`, authenticated synthetic Citizen `user@example.com` used the live Passport buttons to open Achievements and Badges. Achievements rendered review, storyteller, conversation and community milestone/tier progress; Badges rendered the earned and locked collection. Browser response monitoring recorded no HTTP responses >=400.
- Screenshots: [Achievements](evidence/full-platform-live-qa-2026-12-21/qa-live-achievements.png) and [Badges](evidence/full-platform-live-qa-2026-12-21/qa-live-badges.png).
- Verdict: PASS for read-only UI navigation and display. No reviews, social posts, comments, badge awards or other progress mutations were submitted in this check. Backend progression consistency and leaderboard ranking remain unverified.

### Citizen Republic Leaderboard read-only view (2026-12-21)

- At exact Web #606 `33eb0d5dcb54d19821c00a51666b780fb82815d0`, authenticated synthetic Citizen `user@example.com` clicked Leaderboard from Passport. The page rendered Top Foxers filters for city, ranking type, role and specialty; current selection had no matching Foxers. Browser response monitoring recorded no HTTP responses >=400.
- Screenshot: [Republic leaderboard](evidence/full-platform-live-qa-2026-12-21/qa-live-leaderboard.png).
- Verdict: PASS for read-only leaderboard navigation and filter controls. No filter-change, ranking correctness, pagination or role-specific result verification was completed.

### Citizen Match Status read-only view (2026-12-21)

- At exact Web #606 `33eb0d5dcb54d19821c00a51666b780fb82815d0`, authenticated synthetic Citizen `user@example.com` opened Match Status from Passport. UI rendered the collaboration request explanation and the empty state `No client requests yet`. Browser response monitoring recorded no HTTP responses >=400.
- Screenshot: [Match Status](evidence/full-platform-live-qa-2026-12-21/qa-live-match-status.png).
- Verdict: PASS for read-only route and empty-state display. The previously recorded Match request creation remains blocked at the required Place selection in this QA setup; no request/quotation behavior is inferred from the empty state.

### Notification-center follow-up attempt (2026-12-21)

- Using headless Chrome against Web #606 `33eb0d5dcb54d19821c00a51666b780fb82815d0`, synthetic Citizen `user@example.com` authentication returned HTTP 200. Passport loaded, but the subsequent browser action to open the global menu stalled before the notification center could be reached; no notification-center page, API response or screenshot was obtained.
- Verdict: BLOCKED by this browser interaction attempt; no application defect inferred. This does not change the earlier PASS for delivery of an invitation notification. Notification-center navigation, list contents, read/unread changes and dismissal remain untested.

## Machine-transfer checkpoint (2026-12-21)

QA remains **in progress - partially verified**. Earlier live results below remain the evidence of completed work; this transfer check did not rerun authenticated product flows. No implementation, merge, deployment or real financial transaction was performed.

### Completed tests and verified findings

- Private Place/invitation visibility, claim, approval, rejection and revocation checks passed in the isolated QA setup. Invitation notification delivery and a fresh Mobile invitation deep link/acceptance were verified; the stale-link issue was traced to selecting an older QA email message, not an application defect.
- On API #852 and Web #616 local PR snapshots, tested package/service/one-time gear quote comparisons passed (17 API quote integration tests and 10 Web quote tests as previously recorded). These snapshots were not staging verification; no booking/payment was submitted on them.
- Live Web package booking exposed a pre-booking display of PHP 48,600 while the created unpaid booking/detail showed PHP 97,200. No payment was attempted. Live standalone service selection displayed PHP 24,400 while same-interval API preview returned PHP 8,400; no booking was submitted. The gear Dec 27-29 amount changing PHP 34,000 to PHP 51,000 was consistent with the API's three-day charge, not a newly identified defect.
- An unpaid package booking cancellation returned 200, persisted `cancelled`, recorded a cancellation notification and restored availability. Paid refund remains untested.
- Republic post/comment/delete passed (201/201/200) with isolated DB confirmation that both rows were removed. Read-only Citizen Passport, Rewards & Wallet, Achievements, Badges, Leaderboard and Match Status screens passed.
- Current confirmed pricing/privacy findings and full scenario matrix remain in this audit; no new application defect was established during this transfer check.

### Exact revisions used for recorded QA

- API PR #841: `34f465141482d0cbd0aac30c297778423d03a35d`.
- Web PR #606: `33eb0d5dcb54d19821c00a51666b780fb82815d0`.
- Mobile PR #737: `0c9b714418463d75b54c7b4496992abbe4c5ed50`.
- Pricing retest snapshots: API #852 `59497ff213bd00599962991e37f1b74c2457d148`; Web #616 `15c1bef5a8bb3c52aaf3c7120a7fcefae4c051d5`.
- These are exact local PR revisions recorded in the evidence, not claims that they are deployed to staging. Earlier verified staging SHAs are recorded in the Dec 21 report summary.

### Pending independent PR review

Development Library PR #171 was independently re-reviewed remotely in this session. It is already merged to `staging`; its recorded checks passed and no actionable issue was found. No other pending independent review assignment was identified in the current resume index. Do not treat Claude's open code PRs listed in the daily summary as QA-approved or staging-verified.

### Remaining untested flows

Notification-center navigation/list/read/dismiss; invitation exports and restricted-address leakage; complete Mobile ticket and QR scan/check-in; full event/package fulfillment, provider acceptance/withdrawal/price review, standalone gear/service lifecycle, multi-role match/quotation, successful check-in/stamps/reviews, investor share/withdrawal/settlement, Admin document review, community permissions/moderation/realtime and concurrency/idempotency. Checkout, webhooks, paid cancellation/refunds and payout/settlement remain untested. Do not infer these from UI smoke or automated specifications.

### Worktrees and isolated runtime required

The recorded QA worktrees are not present on the transfer machine. On the original development PC, locate and preserve (do not overwrite or clean) these paths and exact heads:

- API `active_workspace/fox-passport-republic-api/active_workspace/_wt-cdx-qa-api-841` at `34f465141482d0cbd0aac30c297778423d03a35d`.
- Web `active_workspace/fox-passport-republic-app/active_workspace/_wt-cdx-qa-web-606` at `33eb0d5dcb54d19821c00a51666b780fb82815d0`.
- Mobile `active_workspace/fox-passport-republic-mobile/active_workspace/_wt-cdx-qa-mobile-737` at `0c9b714418463d75b54c7b4496992abbe4c5ed50`.

Prior isolated runtime record: API on localhost:6002; Web QA instance on localhost:6021; PostgreSQL on localhost:5433 using isolated DB `foxpassportrepublic_codex_qa`; Redis up; Android emulator `emulator-5554`. The API clone's default environment can point at shared Dev data: confirm each QA worktree's local environment targets only the isolated QA DB/Redis before starting. Recreate configuration from safe local templates as needed; do not copy another agent's env files, use production/shared credentials, or put any secret in this checkpoint. The screenshot/scripts evidence folder is `audits/evidence/full-platform-live-qa-2026-12-21/` on the original PC and must be preserved.

Transfer-machine check: recorded QA worktrees absent; API/Web/Mobile clones are on unrelated branches (`fix/draft-no-price`, `fix/clear-location-filter`, `fix/place-delete-removes-unused`); local ports 6002/6021 were not listening; no Android device was listed. Public Dev homepage and `/api/health` returned HTTP 200, but deployed revision was not verified. No authenticated QA was attempted against Dev.

### Next actionable task

On the original development PC, verify the three worktree paths/heads and isolated runtime configuration, then bring up the pinned local API and Web QA services and Android emulator without touching Claude's worktrees or shared Docker data. Resume with stable notification-center navigation, then test invitation export authorization with separate synthetic authorized/unauthorized accounts. Continue Mobile ticket/QR and remaining safe cross-role journeys; update each result here. Keep the task in progress until coverage and blockers are resolved.

## Continued live QA: reviews, event chat, Foxer spaces, notifications (2026-12-27, Claude)

Requested by rmValdez. QA only: no product code was changed.

### Runtime

| Component | Revision | Runtime and isolation |
|---|---|---|
| API | `staging` `5b1331c5` (worktree `_wt-cl-qa-api-staging`) | `localhost:6002`. PostgreSQL `localhost:5433/foxpassportrepublic_codex_qa`; Redis `6378/2`. Object storage is a separate LocalStack S3 container `foxpassport-qa-s3` on `127.0.0.1:59100` with dummy keys, so uploads can never use the default AWS credential chain. |
| Mobile | `staging` `d7149021` (worktree `_wt-cl-merge-791`, debug APK of 2026-12-23) | Pixel 7 API 36 emulator, **4 GB RAM** (at 2.4 GB the app refuses to start), API base `10.0.2.2:6002` |
| Automated tests | API `staging` `5b1331c5` | New isolated DB `foxpassportrepublic_claude_qa1227_test` and Redis `6378/3` (`.env.test.local`, which git ignores) |

Revisions: API, Web and Mobile `staging` had not moved since 2026-12-23.

**Synthetic accounts.** No `SEED_PASSWORD` was set locally. I signed up a new synthetic account, `qa.claude.hashsrc@example.com`, with a random QA password kept only in the session scratchpad. I then copied its password hash onto these seed accounts **in the isolated QA DB only**: `user`, `host`, `mayor`, `servicefoxer`, `gearfoxer`, `admin`, `multi.client` and `partner` (all `@example.com`). No Dev or production data was touched.

**Fixtures.** The seed already holds the needed relationships, so no new rows were inserted:

- paid gear and service bookings whose last day has passed (Citizen `user@example.com`);
- the event chat for `seed-booking-birthday-01` (2026-12-27), whose members are host `owner`, venue Foxer `admin`, and Citizen, Provider-as-guest and two guests as `member`.

### Results

| Area | Result | Evidence |
|---|---|---|
| Item reviews, API (mobile #781 / api#887) | **PASS, 9/9** | Refused with the correct reason: pending gear, pending service, another user's booking, a Provider reviewing a Citizen's booking, both IDs given, rating 6, and a duplicate. Accepted: gear `seed-abooking-may-speakers` (5★) and service `seed-sbooking-may-photography` (4★). |
| Item reviews, Mobile UI | **PASS** | On *Stage Speakers XL* (paid, ended Jun 23) the pass showed **Rate it**. A 4★ review with a comment was posted, the button changed to **Reviewed**, and the row was saved in `reviews` (`assetBookingId=seed-abooking-speakers-xl`). [Rate it](evidence/full-platform-live-qa-2026-12-21/qa-1227-item-pass-rate-it.png), [Reviewed](evidence/full-platform-live-qa-2026-12-21/qa-1227-item-pass-reviewed.png). |
| Event chat tools, API (api#889 / mobile #788) | **PASS, 13 cases** | See the list below. |
| Event chat, Citizen UI | **PASS** | "Voice only" label, pinned host message, system messages for each toggle, **Tap to talk**, and "This chat closes when the event ends." When the host switched admins-only on, the composer was replaced live by "Only the event's Foxers can send right now." [Screenshot](evidence/full-platform-live-qa-2026-12-21/qa-1227-citizen-event-chat-voice-only.png). |
| Event chat, host UI | **PASS** | Typing composer with photo and voice. More menu: Mute, Pin chat, People in this chat, and the Only Foxers can send / Let everyone send toggle. Toggling from the UI changed `conversations.adminsOnly` t → f. People list: the venue Foxer is labelled "Foxer" with no remove option; members have "Take out of chat". [Screenshot](evidence/full-platform-live-qa-2026-12-21/qa-1227-host-chat-people.png). |
| Voice notes (mobile #779) | **BLOCKED (environment)** | The API transcodes every recording with ffmpeg, which isn't installed on this PC, so even a valid upload is refused with `VOICE_UNREADABLE`. The admins-only gate on voice was verified (403 `CHAT_ADMINS_ONLY`). Playback over plain http could not be tested. Needs ffmpeg installed locally (owner approval). |
| Foxer spaces header (mobile #768) | **PASS (Event space)** | Space pill and bell on Dashboard, Events, Calendar, Earnings and More. Greeting by time of day ("Good morning, Host" at 09:21). More has a **Settings** row and no Switch space row. [Screenshot](evidence/full-platform-live-qa-2026-12-21/qa-1227-event-space-dashboard.png). Also **PASS** in the Venue (`mayor@`), Services (`servicefoxer@`, `gearfoxer@`) and Gear (`gearfoxer@`) spaces: the header shows on all 5 tabs of each, and More has Settings. |
| Studio flow (mobile #776 / #778) | **PARTIAL, defect filed** | New event shows a round back button, "Save draft" chip, step bar "1 · Basics … 5 · Review", Photos & video step and a Continue pill. **Defect:** Continue moves on with required fields empty, unlike what #776 describes. Filed [mobile#797](https://github.com/FORHU/fox-passport-republic-mobile/issues/797). [Screenshot](evidence/full-platform-live-qa-2026-12-21/qa-1227-studio-continue-empty-step1.png). Nothing was saved. |
| Notification navigation | **PASS (as designed)** | `BOOKING_REMINDER`, `BOOKING_CANCELLED` and `BOOKING_INVITATION_ACCEPTED` open the Bookings tab: their `/booking/<id>` links map to Tickets by design (`notification_route.dart`). `BOOKING_INVITATION_CLAIM` opens that booking's guest list. |
| Cancel after a booking is over | **DEFECT filed** | The pass offers **Cancel booking** on a delivered, reviewed booking that ended in June. The API's asset and service `cancelWithRefund` check only the status, never the end date. Filed [api#894](https://github.com/FORHU/fox-passport-republic-api/issues/894). I stopped at the confirmation step, so no cancellation or refund was made. [Screenshot](evidence/full-platform-live-qa-2026-12-21/qa-1227-cancel-offered-after-end.png). |
| #796 delivery address | **NOT REPRODUCED (environment)** | With GPS at Legazpi (13.1391, 123.7438), today's emulator geocoder returned no placemark, so the lookup ended empty (`LocateOutcome.failed`) instead of messy. The 2026-12-23 evidence still stands, and #796 stays open. [Screenshot](evidence/full-platform-live-qa-2026-12-21/qa-1227-delivery-locate-empty.png). |
| Payments, saved cards (#777), top-up | **BLOCKED** | No Stripe test keys locally. |

**Event chat API cases:**

- `myRole` returned correctly per viewer: owner, admin and member.
- The admins-only toggle (`{"on": bool}`) is refused for the Citizen and for the Provider-as-member (403) and allowed for the host and the venue admin.
- Citizen text is refused (403 `VOICE_ONLY`). Citizen voice while admins-only is on is refused (403 `CHAT_ADMINS_ONLY`).
- Admin text is allowed while admins-only is on.
- Removing a member is refused for the Citizen (403), allowed for the host on a citizen member, and refused for the host on a Foxer admin (400).
- Pinning is refused for the Citizen and the Provider-as-member (403), allowed for the host, and the pinned message is visible to the Citizen.

### Regression suites (Stripe mocked)

32 files, 256 tests, 0 failures, on API `staging` `5b1331c5` in the new isolated test DB. The files cover:

- **D3:** the account-deletion suites;
- **D5:** supplier-withdrawal, suppliers-not-ready, supplier-decline and payment.awaiting-suppliers;
- **D6:** rejection-reason, dispute rejection, role-reason, decline-reason-text and provider-specialty;
- **Refunds:** refund.claims (timeout, 408 and lost-response outcomes stay pending), cancel-refund-once, event-checkout concurrency, payout currency and item refund, itemized and capped admin refunds, and refund-in-full.

**These suites do not replace Stripe sandbox acceptance.**

### Verdict

PARTIALLY VERIFIED. Two new defects (api#894, mobile#797). Blocked: Stripe-dependent flows and voice transcoding (ffmpeg).

## Live checks of the 12-27 fixes and voice notes (2026-12-27 afternoon, Claude)

Self-verification only. Pixel 7 emulator (Android 36), running a local build of Mobile `staging` `d7149021` with branches #798, #800, #801 and #802 merged in (they merge cleanly) and `VOICE_REQUESTS=true`. Isolated QA API on `staging` `5b1331c5`, with FFmpeg 9.1 (gyan.dev, from winget) and LocalStack S3.

| Check | Result | Evidence |
|---|---|---|
| mobile#798: event studio Continue and the Review dot held at Basics; filled Basics moves on | Pass | `qa-1227-797-gate.png` |
| mobile#801: an ended confirmed gear booking shows Report a problem, no Cancel | Pass | `qa-1227-over-booking-no-cancel.png` |
| D6 and mobile#802: admin reject refuses a 2-character reason and accepts a full one; the notification opens Roles; NOT APPROVED with the reason; Apply stays | Pass | `qa-1227-role-rejected-notification.png`, `qa-1227-roles-not-approved.png`, `qa-1227-roles-rejected-sheet.png` |
| mobile#800 (delivery address) | Not checked: the emulator's geocoder returns nothing and there's no Mapbox token, so unit tests only; needs a real phone | - |
| #779 voice: API stores 3 s; refuses a 130 s clip and random bytes with clear messages | Pass | API responses |
| #779 voice: another person's comment plays (S3 200 then 206; the button turns to Pause) | Pass | `qa-1227-voice-comments.png`, `qa-1227-voice-playing.png` |
| #779 voice: failure toast when storage can't be reached (refused connection) | Pass; the 15 s timeout path wasn't reproduced | - |
| #779 Voice card opens from a comment | Pass; private requests are gated by ID verification (as designed) | `qa-1227-voice-card.png` |
| System dark mode | The app stays light (`ThemeMode.light`, by design) | `qa-1227-dark-system.png` |
| D3: a deleted author's card returns `isDeleted: true` and the profile returns 404 | Pass (API); Web still linked the author, a new defect | - |

New defects, both fixed: api#897 (raw role code in notifications), PR api#898; app#628 (Web links deleted authors), PR app#629.
