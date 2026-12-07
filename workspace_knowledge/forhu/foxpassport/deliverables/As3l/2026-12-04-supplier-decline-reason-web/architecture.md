---
title: Supplier decline on web (reason, note, block the day) Feature Architecture
status: active
updated: 2026-12-04
created_by: As3l
updated_by: []
---

# Supplier decline on web (reason, note, block the day) Feature Architecture

Feature in `fox-passport-republic-app` on branch `feat/supplier-decline-reason` (from `origin/staging` `40f09cb7`). No issue is linked (the developer chose not to create one). Web parity with mobile#511/#513; the API side is api#476 (merged to `staging` 2026-11-25).

## 1. Overview and objective

When a venue or Provider declines a request or leaves a booked event, a dialog asks "Why can't {name} host this?" and shows the event and date. There are four reasons, an optional note (up to 300 characters, required for "Something else"), and, for venues with a known date, "Also block {date} on my calendar". The box starts ticked for "Already booked" and "Closed". The Event Foxer's booked-event page shows the Supplier's reason and note on the declined line.

| `reason` | Label |
|---|---|
| `already_booked` | Already booked that day |
| `closed` | Closed that day (venue) / Not available that day (gear, services) |
| `not_suitable` | Doesn't suit this event |
| `other` | Something else |

## 2. Existing state (verified 2026-12-04 on `origin/staging`)

- **API, no change needed:**
  - `PATCH /event-transactions/:id/review` `{ type, action, cause?, reason?, note? }`. `reason`/`note` are only accepted for `reject`/`decline`; `note` is trimmed, max 300, required for `other`, and **forbidden without a `reason`**. A `reason` of `already_booked` is mapped to `cause: "busy"` on the server; `cause` still works for older clients.
  - Stored in `event_{asset,service,venue}_transactions.declineReason` (`SupplierDeclineReason` enum) and `declineNote` (`VARCHAR(300)`).
  - `GET /event-transactions/event/:eventId` and `GET /event-transactions/needs-attention` return `declineReason`/`declineNote` on rows that need replacing because the Supplier said no (null otherwise).
  - `POST /venues/:id/blocked-dates` `{ date }` (ISO date, stored as UTC midnight).
  - `GET /event-transactions/provider` venue rows use Prisma `include`, so they carry `venueId` and `event.startAt`.
- **Web, missing:** `reviewLineItem` sent only `cause`; the marketplace requests page declined a booked line with a two-button confirm ("Decline" / "I'm busy then") and rejected a pending request at once; the booked-event types and panel had no reason or note; `blockVenueDate` was unused here. `canDeclineBooked` also hid Decline on a booked line with no booking attached, which the API (`assertNotPaid`) and mobile (`canDecline`) allow.

## 3. Design

- `features/event/api/marketplaceItems.ts`: `SupplierDeclineReason`, `SUPPLIER_DECLINE_REASONS`, `SUPPLIER_DECLINE_NOTE_MAX`; `reviewLineItem(id, type, action, answer?)` sends `{ reason, note? }` for reject/decline (a blank note is left out); `ProviderLineItem.venueId`.
- `shared/lib/eventEdit.ts`: `supplierDeclineReasonLabel(reason, kind)` and `localDay(iso)` (the event's local calendar day, `YYYY-MM-DD`, the same key the venue calendar uses).
- `features/event/components/SupplierDeclineDialog.tsx` (new): Radix Dialog with the reason radios, note with counter, venue block checkbox. Pending disables it; a rejected submit keeps it open.
- `app/foxer/marketplace-requests/.../ProviderMarketplaceRequestsClient.tsx`: both Decline buttons (pending request → `reject`, booked line → `decline`) open the dialog. After a successful decline with the box ticked, `blockVenueDate(venueId, localDay(startAt))` runs on its own; if it fails the decline stands and a warning says to block the day from the calendar.
- `shared/types/eventEdit.ts` + `features/event/components/booked/BookedSuppliersPanel.tsx`: the declined line shows `{label}: "{note}"` under the existing red reason line.

## 4. Collision analysis

- `reviewLineItem`'s 4th argument changes from `cause` to `answer`. The only other caller, `EventLineItemsPanel` (`cancel`), passes no 4th argument; nothing else imports `DeclineCause`.
- `canDeclineBooked` now allows a line with no booking attached or an unpaid one (parity with the API and mobile); `isPaidBooked` is unchanged.
- The "I'm busy then" button goes away; "Already booked that day" replaces it (the server maps it to busy, so the host's existing "Busy with another booking" label still shows).
- No routing, caching or auth change. All data is client-side and un-cached.

## 5. Known limits

- Multi-day events block only the start day, as mobile does.
- The day blocked is the event's start day in the viewer's time zone (same as the venue calendar).
