---
title: Web E2E test cases — Suppliers decline booked events, Event Foxers edit them (app#318)
status: active
updated: 2026-11-25
created_by: As3l
updated_by: []
---

# Web E2E test cases: booked-event decline, conflicts and edits

The web E2E catalogue ("test-cases(web)") for [app#318](https://github.com/FORHU/fox-passport-republic-app/issues/318) (epic api#371). Run it against the local stack. Record each case as pass, fail or blocked, with the date and who ran it, in the **Runs** table at the end.

## Setup

1. **Stack** (app `docs/VERIFY.md`):
   - API on `:6002` (`pnpm dev` in `fox-passport-republic-api`), with every migration applied (`pnpm exec prisma migrate deploy`), including `20261126100000_add_event_reschedule_proposals`. Then run `pnpm prisma db seed`.
   - Web on `:6001` (`pnpm dev` in `fox-passport-republic-app`).
   - Every seeded account's password is `Password123!`.
2. **Package.** Signed in as `host@example.com`, publish a package with:
   - a venue owned by `mayor@example.com`;
   - gear from `gearfoxer@example.com`;
   - a service from `servicefoxer@example.com`.
3. **Replacement candidates.** Make sure `partner@example.com` or `multirole@example.com` has an available venue, gear and service in the same categories. For the partner case, give one of them an accepted match on one of the host's packages.
4. **Bookings.** As `user@example.com`, book the package at least 7 days ahead:
   - **U**: unpaid, left at `pending`;
   - **P**: paid with card `4242 4242 4242 4242`.
5. **Windows.** Use two browser profiles (Supplier or host in one, citizen in the other). Keep DevTools Network open to note each request and its status code.
6. **Deadlines (dev database only).** Use these to reach a deadline without waiting:
   - a line needing replacement for 49 h: `UPDATE event_asset_transactions SET "attentionSince" = now() - interval '49 hours' WHERE id = '<tx>';`
   - an expired proposal: `UPDATE event_edit_proposals SET "expiresAt" = now() - interval '1 minute' WHERE id = '<proposal>';`

## A. Provider and Mayor decline (`/foxer/marketplace-requests`)

| ID | Account | Steps | Expected |
|---|---|---|---|
| A1 | mayor | Open Marketplace Requests | The venue row shows the venue's name with kind `venue`, not "Item" |
| A2 | gearfoxer | Compare the U row, the P row and a row awaiting confirmation | Decline shows only on the U row while it is `pending`/`approved`. The awaiting row shows Confirm/Decline (reject). The P row shows "Paid" and no Decline |
| A3 | gearfoxer | Decline → Cancel | The dialog closes and no PATCH is sent |
| A4 | gearfoxer | Decline → "I'm busy then" | `PATCH /event-transactions/:id/review` `{type:"asset",action:"decline",cause:"busy"}` returns 200, and the toast says "You declined. The host and the citizen were told." The row shows Declined. The host gets `SUPPLIER_DECLINED`, and the citizen gets it too, linking to `/booking/<id>` |
| A5 | servicefoxer | Decline → "Decline this booking" | Same as A4, with `cause:"other"` |
| A6 | mayor | Decline the venue row as busy | The venue line is rejected, and the host's alert names the venue |
| A7 | gearfoxer, then user | Open the dialog, let the citizen pay in the other window, then confirm | 409 `DECLINE_AFTER_PAYMENT`. The toast shows the API's sentence, the list reloads, and the row shows "Paid" |
| A8 | gearfoxer, 2 tabs | Decline the same row in both tabs | The second gets 409 `INVALID_TRANSITION`, and its toast shows the sentence |

## B. Conflict alerts and markers

| ID | Account | Steps | Expected |
|---|---|---|---|
| B1 | host | After A4, open `/creator-dashboard` and `/creator-dashboard/events` | "Needs your attention" lists the event, "Ana … is busy with another booking and left", and "Replace by <date>" |
| B2 | host | Click the `SUPPLIER_DECLINED` notification | Its icon is `person_off`. `/creator-dashboard/events?eventId=…` redirects to `/creator-dashboard/suppliers/<eventId>` |
| B3 | mayor, then host | Block one of the event's days on the venue calendar | The host gets `EVENT_CONFLICT` (warning icon), and the venue row shows a red border with "Blocked a day of this event" |
| B4 | mayor, then host | Unblock that day | The marker and the section entry clear on refresh |
| B5 | gearfoxer, then host | Pause the booked gear listing | The row shows "No longer available" |
| B6 | host with no issues | Open the dashboard | The section is not shown |
| B7 | another eventFoxer or Organizer | Open `/creator-dashboard/suppliers/<eventId>` | No Booked Suppliers section (the API returns 404), and the rest of the page works |

## C. Swap a Supplier, open the chat, host decline (`/creator-dashboard/suppliers/<eventId>`)

| ID | Account | Steps | Expected |
|---|---|---|---|
| C1 | host | Open the Suppliers page | Booked Suppliers shows each line's status, with red markers on lines that need replacing |
| C2 | host | Find a replacement on the declined gear | Candidates are listed partners first, with a "Partner" tag and "{price} before fees". The current listing is not offered |
| C3 | host | Pick one, add a note, Propose | 201. The toast gives the new total and the difference, both including fees. The row shows "Replacement sent, waiting for the citizen: <name>, new total …". The citizen gets `EVENT_EDIT_PROPOSED`, and the event's inbox thread with the citizen has the proposal message |
| C4 | host | Open event chat | The chat window opens on the event's thread with the citizen and shows the C3 message |
| C5 | host | Withdraw | The row needs a replacement again, and Find a replacement is back |
| C6 | host, 2 tabs | Propose on the same line in both tabs | The second gets 409 `PROPOSAL_PENDING` ("already waiting") |
| C7 | host (U) | "I can't run this event" → "I'm busy then" | `POST /bookings/:id/decline` `{cause:"busy"}` returns 200. The citizen gets `BOOKING_HOST_DECLINED`, the Supplier rows are cancelled, and their calendars are free again |
| C8 | host (P) | Open the Suppliers page | No "I can't run this event" action |

## D. The citizen answers (`/booking/<id>`)

| ID | Account | Steps | Expected |
|---|---|---|---|
| D1 | user | After A4, open the booking | "A Supplier can't make it" with the replace-by date. After the 49 h SQL change: the full-refund text and a "Cancel for a full refund" button, and the cancel check offers a full refund |
| D2 | user (U) | Accept a swap | Applied, and the toast says "Accepted. The new Supplier will confirm." The host gets `EVENT_EDIT_ACCEPTED`. The new line is awaiting confirmation (non-partner) or confirmed (partner) |
| D3 | user | Decline a swap | A confirm dialog first, then the host gets `EVENT_EDIT_DECLINED` and the line needs a replacement again |
| D4 | user (P) | Accept a dearer swap | The button reads "Accept and pay …", and a Stripe form appears for the difference. Pay with `4242`: confirm-payment applies the change and a payment row is recorded |
| D5 | user (P) | Accept a cheaper swap | It applies at once ("refunded to your card"), and a refund row is recorded for the difference |
| D6 | user (P) | Close the tab mid-payment, reopen, press "Pay … to confirm" | The same PaymentIntent resumes |
| D7 | host, then user | Change the candidate listing's price, then the citizen accepts | 409 `PROPOSAL_PRICE_CHANGED`. The toast shows the sentence and the card clears (the proposal expired) |
| D8 | another citizen, then user | Book the candidate elsewhere on those dates, then accept | 409 `AVAILABILITY_CONFLICT`, and the proposal can still be answered |
| D9 | user | Accept on a cancelled booking | 409 `BOOKING_NOT_EDITABLE` |
| D10 | user (P) | Use 3DS card `4000 0027 6000 3184`, abandon the challenge, confirm | `PAYMENT_NOT_COMPLETE`: "Your payment hasn't gone through yet. Try again." |
| D11 | host, then user | Withdraw while the citizen is paying | 409 `CHANGE_NOT_APPLIED` ("… refunded"), and a refund row is recorded |
| D12 | user | Accept after the `expiresAt` SQL change | "This proposal has expired", and the card can no longer be answered |
| D13 | host | Open the citizen's booking page | The same proposal card without Accept/Decline: "Waiting for the citizen to answer." |

## E. Change the date (API date change, ADR 0010 decision 6)

| ID | Account | Steps | Expected |
|---|---|---|---|
| E1 | host | Change date → pick +10 days | The preview lists every line as Free. The end date follows (same length), the price is unchanged, and the Suppliers who must re-confirm are named |
| E2 | host | Pick a date when the gear is booked elsewhere | The gear shows "Busy then" and Propose is disabled. Calling the API directly returns 409 `AVAILABILITY_CONFLICT`, naming it |
| E3 | host | Pick a date within 48 h, then today's date | 400 `DATE_TOO_SOON`, then `SAME_DATE`, both shown in the dialog |
| E4 | host | Propose | 201. The citizen gets `EVENT_RESCHEDULE_PROPOSED` and an inbox message. The host sees the "New date proposed" banner, and a swap proposal now returns `PROPOSAL_PENDING` |
| E5 | user | Accept on `/booking/<id>` | The booking's and the event's dates change. Non-partner lines show "Awaiting confirmation · 24h" and their Suppliers get `EVENT_RESCHEDULE_REQUEST`, linking to Marketplace Requests. Partners stay Confirmed and get `EVENT_RESCHEDULED`. The host gets `EVENT_EDIT_ACCEPTED` |
| E6 | gearfoxer | Reject the new date in Marketplace Requests | The line is flagged "Declined this event", and the host is alerted |
| E7 | user | Decline the date change | The dates are unchanged, and the host gets "Date change declined" |
| E8 | host | Withdraw the date change | The banner clears and "Change date" is back |
| E9 | user, 2 tabs | Accept in both tabs | One applies; the other gets "This proposal was already answered" |
| E10 | another citizen, then user | Book the venue on the new date, then accept | 409 `AVAILABILITY_CONFLICT`, and the proposal is still pending |
| E11 | user (U) | Try to pay after E5 | Checkout waits (`ITEMS_AWAITING_CONFIRMATION`) until the re-confirmations are in |
| E12 | another citizen | After E5, book the venue on the old date | It succeeds (the old slot is free) |
| E13 | host | Change the date on a venue-blocked event to a free day | The preview shows the venue Free. After the citizen accepts, the `date_blocked` marker clears |

## Runs

| Date | Who | Stack (api / app commits) | Result | Notes |
|---|---|---|---|---|
| 2026-11-25 | As3l (with Claude) | api 2e5107a + uncommitted branch, app f5480769 + uncommitted branch | API-level: A1, A2, A4, A8, B1, B2, B7, C1–C3, C5, C6, D2, E1, E3, E4, E5, E9 pass (27 checks). Browser (Playwright, Chromium): A1, A3, A4, B1, B2, C1–C4, D2, E1, E3, E4, E7 pass | Not run: A7, C7, C8, D1 full-refund cancel, D3–D13, E6, E8, E10–E13 (paid booking, Stripe card flows and SQL deadline changes not exercised) |
