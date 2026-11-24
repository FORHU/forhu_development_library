---
title: My Passport button opens the passport page — architecture
status: active
updated: 2026-11-24
created_by: As3l
updated_by: []
---

# My Passport button opens the passport page — architecture

## Problem

On your own public passport profile (`/user/[id]`), the **My Passport** button opened `/user` (the user dashboard), not the passport page.

## Root cause

`PublicCitizenProfileView.tsx`, `isMe` CTAs block: `<Link href="/user">`. It was set to match the top-bar "Passport" tab, which opens `/user`.

The app's other "My passport" entry points go to `/user/passport`:
- `UserWelcome.tsx` "My passport"
- the `/passport` redirect
- the creator-dashboard "View All" links

## Fix

- `href="/user"` → `href="/user/passport"`, and update the comment above it.
- The test in `__tests__/PublicCitizenProfileView.test.tsx` now expects `/user/passport`.
- Unchanged: the label, the icon, Account settings (`/user/settings`), and the top-bar Passport tab (`app-nav.ts`).

## Collision analysis

No open app PR touches `PublicCitizenProfileView.tsx` (checked 2026-11-24).
