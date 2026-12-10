---
title: Creator dashboard toolbar, consistent Add, search and status controls
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Creator dashboard toolbar, consistent Add, search and status controls

## Status and resume point

- **State:** done (merged into `staging`: `app#274` (2026-11-11); archived by rmValdez, 2026-12-10)
- **Done so far:** planned a shared toolbar component, and the developer chose to put it on its own row under the title. Created the issue and put it on board #29 as In progress / S. Created the branch from `origin/staging` at `64c8a29a` (As3l, 2026-11-10)
  Added `DashboardListToolbar.tsx` and used it in all 5 `Host*Client` pages. type-check, validate, lint (0 errors) and 843 tests pass (As3l, 2026-11-10)
  Code review: no blockers. Committed `8f2d14b0`, pushed, and opened PR #274 to `staging` at the developer's request (As3l, 2026-11-10)
- **Next steps:**
  1. Browser check, signed in, on the 5 routes at about 1440px, 768px and 375px
  2. PR review and merge by the lead (manual)
- **Working branches:** library: `docs/As3l-foxpassport-workspace` (pull request: none); `fox-passport-republic-app`: `fix/dashboard-toolbar-consistency`, clean
- **Pull request:** https://github.com/FORHU/fox-passport-republic-app/pull/274, Open (Awaiting review); CI `Lint, Build & Test`: pass (3m49s, on `8f2d14b0`)
- **Issues:** `fox-passport-republic-app#273` (https://github.com/FORHU/fox-passport-republic-app/issues/273), board status `In progress`
- **Blockers and open questions:** none
- **Last verified:** 2026-12-10

## Objective

On `/creator-dashboard/{events,venues,assets,services,performers}` the Add button (about 44px), the search box (about 38px) and the status dropdown (about 48px, from `StyledSelect`'s `py-3`) are all different heights. Venues also uses smaller text and a "+ " label, and widths change from page to page. The goal is one clean, consistent toolbar.

## Affected repositories

- `fox-passport-republic-app`: the shared toolbar component and the 5 dashboard client pages

## Requirements

- **In scope:** a new `src/features/dashboard/components/DashboardListToolbar.tsx` (search, status, optional action; `accent` or `amber` tone), on its own row under the title on each of the 5 pages; every control `h-11` and `rounded-full`; no glow shadow; visible keyboard focus.
- **Out of scope:** search and filter logic, `StyledSelect` itself, the services tab bar, list cards.

## Acceptance criteria

See issue #273.

## Testing requirements

validate, lint and type-check. A browser check of the 5 routes at about 1440px, 768px and 375px. Tests and build may be skipped because this is a styling-only change; record the reason.

## Dependencies and open questions

None.

## Implementation notes

`StyledSelect` accepts `className` through `cn` (tailwind-merge), so `h-11 py-0 rounded-full` overrides its base `py-3 rounded-xl`.

## QA outcomes

- type-check: passed
- validate: passed
- lint: passed (0 errors; 10 existing warnings in `FoxerPromotionsClient.tsx`, which this task doesn't touch)
- test: passed, 843 tests
- build: skipped (styling-only change)
- browser check: pending (the pages need a signed-in creator account)

## Known limitations

None yet.

## Permanent documentation updated

None.
