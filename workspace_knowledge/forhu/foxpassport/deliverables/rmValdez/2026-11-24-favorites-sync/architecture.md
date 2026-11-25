# Architecture: Favorites Sync (epic api#454)

Covers **api#455** (favorites disappear after refresh), **app#416** (three-item limit) and **app#415** (new favorites show up late), across `fox-passport-republic-api` and `fox-passport-republic-app`.

## Root causes found (app `staging` `ceea5718`, API `staging` `4d2599d`)

1. **Two caches share one key (app).** `useFavorites` (`src/shared/hooks/useFavorites.ts`) and `useUserDashboard` (`src/features/user/hooks/useUserDashboard.ts`) both use `["favorites", userId]`, but store different shapes. The dashboard maps rows to `{ id, title, location, image }`, with no `targetId` or `type`, and polls. Whichever query writes last wins. After that, `isFavorited()` matches nothing, so every heart shows empty, typically after a reload or a visit to the dashboard.
2. **Add can be sent as remove (app).** `toggle`'s `mutationFn` decides add or remove by calling `isFavorited()` when it runs, which is after `onMutate` has already put the optimistic entry in the cache. If a render happens in between, the add is sent as `DELETE /favorites/remove/listing`. The heart looks filled until the next refetch or reload, then it's gone. Quick clicks on several items make this more likely, which can look like a cap. **Neither repository contains a three-item limit.**
3. **Event hearts keep their own state (app).**
   - `EventCard` starts from `useState(false)`, so after a reload it always shows empty.
   - `EventPackagesSection`'s `FavoriteHeart` reads `checkFavorite(...).isFavorited`, but the API answers `{ isFavorite }`, so it's always empty.
   - Neither updates the shared cache, so `/wishlists` only catches up on a later refetch.
4. **The placeholder has no content (app).** The optimistic entry has no `venue`, `event` or `foxer` data, so the new card shows "Untitled" with no image until the refetch returns (app#415).
5. **Dead heart buttons (app).** The heart on the desktop event page and on the mobile event and venue pages has no click handler.
6. **Duplicates possible (API).** `Favorite` has no unique key, and `addFavorite` runs `findFirst` then `create`, so two concurrent adds both insert.
7. **Security (API).** `DELETE /favorites/:id` deletes by id without checking the owner, so any signed-in user can remove anyone's favorite.

## Solution

### API
- Migration `20261124100000_favorites_unique_per_user`: delete duplicate rows (keeping the oldest), then add `UNIQUE (userId, entityType, entityId)`. It doubles as the per-user lookup index.
- `addFavorite`: `upsert` on that key (idempotent and race-free). It returns `{ added: true, favorite }`, where `favorite` has the same shape as one `GET /favorites/user/:id` entry (name, image, price), so the client can show the real card straight away.
- Hydration moves out of `getUserFavorites` into a shared `hydrate(rows)` helper, used by the list and by add.
- `DELETE /favorites/:id`: deletes only the caller's own row; another user's id returns 404.

### App
- `useUserDashboard` gets its own key, `["favorites", userId, "saved-vibes"]`. It's still invalidated by the `["favorites", userId]` prefix.
- `useFavorites`:
  - the add or remove decision is made at click time and passed into the mutation;
  - the server's `favorite` replaces the placeholder, and the list never holds two entries for one item;
  - the last list is remembered per user in `localStorage` (try/catch) and used as `initialData`, so hearts render filled straight away after a reload.
- `EventCard`, `EventPackagesSection`, `EventDetailView`, `MobileEventDetail` and `MobileVenueDetail` use `useFavorites` (`type: "event"` or `"venue"`).
- `checkFavorite` client: reads `isFavorite` (the API's field).

## Collision analysis

- **Mobile (Flutter):** uses `POST /favorites/add` and `GET /favorites/user/:id`. The add response gains a field, and `added` is kept.
- **Shared dev database:** the migration deletes only exact duplicate rows, each of which is a copy of a row that stays.
- **Layering:** API repository, service and controller layers unchanged in role; app hooks stay in `shared/hooks` and features.

## Out of scope
- Favorites for gear (`asset`) and services: no public page offers a heart (`AssetDetailClient` isn't routed). This needs an owner decision, then new types in the API.
