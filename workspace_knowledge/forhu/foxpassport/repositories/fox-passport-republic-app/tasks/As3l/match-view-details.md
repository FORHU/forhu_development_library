---
title: Match page View Details dead on Provider cards
status: archived
updated: 2026-12-10
created_by: As3l
updated_by: [rmValdez]
owner: As3l
---

# Match page View Details dead on Provider cards

## Status and resume point

- **State:** done (merged into `staging`: `app#451` (2026-12-02); archived by rmValdez, 2026-12-10)
- **Done so far:** found the cause: `openPackageDetails` in `MatchConfig.tsx` returns early for services. Reproduced in a browser: the search card opens `/foxer/<id>`, and **Plan with** opens `/match/<id>` (As3l, 2026-12-01).
- **Done so far (cont.):** service cards open a details popup; Providers without services show their gear; nothing listed → no card, "Tell <name> your idea"; popup has **See full details** (`/event`, `/booking/service`, `/booking/asset`, `/venues`); "Past Creation" → Package / Service / Gear / Venue; the three stand-in branches merged into one `showOwnItem` helper. New test (4 cases) fails on the old code and passes now; type-check, ESLint and match + search tests pass (As3l, 2026-12-01).
- **Done so far (cont.):** committed `72ff044f`, pushed, opened [app#451](https://github.com/FORHU/fox-passport-republic-app/pull/451) to `staging` on request (As3l, 2026-12-01).
- **Next steps:** 1. Manual check signed in (see Acceptance criteria). 2. Lead review and merge of app#451 (manual). 3. Mark done once merged into `staging`.
- **Working branches:** library: `docs/As3l-foxpassport-workspace` (pull request: none); `fox-passport-republic-app`: `fix/match-view-details` (pushed), clean
- **Pull request:** [app#451](https://github.com/FORHU/fox-passport-republic-app/pull/451), Open (awaiting review), CI "Lint, Build & Test" passed
- **PR mode:** `auto` (visibility: `ready`), inherited from the project README
- **Issues:** none (the developer chose not to create one)
- **Blockers and open questions:** none
- **Last verified:** 2026-12-10

## Objective

On `/match/[foxerId]`, the **View Details** overlay on a Provider's service cards did nothing. On an Event Foxer's packages, it opened a thin popup with no way to reach the full package page. Make every card that offers details open them, link to the item's full page, and label it correctly.

## Affected repositories

- `fox-passport-republic-app`: `src/features/match/components/MatchConfig.tsx`

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/As3l/2026-12-01-match-view-details/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/As3l/2026-12-01-match-view-details/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/As3l/2026-12-01-match-view-details/diagrams.md)

## Requirements

- **In scope:**
  - a service details popup;
  - gear fallback for Providers without services;
  - an empty state for Foxers with nothing listed;
  - a **See full details** link;
  - kind labels.
- **Out of scope:** item photos inside a package popup (API `findTemplateById` includes, follow-up), and the search card itself.

## Acceptance criteria

See [deliverables.md §3](../../../../deliverables/As3l/2026-12-01-match-view-details/deliverables.md#3-acceptance-criteria).

## Testing requirements

Localized component change: `pnpm type-check`, ESLint on the changed files, the new test and the related tests. `pnpm validate` and `pnpm build` are skipped (no imports across features, routing or config changed).

## QA outcomes

- New test `src/__tests__/match/matchConfigDetails.test.tsx`: **passed**, 4/4. Against the original `MatchConfig.tsx` it fails 4/4.
- `pnpm type-check`: **passed**.
- ESLint on the two files: **passed**, 0 errors. 3 `label-has-associated-control` warnings in steps 2–3 are **pre-existing** (lines not touched).
- Vitest `src/__tests__/match` + `src/__tests__/search`: **passed**, 29/29.
- `pnpm validate`, `pnpm build`, full `pnpm test`: **skipped** (localized component change).
- Manual browser check (signed in): **pending**.

## Permanent documentation updated
