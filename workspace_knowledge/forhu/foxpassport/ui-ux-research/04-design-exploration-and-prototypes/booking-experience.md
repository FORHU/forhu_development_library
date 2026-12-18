---
title: Exploration — Booking Experience
status: active
updated: 2026-12-18
created_by: rmValdez
updated_by: [rmValdez]
---

# Design Exploration: Booking Experience

> **Phase:** Day 4 — Phase 4 (`Planned`)

Simplify the Citizen journey from discovery to booking completion — covering package configuration, transparent price/fee breakdown, match requests/quotations, and Stripe checkout.

## Web concept (hypothesis)

Keep the current package configuration, match request/quotation, and checkout routes. Make booking state and financial commitment explicit at each step, especially where a request is not yet a confirmed booking or payment is pending.

### Candidate interaction sequence

1. Citizen reviews the selected experience, date, venue/provider, and configuration on the existing route.
2. Before submitting, the page summarizes the current price and known fees and identifies details that still need provider confirmation.
3. The confirmation step names the action being taken (request, reservation, or payment) and explains what happens next.
4. The resulting status page distinguishes pending provider response, payment pending, confirmed, and failed/needs-attention states, with one clear next action for each.

### Evidence and open questions

- API behavior distinguishes paid bookings awaiting confirmation and supplier-blocked payment cases; D5 Web price-review changes are local and not yet released. Do not describe local changes as shipped behavior.
- If required line snapshots are missing or differ, the agreed fallback is to show no revised total and pause payment for a manual price check; the interface must not imply that a host has entered a price when no such automation exists.
- Web UI tests cover current package/status components, but browser reproduction with an authorized synthetic Citizen session is still needed to validate the complete journey.
- Refund and ambiguous payment outcomes require independent financial review and owner sandbox coordination before any payment-flow design is approved for implementation.
- Mobile adaptation is not included in this visual proposal; shared API/business rules remain separately cross-platform.
