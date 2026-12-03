---
title: Own Idea Quotations; Payment After Acceptance (api#526)
status: active     # active until State is done, then archived
updated: 2026-12-03
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Own Idea Quotations; Payment After Acceptance (api#526)

## Status and resume point

- **State:** in progress (PR [api#607](https://github.com/FORHU/fox-passport-republic-api/pull/607) open to `staging`, all five checks passed; waiting for review. Not merged.)
- **Done so far:**
  - Task started: `feat/own-idea-quotations` from `origin/staging` (`be8c8f7`); api#526 moved to `In progress` (rmValdez, 2026-12-03).
  - v1 scope decided by rmValdez (2026-12-03): Foxer's own listings + the agreed venue only; decline (optional reason) and 72-hour expiry return the request to the Foxer; basic history; no configurable expiry, versioning, supplier confirmations, free-text lines or new payment-line types. Financial safeguards kept: real listings and providers, price snapshots at sending, one-balance settlement, payout and refund attribution. [Design](../../deliverables/rmValdez/2026-12-03-own-idea-quotations/architecture.md).
  - Phase 1: `MatchQuote`, `MatchQuoteLine`, enums `MatchQuoteStatus`, `MatchQuoteLineKind`; migration `20261203120000_match_quotes` (additive; partial unique one `sent` per request; check one listing per line; quantity ≥ 1, price ≥ 0); applied to the local dev and test databases only.
  - Phase 2: `MatchRequestSvc.sendQuote` / `acceptQuote` / `declineQuote`, quotation expiry in `sweep` (72 h, back to `awaiting_quote`), `pay` builds Event, Booking and lines from the accepted quotation (snapshot prices, commission 0, `eventCategory` other, Place or venue), routes `POST /:id/quote`, `/quote/accept`, `/quote/decline`, `GET /:id` returns quotations (not to the Mayor). Venue price moved to a shared helper `pricing/venue-price.ts` (`venueItemsTotal`), used by direct venue booking too, with no behaviour change.
  - Self-review found and fixed: quoted listings' dates weren't reserved at payment (package path reserves; now `AvailabilitySvc.reserve`, so the travel rule applies too); a listing priced in another currency would only fail at payment (now refused at sending, `CURRENCY_MISMATCH`).
  - Tests: `tests/match-quote.integration.test.ts`, 13 passing; `match-request` 15 passing; venue booking files (18 files, 163 tests) passing after the venue-price move.
  - `validate:rbac` first failed on the three new routes (baseline 176 > 173); they're ownership-checked in the service like the other match-request routes, so they went on the audited allow-list (back to 173).
  - Checks (2026-12-03): `validate` passed, `validate:rbac` passed, `lint` passed (0 errors), `build` passed, `test` passed (283 files, 3,868 tests). Commit `c26de45`; [PR api#607](https://github.com/FORHU/fox-passport-republic-api/pull/607) to `staging` (`Closes #526`).
- **Next steps:**
  1. rmValdez reviews and merges api#607. Before its code runs on shared staging: `prisma migrate deploy` there (`20261203120000_match_quotes`, with #587's `20261203100000_booking_open_payment_intent`).
  2. After merge: close #526; phase 5–7 next (web app#445, mobile#534 use these endpoints).
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-api`: `feat/own-idea-quotations` (pushed, PR api#607).
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-api#526` (https://github.com/FORHU/fox-passport-republic-api/issues/526), board `In progress`. Epic api#517.
- **Blockers and open questions:** none.
- **Last verified:** 2026-12-03

## Objective

A Foxer prices a Citizen's own idea (or venue) request with an itemized quotation; the Citizen accepts or declines; only on acceptance is the experience created and paid.

## Affected repositories

- `fox-passport-republic-api`: match-request module, pricing helper, migration, tests.

## Deliverables & Architecture Reference

[architecture.md](../../deliverables/rmValdez/2026-12-03-own-idea-quotations/architecture.md), [deliverables.md](../../deliverables/rmValdez/2026-12-03-own-idea-quotations/deliverables.md), [diagrams.md](../../deliverables/rmValdez/2026-12-03-own-idea-quotations/diagrams.md).
