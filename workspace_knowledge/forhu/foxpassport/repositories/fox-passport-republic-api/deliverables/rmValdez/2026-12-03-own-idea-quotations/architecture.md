---
title: Own Idea Quotations — Architecture
status: active
updated: 2026-12-03
created_by: rmValdez
updated_by: []
---

# Own Idea Quotations; Payment After Acceptance (api#526)

Phase 4 of epic api#517. API only, branch `feat/own-idea-quotations`. Plan: [deliverables.md](deliverables.md). Plain-language guide: [diagrams.md](diagrams.md). Builds on match requests (api#525) and payment settlement (api#587).

## 1. v1 scope (rmValdez, 2026-12-03)

A straightforward quotation workflow, not a procurement system. Start simple, keep the money right, expand only when real use justifies it.

| | v1 |
| :--- | :--- |
| Quotation lines | The quoting Foxer's **own** services and gear, each with the Foxer's price |
| Venue | The request's venue, already agreed through the Mayor step, at the venue's own listed price |
| Other suppliers, free-text lines, new payment-line types | Not supported |
| Citizen declines | Optional reason; the request returns to the Foxer, who sends a new quotation |
| Expiry | Fixed **72 hours** (as the Mayor's step); an expired quotation returns the request to the Foxer |
| History | Every quotation is kept (sent, accepted, declined, expired); no version management |
| Citizen cancels | Allowed until paid (unchanged) |

Not built: configurable expiry, quotation versioning, supplier confirmations, negotiation states, approval layers.

**Financial safeguards kept:** every paid line is a real listing with its provider; prices and fees are **snapshotted when the quotation is sent** and never recomputed; payment runs through the one-balance settlement (api#587), so no double charge; payouts and refunds read the line snapshots.

## 2. What exists (api#525)

`MatchRequest` states already include `awaiting_quote` and `quoted`. A Foxer accepting a `venue` or `own_idea` request moves it to `awaiting_quote`; paying it is refused (`QUOTE_REQUIRED`). Only `package` requests can be paid: `pay` builds the Event from the template, the Booking and its lines, then a PaymentIntent.

## 3. Design

### 3.1 Data (one additive migration)

- `MatchQuote`: `matchRequestId`, `foxerId`, `status` (`sent` → `accepted` | `declined` | `expired`), `expiresAt` (sent + 72 h), `declineReason?`, `respondedAt?`, `note?` (conditions), snapshot totals `itemsTotal`, `platformFeeAmount`, `processingFeeAmount`, `totalAmount`.
- `MatchQuoteLine`: `quoteId`, `kind` (`service` | `asset` | `venue`), exactly one of `serviceId` / `assetId` / `venueId` (real foreign keys), `providerId`, `quantity`, and the line snapshot `lineSnapshot()` stores on event lines: `agreedPrice`, `category`, `commissionPct`, `commissionAmount`, `platformFeePct`, `platformFeeAmount`, `processingFeeAmount`.
- At most one `sent` quotation per request (partial unique index).

### 3.2 Pricing

`PricingSvc.calculateEventBreakdownForLines`, the same service packages use (api#426 collision noted in the epic's architecture), with **commission 0**: the Foxer prices their own lines directly, so there is no markup on themselves. FoxPassport's fee per category and the processing fee apply as for any event line. The venue line's price is the venue's listed price for the dates and guests, the same as a direct venue booking (`bookingDays`, billing rate, extra guests); it is not the Foxer's to set.

### 3.3 Endpoints (`/v1/match-requests/:id/…`)

| | Who | Allowed in | Result |
| :--- | :--- | :--- | :--- |
| `POST quote` `{ lines: [{ kind: service\|asset, listingId, quantity?, price }], note? }` | the Foxer | `awaiting_quote` | quotation `sent`, request `quoted`, Citizen told |
| `POST quote/accept` | the Citizen | `quoted`, not expired | quotation `accepted`, request `accepted` |
| `POST quote/decline` `{ reason? }` | the Citizen | `quoted` | quotation `declined`, request back to `awaiting_quote`, Foxer told |
| `POST pay` | the Citizen | `accepted` | `package`: unchanged; `venue` / `own_idea`: Event + Booking + lines from the accepted quotation, then payment |
| `GET :id` | both | any | adds the current quotation and earlier ones |

Validation when sending: at least one line; each service or gear listing belongs to the Foxer, is bookable (`available`) and is on the quotation once; a service is quoted once (quantity 1), gear by quantity; price ≥ 0; each listing priced in the currency of where it happens (`currencyForCountry` of the Place's, else the venue's, country), as payment requires (`CURRENCY_MISMATCH`, refused at sending rather than after acceptance). The venue line is added by the server for a request with a venue.

### 3.4 Paying an accepted quotation

One transaction, as package pay does: Event (no template; `organizerId` = Foxer, `placeId` / venue from the request, `eventCategory` `other`, totals from the quotation snapshot, `commissionPct` 0, `requestStatus` approved), Booking (`totalAmount` = quotation total), one event line per quotation line copying its snapshot (`included`, status `pending`; the venue line `approved` as today), `attachBooking` to guard a second payment. Every quoted listing's dates are reserved first (`AvailabilitySvc.reserve`, as the package path does), so nothing quoted is booked twice and the Foxer's travel rule (booked in another city the day before or after) applies; a clash refuses payment with `AVAILABILITY_CONFLICT` and makes nothing. Then the existing pending payment + `createPaymentIntent`; success settles through `settleBooking` (confirm, approve lines).

### 3.5 Expiry

The existing match-request `sweep` also expires `sent` quotations past `expiresAt`: quotation `expired`, request back to `awaiting_quote`, history entry with the system as actor, both told.

## 4. Collisions

- Pricing shared with packages (api#426 per-day pricing, merged): quotations use the same breakdown service; line prices are for the whole event, as the Foxer enters them.
- Guest Management (api#568, eyyannnn): no overlap; quotations end where a booking starts.
- Payment settlement (api#587/#602): reused as is.
