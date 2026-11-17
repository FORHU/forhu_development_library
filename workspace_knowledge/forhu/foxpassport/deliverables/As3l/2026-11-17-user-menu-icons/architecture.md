---
title: User menu — one icon per row; remove My Bookings — architecture
created_by: As3l
updated_by: []
updated: 2026-11-17
---

# User menu — one icon per row; remove My Bookings — architecture

Task: [user-menu-icons](../../../tasks/As3l/user-menu-icons.md) · Issues: fox-passport-republic-app#305, #311

## Cause

The menu is built from three lists, and each one picked its icons without looking at the others:

- `UserMenuNavLinks.tsx` `navItems`: Trips and My Bookings both use `Briefcase`; Verification uses `ShieldCheck`. The currency switcher row (`CurrencySwitcher.tsx`) uses `Coins`.
- `user-menu/types.ts` `ROLE_DEFS` ("My Dashboards"): Partner Foxer Hub uses `Coins`. The Admin Dashboard row in `UserMenuRoleSection.tsx` uses `ShieldCheck`.
- `UserMenuAppNav.tsx` ("Go to", only with `showAppNav`: creator dashboard and admin headers): it reads `APP_NAV` and leaves out `/search`. It includes Bookings (`/booking`), the same page as My Bookings.

The issue says Foxers appears twice. That is already fixed: `UserMenuAppNav` leaves out `/search`, and `roleVisibility.test.tsx` checks it.

## Design

| Row | Before | After | Why |
|---|---|---|---|
| Trips ("Soon") | `Briefcase` | `Luggage` | travel, distinct from bookings |
| My Bookings | `Briefcase` | **removed** (#311) | Bookings is in the top bar, the bottom nav and "Go to" |
| My Public Passport | `User` | `IdCard` | "Passport" in "Go to" is a person silhouette |
| Verification | `ShieldCheck` | `BadgeCheck` | Admin Dashboard uses `ShieldCheck` |
| Partner Foxer Hub | `Coins` | `Handshake` | the Currency row keeps `Coins` |

All of these icons are in the installed `lucide-react@0.560.0`. The styling stays the same (`w-4 h-4`, and the disabled colours on "Soon" rows).

## Collision analysis

- `ROLE_DEFS` and `CurrencySwitcher` are only used by the user menu, so the icon changes don't show up anywhere else.
- `APP_NAV` is unchanged. The headers and `MobileBottomNav` share it.
- Where Bookings can be reached after removing My Bookings: the desktop top bar (`LandingHeader`), the mobile bottom nav (`MobileBottomNav`), and "Go to" in the creator-dashboard/admin menu. On pages with neither the top tabs nor the bottom nav, the menu doesn't offer Bookings; this is what #311 asks for.
- No tests or E2E specs click My Bookings in the menu (checked with grep). The booking pages' own "My Bookings" links are not touched.
- Stacked on `fix/republic-sidebar-scroll` (#333 → #332 → #331 → #330). None of those PRs touch the user-menu files.
- No routing, caching, auth, or API impact.
