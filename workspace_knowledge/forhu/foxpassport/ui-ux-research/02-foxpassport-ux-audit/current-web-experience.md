---
title: FoxPassport Current Web Experience Audit
status: active
updated: 2026-12-18
created_by: rmValdez
updated_by: [rmValdez]
---

# Current Web Experience (`fox-passport-republic-app`)

> **Phase:** Day 2 — Phase 2 (`Planned`)

## Scope

Audit live web flows on `https://dev.foxpassport.com` across desktop and mobile (`390x844`) viewports:

1. **Experience Discovery:** Landing `/`, Search `/search`, Categories, Packages/Events.
2. **Venue & Place Exploration:** Venues Map (Mapbox/Cesium), Venue Detail, Places.
3. **Provider & Service Discovery:** Foxer profiles, Services, Gear listings, Match Requests.
4. **Booking & Payment Flow:** Package configuration, Match request → quotation → Stripe checkout.
5. **Passport & Rewards:** Passport stamps, Milestones, Tokens, Perks, Wishlists/Favorites.
6. **Community Interaction:** Republic feed, posts, reactions, comments, shares, messages.
7. **Navigation & Usability:** Header, auth guards, responsive breakpoints, theme contrast.

## Source-level route and shell inventory (2026-12-18)

This is static source evidence. There was no authorized browser session, so page appearance, role-specific runtime behavior, responsive screenshots, and accessibility behavior remain unverified.

| Journey | Existing routes | Main source/component | Shell notes |
|---|---|---|---|
| Landing and event discovery | `/`, `/packages`, `/search`, `/categories`, `/event/[eventId]` | `src/app/page.tsx`, `src/app/packages/page.tsx`, `src/app/search/_components/SearchClient.tsx`, `src/features/landing/journey/PackageResults.tsx` | `/packages` and `/search` are separate product tasks. `features/landing/.../LandingHeader` re-exports the shared `LandingHeader`. |
| Venue and place discovery | `/venues/map`, `/venues/[id]`, `/user/places` | `src/features/venue/components/VenuesMapPageClient.tsx`, `src/shared/components/places/MyPlacesClient.tsx` | Map page receives venue data; My Places is authenticated and describes private user-owned event locations. |
| Foxer and provider discovery | `/search`, `/foxer/[id]`, `/match/[foxerId]`, `/match-requests` | `src/app/search/_components/SearchClient.tsx`, `src/features/match/` | Search currently has sibling Providers, Gear, and Talent tabs. Provider profile and match paths remain distinct. |
| Standalone Provider item booking | `/booking/service/[id]`, `/booking/asset/[id]`, `/booking/item-checkout`, `/booking/item-success`, `/booking/fulfillment/[type]/[id]` | `src/app/booking/_components/ServiceBookingClient.tsx`, `AssetBookingClient.tsx`, `src/features/booking/components/ItemSuccessClient.tsx`, `FulfillmentPassClient.tsx` | Direct Service/Gear path has no Event requirement. Item success links to a fulfillment pass; the general Citizen booking list does not include item bookings. |
| Booking and payment | `/booking/*`, `/checkout/*` | `src/features/booking/`, `src/app/booking/` | Event booking and standalone item booking are separate flows. Source checks cover price/availability/status components; synthetic browser and Stripe test-mode journey remain pending. |
| Passport and saved places | `/user/*`, `/passport/*`, `/wishlists`, `/republic/saved` | `src/features/gamification/`, `src/shared/components/places/` | Passport pages use their own section navigation; saved public items and owned private places are different concepts. |
| Republic | `/republic/*` | `src/app/republic/` | Shared `LandingHeader`; Republic link requests a feed refresh on click. |
| Creator tools and scanner | `/creator-dashboard/*`, `/scanner` | `src/features/dashboard/components/DashboardHeader.tsx`, `src/app/creator-dashboard/_components/QRScannerClient.tsx`, `src/app/scanner/page.tsx` | Creator shell is role-aware. `/scanner` uses a compact BackButton header and shared bottom nav instead of `LandingHeader`. |

### Shared navigation components and observed source variation

