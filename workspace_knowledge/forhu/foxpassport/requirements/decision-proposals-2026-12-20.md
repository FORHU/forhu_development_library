---
title: Business rules waiting for the owner, 20 December 2026
status: proposed
created_by: rmValdez
updated_by: [rmValdez]
updated: 2026-12-21
---

# Business rules waiting for the owner

**Status: Awaiting Owner Approval.** Nothing here is built. Each rule has a number, so an answer can be "approve all", or "approve all except R6 and W3".

| Part | Issue | Decides |
|---|---|---|
| [R. Moving a booked event](#r-moving-a-booked-event) | [api#845](https://github.com/FORHU/fox-passport-republic-api/issues/845) | Who can move it, until when, and what guests can do |
| [P. Editing a saved Place](#p-editing-a-saved-place) | [api#846](https://github.com/FORHU/fox-passport-republic-api/issues/846) | What an edit may change for events already booked |
| [A. Admin access to a private address](#a-admin-access-to-a-private-address) | [api#847](https://github.com/FORHU/fox-passport-republic-api/issues/847) | Who, why, how long, and who checks |
| [W. Waitlist offers](#w-waitlist-offers) | [api#753](https://github.com/FORHU/fox-passport-republic-api/issues/753), [#754](https://github.com/FORHU/fox-passport-republic-api/issues/754), [#755](https://github.com/FORHU/fox-passport-republic-api/issues/755) | What happens when a spot opens |
| [Q. Quotes with other Suppliers](#q-quotes-with-other-suppliers) | [api#701](https://github.com/FORHU/fox-passport-republic-api/issues/701) | How a Supplier agrees to be in a quote |
| [N. Reminders to guests and push](#n-reminders-to-guests-and-push) | [api#572](https://github.com/FORHU/fox-passport-republic-api/issues/572) | Who is reminded, when and how |

**The choices that matter most:** R6 (refund after a move), P3 (blocking a Place edit), A3 (one or two admins), W3 (holding the spot) and Q2 (when the Citizen sees the quote).

"Today" was read from the code of API PR #841 (`34f46514`), which contains current `staging`.

## R. Moving a booked event

**Today.** The API can move an event from one Place to another and record it. No app offers it. Only the status blocks a move, so an event past its start time but not marked as started can still be moved. Only people who booked are told; invited guests aren't. They can confirm, but nothing depends on it. The approved [decision 10](places-match-requests-stamps.md) says a material change needs acknowledgement, or a cancellation or refund under the booking policy.

A **material** move is to a different city, province or country, as the API already defines it.

| # | Proposed rule | Today |
|---|---|---|
| R1 | The Event Foxer and the event's Coordinators can move it. Helpers, Venue staff, guests and the booker can't. The new Place belongs to whoever moves it, or to the booker | Same |
| R2 | A move within the same city is allowed until the scheduled start. A material move is allowed until 72 hours before it. Never after the start, whatever the status says | Status only |
| R3 | The booker and every guest who is invited or going is told in the app and by email. The message has the new Place's name and city, never an address. It links to the event | Bookers only, in the app |
| R4 | For a material move the booker answers **Keep the booking** or **Cancel**. Other guests are told, and can change their own answer | Bookers can only confirm |
| R5 | No answer: one reminder after 24 hours. The booking stays. The Event Foxer sees who hasn't answered. Nothing is cancelled automatically | No reminder |
| R6 | If the booker cancels because of a material move, within 72 hours of being told, they get a **full refund**, whatever the booking policy says. After that, the booking policy applies | The booking policy always applies |
| R7 | The new address follows the private address rules of #841. The old address stops showing at once, except to its creator | Same |
| R8 | Every move keeps where it was, where it went, the reason, who did it and when. It can't be edited | Same |
| R9 | A second material move waits until the booker has answered the first | No limit |

**R6 is the one that costs money.** Reason for a full refund: the booker didn't cause the change. The alternative is to keep the booking policy as it is, which matches decision 10 word for word.

**Work if approved:** API changes for R2 to R6 and R9 with a migration that only adds columns, then Web and Mobile screens. Refunds use the existing cancellation code and need Ian's financial review.

## P. Editing a saved Place

**Today.** #846 says a Place edit can move a booked event. That is only partly true. The API refuses to edit a Place while it has a confirmed, active or completed booking (`PLACE_LOCKED`). What's left:

- There's no screen to edit a Place.
- Once booked, even a typo can't be fixed.
- Unpaid bookings aren't protected. Their location changes with the edit.
- An event reads its location from the Place and keeps no copy of its own.

| # | Proposed rule |
|---|---|
| P1 | A Place is a reusable record. When a booking is confirmed, the event keeps its own copy of the name, address, pin and notes |
| P2 | **Correction:** the name, the access notes, or the wording of the address, with the pin within 200 metres in the same city. **Move:** anything else |
| P3 | With upcoming bookings, a correction is allowed and reaches those events. Guests who can see the address are told. A move is **refused**: the owner sees which events use the Place, and can move each event (part R) or add a new Place |
| P4 | An unpaid booking counts as booked once it's made, until it's cancelled or expires |
| P5 | Packages use the Place as it is now. A booking keeps what it was when confirmed |
| P6 | Past events and stamps never change |
| P7 | The public name still can't contain the street address |

**Work if approved:** one migration that only adds columns, a copy for upcoming events already booked, the rule in the API, and the edit screen on Web and Mobile. Part R is needed for "move each event". P1, P2 and P5 to P7 can be built without it.

## A. Admin access to a private address

**Today.** Approved and in #841: full admins only, one Place, 60 minutes, a stated purpose and a reference. If the audit record fails, access is refused. Every read is recorded. There's no screen, and no way to end access early.

| # | Proposed rule | Today |
|---|---|---|
| A1 | Full admins only | Same |
| A2 | The reason comes from a list: safety report, payment or refund dispute, legal request, guest can't find the event, fraud review. Each needs a case or report number. No "other" | Free text |
| A3 | No second approver for now. The owner reads the list of accesses every week. Add a second approver if there are more than 10 a month | No approver |
| A4 | The admin can end their own access. Any other full admin can end it too. It ends at once if the role is removed | No early end |
| A5 | 60 minutes, no renewal. A new request is needed, with its own record | Same |
| A6 | The log shows who, which Place, reason, case number, start, end and each read, never the address. Full admins can read it. It's kept as long as other audit records | Logged, no screen |
| A7 | The Place's creator is told after 7 days that an administrator opened it and for which kind of reason. Not for a legal request or a fraud review | Not told |

**Work if approved:** a fixed list of reasons, an "end access" endpoint, one admin page on Web, and one notice. A7 has privacy and legal weight, so it's worth a legal check before it's built.

## W. Waitlist offers

**Today.** Citizens can join and leave a full package's waitlist and see their entries. When a booking is cancelled, the first person in line gets an in-app notice and an email. Nothing is held for them, nothing expires, and the next person is never asked. You deferred these rules on 15 December (decision D9) and have now put the issues back in the queue.

| # | Proposed rule |
|---|---|
| W1 | **Order:** first to join, first asked. Joining now records how many guests. Someone whose group doesn't fit keeps their place, and the next group that fits is asked |
| W2 | **Eligible:** a verified, active account with no booking of its own for that package. The booking windows of the package still apply |
| W3 | **Holding:** the spots are held for that person while the offer is open. Nobody else can book them |
| W4 | **Time to answer:** 24 hours. 2 hours if the package's date is under 72 hours away. No offers in the last 6 hours |
| W5 | **Claiming** opens normal checkout. Nothing is charged until they pay, and the spot isn't theirs until then |
| W6 | **No answer or "no thanks":** the spots are released once, and the next person is asked. After two missed offers the entry is removed, and they're told |
| W7 | **Told by** in-app notice, email, and push where the phone allows it. One message per offer |

The alternative to W3 is "first come, first served": tell the next three people and hold nothing. It's simpler, but people will be told about a spot that's gone when they tap.

**Work if approved:** #753, #754 and #755 in that order. Claims and expiry are released together. Then Web (app#560 covers the tests) and Mobile (mobile#656).

## Q. Quotes with other Suppliers

**Today.** You approved the direction on 12 December. A quotation for a Citizen's own idea can only contain the Foxer's own services and gear. It's priced and sent in one step, and the Citizen has 72 hours. Packages already have a Supplier request: ask, 3 days to answer, accept or decline. Quotations have nowhere to wait for a Supplier, so the existing flow doesn't fit as it is.

| # | Proposed rule |
|---|---|
| Q1 | A quotation starts as a draft. Adding another Supplier's listing asks that Supplier, with the dates, the city and the number of guests. Never the Citizen's name or address |
| Q2 | The Citizen sees the quotation only after **every** Supplier in it has accepted. The 72 hours start then |
| Q3 | The Supplier accepts at their own listed price. The Event Foxer can't change it |
| Q4 | A Supplier has 3 days, or until 24 hours before the request's own deadline if that's sooner. No answer counts as no |
| Q5 | If a Supplier withdraws before the Citizen accepts, the quotation is taken back and the Foxer is told. After payment, the supplier replacement rules (D5) apply |
| Q6 | Availability and currency are checked twice: when the Supplier accepts and when the Citizen pays |
| Q7 | A Supplier sees their own line only. The Citizen sees the listing, who supplies it and the price |
| Q8 | Each Supplier is paid for their own line, as packages do now |

**Work if approved:** a draft state and a Supplier answer on each quotation line, reusing the package rules. Q8 needs a check against the payout design before building.

## N. Reminders to guests and push

**Added 2026-12-21.** **Today.** Only the person who booked is reminded, in the app, once, when the event is under 24 hours away. Invited guests get one email and, if they have an account, one in-app notice. Nothing follows up. There are no push notifications: the API stores no phone tokens and the Android app has no push library.

| # | Proposed rule |
|---|---|
| N1 | **No answer yet:** one reminder, 3 days before the event starts. Skipped if the invitation is less than 24 hours old, so nobody gets two messages at once |
| N2 | **Going:** one reminder, when the event is under 24 hours away, the same as the booker gets now |
| N3 | Never to a guest who declined, was removed or is still a draft, and never for a cancelled booking |
| N4 | Sent in the app to a guest with an account, and by email to a guest without one. A guest with an account gets N1 by email too, because it needs an answer |
| N5 | An email reminder has the event's name, date and city, never the address. An N1 email carries a working link to answer. **The first invitation's link must keep working too** |
| N6 | Each reminder is sent at most once, even if the event's date changes later. A moved date already has its own notice |
| N7 | **Push**, later: only invitations and these reminders, only on phones that allowed it. The text shows the event's name, no address and no other guest. A failed push never stops the in-app notice or the email |

**N5 needs a technical choice.** The API keeps only a fingerprint of each link, so it can't send the same link again, and a new link replaces the old one today. Proposed: allow a second link for the reminder, so both work until the event starts.

**Work if approved:** N1 to N6 are one migration that only adds columns, and a new pass in the reminder job that already runs. N7 also needs a Firebase project and its key, which the owner or Clyde has to set up, a token table, and a Mobile release. N1 to N6 don't wait for it.

**Already built, no decision needed:** a guest is told in the app when they earn a stamp.
