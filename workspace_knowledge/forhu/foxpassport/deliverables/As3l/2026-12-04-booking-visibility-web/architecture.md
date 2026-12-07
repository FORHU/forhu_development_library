---
title: Who can come? (private or public) when booking on the web Feature Architecture
status: active
updated: 2026-12-04
created_by: As3l
updated_by: []
---

# Who can come? (private or public) when booking on the web Feature Architecture

This feature is in `fox-passport-republic-app`, on branch `feat/booking-visibility`, created from `origin/staging` at `62ce5346`. No issue is linked; the developer chose not to create one. It brings the web up to mobile, which shipped the same feature in mobile#561. Public events are the lowest priority until the team agrees to them.

## 1. Overview and objective

While booking, the citizen picks who can come: **Private** (the default) or **Public**. A public event has a name (3–100 characters), a description (up to 1,000 characters) and a number of open spots. The guest list plus the open spots can never be more than the booked guests. The section shows only when the `NEXT_PUBLIC_PUBLIC_EVENTS` setting is `true`.

## 2. Existing state (verified 2026-12-04 on `origin/staging`)

**API: built, no change needed** (api#547, api#577, api#578).
- `GET /bookings/:id/visibility` and `PUT /bookings/:id/visibility` (`booking.routes.ts:56-57`, `modules/booking-visibility/*`). Only the booker can call them; anyone else gets 404.
- PUT body: `{ visibility: "private" }`, or `{ visibility: "public", name, description, openSpots }`. Joi checks: `name` 3–100 characters, `description` 1–1000, `openSpots` an integer of at least 1.
- GET answers `data: { visibility, name, description, openSpots, maxOpenSpots }`. `maxOpenSpots` is `guestCount` minus the people on the guest list.
- The server refuses:
  - `409 TOO_MANY_OPEN_SPOTS` when the open spots don't fit.
  - `409` "can no longer be changed" for a booking that is cancelled or has already started.
- When the guest count goes down, `fitToGuests` lowers the open spots, or makes the event private when none fit.
- **Agreement and payment (api#578):**
  - Saving a public listing asks the venue owner, and for a package also the Event Foxer, to agree.
  - Payment is refused with `409 AWAITING_AGREEMENT` until they agree, and with `PAY_DEADLINE_PASSED` once the time to pay is over (`payment.service.ts:161-180`).
  - The payment check does **not** depend on the server's `PUBLIC_EVENTS` setting, but the request to the owner does. So the web setting must be on only where the API has `PUBLIC_EVENTS=true`. Otherwise a public booking could never be paid.

**Mobile (the reference, mobile#561):**
- `lib/shared/visibility/event_visibility.dart`: the model, its limits, `fits(room)` and `toJson`.
- `who_can_come_step.dart`: two option cards, a name field, a description field and an open-spots stepper.
- `booking_flow_page.dart`:
  - A "Who can come?" step, and a Review row with Edit.
  - For Public, the button reads **Send request**. The booking is created and the choice is awaited, then the citizen goes to the agreement page.
  - If the save fails, a toast says "We couldn't send your request. Try again." Pressing again reuses the same booking.

**Web: missing.**
- Nothing calls `/visibility`.
- `lib/guests.ts:102-113` already subtracts `publicListing.openSpots` from the guest limit on the booking page.

## 3. Design

- **Setting:** `publicEventsOn()` in `src/features/booking/lib/publicEvents.ts` reads `NEXT_PUBLIC_PUBLIC_EVENTS === "true"` at build time.
- **Rules in one pure module** (`lib/visibility.ts`): `roomFor`, `fits`, `pick`, `step`, `toPayload` and `fromResponse`. Both pages use the same rules.
- **UI:** `components/visibility/WhoCanCome.tsx` is a controlled component (`value`, `onChange`, `room`, `listed`).
- **Package page** (`BookingConfigurationClient.tsx`):
  - The section sits after "Who's Coming?", with `room = guests - guestList.length`.
  - A summary row shows the choice, with Edit.
  - Proceed is disabled while the choice doesn't fit.
  - Public: the button reads "Send request". It runs `bookFromTemplate`, saves the guests as today, awaits `saveBookingVisibility`, then goes to `/booking/:id`.
- **Venue page** (`VenueBookingClient.tsx`):
  - The same section, with `room = guestCount`, because this page has no guest list.
  - Public: `bookVenueDraft`, then the awaited save, then `/booking/:id`. This takes priority over the over-capacity approval path.
- **Retry without a second booking:** the page keeps `{ bookingId, key }`, where the key is built from the date, guests and items. Pressing again with the same key only retries the save.
- **Booking page:** `BookingVisibilityCard` is shown to the booker only, when the setting is on. It reads the choice through `useBookingVisibility` (react-query) and shows the waiting-for-the-owner note when Public.
- **Checkout:** when the payment intent is refused with `AWAITING_AGREEMENT` or `PAY_DEADLINE_PASSED`, `CheckoutClient` and `VenueCheckoutClient` show the server's message and a link to the booking instead of Try again.

## 4. How it integrates

- **Shared state:** the package page's guest list (component state) and `useUnsavedGuestsStore`. The guests are still saved in the background. Guests and open spots are each checked against `guestCount` under the booking row lock, so the order the two saves arrive in doesn't matter.
- **Collision:** `fix/payment-amount-from-server` (app#481) also edits `CheckoutClient`, `VenueCheckoutClient` and `VenueBookingClient`. Whichever PR merges second resolves the conflicts.
- **Out of scope:**
  - The agreement page: proposals, asking again, and paying after the owner agrees.
  - Changing the choice after booking.
  - Public event listings and joining.

## 5. Flow

```mermaid
sequenceDiagram
  participant C as Citizen (web)
  participant W as Booking page (package or venue)
  participant A as API
  C->>W: Picks Public, name, description, open spots
  W->>W: fits(visibility, room)? else button disabled
  C->>W: Send request
  W->>A: POST /bookings/from-template or /bookings/draft
  A-->>W: booking id
  W-->>A: PUT /bookings/:id/attendees (guests, not awaited)
  W->>A: PUT /bookings/:id/visibility {public, name, description, openSpots}
  A->>A: lock row, check room, save listing, ask venue owner (api#578)
  alt saved
    W->>C: /booking/:id: Public, waiting for the venue owner
  else failed
    W->>C: toast, form kept; Send request again reuses the booking
  end
```
