---
title: Service image not displaying in the Services list (app#437), architecture
status: active
updated: 2026-11-26
created_by: Luwijiiiiiiii
updated_by: []
---

# Service image not displaying in the Services list (app#437)

## How it works

The creator dashboard Overview and the Services tab (`/creator-dashboard/services`) draw their service rows with the same component, `ServicesSection` (`src/features/dashboard/components/InventoryServicesSection.tsx`). Each row reads `sv.img` through `ListingImage` (added in app#432), and falls back to a category icon tile built from `sv.icon` and `sv.color`. The price line reads `sv.priceUnit`.

Those fields only exist after `mapBackendServiceToServiceItem` (`src/features/dashboard/mappers/listings.ts`) converts the API's service (`images[0].url`, `category`, `billingRate`) into a `ServiceItem`.

- **Overview:** `HostDashboardClient` maps the raw services before rendering (line 177). Images, placeholders and price units show.
- **Services tab (cause):** `src/app/creator-dashboard/services/page.tsx` passes `getServicesByHostId` results to `HostServicesClient` unmapped, although the prop is typed `ServiceItem[]`. `img`, `icon`, `color` and `priceUnit` are undefined. The row shows no picture, and the fallback tile has no colour and no icon, an empty 48px gap. The price unit is missing too.
- **Performers tab:** `src/app/creator-dashboard/performers/page.tsx` has the same gap with `HostPerformersClient`.

**Fix:** map in both server pages: `(await getServicesByHostId(hostId)).map(mapBackendServiceToServiceItem)`. The browser then receives the same shape the Overview uses, and nothing changes in the API call.

## How it collides / integrates with the project

- **Layers:** two server pages under `src/app/creator-dashboard/`. No API, schema, cache tag or auth change. Both pages stay `force-dynamic` (creator dashboards are uncached).
- **Not changed:** `getServicesByHostId` stays raw, because the Overview maps again and the Promotions page reads raw `id` and `name`. Mapping there would double-map the Overview.
- **Side effects (now consistent with the Overview):**
  - Status labels are capitalised (`published` shows as "Active"). The status filter compares lowercase, so it still matches.
  - `category` becomes a lowercase slug. `isPerformerService` already lowercases, so the tab split and counts are unchanged.
  - Price shows its unit ("daily", "hourly").
- **Fallback:** `ListingImage` already shows the category tile when there is no picture or it fails to load (app#432).
- **Security / RBAC:** none. The pages keep `requireAnyPermission` and `requirePermission`.

## Known gaps (out of scope, decided 2026-11-26)

- **Owner list pagination:** both pages call `GET /service?ownerId=` without `page` or `limit`. The API returns at most 50 (default 50, max 50) plus `total`, which the pages ignore. A creator with more than 50 services sees only the newest 50. Search, status filter and the Performer/Operational tab counts run in the browser over the loaded list. Server paging needs owner-list search and performer/operational filtering and counts in the API first.

## Added scope (2026-11-26, same PR)

- **Assets tab:** `assets/page.tsx` maps with `mapBackendAssetToInventoryItem` (raw assets had no `img`, so every tile showed the box icon). `HostAssetsClient` takes `InventoryItem[]`. The asset tile uses `ListingImage`, so a dead link falls back to the box icon.
- **Performers folded into Services:** every Provider holds `service:manage` and `performer:manage`, so the Performers page listed the same gigs as the Services page's Performer Gigs tab. The nav (desktop, mobile listings tabs, mobile bottom-nav fallback) has one Services link for either permission. `/creator-dashboard/performers` keeps `requirePermission("performer:manage")` and redirects to `/creator-dashboard/services?tab=performers`; `HostServicesClient` opens the tab from `?tab=` (the Overview's "View All" already linked there). "Add Performer Gig" opens the Gig Studio (`/foxer/create-service?type=performer`, app#326). `HostPerformersClient` is removed.
- **One card design:** `ServiceCard` (the former performer gig card: picture banner or category icon, category pill, status, city, travel, tags, fee) is used by both `ServicesSection` and `PerformersSection`, in a two-column grid with the same header layout. Non-performer categories read "Service Fee" and "Edit Service".

## Interaction

```mermaid
flowchart LR
  API["GET /service?ownerId"] --> Fetch[getServicesByHostId: raw services]
  Fetch --> Dash[Overview: HostDashboardClient maps] --> Card[ServiceCard]
  Fetch --> SvcPage["services/page.tsx: maps (new)"] --> SvcClient["HostServicesClient (?tab=)"] --> Card
  Perf["/creator-dashboard/performers"] -- redirect --> SvcClient
  Card --> Img{img loads?}
  Img -- yes --> Pic[Picture banner]
  Img -- no / none --> Tile[Category icon banner]
```
