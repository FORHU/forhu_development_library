---
title: Private Place and invitation journey - Web design review
status: active
created: 2026-12-20
updated: 2026-12-20
created_by: rmValdez
updated_by: [rmValdez]
---

# Private Place and invitation journey: Web design review

For the owner and Ian. Each page was opened in a browser at 1280 and 360 pixels wide, most of them in both dark and light mode, against the api#841 branch on a local test database. Presentation fixes are in [app#606](https://github.com/FORHU/fox-passport-republic-app/pull/606) (`33eb0d5d`) and [mobile#737](https://github.com/FORHU/fox-passport-republic-mobile/pull/737) (`0c9b7144`). Missing features are listed below and were not built.

**Privacy held on every page.** Only the booker, a linked guest and the host saw the address. It was never sent for a pending, ended or cancelled booking, to a stranger, or on a public page. No page scrolled sideways.

## What was found and fixed

| Area | Problem | Now |
|---|---|---|
| Booking details | A lost connection said "Booking Not Found", so "Try Again" never showed | Failure and not-found are separate, and "Try again" loads again |
| | Nothing said why an address was missing after the event or a cancellation | One sentence says why |
| | An invited guest saw the invoice, the booker's email, the total and "Message Guest" | Hidden for guests |
| | The entry ticket was below the invoice | Right after "Where" |
| | No time of day for an event at a private Place | Start and end times, as on Mobile |
| Guest management | Add and remove were offered after the API stops accepting them | Read-only once cancelled or over; no removal once started. Same fix on Mobile |
| | A reopened list hid the answers guests had given | Shown, with "Resend" while the event is to come |
| | An invited guest was told "You'll see the names once it is closed" | "You're on this guest list. The other names stay private." |
| Directions | "Open in Maps" was a small text link | A full-size button |
| My places | No way back, no retry, a bare empty page, tiny Delete, no word on what deleting does | All added; the delete text matches Mobile |
| Event Studio | Title, attendees and description had no label for screen readers; invisible calendar icons in light mode | Fixed |
| | Editing a package didn't say it is held at a private Place | A note names the Place and says how to change to a venue |
| Public package page | On phones the Place's name was missing, and nothing said who gets the address | Both shown, also on desktop |
| | Phones showed "+42 curated" with made-up faces | Removed |
| Booking list | An invited guest only read "No bookings yet" | Also says to open the event from the invitation or notifications |

## Missing features, for separate approval

None of these exist on Web or Mobile unless the table says so. In suggested order:

| # | Missing | What exists | Why it matters |
|---|---|---|---|
| 1 | Guests confirming they have seen a move | API: `POST /places/location-changes/:id/acknowledge` | The notification asks them to confirm, and no app lets them |
| 2 | Moving a booked event to another Place | API: `POST /places/event/:eventId/location` | Build with number 1 |
| 3 | Invited guests finding their events again | Both apps list only bookings a person made. Mobile shows the personal QR used at the door; Web doesn't | A guest needs the original link or a notification, and the mobile app for the QR |
| 4 | The admin's private address grant | API: `POST /places/:id/address-grants`, 60 minutes, audited | Admins can't use decision D3 without calling the API |
| 5 | Editing a Place | API: `PATCH /places/:id` | A typo means deleting and adding again |
| 6 | A full package page on phones, Web only | Desktop shows contents, description, location and cancellation policy | Phones show only name, place, price and "Reserve" |
| 7 | Choosing a Place while editing a package, Web only | Possible when creating one | The owner can leave a Place but not pick one |

Two smaller API points for Ian:

- `GET /bookings/:id` still sends an invited guest the booker's email and the total. Web no longer shows them, but the API should stop sending them.
- Adding guests is not refused on a cancelled or completed booking. Both apps now hide it.

## Not covered

- No real payment or real photos: test data only.
- The admin area was opened only to confirm that there is no address screen.
- The browser's own screen reader was not used; labels, headings and button sizes were checked in the page.
