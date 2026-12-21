---
title: Reel I'm in opens the package Architecture
status: active
updated: 2026-12-18
created_by: eyyannnn
updated_by: []
---

# Reel I'm in opens the package: architecture

Two repositories, one small field.

## API (api#824, PR #827)

- `src/modules/feed/feed.repository.ts`: the post `event` select also reads `template { id, isPublic, status }`.
- `withPackageId`, called from `hideDeletedAuthor` (every feed read and the new-post broadcast go through it), replaces `template` with `templateId`: the id when the package is public and published, otherwise `null`. The raw template is never sent.
- No schema change, no new endpoint.

## Mobile (mobile#708, PR #710)

- `Post.packageId` reads `event.templateId`.
- `PostActions.openListing`: an event post with a package pushes `RouteNames.eventById(packageId)` (`OpenByIdPage` → `EventDetailPage`, loaded from `GET /event-templates/browse/:id`); without one, `scheduledEventDetail` as before.
- From Package details, the existing I'm in pushes `RouteNames.book` with `EventBookingArgs`, whose first step is the date.

## Collisions

- api#816 ("a reel on a package") is the wider proposal; this covers only reel → package and needs no decision on linking posts to packages directly.
- An older app ignores `templateId`; a new app on an older server gets `null` and keeps the read-only page.
