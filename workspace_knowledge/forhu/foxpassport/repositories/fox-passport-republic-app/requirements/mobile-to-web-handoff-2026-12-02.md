---
title: Mobile features the web app doesn't have yet (handoff)
status: active
created: 2026-12-02
created_by: eyyannnn
updated_by: [eyyannnn]
updated: 2026-12-03
---

# Mobile features the web app doesn't have yet

Features built on the mobile app that the web app (`fox-passport-republic-app`) doesn't have on
`staging`. The API work for every item is already done, so these are web-only changes unless an
item says otherwise. They're listed most important first.

I checked web `staging` at `7c33616a` (2026-12-01) by searching the code for each feature's
endpoints and fields. "Web today" says what I found. If you find one of these already built,
cross it off.

Every mobile PR below is merged into mobile `staging` except item 12's. To see how a feature behaves, run the
mobile app or read the PR; the issues hold the full acceptance criteria.

**Updated 2026-12-03:** mobile#566, api#561 and api#565 are merged. New guest list rules are in
API PRs that are open, not merged yet; each rule below names its PR. They change what the API
answers, so build against them and check the PR before relying on one.

## Summary

| # | Feature | Mobile | Web today | Size |
|---|---|---|---|---|
| 1 | Guest list on a booking | [#559](https://github.com/FORHU/fox-passport-republic-mobile/issues/559) / PR #560 | `appendAttendees()` exists in `features/booking/api/bookings.ts` but no screen uses it | M |
| 2 | Close and reopen a guest list; the host sees a closed one | [#563](https://github.com/FORHU/fox-passport-republic-mobile/issues/563) / PR #564 | Nothing | M |
| 3 | Guest list for the door team at check-in | [#565](https://github.com/FORHU/fox-passport-republic-mobile/issues/565) / PR #566 | Scanner checks in the whole booking only | M |
| 4 | Supplier decline: reason, note, block the day; Event Foxer sees why | [#511](https://github.com/FORHU/fox-passport-republic-mobile/issues/511), [#513](https://github.com/FORHU/fox-passport-republic-mobile/issues/513) / PRs #512, #515 | Sends only `cause: busy \| other` | M |
| 5 | Venue coverage area instead of a drawn area | [#498](https://github.com/FORHU/fox-passport-republic-mobile/issues/498) / PR #555 | Venue builder still draws a polygon; no `coverageArea` | M |
| 6 | Closed days while creating a venue | [#506](https://github.com/FORHU/fox-passport-republic-mobile/issues/506) / PR #551 | Block and unblock calls exist; no step in the venue builder | S |
| 7 | Payment amount comes from the server (API change, not mobile) | [api#559](https://github.com/FORHU/fox-passport-republic-api/issues/559) / api PR #561 | Checkout sends its own amount | S |
| 8 | Private or public when booking (behind a setting, off) | [#561](https://github.com/FORHU/fox-passport-republic-mobile/issues/561) / PR #562 | Nothing | M |
| 9 | Event Foxer package status | [#509](https://github.com/FORHU/fox-passport-republic-mobile/issues/509) / PR #510 | No status line, screen or Home card | M |
| 10 | "Posting" progress bar | [#497](https://github.com/FORHU/fox-passport-republic-mobile/issues/497) / PR #549 | `ComposePostBox` shows "Uploading..." only | S |
| 11 | Shorter booking reference | [#496](https://github.com/FORHU/fox-passport-republic-mobile/issues/496) / PR #550 | `#` + 12 characters | XS |
| 12 | Public events: find and join, turn private, the owner agrees first (behind a setting, off) | [#568](https://github.com/FORHU/fox-passport-republic-mobile/issues/568), [#570](https://github.com/FORHU/fox-passport-republic-mobile/issues/570), [#571](https://github.com/FORHU/fox-passport-republic-mobile/issues/571) / PRs #573, #575, #576 (open) | Nothing | L |

---

## 1. Guest list on a booking

**What it does.** The citizen who booked can add, see and remove guests, both while booking and
later from the booked event.

**API** (all routes need a signed-in user):
- `POST /bookings/:bookingId/attendees` adds one guest.
  - Body: `{ firstName, lastName, email?, phone?, userId? }`.
  - Returns 201 with `{ data: attendee }`.
- `DELETE /bookings/attendees/:id` removes a guest.
- `PUT /bookings/:id/attendees` adds several guests at once: `{ attendees: [...] }`. The web
  already wraps this as `appendAttendees`.
- `GET /bookings/:id` returns `attendees`, `attendeeCount` and `isGuestListLocked`.

**Rules to match** (the API enforces them too, since api#542):
- First and last name are required; email is optional.
- The same email twice is refused.
- Never more guests than the booking's `guestCount`.
- A locked list can't be changed.
- Only the citizen who booked sees the controls.
- If a save fails, keep what was typed and offer a retry.
- **No guest can be removed once the event has started** (api PR #591, open). The API answers 409
  "The event has started, so its guest list can't change."; hide Remove from then on.
- **Removing someone who joined a public event** gives their spot back and tells them (api PR
  #591). Nothing changes for the web except showing the 200 as usual.

**Guests are told by the API** (no web screen needed, but the web's notifications list should
show these types; they carry `metadata.bookingId`, and the first two also `metadata.link`):
- `BOOKING_CANCELLED_GUEST`: the booking was cancelled by the citizen or declined by the host
  (api PR #586, open). Guests listed only by email get an email instead.
- `BOOKING_DATE_CHANGED_GUEST`: the booking moved to a new date (api PR #589, open, merges after
  #586).
- `PUBLIC_EVENT_REMOVED`: the host took someone who joined off the list (api PR #591). It has no
  link, since that person can't open the host's booking.

## 2. Close and reopen a guest list; the host sees a closed one

**What it does.**
- The citizen closes the list after a confirmation that explains what closing does. They can
  reopen it.
- A closed list shows as closed and can't be edited.
- The event's host sees the names on a closed list, read-only, without emails.
- On an open list, the host sees a "nothing to show yet" message.
- Unsaved guests must be saved before the list can be closed.

**API:**
- `POST /bookings/:id/finalize` closes the list.
- `POST /bookings/:id/reopen-guests` reopens it.
- `GET /bookings/:id` decides what each viewer gets:
  - **The citizen who booked, and admins:** everything.
  - **Anyone who may check guests in:** names, answers and check-in state, only once the list
    is closed.
  - **Everyone else:** only `attendeeCount`.

  The web shouldn't hide anything itself; it should show what comes back.
- **A closed list takes no new public joins** (api PR #595, open): the event leaves the free
  events list, and joining answers 409 `GUEST_LIST_CLOSED`, "The host closed this event's guest
  list." People who joined before keep their place. This matters to the web only once it has
  public events.

## 3. Guest list for the door team at check-in

**What it does.** After a booking's code is accepted at check-in, the door team sees that
booking's guests: name, answer, and checked in or not. Each guest is then checked in by
scanning or typing **their own** code, never by tapping their name. On an open list, the page
says there is nothing to show yet. Emails and phone numbers are never shown. Someone who isn't
allowed sees a friendly refusal, not raw error text.

**Who is on the door team:** the event owner, their Organizers and Check-in Helpers, and the
venue's staff on the day of the event.

**API:**
- `PATCH /bookings/check-in` with `{ ticketCode }` checks in the booking. The web already calls
  this from `creator-dashboard/_components/scanner`. The response includes the booking `id`.
- `GET /bookings/:id` returns the guest list (rules in item 2).
- `PATCH /bookings/attendees/check-in` with `{ ticketCode }` checks in one guest.
  - It returns 409 "Attendee already checked in" for a repeat scan.
  - It returns 404 for an unknown code.
  - **New refusals** (api PR #584, open), all 409, shown as they come:
    - "This booking was cancelled."
    - "This booking isn't confirmed or paid." (pending or disputed)
    - "It's too early to check guests in for this event." (more than 12 hours before it starts)
    - "This event is over." (more than 12 hours after it ends)
  - Two scans of the same code at once can't both succeed.
  - Checking in the whole booking (`PATCH /bookings/check-in`) is unchanged and has no time
    window.

**Web idea:** after a successful scan in the existing scanner, show the booking's guest list
under the result, with its own code field and scan button.

## 4. Supplier decline: reason, note, block the day

**What it does.**
- When a venue or Provider declines a request or leaves a booked event, a sheet asks **"Why
  can't {name} host this?"** It shows the event and date.
- Reasons:

  | `reason` value | Label on mobile |
  |---|---|
  | `already_booked` | Already booked that day |
  | `closed` | Closed that day (for gear and services: "Not available that day") |
  | `not_suitable` | Doesn't suit this event |
  | `other` | Something else |

- A note of up to 300 characters is optional, and required for `other`.
- For venues only, when the date is known, a checkbox reads **"Also block {date} on my
  calendar"**. It starts ticked for "Already booked" and "Closed".
- If blocking the day fails, the decline still stands and the venue is told to block the day
  from the calendar.
- The Event Foxer's booked-event page shows the Supplier's reason and note on the declined line.

**API:**
- `PATCH /event-transactions/:id/review` with `{ type, action: "reject" | "decline", reason?, note? }`.
  - The web's `reviewLineItem` (`features/event/api/marketplaceItems.ts`) sends only `cause`
    today.
  - `reason` and `note` are accepted only for `reject` and `decline`.
  - `cause` still works for older clients.
- Blocking the day: `POST /venues/:id/blocked-dates` with `{ date }`. The web already has
  `blockVenueDate`.
- On the booked event, read the declined line's `declineReason` and `declineNote`.

## 5. Venue coverage area instead of a drawn area

**What it does.** Creating and editing a venue offers six options (radio buttons, pick one):

| `coverageArea` value | Label | Meaning |
|---|---|---|
| `local` | Local | The immediate locality or barangay |
| `municipal` | Municipal | The municipality or town |
| `city` | City-wide | Throughout the city |
| `province` | Province-wide | Across the province |
| `national` | National | Throughout the country |
| `international` | International | Across countries |

The choice is read back on edit and shown on the public venue page. Mobile sends the pin as
`lat`/`lng` with no `boundary`, and shows no overlap warning.

**API:** `coverageArea` on venue create and update (optional, one of the six values).
`boundary` is still accepted.

**To decide with the team:** whether the web drops the polygon picker
(`venue-builder/VenuePolygonMapPicker.tsx`) like mobile did, or keeps both. Venues that were
drawn on the web keep their boundary either way.

## 6. Closed days while creating a venue

**What it does.** The venue owner picks the days the venue is closed as a step while creating
the venue. Booking already refuses those days.

**API:** after the venue exists, call `POST /venues/:id/blocked-dates` with `{ date }` for each
day; `DELETE /venues/:id/blocked-dates/:date` unblocks one. The web already has
`blockVenueDate`, `unblockVenueDate` and `fetchVenueUnavailableDates` in
`features/venue/api/venues.ts`; it only lacks the step in `venue-builder/`.

## 7. Payment amount comes from the server

This is an API change, not mobile work. It's live on API `staging` (api PR #561, merged
2026-12-02), so web checkout that sends an amount different from what's due is already
refused.

`POST /v1/payments/create-intent` (with `bookingId`) now decides the amount and currency itself:
the booking's total minus what's already paid, in the currency of the event's country.
- **`amount` and `currency` are optional.** If the web sends either and it differs from what's
  due, the API answers 409 `AMOUNT_MISMATCH` with "The amount to pay is X CUR".
- **Other refusals:**
  - 403: someone other than the citizen who booked tries to pay.
  - 409 `NOT_PAYABLE`: the booking isn't open, or it's already paid.
  - 409 `CURRENCY_MISMATCH`: a listing is priced in another currency than its country's.
- **A payment smaller than what's left** doesn't confirm the booking.

**Web change:**
- Stop sending the amount from checkout's own total (or send exactly what the booking says is
  due).
- Show the 409 messages as they come.
- Show what's left to pay on a half-paid booking.

## 8. Private or public when booking (behind a setting)

**What it does.** This only appears when the `PUBLIC_EVENTS` setting is on; it's off because
public events still need the team's agreement. With it on, booking gets a fourth step, "Who can
come?":
- Private is the default.
- Public asks for an event name (3–100 characters), a description (up to 1,000 characters) and
  the number of open spots.
- The guest list plus open spots can never exceed the booked guests, including when the guest
  count changes.
- The review step shows the choice, with Edit.
- The choice is saved once the booking exists; a failed save keeps it and offers a retry.

**API:**
- `GET /bookings/:id/visibility` reads the choice.
- `PUT /bookings/:id/visibility` saves it:
  - Private: `{ visibility: "private" }`.
  - Public: `{ visibility: "public", name, description, openSpots }`.
- Only the citizen who booked may call either.

This is the lowest priority until public events are agreed. Item 12 is the rest of public
events.

## 9. Event Foxer package status

**What it does.**
- **Events list:** each package shows a status line, for example "Draft · 2 of 3 Suppliers
  agreed · 1 declined", "Ready to send for review", "In review", "Live · 4 Suppliers agreed" or
  "Rejected". A declined or expired required Supplier is shown in red or amber.
- **Status screen:** a checklist of each required Supplier (accepted, waiting with days left,
  declined with reason, or expired), then Send for review, Admin review and Live. Optional lines
  are marked "not needed to publish".
- **Event space Home:** a "Packages waiting" card for packages waiting on a Supplier or the
  admin. It's hidden when there's nothing to show.

**API:** none new. It uses the package and line data the creator dashboard already loads.

The mobile issue said "the website" was out of scope, so check with the team whether the
creator dashboard should get this.

## 10. "Posting" progress bar

**What it does.** When a post is submitted, a bar labelled "Posting" fills with the real upload
progress, reaches 100% on success, and shows an error state if the upload fails.

**Web today:** `features/republic/components/ComposePostBox.tsx` only switches its button to
"Uploading...". Axios `onUploadProgress` on the upload call gives the percentage.

## 11. Shorter booking reference

Mobile shows a bare booking id as `#` plus its first 8 characters, centred on its own line. It's
display only; ticket codes are unchanged. The web shows `#` plus 12 characters
(`VenueBookingSuccessClient.tsx`, among others). Match it so a guest reading the reference out
gets the same text on both.

## 12. Public events: find and join, turn private, the owner agrees first

**Not on mobile `staging` yet:** mobile PRs #573, #575 and #576 and API PRs #581 and #582 are
open. Everything is behind the `PUBLIC_EVENTS` setting, off until the team agrees to public
events and its timings (24 hours for the owner to answer, a reminder at 12, 24 hours to pay, 24
hours to decide after a no; all API settings). Build it last, against the PRs.

The design is the canvas "FoxPassport: Public events and guest lists"
(https://claude.ai/artifact/RdAXGcYUFsof2yNodsQXpr, 28 phone screens in four rows; ask eyyannnn
for access).

### 12a. Citizens find and join free events (mobile #568, PR #573; API api#567, merged)

**What it does.**
- A list of free public events, and a row of them on Home.
- An event page: name, description, date, the area, spots left, who's hosting. The address and
  a ticket QR show only after joining.
- Join takes a spot and gives a ticket with its own code (used at the door, item 3). Leave gives
  the spot back.
- States: open, joined, full (points to other events), gone.

**API** (all signed in):
- `GET /bookings/public?page=&limit=` (limit up to 50): the list, with `pagination`.
- `GET /bookings/public/:id`: one event, with `joined`, `ticketCode` and `address` only for
  someone who joined.
- `POST /bookings/public/:id/join`: 201 with the event, now joined.
- `DELETE /bookings/public/:id/join`: leave.

**Refusals to show as they come** (409 unless noted): `EVENT_FULL`, `EVENT_CLOSED` (started,
unpaid or cancelled), `OWN_EVENT`, `ALREADY_JOINED`, `GUEST_LIST_CLOSED` (api PR #595). An
event the person can't see reads as 404: private, unlisted, or a host they blocked or who
blocked them (api PR #593).

### 12b. Turning a public event private, and the people who joined (mobile #570, PR #575; api PR #581)

**What it does.**
- **The host** (the citizen who booked) sees a public section on their booking: open spots, who
  joined, and a "Make private" action with a confirmation.
- **People who joined** are asked whether they're still going. A card on the event offers Stay
  or Leave. Not answering keeps their place.
- **The host** sees each answer on the guest list.

**API:**
- Making it private: `PUT /bookings/:id/visibility` with `{ visibility: "private" }` (item 8).
  The API then asks everyone who joined (`PUBLIC_EVENT_TURNED_PRIVATE`).
- Someone who joined answers: `POST /bookings/public/:id/answer` with `{ stay: true | false }`.
  `false` leaves, as above.
- The guest list on `GET /bookings/:id` carries `joinedAt`, `askedToStayAt` and
  `staysAfterPrivate` for each person who joined.
- The host can remove someone who joined, before the event starts (item 1, api PR #591).

### 12c. The venue owner (and the Event Foxer) agree before it goes public (mobile #571, PR #576; api PR #582)

**What it does.**
- **Booking:** choosing Public sends a request instead of paying. The citizen sees "Request
  sent" (for a package, "Waiting for everyone to agree", with each party's answer).
- **The venue owner,** and for a package the Event Foxer, get a request: event, date, booked
  guests and open spots. They can agree, change the terms (fewer open spots, house rules) or
  decline with a reason. Answer within 24 hours; a reminder comes at 12.
- **Changed terms:** the citizen accepts them, or books as private instead.
- **Everyone agreed:** the citizen pays within the time to pay, then the event is listed.
- **Declined, or no answer in time:** nothing was charged. Until the deadline (`decideBy`) the
  citizen can book it as private and pay, ask again with new terms, or find another venue.
  After that the booking is cancelled.

**API:**
- **The party's side:**
  - `GET /public-agreements`: requests waiting for this person's answer.
  - `POST /public-agreements/:id/agree`.
  - `POST /public-agreements/:id/decline` with `{ reason? }` (up to 300 characters).
  - `POST /public-agreements/:id/counter` with `{ openSpots?, notes? }` (at least one; notes up
    to 500 characters).
- **The citizen's side:**
  - `GET /public-agreements/booking/:bookingId` returns:
    - `status`: `none`, `waiting`, `countered`, `agreed`, `declined` or `expired`.
    - `payBy` and `decideBy`.
    - `parties`: each with its role, first name, answer, proposed terms, reason and deadline.
  - `POST /public-agreements/booking/:bookingId/accept` accepts changed terms.
  - **Ask again:** `PUT /bookings/:id/visibility` with public terms again. The old terms are
    gone after a no, so the citizen fills them in again.
  - **Book as private:** `PUT /bookings/:id/visibility` with `{ visibility: "private" }`, then
    pay.
- **Paying:** `POST /v1/payments/create-intent` (item 7) answers:
  - 409 `AWAITING_AGREEMENT` until everyone agreed.
  - 409 `PAY_DEADLINE_PASSED` after the time to pay.

**Notifications to show** (`metadata.bookingId` on each; some also have `metadata.link`):
`PUBLIC_EVENT_AGREEMENT_REQUESTED`, `PUBLIC_EVENT_AGREEMENT_REMINDER`,
`PUBLIC_EVENT_AGREEMENT_COUNTERED`, `PUBLIC_EVENT_AGREED`, `PUBLIC_EVENT_AGREEMENT_DECLINED`,
`PUBLIC_EVENT_AGREEMENT_EXPIRED`, `PUBLIC_EVENT_PAY_LAPSED`, `PUBLIC_EVENT_DECIDE_LAPSED`,
`PUBLIC_EVENT_TURNED_PRIVATE`, `PUBLIC_EVENT_REMOVED`.

**Left out on mobile too:** search, filters, a photo, sharing and reporting on the list (no API
data); a "Left" count for the host; a menu entry for the owner's requests (mobile reaches them
from the notification only).

---

## Already on the web (no work)

- Years of experience capped at 30, with a CV-backed claim up to 50 (web app#441).
- Role applications outside the Philippines (`tinCountry` in `FoxerApplicationClient`).
- Service and gear listing preview (web app#405).
- Post counts (web app#303).
- Opening a shared post from a chat.
- Flexible or non-refundable cancellation.
- Venue drafts.
- Picking several venue photos at once.
- The mobile#537 items: inbox line for sent posts, venue on event cards, phone country code.

## Mobile only (nothing to port)

- Android keyboard after switching apps.
- Camera capture in role applications.
- Deep links.
- Offline Home cache.
- Swipe to remove saved posts.
- Bottom-sheet and other phone-specific layout polish.

## Not checked, ask the team

These are the rewards screens from RR-6 and RR-7: the daily login card, Challenges, and Citizen
Milestones journeys. The web has none of them under those names. The web's rank badges issue,
app#221, is closed, but I didn't find badge components in the code. Rewards work was planned
per platform (RR-4 for web), so these may be deliberately mobile-only.

## Test data

`pnpm seed:door-guests` in the API ([api PR #565](https://github.com/FORHU/fox-passport-republic-api/pull/565), merged) seeds data
for items 1–3 and 7: a running event, a closed and an open guest list, door-team accounts,
guest codes, and one unpaid and one half-paid booking. The command prints every login.

With api PR #584 merged, the running event's guests check in as before; the next-month
bookings are unpaid, so their guests are refused at the door, which is the new rule.
