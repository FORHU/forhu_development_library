---
title: D5 Supplier leaving a package, design plan (for owner approval)
status: decided, scope awaiting approval
updated: 2026-12-15
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
agent: Claude Code
---

# D5: when a Supplier leaves a package (design only, nothing built)

Builds on DEC-006 (system audit findings) and api#725 (design first, deferred). Checked against API `main` `b60e9fff`. **This is a plan for approval; no code will change until it is approved.**

## Finding: most of this is already built

[ADR 0010](https://github.com/FORHU/fox-passport-republic-api/blob/main/docs/adr/0010-event-booking-supplier-decline-and-edits.md) (accepted 2026-11-18) already covers a Supplier dropping out of **one booked event**:

- **Decline:** the `decline` transition in `TransactionStatusSvc` (asset and service, from `pending` or `approved`), only while the booking is unpaid. After payment, only through the cancellation and refund policy.
- **Replacement:**
  - the line is flagged (`attentionSince`) and the Event Foxer is told;
  - `EventEditSvc.replacements` suggests matched Suppliers first, then same-category Marketplace listings.
- **Proposal:** `EventEditSvc.propose`, `accept` and `confirmPayment`:
  - the Citizen always agrees;
  - the price is recomputed server-side at the stored rate;
  - a higher price is paid before it applies, a lower one is refunded at once;
  - a new Supplier confirms through `pending_provider_confirmation`.
- **Deadline:** 48 hours from `attentionSince`, but never later than 24 hours before the event. After it the Citizen can cancel with a **full refund**.

`leaveMatch` (api#461) is the **package-level** exit, and it does none of the above:

- it marks the package line declined;
- it sends a live package back to draft and hides it;
- it tells the Event Foxer;
- it leaves existing bookings untouched (by design: "ADR 0010's replacement rules cover them").

DEC-006 agrees: leaving the package **does not release accepted commitments**.

## The gap (what the audit saw)

1. **The Supplier is not told** that they still owe the bookings already made.
2. **The Event Foxer's notice names no bookings**, so they can't see which events are at risk.
3. **The Citizen hears nothing.** That is correct while the Supplier is still committed, but becomes wrong once the Supplier also declines the booking. ADR 0010's decline already notifies the Citizen then; this needs a dev check.
4. **OBS-016:** a pending, unpaid booking made just before the exit keeps the departed Supplier at the full price. Under DEC-006 this is correct: the Supplier is still committed to it. It becomes a repair case only if that Supplier then declines it, which ADR 0010 handles.

## Proposed design (smallest change; reuses ADR 0010)

| Topic | Proposal |
|---|---|
| Supplier withdrawal | `leaveMatch` stays as it is (future bookings only). Before confirming, the leave screen and the API response list the Supplier's open bookings for that package: "You still owe these N bookings; to step out of one, decline it (unpaid only)". |
| Existing bookings | No automatic decline or cancel (DEC-006). The Supplier declines each unpaid booking through the existing ADR 0010 decline. A paid booking goes through the cancellation and refund policy only. |
| Replacement Supplier selection | Existing `EventEditSvc.replacements`: matched Suppliers first, then same-category Marketplace listings, whose owner must confirm. No new mechanism. |
| Existing quotations | A replacement's price comes from the server at the event's stored rate, never from a client figure (ADR 0010). |
| Price differences | Higher: the Citizen pays the difference before it applies. Lower: refunded at once. Same: applies on the Citizen's agreement. |
| Citizen approval | Always required for a swap (ADR 0010 decision 4). DEC-006's "material change" rule is satisfied, because any swap needs approval. |
| Payments and refunds | Paid bookings keep the agreed price, and nothing extra is charged without approval. If no replacement is agreed before the deadline, the Citizen may cancel with a full refund (existing). |
| Supplier obligations | Leaving the package releases nothing. A Supplier with open bookings can't delete their account either (D3, 409). |
| Notifications | **New:** the Event Foxer notice lists the affected bookings (event and date). Existing: the decline notifies the Event Foxer and the Citizen; proposals notify the Citizen. |
| Audit history | **New:** an audit event `package.supplier.left` (actor, package, line, reason, count of open bookings). Existing proposals and declines keep their own records. |
| Booking and event lifecycle | Unchanged: the event stays booked; a line in repair carries `attentionSince`; the deadline then leads to the full-refund cancel. |

## Proposed build, once approved (api#725)

*Superseded by "Proposed implementation scope" below (2026-12-15).*

- **API:**
  - `leaveMatch` returns and notifies the list of open bookings;
  - adds the audit event;
  - adds a "my open bookings for this package" read for the leave screen.
  - Tests: leave with 0, 1 or several open bookings, unpaid and paid; check nothing is cancelled.
- **Web:** the leave dialog shows the open bookings, and the Event Foxer's notice links to them.
- **Mobile:** the same leave dialog, if Suppliers leave from mobile; to confirm.
- **Dev check, before building:** decline an unpaid booking line on dev and confirm the Citizen is notified and the 48-hour flag starts. That proves the existing half works.

Estimated size: small to medium (mostly API; the replacement flow already exists).

## Owner decisions (2026-12-15)

The owner answered the three open points. They are business rules, checked below against API `staging` `02aa6305`.

1. **Existing bookings are never auto-declined or auto-cancelled** because a Supplier leaves, whether unpaid or paid. A pending, unaccepted request follows the existing decline rules. Leaving stops new commitments for that offering. A Supplier who can't fulfil an existing booking goes through the ADR 0010 replacement, cancellation and refund flows.
2. **A Mayor may decline a pending venue request.** An accepted venue line follows the existing cancellation or replacement flow. A paid, confirmed venue line is never silently declined or removed. An event in progress needs an exceptional intervention, and a completed one can't be declined.
3. **No early notice to the Citizen** while their booking is unaffected. The Citizen is notified when a commitment can't be fulfilled, a replacement needs their approval, the price or service changes, or the booking is at risk of cancellation or refund. The Event Foxer is notified earlier, about the affected bookings.

## Reconciliation with the code

| Rule | Current code | Status |
|---|---|---|
| No auto-decline when a Supplier leaves | `leaveMatch` touches only the package line and never the bookings (`event-template.service.ts` `leaveMatch`) | Already met |
| Mayor declines a pending venue line; accepted unpaid follows existing rules | `venue:pending:decline` and `venue:approved:decline` (`transaction-status.service.ts`) | Already met |
| A paid venue line can't be declined | `assertNotPaid` throws `DeclineAfterPaymentError` for any booking past `pending` (paid, in progress, completed) | Already met |
| Citizen told when a commitment can't be fulfilled | `notifyDeclined` notifies the Event Foxer and the Citizen ("Part of your booking changed"); proposals ask the Citizen | Already met (needs the dev check below) |
| No early Citizen notice on leave | `leaveMatch` notifies only the Event Foxer | Already met |
| **Leaving stops new commitments** | A required line or a venue sends the package back to draft, so it can't be booked. **An optional line leaves the package published, and `bookFromTemplate` still books that line**, because it doesn't filter declined lines (`booking.service.ts` escrow rows, via `getPublicTemplateWithItemOwners`). With `AUTO_BOOK_MATCHED_ONLY=false`, the default, the departed Supplier is committed without agreeing | **Gap, confirmed by reading the code; a failing test will prove it first** |
| Departing Supplier told what they still owe | Not done | Gap |
| Event Foxer told which bookings are affected | The notice names the package, not the bookings | Gap |
| Audit record of the withdrawal | None | Gap |

## Proposed implementation scope (awaiting owner approval; nothing built)

**API (`fox-passport-republic-api`, one PR to `staging`, closes api#725):**
1. Exclude a package line whose Supplier left (`declined` or `expired`) from new bookings and their price: an optional line is left out as if the Citizen had excluded it. Tests come first: booking an optional line its Supplier left must not create a row for that Supplier.
2. Have `leaveMatch` find the Supplier's open bookings on that package's events (status not cancelled, rejected or completed; unpaid and paid). It returns them, notifies the departing Supplier ("You still owe these N bookings"; decline the unpaid ones, paid ones go through cancellation), and lists them in the Event Foxer's notice.
3. Record an audit event `package.supplier.left` with the actor, package, line, reason and the count of open bookings, using `recordAudit`.
4. Tests: leaving with 0, 1 and several open bookings, unpaid and paid; nothing cancelled or declined; notices and audit written; an optional line left out of a new booking.

**Mobile (`fox-passport-republic-mobile`, Paul):** the leave flow is only on mobile (`package_invites_repository.dart` `leave`). Optional: show the returned open bookings after leaving. The API change is additive, so the current app keeps working without it.

**Web:** no leave screen exists; no web change. The Event Foxer sees the new notice text through the existing notifications.

**Not rebuilt:** replacement, repricing, Citizen approval, the 48-hour deadline, and refunds (ADR 0010).

**Dev check before building:** decline one unpaid booking line on dev. Confirm the Citizen and the Event Foxer are notified and `attentionSince` is set.

Estimated size: small to medium, mostly API.

## Open points (answered 2026-12-15, kept for history)

1. Confirm that existing bookings are **never** auto-declined when a Supplier leaves (DEC-006 literal), versus auto-declining only the unpaid ones.
2. Venue (Mayor) lines: ADR 0010's decline covers assets and services. Whether a Mayor can decline a booked venue line needs checking before build.
3. Whether the Citizen should get an early "heads up" when a Supplier leaves the package, even though they are still committed. Proposed: no, to avoid alarm without a change.
