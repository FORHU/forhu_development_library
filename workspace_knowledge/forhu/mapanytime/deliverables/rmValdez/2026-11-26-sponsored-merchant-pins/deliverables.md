# Step-by-Step Execution Plan: Sponsored Merchant Map Pins

**Task:** Sponsored Merchant Map Pins and Priority Ranking Indicator  
**Issue:** [FORHU/mapanytime-api#210](https://github.com/FORHU/mapanytime-api/issues/210)  
**Author:** rmValdez  

---

## Phase 1: Backend API Enhancement (`mapanytime-api`)
- [ ] In `src/modules/stores/store.repository.ts`, update `NearbyStore` interface to include `isSponsored: boolean` and `sponsoredBadge?: string | null`.
- [ ] In `StoreRepository.getNearbyStores`, add SQL subquery checking active `MerchantAds` for each store within the viewport, ordering by `isSponsored DESC, distanceKm ASC`.
- [ ] Update `tests/unit/store.service.test.ts` to assert that sponsored stores are prioritized and include `isSponsored: true`.

## Phase 2: Web Map Visual Highlighting (`mapanytime-market-web`)
- [ ] In `src/features/stores/hooks/useNearbyStores.ts`, add `isSponsored?: boolean` to `NearbyStore`.
- [ ] In `src/components/home/storePinImages.ts` or Store Pin components, add sponsored visual styling (gold border, badge).

## Phase 3: Mobile Map Visual Highlighting (`mapanytime-market-app`)
- [ ] In `StoreEntity` and `StoreModel`, parse `isSponsored`.
- [ ] In `StorefrontPinLayout`, add sponsored accent icon.

## Phase 4: Verification & Checkpoint
- [ ] Run test suites across `mapanytime-api`, `mapanytime-market-web`, and `mapanytime-market-app`.
- [ ] Commit, push, and open pull requests targeting `staging`.
