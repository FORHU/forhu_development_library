---
title: Account settings button on your own passport profile — architecture
created_by: As3l
updated_by: []
updated: 2026-11-17
---

# Account settings button on your own passport profile — architecture

Task: [profile-account-settings-button](../../../tasks/As3l/profile-account-settings-button.md) · Issue: fox-passport-republic-app#312

## Cause

`src/features/user/components/PublicCitizenProfileView.tsx` has a CTAs block. On your own profile (`isMe = currentUser?.id === profile.id`), that block rendered a single `<Link href="/user">` labelled "My Dashboard" with the `manage_accounts` icon. There was no link to `/user/settings`. The settings-style icon also suggested a settings page, but the link goes to the Passport page.

## Design

- The `isMe` branch renders two `<Link>`s in a fragment. Both use the existing CTA classes (`w-full sm:w-auto px-5 py-2.5 rounded-xl bg-zinc-800 …`):
  - **My Passport**: `/user`, icon `person`. This matches the bottom-nav "Passport" tab (`src/shared/lib/app-nav.ts`), so one destination has one name and one icon. The name was the user's choice.
  - **Account settings**: `/user/settings`, icon `settings`. This matches the ☰ menu row of the same name.
- The parent is already `flex flex-wrap gap-2`. Below `sm`, `w-full` stacks the buttons full width; from `sm` up, they sit side by side.
- Icon spans are `aria-hidden`, so each link's accessible name is just its label.
- The `!isMe` branch (Follow / Message / ⋯) is unchanged.

## Collision analysis

- Stacked on `fix/wishlists-default-header` (app#338 → #337 → #336). None of those PRs touch `PublicCitizenProfileView.tsx`. app#306 and #307 (Republic Activity tab and media grid) changed this file earlier and are already on the base.
- No routing, caching, API, or auth impact: `/user` and `/user/settings` already exist and are protected by `proxy.ts`.
