---
title: Listing Studio scroll lock and small-screen layout — architecture
status: active
created_by: As3l
updated_by: []
updated: 2026-11-25
---

# Listing Studio scroll lock and small-screen layout — architecture

Task: [listing-studio-scroll-responsive](../../../repositories/fox-passport-republic-app/tasks/As3l/listing-studio-scroll-responsive.md) · Issue: fox-passport-republic-app#406

## Scope

#406: in the Service Studio (`/foxer/create-service`) the page can't be scrolled back to the top and an empty band shows at the bottom. It must scroll properly on all screen sizes.

## Cause

- The studio is a `fixed inset-0` flex column: header, then a row `flex-1 flex overflow-hidden` holding three columns, each with its own scroller.
- In `ListingSidebar`, each **Initial Status** option is a `<label>` (not positioned) around `<input type="radio" class="sr-only">`. `sr-only` is `position: absolute`, so the radio is laid out against the sidebar `<aside class="relative">`, outside the sidebar's `overflow-y-auto` list. The list doesn't clip it, and its spot far below the fold makes the row overflow.
- Clicking a status focuses the radio, and the browser scrolls the **row** to show it. `overflow: hidden` allows that kind of scroll but not wheel or touch scrolling. So the columns stay shifted up (~85px): the panel headers are hidden, an empty band shows at the bottom, and only a reload recovers.
- Separately, the studio has no small-screen layout. Two fixed 320px side panels sit next to the preview at every width, and the header's controls overflow on phones.

## Change

- `ListingSidebar`: the status `<label>` gets `relative`, which fixes the cause.
- Below `lg` (1024px), the three columns stack into one page-scrolling column: title/photo, then Details, then Listing Status. From `lg` up the layout is the same as before.
  - The row in each studio page becomes `flex-col overflow-y-auto lg:flex-row lg:overflow-hidden`.
  - The panels' inner scrollers apply only from `lg`.
  - The side panels are `w-full lg:w-80`.
  - The preview `<main>` goes first on small screens (`order-first lg:order-none`).
- `ListingHeader`: compact on phones (truncated title, icon-only My Drafts, "Publish"), following `EventHeader`.

## How it touches the rest of the project

- Shared components: `ListingSidebar`, `ListingPreviewCard`, `ListingStatusPanel`, `ListingHeader` (`src/features/asset/components/listing-builder/`).
- Pages using them, each getting the same one-line row change:
  - `foxer/create-service`
  - `foxer/create-listing` (`ListingBuilderClient`)
  - `creator-dashboard/assets/[id]/edit`
  - `creator-dashboard/services/[id]/edit` (`ServiceEditClient`)
- No data, API, auth or caching changes. Styling only.
- **Overlap:** open PR #434 (`feat/service-create-preview`, #405) also edits `create-service/page.tsx`, `ServiceEditClient.tsx` and `ListingStatusPanel.tsx`. The lines differ, but whichever merges second may need a small rebase.

```mermaid
flowchart TD
  H[Header] --- R[Row]
  R --> S[Sidebar aside relative]
  S --> L[Field list overflow-y-auto]
  L --> Lb[Status label]
  Lb --> I[sr-only radio]
  I -. before: positioned against aside, escapes list .-> R
  I -- after: label is relative, stays in list --> L
```
