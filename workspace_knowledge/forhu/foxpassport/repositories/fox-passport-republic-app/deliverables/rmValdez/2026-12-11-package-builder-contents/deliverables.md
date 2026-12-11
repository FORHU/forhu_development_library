---
title: Package builder materials & live Citizen-matching contents view (app#469) Deliverables
status: active
updated: 2026-12-11
created_by: rmValdez
updated_by: []
---

# Package builder materials & live Citizen-matching contents view (app#469) Deliverables

## Steps

1. Move `EventInclusions` and `packageContents` into `src/features/event/` with re-exports at their existing `src/app/event/[eventId]/` paths.
2. Add `providerId`, `providerName`, and `category` to `ResourceItem` (`eventBuilderData.ts`), populate them in `useEventBuilder.ts`, enable searching by provider name, and fix `syncInclusions` + `handlePublish` so `resourceType === "talent"` services are saved to `/event-templates/:id/services`.
3. Display provider name in `ResourceCard.tsx` and `CorePackageDropZone.tsx`.
4. Add `builderPackageContents.ts` delegating directly to `packageContents`, and render `<EventInclusions inclusions={...} isPreview />` in `src/app/foxer/create-event/page.tsx` (using `useMyPlaces()` for the selected place's name/city and `useAuthStore` for the Event Foxer's name).
5. Add unit & component tests covering `builderPackageContents`, Talent service persistence in `useEventBuilder`, provider display in `ResourceCard` / `CorePackageDropZone`, and builder `EventInclusions` rendering.
6. Run all 5 web verification checks (`validate`, `type-check`, `lint`, `test`, `build`), `/code-reviewer`, and open PR targeting `staging` (`Closes #469`, manual merge).

## Acceptance

As in [app#469](https://github.com/FORHU/fox-passport-republic-app/issues/469).
