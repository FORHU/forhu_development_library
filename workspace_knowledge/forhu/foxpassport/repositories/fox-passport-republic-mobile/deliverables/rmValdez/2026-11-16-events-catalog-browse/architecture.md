---
title: Events catalog reads packages Feature Architecture
status: active      # active | completed | deprecated
updated: 2026-11-16
created_by: rmValdez
updated_by: []
---

# Events catalog reads packages Feature Architecture

Fix for [mobile#416](https://github.com/FORHU/fox-passport-republic-mobile/issues/416) (FP-7b, part of FP-7 [api#291](https://github.com/FORHU/fox-passport-republic-api/issues/291)). Mobile only.

## 1. Feature Overview & Objectives

The phone's Events catalog (Home "soon" rows and the Search Events chip) calls `GET /events/browse`. That route exists only in Ian's unmerged API commit `1dbfea8`, so the API answers 404 and Events is always empty. The web lists Events from `GET /event-templates/browse` (admin-published packages). The phone does the same after this fix.

**Decision (rmValdez, 2026-11-16):** fix mobile, don't port the API. The port would add a new `Event.isPublic` column (default `false`) that nothing on web, mobile or admin ever sets, so the list would still be empty. If public booked events become a product decision later, that's a separate task.

## 2. How The New Feature Works

- `CatalogRepository` reads `ApiEndpoints.eventsBrowse` for `CatalogKind.events` and sends only what that endpoint supports: `city`, `q`, `maxPrice`, `limit`.
- Packages have no start date, so Events no longer sends or applies `fromDate`/`toDate` and no longer sorts by date. Price sorts still apply on the client, as they do now.
- A tapped Events item from the catalog opens the package page (`RouteNames.eventDetail`, which is what `PackagesRow` already does), not `scheduledEventDetail`.
- Saving an Events item favorites it as `event` (the API's type for an event template), not `public_event`. `public_event` exists only in `1dbfea8`.

## 3. How It Collides & Integrates With The Project

- **Home** (`home_page.dart`): the "soon" and "anywhere" queries drop `fromDate` and `sortBy: date_asc`. Each card shows a date only when there is one; packages have none.
- **Search** (`search_page.dart`): for Events, the default sort is no longer `date_asc`, and the date filter and date sort options are hidden.
- **Republic posts** (`post_actions.dart`) keep `scheduledEventDetail`. An `event_announcement` post links a real booked Event, not a package, so it's out of scope.
- **Unchanged:** the mock interceptor's `publicEventsBrowse` case and the `publicEventsBrowse` and `eventPublicVisibility` constants are left in place but unused by the catalog. I'll mention them as cleanup in the PR and won't remove them, to keep scope tight.
- **API:** no change. The empty local API branch `fix/public-events-browse` (from `staging` `d67f021`, never pushed) stays unused.

## 4. Architectural Data Flow & Topology

### 4.1 Structural Component & Boundary Diagram

```mermaid
flowchart LR
  Home[Home soon rows] --> Repo[CatalogRepository events]
  Search[Search Events chip] --> Repo
  Repo -->|GET /event-templates/browse city q maxPrice| API[(API: published templates)]
  Repo --> Card[Catalog card]
  Card -->|tap| Detail[eventDetail package page]
  Card -->|save| Fav[POST favorites type=event]
```

### 4.2 Runtime Sequence Diagram

```mermaid
sequenceDiagram
  participant U as User
  participant S as Search page
  participant R as CatalogRepository
  participant A as API
  U->>S: Open Events
  S->>R: fetch(events, city, q, maxPrice)
  R->>A: GET /event-templates/browse
  A-->>R: 200 data[] with price, images, targetCity
  R-->>S: CatalogPage(items)
  U->>S: Tap a package
  S->>S: push eventDetail(item)
```

## 5. Data Contracts & Interfaces

- `GET /event-templates/browse`: public, no auth. Query: `category`, `city`/`targetCity`, `q`, `maxPrice`, `page`, `limit` (max 50). Response: `{ success, data: Template[], pagination: { total } }`. Rows have `id`, `name`, `category`, `targetCity`, `images[0].url`, a computed display price, and `owner.name`. The existing `CatalogRepository._item` already parses these, since `packagesProvider` uses it.
- Favorites: `POST /favorites` and the remove call take `{ targetId, type: 'venue' | 'event' }`, where `event` is an `EventTemplate` id.

## 6. Security, Permissions & Access Control

The endpoint is public and returns only `isPublic` templates. Favorites stay behind the signed-in session. There are no new permissions, and nothing changes in tokens or storage.
