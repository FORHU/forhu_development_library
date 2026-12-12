---
title: FoxPassport system inventory (roles, permissions, pages, API)
status: in progress
updated: 2026-12-12
created_by: rmValdez
updated_by: [rmValdez]
---

# System inventory (baseline: API `25161fbe`, web `3d36bc93`, mobile `cfd94e8d`)

## Roles and permissions

Source: `src/types/permissions.ts` (API). A user holds **one** system role and **any number** of supply roles (`RoleType`). One resolver, `permissionsForUser`, combines both. Event Coordinator access comes from accepted **Appointments** (ADR 0005), not from a role grant.

| Role (product name) | Backend | Route-level permissions granted |
|---|---|---|
| Guest | not signed in | public and optional endpoints only |
| Citizen | system role `user` | none at route level; own records checked in services |
| Admin Secretary | system role `admin_secretary` | `admin:access`, `queue:read`, `queue:decide`, `content:moderate`. Deliberately **no** citizens list, role applications or categories. |
| Admin | system role `admin` | `admin:access`, `queue:*`, `users:read/manage`, `roles:manage/assign`, `categories:manage`, `policies:manage`, `bookings:read:all`, `payments:read:all/manage`, `disputes:resolve`, `refunds:manage`, `event:manage-organizers`, `fees:manage`, `promotions:manage`, `rewards:manage`, `content:moderate`, `feed:post-for-anyone`, `chat:typed`, `investments:manage`, `payouts:hold`, `booking:check-in` |
| Venue Foxer / Mayor | `venueFoxer` | `venue:manage`, `payouts:onboard`, `promotions:manage-own` |
| Event Foxer | `eventFoxer` | `template:manage`, `booking:check-in`, `payouts:onboard`, `bid:manage`, `calendar:self` |
| Provider Foxer (gear, services, performers) | `providerFoxer` | `asset:manage`, `service:manage`, `performer:manage`, `payouts:onboard`, `bid:submit-asset`, `bid:submit-service`, `promotions:manage-own`, `calendar:self` |
| Investor | `investor` (with `providerFoxer`, ADR 0013) | `partnership:propose`, `payouts:onboard` |
| Event Coordinator | `organizer` (legacy enum) / Provider specialty | none by role; scoped Appointment permissions (`EVENT_ORGANIZER_PERMISSIONS`, `VENUE_ORGANIZER_PERMISSIONS`, check-in helper) |

Seeded test accounts (official seed): `admin@`, `secretary@`, `mayor@`, `host@` (Event Foxer), `servicefoxer@`, `gearfoxer@`, `performerfoxer@`, `investor@`, `coordinator@`, `multirole@`, `user@` (all `@example.com`), plus generated Citizens. The exact roles per account come from the seed log at test time.

## Web pages (104 routes, Next.js App Router)

| Area | Routes |
|---|---|
| Public and legal | `/`, `/how-it-works`, `/earn`, `/earn/[role]`, `/categories`, `/categories/[id]`, `/search`, `/packages`, `/venues/[id]`, `/venues/map`, `/event/[eventId]`, `/foxer/[id]`, `/u/[code]`, `/terms`, `/privacy`, `/cookies`, `/data-deletion` |
| Auth and onboarding | `/auth`, `/auth/google/callback`, `/auth/facebook/callback`, `/account-setup`, `/onboarding`, `/kyc`, `/invite/[token]` |
| Booking and checkout | `/booking`, `/booking/[id]`, `/booking/asset/[id]`, `/booking/service/[id]`, `/booking/venue/[id]`, `/booking/venue/checkout`, `/booking/venue/pending`, `/booking/venue/success`, `/booking/config`, `/booking/fulfillment/[type]/[id]`, `/booking/item-checkout`, `/booking/item-success`, `/booking/waitlist`, `/checkout`, `/checkout/success`, `/checkout/cancel` |
| Match requests | `/match/[foxerId]`, `/match-requests`, `/match-requests/[id]`, `/foxer/marketplace-requests` |
| Citizen account | `/user`, `/user/[id]`, `/user/[id]/connections`, `/user/settings`, `/user/places`, `/user/passport`, `/user/rewards`, `/user/achievements`, `/user/leaderboard`, `/passport`, `/passport/rewards`, `/passport/achievements`, `/passport/leaderboard`, `/progress`, `/wishlists`, `/notifications`, `/messages`, `/reviews/select`, `/reviews/write/[id]` |
| Republic (community) | `/republic`, `/republic/investments`, `/republic/saved` |
| Foxer applications and creation | `/foxer/apply`, `/foxer/apply-investor`, `/foxer/resubmit/[id]`, `/foxer/create-event`, `/foxer/create-listing`, `/foxer/create-service`, `/foxer/create-investment`, `/foxer/affiliations`, `/venue-foxer`, `/venue-foxer/apply`, `/venue-foxer/create-venue` |
| Creator dashboard (21) | `/creator-dashboard` and `/apply`, `/assets`, `/assets/[id]/edit`, `/calendar`, `/check-in`, `/earnings`, `/events`, `/events/[id]/edit`, `/events/[id]/status`, `/partnerships`, `/performers`, `/promotions`, `/services`, `/services/[id]/edit`, `/stripe-dashboard`, `/stripe-onboard`, `/suppliers/[eventId]`, `/team`, `/venues`, `/venues/[id]/edit` |
| Door | `/scanner` |
| Payments onboarding | `/stripe-connect/app-return`, `/stripe-connect/app-refresh` |
| Admin | `/admin`, `/admin/[section]`, `/admin/refunds` |

## API (571 endpoints)

Full table: [endpoints.md](endpoints.md). By route guard: 327 `auth`, 166 `perm:*`, 57 `public`, 21 `optional`.

Observations from building the inventory (to verify, not yet findings):
- 20 endpoints are mounted outside `/api/v1`: `/api/perks` (10), `/api/rewards` (5), `/api/achievements` (2), `/api/onboarding` (2), `/api/leaderboard` (1). Clients must use those exact paths. A mismatch is the same kind of defect as the Foxer Score `/v1/v1` 404 (QA-003).
- `app.ts`: the global rate limiter is enabled only when `NODE_ENV` isn't development (`if (!isDev) app.use(limiter)`), so local tests can't exercise it. `helmet()` sets security headers.
- 327 endpoints check only "signed in" at the route; their ownership checks live in services. This is the main object-level authorization (IDOR) surface for Phase 3.

## Mobile (Flutter, `cfd94e8d`)

To inventory in Phase 6 (screens under `lib/features/*`). Mobile uses Bearer sessions on the same API, so API-level results carry over. Device-specific behaviour (camera QR, Play-installed Google sign-in) needs an emulator or a person.
