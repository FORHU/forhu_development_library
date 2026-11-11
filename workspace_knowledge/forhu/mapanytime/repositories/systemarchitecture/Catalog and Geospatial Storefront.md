---
title: Catalog and Geospatial Storefront Architecture
status: active
updated: 2026-11-10
created_by: rmValdez
updated_by: [rmValdez]
---

# Catalog & Geospatial Storefront Architecture

Feature specification for real-time geospatial discovery, store clustering, product catalog syndication, and verified buyer reviews across `mapanytime-api`, `mapanytime-market-app`, and `mapanytime-market-web`.

---

## 1. Architectural Overview

MapAnytime allows mobile consumers to discover local merchants via map-first geospatial exploration or search-first catalog filtering. Storefronts are indexed with PostGIS coordinates, and client viewports stream stores dynamically using bounding box (`bbox`) and radial distance algorithms.

```mermaid
sequenceDiagram
  autonumber
  actor Buyer as Flutter Buyer App
  participant API as mapanytime-api
  participant DB as PostgreSQL / PostGIS
  participant Cache as Redis (Geospatial Cache)
  actor Merchant as Next.js Web Merchant

  %% Store Discovery Flow
  Buyer->>API: GET /v1/stores/nearby?lat=14.55&lng=121.02&radius=5km
  API->>Cache: GEORADIUS stores:active 121.02 14.55 5 km
  alt Cache Miss / Hydration
    API->>DB: ST_DWithin(location, ST_MakePoint(lng, lat)::geography, 5000)
    DB-->>API: Store Records (Metadata, Rating, Open Status)
    API->>Cache: Cache Geospatial Set (TTL 5m)
  end
  API-->>Buyer: 200 OK [StoreSummary (distance, rating, coverPhoto)]

  %% Store Detail & Floating Card
  Buyer->>API: GET /v1/stores/:id/catalog
  API-->>Buyer: 200 OK [StoreDetail, Categories, Products, Reviews]

  %% Catalog Management Flow
  Merchant->>API: POST /v1/merchant/products (Title, Price, Stock, Variants)
  API->>DB: INSERT into products & product_variants
  API-->>Merchant: 201 Created (Product Entity)
```

---

## 2. Geospatial Query Pipeline

### PostGIS Spatial Indexing
Stores maintain a `geometry(Point, 4326)` coordinate column with a spatial GIST index:
```sql
CREATE INDEX idx_stores_location ON stores USING GIST (location);
```

### Dynamic Bounding Box & Radius Queries
When a user pans or zooms the Google Map in Flutter:
1. The viewport bounds `[sw_lat, sw_lng, ne_lat, ne_lng]` are passed to `/v1/stores/bounds`.
2. Queries filter on active, verified merchants within the polygon:
   ```sql
   SELECT id, name, slug, address, rating, 
          ST_Y(location::geometry) AS lat, 
          ST_X(location::geometry) AS lng,
          ST_Distance(location, ST_MakePoint(:userLng, :userLat)::geography) AS distance_meters
   FROM stores
   WHERE ST_MakeEnvelope(:swLng, :swLat, :neLng, :neLat, 4326) ~ location
     AND status = 'ACTIVE'
   ORDER BY distance_meters ASC
   LIMIT 50;
   ```
3. The Flutter application renders custom map markers with clustered pins when zoom levels exceed density thresholds.

---

## 3. Mobile UI Integration (`mapanytime-market-app`)

- **`StoreFloatingCard` Component:** Anchored at the bottom of the map screen when a merchant pin is tapped. Displays store thumbnail, operational hours, verified badge, distance formatted in kilometers/meters, and quick action "View Store".
- **Infinite Catalog Grid:** Categorized tabs (Featured, All, Categories) with cached image rendering and optimistic cart operations.
- **Location Permissions & Fallback:** Handles `LocationPermission.denied` gracefully by falling back to the user's last known location or the city center default coordinate.

---

## 4. Product Catalog & Variant Structure

Merchants configure inventory via `mapanytime-market-web`:
- **Hierarchical Taxonomies:** Categories -> Subcategories -> Product items.
- **SKU & Variant Matrix:** Products can define options (e.g., Size, Color, Add-ons) with discrete stock counts and price adjustments.
- **Inventory Thresholds:** Out-of-stock items automatically toggle availability or switch to backorder status based on merchant settings.

---

## 5. Reviews & Ratings System (`CAT-6`, `STO-6`)

- **Verified Buyer Reviews:** Only accounts with completed orders (`order.status == 'DELIVERED'`) can submit star ratings (1–5) and photo reviews.
- **Rating Aggregates:** Triggers compute weighted average scores upon review submission:
  $$\text{Store Rating} = \frac{\sum (\text{Review Score})}{\text{Total Review Count}}$$
- **Moderation Flagging:** Inappropriate content triggers automated keyword filtering and queues reviews for `SUPPORT_AGENT` manual inspection.
