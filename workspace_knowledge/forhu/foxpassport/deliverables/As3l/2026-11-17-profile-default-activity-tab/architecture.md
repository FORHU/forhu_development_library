---
title: Passport profile opens on Republic Activity — architecture
created_by: As3l
updated_by: []
updated: 2026-11-17
---

# Passport profile opens on Republic Activity — architecture

Task: [profile-default-activity-tab](../../../tasks/As3l/profile-default-activity-tab.md) · Issue: fox-passport-republic-app#306

## Cause

`src/features/user/components/PublicCitizenProfileView.tsx` (the `/user/[id]` page, rendered by `app/user/[id]/PublicCitizenProfileClient.tsx`):

- `useState<ProfileTab>("stamps")` makes Venue Stamps the tab that opens first.
- The tab buttons are in this order: Venue Stamps, Milestone Badges, Republic Activity, then Offerings (shown only when `hasOfferings`).

## Design

- The default tab becomes `"activity"`.
- The Republic Activity button moves to the first position. The order becomes Activity, Stamps, Badges, Offerings.
- Each panel renders only when `activeTab` matches, so the panels themselves stay where they are. The `ProfileTab` union and the panel comments are reordered to match.
- **Decision (#306's third criterion):** when the person has no posts, the Activity tab shows its existing "No Republic Posts Yet" empty state. The default does not fall back to another tab, for three reasons:
  - The tab a profile opens on is the same every time.
  - There is no state that depends on data, so no effect that runs after `useQuery` resolves.
  - The tab label already shows `(0)`.

## Collision analysis

- The only consumer is `PublicCitizenProfileClient.tsx`. `ConversationListClient.tsx` only mentions the name in a comment.
- The tab is local UI state. There is no route, query-string, caching, auth, or API impact.
- **Related, out of scope:** #307 (Activity media thumbnails, same panel). This change doesn't touch the panel body, so it won't conflict with #307.
- Stacked on `fix/user-menu-icons` (app#334, then #333, #332, #331, #330). None of those PRs touch this file.
