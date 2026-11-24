---
title: Revenue Projector Placeholders & Reacted Posts Visual Distinction
status: done
updated: 2026-11-23
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Revenue Projector Placeholders & Reacted Posts Visual Distinction

Saved in: `workspace_knowledge/forhu/foxpassport/tasks/rmValdez/revenue-projector-and-post-reactions.md`

## Status and resume point

- **State:** done
- **Done so far:**
  - Inspected issues `fox-passport-republic-api#430`, `fox-passport-republic-app#395`, `fox-passport-republic-mobile#485`, `fox-passport-republic-app#392`, and `fox-passport-republic-mobile#484`. (rmValdez, 2026-11-23)
  - Created task branch `fix/revenue-projector-and-post-reactions` from `origin/staging` in `fox-passport-republic-app` and `fox-passport-republic-mobile`. (rmValdez, 2026-11-23)
  - Left-aligned Revenue Projector inputs/placeholders (`text-left placeholder:text-left`) and initialized `baseRate: 0` with `placeholder="e.g. 15000"` in Web App (`RevenueProjector.tsx`, `useVenueBuilderStore.ts`) and Mobile (`studio_fields.dart`, `venue_studio_page.dart`). (rmValdez, 2026-11-23)
  - Enhanced visual distinction for reacted posts in Web App (`ReactionButton.tsx`) and Mobile (`post_card.dart`), verified by `revenueProjector.test.tsx`, `reactionButton.test.tsx`, `useVenueBuilder.test.ts`, `PostCard.sync.test.tsx` (10/10 tests) and `flutter analyze` (0 issues). (rmValdez, 2026-11-23)
  - Opened PRs targeting `staging`: Web App [PR #403](https://github.com/FORHU/fox-passport-republic-app/pull/403) and Mobile [PR #489](https://github.com/FORHU/fox-passport-republic-mobile/pull/489). (rmValdez, 2026-11-23)
- **Next steps:**
  1. Review and merge Web App [PR #403](https://github.com/FORHU/fox-passport-republic-app/pull/403) and Mobile [PR #489](https://github.com/FORHU/fox-passport-republic-mobile/pull/489) into `staging`.
- **Working branches:**
  - Library: `docs/rmValdez-foxpassport-workspace`
  - Web App: `fix/revenue-projector-and-post-reactions` (clean, PR: https://github.com/FORHU/fox-passport-republic-app/pull/403)
  - Mobile: `fix/revenue-projector-and-post-reactions` (clean, PR: https://github.com/FORHU/fox-passport-republic-mobile/pull/489)
- **Issues:**
  - `fox-passport-republic-api#430` (https://github.com/FORHU/fox-passport-republic-api/issues/430) — `In progress`
  - `fox-passport-republic-app#395` (https://github.com/FORHU/fox-passport-republic-app/issues/395) — `In progress`
  - `fox-passport-republic-mobile#485` (https://github.com/FORHU/fox-passport-republic-mobile/issues/485) — `In progress`
  - `fox-passport-republic-app#392` (https://github.com/FORHU/fox-passport-republic-app/issues/392) — `In progress`
  - `fox-passport-republic-mobile#484` (https://github.com/FORHU/fox-passport-republic-mobile/issues/484) — `In progress`
- **Blockers and open questions:** None
- **Last verified:** 2026-11-23

## Deliverables

- [architecture.md](../../deliverables/rmValdez/2026-11-23-revenue-projector-and-post-reactions/architecture.md)
- [deliverables.md](../../deliverables/rmValdez/2026-11-23-revenue-projector-and-post-reactions/deliverables.md)
- [diagrams.md](../../deliverables/rmValdez/2026-11-23-revenue-projector-and-post-reactions/diagrams.md)

## Objective

1. Align Revenue Projector inputs and placeholders to the left (`api#430`).
2. Treat Venue Base Price (`baseRate`) as a placeholder (`"e.g. 15000"`) rather than a pre-filled value (`15000`) when creating a venue on Web and Mobile (`app#395`, `mobile#485`).
3. Improve visual distinction between reacted and un-reacted posts on the Republic feed and profile activity pages across Web and Mobile (`app#392`, `mobile#484`).

## Affected repositories

- `fox-passport-republic-app`
- `fox-passport-republic-mobile`
