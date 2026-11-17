---
title: Foxer ♥ favourite on /search — architecture
created_by: As3l
updated_by: []
updated: 2026-11-17
---

# Foxer ♥ favourite on /search — architecture

Task: [foxer-favourite](../../../tasks/As3l/foxer-favourite.md) · Issue: fox-passport-republic-app#313

## Cause

- The ♥ in `FoxerCard` (`src/features/search/components/EventFoxersSection.tsx`) only called `preventDefault()` and `stopPropagation()`.
- Favourites only supported venues and events:
  - web `shared/api/favorites.ts` typed `"venue" | "event"`;
  - `useFavorites` hard-coded `"venue"`;
  - the API's check endpoint rejected any other type.
- The `Favorite` table is polymorphic (`entityId` + `entityType` strings), so a new type needs no schema change.

## Design

### API (`src/modules/favorite/`)

- `favorite.constants.ts`: `FAVORITE_TYPES = ["venue","event","foxer"]`, `isFavoriteType`, and the error messages.
- Controller: one `favoriteInput()` validates `targetId` (a non-empty string) and `type` for add, remove-by-listing, check and toggle. Anything else answers 400 `targetId and type ('venue' | 'event' | 'foxer') are required`.
- Service `addFavorite`:
  - for `foxer`, refuses an id that is no user (`Foxer not found`, 400);
  - then calls the new idempotent `FavoriteRepo.addFavorite`. Before, it reused toggle, so a second add deleted the favourite.
- Repository `getUserFavorites`: batch-fetches Foxers by id with `select { id, name, imgId, city, state, roleType }`, so no email or other private fields. It returns them as `foxer`, next to `venue` and `event`.
- Layering: the controller imports only the service and constants, and Prisma stays in the repository (`pnpm validate`).
- Existing clients are unaffected: venue and event calls behave as before, except that adding twice no longer removes.

### Web

- `FavoriteType = "venue" | "event" | "foxer"`. `Favorite.foxer` is optional.
- `useFavorites`:
  - `isFavorited(id, type = "venue")` and `toggleFavorite(id, { type, onSuccess })` match on both id and type;
  - the optimistic add and remove use `{ targetId, type }`.
- Signed out:
  - `rememberPendingFavorite` (sessionStorage `fox_pending_favorite`), then `signInThen(current path)`;
  - once `userId` exists, an effect calls `takePendingFavorite()`. It reads and removes the entry in one step, so only one of the many mounted hooks acts. The effect then calls `addFavorite` and invalidates `["favorites", userId]`.
  - sessionStorage survives the OAuth round trip.
- `FoxerCard` ♥:
  - `toggleFavorite(foxer.id, { type: "foxer" })`, with `aria-pressed`, a "Save / Remove {name}" label, `disabled` while a toggle is running, and a filled pink heart when saved;
  - hidden on the viewer's own card.
- Wishlists: `features/wishlist/helpers/favoriteCard.ts` (name, href, image, subline) replaces the copies of `formatPrice` and `imageOf` in both views.
  - Foxer cards link to `/foxer/:id`, show the avatar, and show "Role · City" instead of a price.
  - Remove passes `favorite.type`.

## Collision analysis

- **Stacked branches:** app on `fix/profile-account-settings-button` (#339 → #338 → #337 …), API on `fix/tin-country-format` (#378). Neither base touches favourites, `EventFoxersSection` or the wishlist views beyond #338's header change, which this builds on.
- **Mobile app (Flutter):** it uses the same endpoints with `venue` and `event`. Unaffected.
- **Merge order:** the API must be deployed before the web change ships.

## Security

- Every route is still behind `authenticate`, and a favourite is always written for `req.user.userId`.
- The Foxer join exposes only public profile fields.
- Pre-existing, out of scope: `DELETE /favorites/:id` doesn't check that the row belongs to the caller.
