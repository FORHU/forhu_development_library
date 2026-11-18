---
title: Foxer ♥ favourite on /search — diagrams
created_by: As3l
updated_by: []
updated: 2026-11-17
---

# Foxer ♥ favourite on /search — diagrams

## Plain-language summary

Every Foxer card on the Foxers search page has a heart next to "Plan with …". Clicking it did nothing. Now it saves the Foxer to your Wishlists, and the heart fills in. Clicking it again removes them. If you aren't signed in, the sign-in window opens; once you sign in, you come back to the same page and the Foxer is saved. Saved Foxers show in Wishlists with their photo, role and city, and you can remove them there.

## Clicking the heart

```mermaid
flowchart TD
  A[Click ♥ on a Foxer card] --> B{Signed in?}
  B -- no --> C[Remember the save] --> D[Sign in] --> E[Back on /search] --> F[Save completes]
  B -- yes --> G{Already saved?}
  G -- no --> H[Save: heart fills]
  G -- yes --> I[Remove: heart empties]
  F --> J[Shows in Wishlists]
  H --> J
```

## Who talks to whom

```mermaid
sequenceDiagram
  participant Card as Foxer card
  participant Hook as useFavorites
  participant API as API /favorites
  participant DB as favorites table
  Card->>Hook: toggleFavorite(foxerId, type "foxer")
  Hook->>API: POST /add { targetId, type: "foxer" }
  API->>DB: create (once; adding again keeps it)
  Hook->>API: GET /user/:id
  API->>DB: favourites + Foxer name, photo, city, role
  API-->>Hook: list incl. foxer
```
