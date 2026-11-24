---
title: Every Provider added to a package gets a request (architecture)
status: active
updated: 2026-11-24
created_by: eyyannnn
updated_by: []
---

# Every Provider added to a package gets a request

Issues: api#459, mobile#493 (parent api#458). Stacked on `feat/package-invite-decline-reasons` (api#453; mobile#491 not yet in a PR).

## Today

- `attachAsset` / `attachService` / `attachVenue` make a plain line unless the caller sends `matchedAt` (the match-search flow). The mobile studio never sends it, so its lines never ask the Provider.
- A line's price is always the listing's own price (venue: the affiliation's agreed price), never one the Event Foxer sends (#264 C6).
- A venue can only be attached by its Mayor or an Event Foxer with an approved affiliation (`template:attach`).
- The mobile studio removes and re-adds a line whose price or optional flag changed; there is no route to change a line.
- "Partner" already exists for replacements (`EventEditSvc`): an approved venue affiliation, or a listing that accepted one of this Event Foxer's matches (`accepted`/`secured`).

## Change

- **Attach = request, venues and Providers alike** (developer, 2026-11-24). Every attach with a listing sets `matched: true`. Its `matchRequestStatus`:
  - `accepted` (with `respondedAt`) when the listing is the Event Foxer's own, or a partner: a venue whose Mayor approved an affiliation with `template:attach` (at the affiliation's agreed price), or a listing that accepted one of this Event Foxer's matches before (`acceptedMatchListings`, shared with `EventEditSvc`);
  - `pending` otherwise.
  - **Any live venue can be invited**: the affiliation is no longer required to attach a venue (it only makes a partner). Another Mayor's venue must be `available`.
  - `matchedAt` stays optional; `validateMatchData` runs only when it is sent (unchanged). `matchConstraint` stays `NONE` unless the match-search flow sets it.
- **Booking** counts a line as agreed only when it is matched and accepted or secured (`hasAgreed`), for ADR 0010's ask-first and a venue line starting `approved`.
- Not done: idempotent re-attach (the web may attach the same gear twice on purpose; mobile edits in place instead).
- **Edit in place:** `PATCH /event-templates/:id/{assets|services|venues}/:itemId` with `{ isOptional }`. Only the optional flag; price follows the listing. The answer is kept.
- Template cache cleared on each change (existing pattern).

## Collisions

- `bookFromTemplate` reads `matched` for ADR 0010 auto-booking; lines will now be `matched` while still pending. Out of scope here: the submit/live rule (api#461) makes guests book only accepted lines. Until then `AUTO_BOOK_MATCHED_ONLY` is off, so booking is unchanged.
- The open-slots query (`matched: false`, no listing) is unaffected: slots have no listing.
- The web builder uses the same attach routes; it gets requests too (intended).

## Mobile

- Studio save: attach new items (now requests), `PATCH` changed optional flags, remove removed items; no remove and re-add. Reload the package's answers after save so new lines show Waiting or Accepted.
- `keptInvites` is no longer needed once lines are edited in place (answers come back from the API).
