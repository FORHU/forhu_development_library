---
title: Add a Performer gig from the web Studio (app#326) — architecture
status: active
updated: 2026-11-19
created_by: As3l
updated_by: []
---

# Add a Performer gig from the web Studio (app#326) — architecture

## How it works today

- `useServicesBuilder` (`src/features/service/hooks/useServicesBuilder.ts`) always returns `categories = SERVICE_CATEGORIES`: Design, Catering, Service Staff, Other (`src/shared/data/listingBuilderData.ts`).
- `src/app/foxer/create-service/page.tsx` never reads `?type=performer`. Its header and labels come from `LISTING_LABELS.service` (`listingLabels.ts`), so they always say "Service Studio".
- "Add Gig / Package" (`HostPerformersClient`) and the Performers empty state (`PerformersSection`) open `/foxer/create-listing?type=service`. "Performer Service" (`HostDashboardClient`, `RoleGettingStarted`) opens `/foxer/create-service?type=performer`.
- **Edit page:** `mapCategoryToService` (`useHostServiceEdit.ts`) allows only `SERVICE_CATEGORIES`, so a `dj` gig reloads as Other + "dj" and saves as `other`.
- **API (no change):** `ServiceCategory` accepts photography, videography, dj, live_band and mc. Those slugs need `performer:manage`; others need `service:manage`. The category-slug fix (app#321, PR #347) is on `staging`.

## Change (app only)

- `listingBuilderData.ts`: `PERFORMER_SERVICE_CATEGORIES` (dj, live_band, photography, videography, mc) and `ServiceStudioMode`.
- `listingLabels.ts`: `PERFORMER_LABELS` ("Gig Studio" / "Gig"). The four listing-builder components take an optional `labels` prop that defaults to `LISTING_LABELS[activeType]`.
- `useServicesBuilder({ mode })` returns the mode's `categories`, `labels` and `mode`.
- The create-service page reads `?type=performer`, wrapped in `Suspense`.
- "Add Gig / Package" and the Performers empty state point at `/foxer/create-service?type=performer`.
- `useHostServiceEdit` accepts both lists and sets the mode from the loaded category.

## Collisions and integration

- **app PR #351** (app#325, open) also edits `HostPerformersClient.tsx`: the state initialiser there, the button route here. Low risk.
- **Access:** the Studio gate still opens for `service:manage` OR `performer:manage` (UI only). The API refuses performer slugs without `performer:manage`.
- **Caching:** none. The Studio and dashboard are client and dynamic.

```mermaid
flowchart LR
  A["Add Gig / Performer Service"] --> B["/foxer/create-service?type=performer"]
  S["Add Service"] --> C["/foxer/create-service"]
  B --> H["mode=performer: DJ, Live Band, Photography, Videography, MC"]
  C --> I["mode=service: Design, Catering, Service Staff, Other"]
  H --> P["POST /services category=dj ... -> Performers page"]
```
