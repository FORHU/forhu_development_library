---
title: Own Idea Quotations — Deliverables & Execution Plan
status: active
updated: 2026-12-03
created_by: rmValdez
updated_by: []
---

# Own Idea Quotations: Deliverables & Plan

Design: [architecture.md](architecture.md). Guide: [diagrams.md](diagrams.md). Issue: api#526. Branch: `feat/own-idea-quotations`.

## Deliverables

1. Foxer sends a quotation from their own listings (+ the agreed venue), priced and snapshotted.
2. Citizen accepts or declines (optional reason); a declined or expired quotation returns the request to the Foxer.
3. Paying an accepted quotation creates the Event, Booking and lines and charges through the existing settlement.
4. Tests for every rule below.

## Steps

- [ ] **Phase 1: data.** `MatchQuote`, `MatchQuoteLine`, status enum, partial unique "one sent per request"; additive migration; `prisma generate`.
- [ ] **Phase 2: server.**
  - [ ] Venue line price helper shared with direct venue booking (no behaviour change there).
  - [ ] `sendQuote`, `acceptQuote`, `declineQuote` with history entries and notifications.
  - [ ] `pay` for `venue` / `own_idea` from the accepted quotation.
  - [ ] `sweep` expires quotations after 72 hours.
  - [ ] Routes and controller (Joi), `GET :id` returns quotations.
- [ ] **Phase 4: verification.** Integration tests: send (own listings only; someone else's listing refused; wrong state refused; venue line added at the venue's price); accept; decline with and without reason → back to Foxer → new quotation, old one kept; 72-hour expiry → back to Foxer; pay → Event, Booking, lines with snapshot prices, confirmed by settlement, lines approved; pay before accepting refused; second pay no duplicate; cancel. Five checks; `/code-reviewer`.
- [ ] **Phase 5: delivery.** PR to `staging` (`Closes #526`), not merged.

## Acceptance (api#526)

- [ ] The Foxer sends a quotation: services and inclusions, itemized prices, fees, conditions, expiry.
- [ ] The Citizen accepts or declines; quotations expire.
- [ ] Only on acceptance: Event, Booking and supplier lines are created and payment is taken; payment confirms.
- [ ] A Citizen at their own Place is the Event Owner; Providers are suppliers; Citizens never build Provider packages.
