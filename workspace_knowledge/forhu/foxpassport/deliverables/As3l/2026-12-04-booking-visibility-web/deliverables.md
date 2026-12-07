---
title: Who can come? (private or public) when booking on the web Deliverables
status: active
updated: 2026-12-04
created_by: As3l
updated_by: []
---

# Who can come? (private or public) when booking on the web Deliverables

## 1. Deliverables

- The `NEXT_PUBLIC_PUBLIC_EVENTS` setting, documented in `.env.example`.
- `lib/visibility.ts` (the rules) and `lib/publicEvents.ts` (the setting), with unit tests.
- `fetchBookingVisibility` and `saveBookingVisibility` in `api/bookings.ts`, with their types.
- `components/visibility/WhoCanCome.tsx`, with a component test.
- The "Who can come?" section, summary row and Send request on the package page and the venue page.
- `BookingVisibilityCard` on the booking page, read through `useBookingVisibility`.
- Checkout messages for `AWAITING_AGREEMENT` and `PAY_DEADLINE_PASSED`.

## 2. Steps

### Phase 1: Contracts
- [ ] Types for the GET answer and the PUT body in `types/booking.types.ts`.
- [ ] `fetchBookingVisibility` and `saveBookingVisibility` in `api/bookings.ts`.

### Phase 2: Server
- No change. The API on `staging` already has the endpoints and rules (architecture §2).

### Phase 3: Web
- [ ] Add `publicEventsOn()` and the `.env.example` entry.
- [ ] Add `lib/visibility.ts`: `PRIVATE`, the limits, `roomFor`, `fits`, `pick`, `step`, `toPayload` and `fromResponse`.
- [ ] Add `WhoCanCome.tsx`: option cards, name, description with a character count, the stepper, and the no-room and too-many-spots warnings.
- [ ] Package page:
  - The section and summary row with Edit.
  - Disable the button while the choice doesn't fit.
  - Send request: create the booking or reuse it, save the guests, await the visibility save, then go to the booking page. On failure, show a toast and keep everything.
- [ ] Venue page: the same, with the room equal to the guest count. Public takes priority over the approval path.
- [ ] `useBookingVisibility` and `BookingVisibilityCard` on `BookingDetailClient`, for the booker only.
- [ ] `CheckoutClient` and `VenueCheckoutClient`: for the agreement codes, show the message and a link to the booking.

### Phase 4: Checks
- [ ] `pnpm validate`, `pnpm lint`, `pnpm type-check`, `pnpm test` and `pnpm build`, run from an uppercase `C:\` working directory.
- [ ] `/code-reviewer`.

### Phase 5: Delivery
- [ ] PR to `staging`: `feat(booking): who can come, private or public (web parity with mobile#561)`. PR mode `auto` (ready). The PR is never merged by the agent.
- [ ] Manual browser check (§4).

## 3. Acceptance criteria

- With the setting off, nothing changes: no section, and the button still reads "Proceed to Payment".
- With it on, Private is selected by default and the booking path is the same as today.
- Public needs a name of 3–100 characters, a description of 1–1,000 characters, and 1 to `room` open spots, where `room` is the booked guests minus the guest list.
- Changing the guest count or the guest list so that the open spots no longer fit shows a warning and disables the button.
- The summary shows the choice, and Edit goes back to the section.
- Public: Send request creates the booking and saves the choice, then opens the booking page, which shows Public and the waiting note.
- A failed save keeps the choice, and pressing again retries it on the same booking.
- On the booking page, only the booker sees the choice.
- Checkout for a booking that is waiting on the owner shows the server's message and a link to the booking.

## 4. Manual browser test

Run the local API with `PUBLIC_EVENTS=true`, and the app with `NEXT_PUBLIC_PUBLIC_EVENTS=true`. Test data: `prisma/seeder/public-events-scenario.seeder.ts`.

1. Setting off: the section isn't shown.
2. Private package booking: checkout works as before.
3. Public package booking with 5 guests and 2 listed:
   - Open spots go up to 3.
   - Lowering the guests to 3 shows the warning and disables the button.
   - Send request opens the booking page, which shows Public.
   - `GET /bookings/:id/visibility` returns the saved choice.
4. Public venue booking: open spots go up to the guest count, and the rest is the same.
5. Stop the API and press Send request: a toast appears and the form is kept. Start the API and press again: only one booking is created.
6. Open `/checkout` for that public booking: the waiting message and a link to the booking appear.
