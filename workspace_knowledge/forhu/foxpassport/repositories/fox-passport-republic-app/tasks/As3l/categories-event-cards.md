---
title: Categories page cards open their event
status: archived
updated: 2026-11-09
created_by: As3l
updated_by: []
owner: As3l
---

# Categories page cards open their event

## Status and resume point

- **State:** done
- **Done so far:** issue #260 created and set to In progress on the board; branch created from `origin/staging` (As3l, 2026-11-09). `EventCard` now renders a template: it links to `/event/<id>` and shows the template's own name, photo and city. `useEventsByCategory` is typed as templates. The heading reads "All". Added `src/__tests__/category/eventCard.test.tsx`. All checks pass, the browser check passes, and `/code-reviewer` passed (As3l, 2026-11-09)
- **Next steps:** the reviewer merges app PR #261 into `staging`; then close #260 at the next checkpoint
- **Working branches:** library: `docs/As3l-foxpassport-workspace` (pull request: https://github.com/FORHU/forhu_development_library/pull/120, merged into `staging` 2026-11-09, CI passed); `fox-passport-republic-app`: `fix/categories-event-cards` (pushed, working tree clean). App PR: https://github.com/FORHU/fox-passport-republic-app/pull/261 to `staging`, CI "Lint, Build & Test" passed, not merged
- **Issues:** `fox-passport-republic-app#260` (https://github.com/FORHU/fox-passport-republic-app/issues/260), board status `Dev - Done`
- **Blockers and open questions:** none
- **Last verified:** 2026-11-09

## Objective

Make the cards on /categories open their event page instead of a 404. Each card should show its own title, location and photo, and the heading should read "All".

## Affected repositories

- `fox-passport-republic-app`: the Categories page, `EventCard`, and `useEventsByCategory`

## Requirements

- **In scope:** each card links to `/event/<id>`, shows its own title, location and photo; the heading reads "All".
- **Out of scope:** `useVenuesByCategory("all")` calls `/venues/category/all`, which the API doesn't have ("Endpoint not found"). It fails silently and the Venues section stays hidden.

## Acceptance criteria

See issue #260.

## Testing requirements

`pnpm type-check`, `pnpm lint`, `pnpm validate`, `pnpm test` (with a new `EventCard` test). Then a manual check of /categories at desktop width.

## Dependencies and open questions

None. The API browse payload already has every field the card needs.

## Implementation notes

- `/categories` always resolves to `type="all"`, so it lists event templates from `/event-templates/browse` (50 rows on dev).
- `EventCard` (used only on this page) was written for an older event shape: `/venues/<id>`, `title`, `details.city`, `images[].imageUrl`. Templates have `name`, `targetCity`/`targetState` (or `templateVenues[0].venue.city`), and `images[].url`. Their page is `/event/<id>`.
- Dev seed data: all 50 templates have an image and a city, but there are only 5 distinct image URLs across them.

## QA outcomes

Checks run 2026-11-09 on `fix/categories-event-cards`:

- `pnpm type-check`: passed
- `pnpm validate`: passed
- `pnpm lint`: passed (0 errors; the 89 warnings are in untouched files, and the changed files lint clean)
- `pnpm test`: passed (107 files, 754 tests, including the 5 new `EventCard` tests)
- `pnpm build`: skipped. The change is localized (one card, one hook type, one heading) and type-check plus lint cover it.
- Browser check: headless Chromium at 1440px against the running local dev server (port 6001) and local API with the dev seed data:
  - /categories shows the heading "All" and 50 cards
  - every card has its own title, a real city ("Location TBD" on none), its own photo (50 distinct) and an `/event/<id>` link; there are 0 `/venues/seed-template` links
  - clicking "Pool Party Manila" opens `/event/seed-template-bulk-social-manila-4` with that package's page (no 404)

## Known limitations

- On dev, the seed data reuses 5 image URLs across its 50 templates, so some cards share a photo there. Each card now shows its own template's photo.
- `useVenuesByCategory("all")` still calls `/venues/category/all`, which the API doesn't have. It fails silently and the Venues section stays hidden. That's out of scope here.

## Permanent documentation updated

None yet.
