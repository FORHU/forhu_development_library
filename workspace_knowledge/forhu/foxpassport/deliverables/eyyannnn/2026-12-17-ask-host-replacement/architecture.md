---
title: Ask the host Architecture
status: active
updated: 2026-12-17
created_by: eyyannnn
updated_by: []
---

# Ask the host: architecture

`fox-passport-republic-mobile` (mobile#706). When a Supplier can't make it, the citizen's booking card
gets an "Ask the host" button that opens a one-to-one chat with the event's host. Design: the
Events booking canvas, screens "A Supplier can't make it: your host finds a replacement" and
"Your host's pick: accept or decline" (updated 2026-12-17 to the ADR 0010 rule: the host picks,
the citizen accepts or declines).

## Scope

| Change | Where |
|---|---|
| The ticket keeps its host (`event.organizerId`, already in `GET /bookings/upcoming`), saved copy too | `lib/shared/tickets/ticket.dart` |
| A shared helper to start a one-to-one chat (`POST /conversations`), since `tickets` may not import `messages` | `lib/shared/messages/direct_chat_repository.dart` |
| "Ask the host" on the replacement notice and on the host's proposal; hidden with no host, or when the viewer is the host | `ReplacementProposalCard`, `ticket_card.dart` |
| The replacement notice lists every Supplier: Agreed, Waiting, or Can't make it (only the items the replacement status names; lines already replaced, switched off or cancelled are left out), read from `GET /bookings/:id` without the decline reason | `SupplierLine` in `lib/shared/tickets/replacement_status.dart`, `bookingSuppliersProvider` |
| "What happens next" on the notice, "If you accept" on the host's pick | `ReplacementProposalCard` |
| You're booked / Request sent: a package booking shows "Message the host" and opens a chat with the package's owner (it used to open a venue inbox with the package's id); venue bookings keep "Message the owner" | `EventPackage.hostId`, `booking_flow_page.dart`, `booking_result_views.dart` |
| Strings | `lib/l10n/app_en.arb` |

No API change.

## Left out on purpose

"Save this card for next time" on Pay: not app-only. The API creates the payment without a Stripe
customer or `setup_future_usage`, and the payment sheet gets no customer key, so the phone cannot
save a card.

The Supplier's decline reason is not shown to the citizen: it is private between the Event
Foxer and the Supplier (api#476). While checking, `GET /bookings/:id` was found to send it to the
citizen, guests and venue staff anyway: FORHU/fox-passport-republic-api#821.

## Collision analysis

- Feature isolation: `tickets` imports only `auth` (allowed) and `lib/shared`.
- Open PRs #695/#697 also edit `booking_result_views.dart` and `booking_flow_page.dart` (different lines); checked with a trial merge before opening the PR.
