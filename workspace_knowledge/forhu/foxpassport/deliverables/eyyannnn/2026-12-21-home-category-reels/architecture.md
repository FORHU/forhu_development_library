---
created_by: eyyannnn
updated_by: []
updated: 2026-12-21
---

# Home as the main search: architecture

**Issues:** api#871, mobile#748 · **PRs:** api#872, mobile#750 (updated). api#869 is superseded.
**Design:** [Home as the main search](https://claude.ai/artifact/6FkYnHQziKhK1CQS4k4BUN) (bottom nav not part of the build).

## API (api#871)
- `GET /feed?categories=a,b`: only posts by someone with a live listing in one of the categories, or posts about such a listing.
  - `venues` means any available venue.
  - Services must be `available` and not deleted. Gear must be `available` or `reserved` and not deleted.
  - Unknown categories, or more than 20, get a 400.
  - It works with `search`, `mode` (including For you) and visibility.
- `GET /services/browse` and `GET /assets/browse` also return `city`, `lat` and `lng`.

## Mobile (mobile#748)
- **Removed:** the occasion chips and the header's Search button. Home never opens Search.
- **Search field:** filters Home's reels on the server (400 ms debounce).
- **Category row:** All, then Venues, Catering, Photo & video (`photography`, `videography`), Sound (`sound_system`), Lights (`lighting`), Host & DJ (`mc`, `dj`), Decor (`decorations`, `design`), then More.
  - More opens a sheet with every other Provider category that has listings. A category picked there joins the row, chosen.
- **Shared state:** the choice lives in `homeCategoryProvider` and the words in `homeSearchProvider`, so Home and the map share them.
- **Grid feed:** the grid reads the feed tab `home:categories=…&search=…`. With nothing chosen the tab is null, which is the plain feed. Reels opened from it play through that same feed (`/videos?post=&tab=`).
- **Map:** shows the same row.
  - All: events, as before.
  - A category: that category's venues near the area, plus its services and gear wherever they are, each pinned at its own `lat`/`lng`. Cards show the category, and Details opens the listing.

## Collision analysis
- PR #750's first version (package categories, a row of every category) is replaced in the same PR. api#869 is no longer used.
- Pins show a listing's exact coordinates. That's what the owner asked for. Providers who don't want an exact pin would need a fuzzing option (not in scope).
