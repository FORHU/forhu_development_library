# Request a specific provider for a custom event (api#654) — business-flow proposal

Status: proposal, not built. The issue asks for this before any code. Two numbers need approval first (below).

## Decided (owner, 2026-12-12; fee rules confirmed by eyyannnn 2026-12-14)
- Fixed fee, not a percentage. The platform keeps it.
- Full refund if the provider declines, does not answer before expiry, or cannot fulfil it. Refunds idempotent, no duplicate charges.

## Proposed flow (builds on match requests)
A custom event is a match request of kind `own_idea` (module `match-request`): the citizen asks an Event Foxer, the Foxer quotes, the citizen pays, the event and booking are made.

1. While requesting, the citizen may pick one provider (a service, asset or venue listing) in the request: new optional `requestedListing` (kind + id) on `MatchRequest`.
2. The quote screen shows the **provider-request fee** as its own line, from an admin-set platform fee config (like `platform-fee-config`), before the citizen pays.
3. The Foxer and the provider's owner are notified when the request is submitted. The provider answers accept or decline within a set time (proposal: 48 hours).
4. Charging: the fee is charged **when the citizen pays the quote**, as a separate line on the same invoice, so there is one payment and one checkout.
5. Provider declines, lapses, or is booked: the citizen is told; the fee line is refunded in full through the existing refund path, keyed by match request id so it can only happen once; the rest of the event stays, and the Foxer offers a replacement (api#653 distance-ranked list).
6. Provider accepts: the line is added to the event and the fee stays with the platform.

## Needs approval before building
1. The fee amount (the example was 1,000 PHP on a 19,000 PHP event: about 5%, but fixed). Proposal: admin-set, start at 1,000 PHP.
2. When it is charged. Proposal: with the quote payment (step 4). The alternative, charging when the request is submitted, would mean refunding fees on requests the Foxer never quotes.

## Touches
Prisma migration (requested listing, fee config), match-request service and quote, pricing line, invoice, refund idempotency key, notifications, tests; app screens are separate issues.