- `src/shared/lib/app-nav.ts` is the Citizen app navigation model: Foxers (`/search`), Map (`/venues/map`), Republic, Bookings, Passport. `isNavActive` matches exact paths and descendants.
- `src/shared/components/layout/LandingHeader.tsx` is the common public/Citizen shell. Desktop uses inline tabs. Signed-out mobile uses a Sheet menu; signed-in mobile uses `MobileBottomNav`.
- `src/features/dashboard/components/DashboardHeader.tsx` builds role-specific creator navigation. Mobile overflow uses `CreatorNavMoreSheet`; larger screens show tabs/dropdown. It intentionally has its own shell and role labels.
- `src/features/gamification/components/PassportClient.tsx` includes a separate Sheet for Passport section links.
- `src/app/search/_components/SearchClient.tsx` has a mobile filter Sheet; it is a filter control, not the site hamburger.
- `src/app/scanner/page.tsx` has a top BackButton, version label, and bottom nav. The Creator check-in route uses `DashboardHeader` around the same scanner client.
- Source styling differs: `LandingHeader` uses `glass-panel`; `DashboardHeader` uses a dark blurred panel with creator-specific tabs; scanner is a compact task shell. This indicates duplicated shell styling, not proof of a user-visible inconsistency. Verify with screenshots before proposing shared visual tokens.

### Confirmed source observations and ticket candidates

1. **Active navigation on Packages:** Foxers links to `/search`; `/packages` does not satisfy `isNavActive(..., "/search")`. The Foxers item remains present but is not active. Acceptance depends on the intended taxonomy; don't change route structure. Candidate for Claude: define active-section semantics and add tests for direct/deep route states.
2. **Menu consistency:** three navigation patterns exist for Citizen/Creator/Passport contexts. Candidate for Claude: align shared presentation and accessibility while retaining role-specific destinations and authorization. Do not collapse all role menus into one list.
3. **Discovery distinction:** `/packages` and `/search` serve packages vs Foxer discovery. Candidate for Claude: clarify labels and cross-links; no route consolidation.
4. **Provider-first information architecture (owner-confirmed 2026-12-18):** Providers are primary; Services/Talents and Gear are their offerings. `/search` currently makes Providers, Gear, and Talent siblings. Reorganize within existing routes; preserve destinations and booking behavior.
5. **Mixed Provider profile:** `FoxerProfile.tsx` selects a Gear view whenever the Provider has assets, suppressing their Services section. A Provider with both inventories must show and link both.
6. **Booking management visibility:** the `/booking` list consumes Event `Booking` endpoints; it does not surface standalone `ServiceBooking`/`AssetBooking` records. Direct success pages link to a fulfillment pass, but returning Citizens need a clear route from existing booking surfaces. This needs a separately claimed API/Web/Mobile integration task.
7. **My Places terminology:** existing page copy describes private, user-owned event locations. Candidate: validate comprehension against saved public places before changing copy or grouping.
8. **Scanner shell:** `/scanner` is a full-screen task exception. Candidate: assess whether a compact persistent top bar can coexist with camera/upload controls and the return path; preserve the current route and check-in workflow.

### Standalone Provider booking: source-verified constraints

- Provider offerings have direct API and Web booking paths; Web search rows currently lead to the Provider profile, where mixed Gear + Service inventory has the visibility defect above.
- Service and Gear booking APIs calculate availability and prices; direct item checkout uses server pricing and requires no Event, Venue, or Package. There is no negotiated quote step in this standalone path.
- API item-specific cancel/fulfillment endpoints exist. Mobile currently creates and pays for standalone items but its unified Tickets list and generic cancellation flow are event-booking based; treat this as a technical dependency, not a visual redesign.
- Source audit only. No authorized browser/device session or Stripe test-mode transaction was available. See booking architecture §2.1.1 for the complete cross-platform verification matrix.

### Screenshot and reproduction record

- Fresh screenshots: **not captured** (no authorized synthetic Web session/browser in this session).
- Source references: files listed above and the UX-01–UX-16 [evidence register](usability-issues-and-observations.md).
- Browser/device follow-up: capture `/packages`, `/search`, `/venues/map`, `/scanner`, `/user/places`, and creator dashboard at desktop (1440px) and narrow Web (390px); repeat for anonymous, Citizen, and applicable Foxer roles using synthetic accounts only.
