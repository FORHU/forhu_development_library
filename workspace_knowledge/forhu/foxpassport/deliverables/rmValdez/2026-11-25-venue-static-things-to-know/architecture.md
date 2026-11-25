---
title: Architecture - Static Things to Know Section (api#433)
status: active
updated: 2026-11-25
created_by: rmValdez
updated_by: []
---

# Architecture: Static "Things to know" Section (api#433)

## Current state

QA rejected api#433 with "area is static" (yzaBellaSP, 2026-11-23). Which area is **unconfirmed**. The API stores and returns `policies` correctly, and the web sends and shows them. `HouseRules` (`src/features/venue/components/detail/VenueExtras.tsx`) is static in three places:

- "Safety & Property" (carbon monoxide alarm, smoke alarm, security camera) is hardcoded for every venue. No such fields exist on `Venue`.
- Three invented rules show when a venue has no policies.
- Without a cancellation policy it says "Flexible: Free cancellation up to 24 hours". `RefundSvc.computeRefund` refunds **0%** then. On dev, 99 of the first 100 venues have no policy (checked 2026-11-25). With several rules, only the first showed.

## Change (web only)

- The Safety & Property column is removed. The grid is two columns.
- No policies: "This venue hasn't listed any rules."
- The cancellation text follows `computeRefund`: every rule, most notice first; non-refundable when no rule refunds; no refund without a policy.
- "Review the full policy for details." is removed (it linked nowhere).

## Collision analysis

- **API, mobile, schema, caching:** no change. `HouseRules` is used only by `VenueDetailClient`.
- **Package bookings** use the package's own policy first. This section covers the venue page only.

## Other reading of the QA comment

The #434 screenshot also shows the **Service Area** map in Venue Studio. If QA meant that, it is separate work.
