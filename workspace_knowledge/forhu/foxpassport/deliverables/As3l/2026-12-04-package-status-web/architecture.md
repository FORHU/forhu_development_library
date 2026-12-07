---
title: Event Foxer package status on the web Feature Architecture
status: active
updated: 2026-12-04
created_by: As3l
updated_by: []
---

# Event Foxer package status on the web Feature Architecture

This work is in `fox-passport-republic-api` and `fox-passport-republic-app`, on branch `feat/package-status-web` in each. The api branch was created from `origin/staging` at `f21840f` and the app branch at `efb5f65f`. No issue is linked; the developer chose not to create one. It brings the mobile feature (mobile#509, PR mobile#510, on mobile `staging` as `6a5014d`) to the creator dashboard.

## 1. Overview and objective

Event Foxers on the web see where each package stands:

- a status line on each package in the events list;
- a status page with each Supplier's answer, then Send for review → Admin review → Live;
- a "Packages waiting" card on the dashboard home.

While checking the API, the developer found that any signed-in user could read anyone's draft packages, Supplier decline reasons and notes included. They chose to close that gap in this task.

## 2. Existing state (verified 2026-12-04 on `origin/staging`)

### API

- `GET /event-templates?ownerId=` (list) and `GET /event-templates/:id` (detail) only need sign-in. `ownerId` is just a filter, and the detail checks no owner.
- Each line (`templateVenues`, `templateAssets`, `templateServices`) comes back with every column: `matched`, `matchRequestStatus` (`pending | accepted | declined | secured | expired`), `declineReason`, `declineNote`, `requestedAt`, `remindedAt` and `isOptional`. It also carries its listing, with `venue.mayorId`, `asset.ownerId` and `service.ownerId`.
- The template has `status` (`draft | pending | published | rejected | archived`) and `rejectionReason`.
- A request expires 3 days after `requestedAt` (`REQUEST_TTL_MS`, `package-request-sweep.service.ts`). An hourly sweep marks it `expired`. There is no `expiresAt` field.
- `POST /event-templates/:id/submit` returns 409 `SUPPLIERS_NOT_READY` unless every required line is `accepted` or `secured`.
- The list and detail are cached in Redis for 120 s. Every write clears the cache.

### Web

- The events card (`EventsSection`) shows a status badge and a venue note that never appears, because `venueConfirmation` isn't sent (api#165).
- There is no status page and no "Packages waiting" card.
- The template line types carry no answer fields.
- The closest existing view is the passport "My Requests" tab (`PassportMatchesTab`), which groups requests by package but doesn't say what's needed to publish.

## 3. Design

### API: who can read a package

A template can be read by:

- its owner;
- an admin (`admin:access`);
- the owner of a listing on one of its lines (a Supplier). The web match page reads another Foxer's package by id;
- anyone signed in, once it's `published`.

Anyone else gets 404 "Template not found", as `browsePublicById` does, so an id doesn't reveal that a package exists.

The list adds `status: published` unless the caller is an admin or asks for their own `ownerId`. Callers other than the owner or an admin get lines without `declineReason`, `declineNote`, `requestedAt` or `remindedAt`.

The check lives in the service layer, as the repo's RBAC rule asks for routes guarded only by sign-in.

### Web

- `features/event/lib/packageStanding.ts` is a pure TypeScript port of mobile's `PackageStanding` and `LineInvite`. It covers each line's answer, days left (requested + 3 days), the stage and the status line.
- The events card shows the status line in red when a required Supplier declined, amber when one expired, and adds a "See status" link.
- `/creator-dashboard/events/[id]/status` holds the checklist, the steps, and the actions: Message, Open in builder and Send for review.
- `PackagesWaitingCard` sits on the dashboard home (desktop and mobile). It fetches up to 50 packages itself, because the home list shows 5.

## 4. Collision analysis

- **Mobile:** reads only its own packages (`ownerId` = self, `/:id` of its own), so nothing changes. Supplier invites use `/event-templates/matches/*`, which are untouched.
- **Web match page** (`/match/[foxerId]`): reads another Foxer's template by id. It keeps working for published packages and for Suppliers on the package.
- **Web search** (`useSearch`, `/event-templates` with no filter): unused today. It would now return published packages only.
- **Cache:** the list's cache key comes from its filters, so the forced `status` keeps owner and public lists apart. The redaction runs after the cache, so cached rows are never redacted.
- **Open web PRs:** app#484 (booking visibility) and app#481 (checkout) don't touch the events card or the dashboard home.

## 5. Known limits

- The 3-day window is copied from the API, which doesn't send it. A line can show "0 days left" for up to an hour before the sweep marks it expired.
- The events list can lag up to 120 s behind a Supplier's answer; the status page reads the detail endpoint.
