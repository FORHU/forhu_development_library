---
title: Package builder materials & live Citizen-matching contents view (app#469) Architecture
status: active
updated: 2026-12-11
created_by: rmValdez
updated_by: []
---

# Package builder materials & live Citizen-matching contents view (app#469) Architecture

Builds directly on `app#527` ([package-lines-status](../../tasks/rmValdez/package-lines-status.md), merged in `app#528`), which established `packageContents` + `EventInclusions` as the single source of truth for "What's in this package" on the Citizen's event page and builder Preview.

## 1. Gaps Identified on `origin/staging` (`566cce89`)

1. **No "What's in this package" view inside the builder:** `src/app/foxer/create-event/page.tsx` only displays `CorePackageDropZone` (agreed price & optional toggles) and `EventBlueprint` (cost subtotals). Event Foxers cannot see the Citizen-facing package summary (who runs it, where it's held, and each service/gear line with its provider) while assembling the package.
2. **Providers hidden during selection:** `useEventBuilder.ts` fetches `/asset` and `/service` (which already return `owner: { id, name }` and `category`), but discards `owner.name` and `category` when constructing `ResourceItem`. As a result, `ResourceCard`, `CorePackageDropZone`, and palette search do not show or search by Event Provider.
3. **Silent data-loss bug on Talent services:** `useEventBuilder.ts` remaps performer/talent services (`photography`, `videography`, `dj`, `live_band`, `mc`, `entertainment`) from `/service` to `resourceType: "talent"`, but both `handleSaveDraft({ syncInclusions: true })` and `handlePublish()` only POST `resourceType === "asset"` and `resourceType === "service"`. Any Talent service added in the builder is silently dropped on Save/Preview and Publish.

## 2. Architecture & Layer Compliance

- Promote `EventInclusions.tsx` → `src/features/event/components/EventInclusions.tsx` and `packageContents.ts` → `src/features/event/utils/packageContents.ts`, keeping thin re-exports in `src/app/event/[eventId]/_components/EventInclusions.tsx` and `src/app/event/[eventId]/_hooks/packageContents.ts` so zero existing imports break and `tools/validate-architecture.mjs` layer rules remain clean (`app` → `features/event`, never cross-route `app` → `app` or `features` → `app`).
- Add a pure adapter `builderPackageContents(...)` in `src/features/event/utils/builderPackageContents.ts` that maps the builder's live state (signed-in Event Foxer `owner`, selected venue or selected `Place`, and `baseItems` with `providerName`, `category`, `isOptional`, and venue `affiliationStatus`) into `EventTemplateDetail` and delegates directly to `packageContents(...)`.
- Render `<EventInclusions inclusions={packagePreviewItems} isPreview />` inside `src/app/foxer/create-event/page.tsx` so the builder displays the exact same Citizen "What's in this package" layout.
- Fix `syncInclusions` and `handlePublish` in `useEventBuilder.ts` to persist `resourceType === "talent"` items via `POST /event-templates/:id/services` (matching how they were fetched from `/service`).

## 3. Caching & Security

- `/foxer/create-event` is a strictly dynamic, authenticated creator route (`RequireAuth`, client-side mutations via Better Auth session cookie). No public catalog caching or permission boundaries change.
