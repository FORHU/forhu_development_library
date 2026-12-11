---
title: Package builder materials & live Citizen-matching contents view (app#469)
status: archived
updated: 2026-12-11
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# Package builder materials & live Citizen-matching contents view (app#469)

## Status and resume point

- **State:** done (PR app#540 merged to `staging` 2026-12-11 as `9bd52b3a`; issue app#469 closed, board `Dev - Done`) (rmValdez, 2026-12-11)
- **Done so far:**
  - Claimed for Antigravity in [ide-work-split.md](../../../../tasks/rmValdez/ide-work-split.md) (owner approved 2026-12-11) — 100% separate repo (`fox-passport-republic-app`) from Claude Code's active API work (`_wt-api-priority`).
  - Moved [app#469](https://github.com/FORHU/fox-passport-republic-app/issues/469) to `In progress` on FoxPassport Project 29.
  - Created isolated worktree `active_workspace/_wt-agy-app-469` on branch `feat/package-builder-contents` from `origin/staging` (`566cce89`), installed dependencies (`pnpm install --frozen-lockfile --prefer-offline`).
  - Audited current builder (`create-event/page.tsx`, `useEventBuilder.ts`, `CorePackageDropZone.tsx`, `ResourceCard.tsx`) and `app#527` single-source `packageContents` + `EventInclusions`. Identified three concrete gaps: no live Citizen-matching "What's in this package" section in the builder, missing provider name/category on builder items, and silent drop of `resourceType: "talent"` services in `syncInclusions` and `handlePublish`.
  - Scaffolded deliverables under [`2026-12-11-package-builder-contents/`](../../deliverables/rmValdez/2026-12-11-package-builder-contents/architecture.md).
  - Implementation started, saved as WIP commit `4c980991` on `feat/package-builder-contents` and pushed (2026-12-11).
  - Finished and checked (2026-12-11), commit `20269fd6`: live "What's in this package" in the builder through `packageContents` (via `builderPackageContents`); provider name and category kept on builder items, shown on palette cards and Core Package lines, searchable; Talent picks now saved as service lines on Publish and the Preview save (they were silently dropped); `EventInclusions` / `packageContents` moved to `src/features/event/` with re-exports at the old paths. New tests: `builderPackageContents.test.tsx` (7), `eventBuilderTalentSave.test.ts` (3).
  - Checks: validate, type-check, lint (0 errors, 86 warnings as on `staging`), build passed. Test: 1,942/1,943 locally; the one failure was the API permission parity test with no sibling API checkout in this worktree, and it passes 18/18 with `API_REPO_DIR` pointed at a `staging` API checkout. Code review: no blockers.
  - [PR app#540](https://github.com/FORHU/fox-passport-republic-app/pull/540) to `staging` (`Closes #469`), CI `Lint, Build & Test` passed (4m29s), not merged.
- **Next steps:**
  1. Owner reviews and merges PR app#540.
  2. After the next release to dev: build a package with a partner venue, a non-partner venue, a DJ and some gear; check the providers show, the builder list matches the event page Preview, and the DJ stays on the package after publishing.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-app`: `feat/package-builder-contents` (`20269fd6`, pushed, clean) in `active_workspace/_wt-agy-app-469`.
- **PRs:** [fox-passport-republic-app#540](https://github.com/FORHU/fox-passport-republic-app/pull/540) (`staging`, open).
- **PR mode:** `auto` (visibility: `ready`, from project README; code PRs are never auto-merged)
- **Issues:** `fox-passport-republic-app#469` (https://github.com/FORHU/fox-passport-republic-app/issues/469), board `In progress`. Builds on `app#527`.
- **Blockers and open questions:** none.
- **Last verified:** 2026-12-11

## Objective

Let Event Foxers see and select providers, items, and venues/places cleanly in the web Package Builder, fix silent dropping of Talent services on save/publish, and render a live "What's in this package" preview using the exact same `packageContents` + `EventInclusions` source as the Citizen's event page.

## Affected repositories

- `fox-passport-republic-app`

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/rmValdez/2026-12-11-package-builder-contents/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/rmValdez/2026-12-11-package-builder-contents/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/rmValdez/2026-12-11-package-builder-contents/diagrams.md)
