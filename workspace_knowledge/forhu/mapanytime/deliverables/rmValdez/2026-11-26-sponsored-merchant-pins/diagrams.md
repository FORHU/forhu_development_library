# Visual Diagrams: Sponsored Merchant Map Pins

```mermaid
flowchart TD
    subgraph Database["PostgreSQL Database"]
        StoresTable["Stores (Locations, Category, Ratings)"]
        MerchantAds["MerchantAds (Status=ACTIVE, Window=NOW)"]
    end

    subgraph API["Backend API (StoreRepository.getNearbyStores)"]
        SpatialQuery["Bounding Box Spatial Query (lat/lng)"]
        AdJoin["EXISTS Active MerchantAd Subquery"]
        OrderSort["Sort: isSponsored DESC, distanceKm ASC"]
    end

    subgraph Clients["Buyer Client Interfaces"]
        WebMap["Web Landing Hero Map (Gold Pin Glow + Badge)"]
        MobileMap["Mobile World Map (Sponsored Star Pin Accent)"]
    end

    StoresTable --> SpatialQuery
    MerchantAds --> AdJoin
    SpatialQuery --> AdJoin
    AdJoin --> OrderSort
    OrderSort -->|"JSON Response with isSponsored: true"| WebMap
    OrderSort -->|"JSON Response with isSponsored: true"| MobileMap
```
