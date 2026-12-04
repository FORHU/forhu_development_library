---
title: Host dashboard cards - no colored left edge, full-color venue photos (architecture)
status: in review
updated: 2026-12-03
created_by: Luwijiiiiiiii
updated_by: []
---

# Architecture: host dashboard card styling

## Scope

Styling only, in `fox-passport-republic-app`. No data, API, routing, caching or auth changes.

| File | Before | After |
|---|---|---|
| `src/features/dashboard/components/VenuesSection.tsx` (card) | `border-l-4` + `border-l-green-500` (live) / `border-l-yellow-500` | plain `border border-white/5` on all sides |
| `src/features/dashboard/components/VenuesSection.tsx` (photo) | `grayscale group-hover:grayscale-0` when status is not `published` | always full color |
| `src/features/dashboard/components/EventsSection.tsx` (card) | `border-l-4` + green (published) / yellow | plain `border border-white/5` |

Status stays visible through the status chip, the "Pending Admin Review" row and the actions.

## Collision analysis

- `origin/staging` had no changes to either file when the branch was cut (2026-12-03).
- Unrelated to app#461 (landing redesign); no shared files.
- Assets and Services lists never had the edge or grayscale; they already match.
