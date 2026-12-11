---
title: Package builder materials & live Citizen-matching contents view (app#469)
status: active
updated: 2026-12-11
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Package builder materials & live Citizen-matching contents view (app#469)

## Status and resume point

- **State:** in progress
- **Done so far:**
  - Claimed for Antigravity in [ide-work-split.md](../../../../tasks/rmValdez/ide-work-split.md) (owner approved 2026-12-11) — 100% separate repo (`fox-passport-republic-app`) from Claude Code's active API work (`_wt-api-priority`).
  - Moved [app#469](https://github.com/FORHU/fox-passport-republic-app/issues/469) to `In progress` on FoxPassport Project 29.
  - Created isolated worktree `active_workspace/_wt-agy-app-469` on branch `feat/package-builder-contents` from `origin/staging` (`566cce89`), installed dependencies (`pnpm install --frozen-lockfile --prefer-offline`).
  - Audited current builder (`create-event/page.tsx`, `useEventBuilder.ts`, `CorePackageDropZone.tsx`, `ResourceCard.tsx`) and `app#527` single-source `packageContents` + `EventInclusions`. Identified three concrete gaps: no live Citizen-matching "What's in this package" section in the builder, missing provider name/category on builder items, and silent drop of `resourceType: "talent"` services in `syncInclusions` and `handlePublish`.
  - Scaffolded deliverables under [`2026-12-11-package-builder-contents/`](../../deliverables/rmValdez/2026-12-11-package-builder-contents/architecture.md).
  - Implementation started, **uncommitted** in `_wt-agy-app-469` (checkpoint 2026-12-11): new `src/features/event/components/EventInclusions.tsx`, `src/features/event/utils/{packageContents,builderPackageContents}.ts`, tests `src/__tests__/event/{builderPackageContents.test.tsx,eventBuilderTalentSave.test.ts}`; changes in the `src/app/event/[eventId]/` re-exports, `create-event/page.tsx`, `CorePackageDropZone.tsx`, `ResourceCard.tsx`, `eventBuilderData.ts`, `useEventBuilder.ts`. Checks not run at this checkpoint, so steps 1–4 below are partly done and need re-checking (rmValdez, 2026-12-11).
- **Next steps:**
  0. On the PC where this resumes: make sure the worktree's code is there (only on the original PC unless a WIP commit was pushed to `feat/package-builder-contents`).
  1. Promote `EventInclusions` and `packageContents` to `src/features/event/` with re-exports in `src/app/event/[eventId]/`.
  2. Populate `providerId`, `providerName`, `category` in `useEventBuilder.ts`, enable provider search, fix `talent` service persistence in `syncInclusions` & `handlePublish`, and show provider names in `ResourceCard` & `CorePackageDropZone`.
  3. Add `builderPackageContents.ts` (delegating to `packageContents`) and render live `<EventInclusions>` in `src/app/foxer/create-event/page.tsx`.
  4. Write unit/component tests, run all 5 web checks (`validate`, `type-check`, `lint`, `test`, `build`), `/code-reviewer`, and open PR to `staging` (`Closes #469`).
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-app`: `feat/package-builder-contents` in `active_workspace/_wt-agy-app-469` (7 modified + 4 new paths uncommitted, not pushed).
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
