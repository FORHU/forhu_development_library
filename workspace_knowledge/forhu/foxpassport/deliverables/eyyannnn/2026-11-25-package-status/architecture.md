---
title: Event Foxer package status (architecture)
status: active
updated: 2026-11-25
created_by: eyyannnn
updated_by: []
---

# Event Foxer package status

Issue: mobile#509. Mobile only; no API change. Builds on the package builder (mobile#495, #507) and api#469.

## Decision (developer, 2026-11-25)

The canvas's "Waiting to publish" screen shows "Approved, waiting for 1 Supplier". Under api#469 a package is sent for review only once every required Supplier accepted, so that state can't happen. The status screen follows the real order: **Suppliers answer → Send for review → Admin review → Live**.

## Data (already sent by the API)

- `GET /event-templates?ownerId=…` (Events list, Overview) includes `templateVenues`, `templateAssets`, `templateServices` with `matched`, `matchRequestStatus`, `declineReason`, `declineNote`, `requestedAt`, `isOptional`, and the listing (`venue.mayorId`, `asset.ownerId`, `service.ownerId`). The list is cached server-side for a short time, so the status screen reads `GET /event-templates/:id` for fresh answers.
- Template `status`: `draft`, `pending`, `published`, `rejected`, `archived`.

## Mobile

- **Domain** `spaces/domain/package_standing.dart`: `PackageStanding` from a template row: each line (name, kind, required, Supplier id, `LineInvite?`; a line that is not an invite counts as accepted), counts, waiting lines, lines needing action (declined or expired, required), soonest days left, `readyToSubmit` (draft and every required line accepted), and a `stage` (building, ready, inReview, live, rejected, archived). `SpaceListing` gains an optional `package` read from event-template rows.
- **Events list:** `ListingCard` takes an optional detail line; the Events tab shows the standing ("2 of 3 agreed · 1 declined", "Waiting for Sky Hall · 2 days left", "Ready to send for review"). The event sheet gains "See status".
- **Status screen** `PackageStatusPage` (route `/space/event/packages/:id/status`): a stage header, the checklist of lines (required first, optional marked "not needed to publish"), then Send for review → Admin review → Live. Actions: Message a waiting Supplier (the route passes an `onMessage` callback, as the citizen profile route does, so `spaces` doesn't import `messages`), Open in builder (swap or remove there), Send for review when ready (existing `submitEvent`).
- **Overview (Home):** "Packages waiting" rows in Needs you: one per package waiting on a Supplier, needing a swap, or ready to send, each opening the status screen. The plain "N drafts" row counts only drafts not already listed.

## Collisions

- `ListingCard` is shared with venues: the new parameter is optional, so venue lists don't change.
- `SpaceListing.props` gains `package`; equality changes only for event rows.
- Overview: the drafts row now counts drafts not listed as waiting.
