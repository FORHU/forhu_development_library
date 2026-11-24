---
title: Open packages and applications (architecture)
status: active
updated: 2026-11-24
created_by: eyyannnn
updated_by: []
---

# Open packages and applications

Issues: api#460, mobile#494 (parent api#458). Stacked on `feat/package-provider-requests` (api#466, mobile#504). Design: canvas "Supplier Booking Requests", page "Open packages".

## Decisions (developer, 2026-11-24)

- A created package is open: Providers, Venue Foxers and Event Foxers can see it; citizens never do.
- Venues and Providers work the same way: they apply with one of their listings, or the Event Foxer invites them.
- A spot that is taken can't be applied for: one venue per package; for gear and services, one per category. A waiting or accepted line takes the spot; a declined or removed one frees it.

## Status

No new template status. `draft` is the open, team-building state (labelled **Open** in the apps); `pending` is in review, `published` is live. A new enum value would touch every check that gates submit and every client's `isDraft`. What changes is who can see a `draft`.

## Data

New model `PackageApplication` (`package_applications`):

- `id`, `templateId` (cascade), `applicantId` (User), `kind` (`asset` | `service` | `venue`), `listingId`, `message?`, `status` (`pending` | `accepted` | `declined` | `withdrawn`), `declineReason?` (`MatchDeclineReason`, reused), `declineNote?`, `respondedAt?`, `createdAt`, `updatedAt`.
- Index on (`templateId`, `status`); one waiting application per listing and package (checked in the service; a partial unique index is not portable through Prisma).

## Spots

A spot is a key: `venue`, or `asset:<asset.category>`, or `service:<service.category>`.

- **Taken** when the package has a line of that key whose `matchRequestStatus` is not `declined`.
- **Open** otherwise. The list of open spots shown to applicants is the keys of the applicant's own listings that are not taken (a package has no fixed list of "needed" spots in this slice).

## API

All under `/v1/package-applications`, `authenticate`; each route carries `requirePermission` or `requirePermissionAny` (the RBAC scanner now counts `requirePermissionAny`, ceiling lowered to 173).

- `GET /open` (`requirePermissionAny` template, venue, asset or service manage): `draft` packages of other owners, newest first, filter `category`, `city`; each with its taken spot keys and, for the caller, whether they applied.
- `GET /open/:id`: one open package, its lines (name, kind, spot key, status) and the caller's applications.
- `POST /open/:id/applications` `{ kind, listingId, message? }`: caller must own the listing (venue: Mayor); listing live; package `draft` and not their own; spot not taken; no waiting application for that listing. Creates `pending`; notifies the owner.
- `DELETE /open/:id/applications/:applicationId`: applicant withdraws a waiting one.
- `GET /packages/:id/applications` (owner, `template:manage`): waiting and answered applications with the listing's name and price.
- `PATCH /packages/:id/applications/:applicationId` `{ status: accepted | declined, reason?, note? }` (owner): accept attaches the listing as an **accepted** line (through the existing attach, as a partner) and declines the other waiting applications for that spot; decline needs a reason (`other` needs a note). The applicant is told.

## Collisions

- Attaching on accept goes through `attachAsset` / `attachService` / `attachVenue`, so price and location rules stay one place. The line is marked accepted with `respondedAt`.
- Prices stay the listing's own (#264 C6); an application carries no price.

## Mobile

- Open packages tab in each Provider/Venue space (More → Open packages for now; bottom-bar placement per design later), package detail with spots, apply sheet (own listings, taken ones disabled), the caller's application state.
- Event studio: an Applications entry on the Package step with accept and decline.
