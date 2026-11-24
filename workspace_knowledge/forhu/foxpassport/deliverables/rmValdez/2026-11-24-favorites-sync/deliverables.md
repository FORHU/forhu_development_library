# Deliverables: Favorites Sync (epic api#454)

Issues: api#455, app#416, app#415. Branch `fix/favorites-sync` in `fox-passport-republic-api` and `fox-passport-republic-app`.

## Phase 1: API
- [ ] Migration: dedupe, then `UNIQUE (userId, entityType, entityId)`; `@@unique` in `passport.prisma`.
- [ ] `addFavorite` upserts and returns the hydrated `favorite`; extract `hydrate(rows)`.
- [ ] `DELETE /favorites/:id` scoped to the caller (404 otherwise).
- [ ] Tests: idempotent add, concurrent adds give one row, add returns hydrated data, cannot delete another user's favorite, more than three favorites listed.

## Phase 2: App
- [ ] `useUserDashboard`: own query key.
- [ ] `useFavorites`: click-time action, server row replaces the placeholder, no duplicates, `localStorage` initial data.
- [ ] Wire `EventCard`, `EventPackagesSection`, `EventDetailView`, `MobileEventDetail` and `MobileVenueDetail` to `useFavorites`.
- [ ] Fix the `checkFavorite` response field.
- [ ] Tests for the hook: add stays an add, more than three items, reload state, server row replaces the placeholder.

## Phase 3: Checks and PRs
- [ ] API: `validate`, `validate:rbac`, `lint`, `test`, `build`. App: `validate`, `lint`, `type-check`, `test`, `build`.
- [ ] PRs to `staging` in both repositories (`Closes` api#455, app#416, app#415).
