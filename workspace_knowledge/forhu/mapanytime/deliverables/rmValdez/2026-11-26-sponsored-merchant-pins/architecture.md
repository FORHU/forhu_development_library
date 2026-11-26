# Sponsored Merchant Map Pins Architecture

**Date:** 2026-11-26  
**Author:** rmValdez  
**Status:** In Progress  
**Issue:** [FORHU/mapanytime-api#210](https://github.com/FORHU/mapanytime-api/issues/210)  

---

## 1. Overview & Objective

Provide merchant advertising visibility directly onto MapAnytime's core spatial discovery interfaces:
1. Stores with an active marketing campaign (`liveWindowFilter` on `MerchantAds`) receive an `isSponsored: true` indicator and optional `sponsoredBadge` in `GET /stores/nearby`.
2. Sponsored stores are boosted in the result set order to prioritize merchant discovery within the active bounding box.
3. Frontends (Web World Map and Mobile World Map) visually differentiate sponsored store pins (gold crown/star accent, distinctive badge, and elevated z-index) so buyers immediately see active promotions.

---

## 2. Technical Design & Contracts

### 2.1 Backend Contract Changes (`NearbyStore`)
```typescript
export interface NearbyStore {
  id: string;
  storeName: string;
  description: string | null;
  isActive: boolean;
  distanceKm: number;
  coordinates: { lat: number; lng: number };
  logoUrl: string | null;
  markerPhotoUrl: string | null;
  rating: number;
  ratingCount: number;
  categoryId: string | null;
  categoryName: string | null;
  isOpen: boolean;
  markerDisplayMode: string;
  markerPrice: number | null;
  markerSubtitle: string | null;
  isSponsored: boolean;       // NEW
  sponsoredBadge?: string;    // NEW
  address: {
    currentAddress: string;
    city: string;
    province: string;
    country: string;
  };
}
```

### 2.2 SQL Query Enhancement (`StoreRepository.getNearbyStores`)
In PostgreSQL, left-join active `MerchantAds` or subquery `EXISTS` checking `MerchantAds.storeId = s.id` within `liveWindowFilter()`:
```sql
SELECT
  s.id,
  ...,
  EXISTS(
    SELECT 1 FROM "MerchantAds" ma
    WHERE ma."storeId" = s.id
      AND ma."status" = 'ACTIVE'
      AND ma."startDate" <= NOW()
      AND ma."endDate" >= NOW()
  ) AS "isSponsored"
...
ORDER BY "isSponsored" DESC, "distanceKm" ASC
```

---

## 3. Web & Mobile Integration
- **Web (`mapanytime-market-web`):** Update `NearbyStore` in `useNearbyStores.ts` and style `StorePin` with an amber/gold border glow and "Ad" pill badge.
- **Mobile (`mapanytime-market-app`):** Add `isSponsored` to `StoreEntity` and `StoreModel.fromJson`, updating `StorefrontPinLayout` to render a sponsored highlight star on the pin head.
