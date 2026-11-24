---
title: Add a Performer gig from the web Studio (app#326) — deliverables
status: active
updated: 2026-11-19
created_by: As3l
updated_by: []
---

# Add a Performer gig from the web Studio (app#326) — deliverables

1. **Data:** `PERFORMER_SERVICE_CATEGORIES` and `ServiceStudioMode` in `listingBuilderData.ts`. `PERFORMER_LABELS` in `listingLabels.ts`.
2. **Components:** an optional `labels` prop on `ListingHeader`, `ListingSidebar`, `ListingPreviewCard` and `ListingStatusPanel`.
3. **Hook:** `useServicesBuilder({ mode })` returns `categories`, `labels` and `mode` for that mode.
4. **Studio page:** `create-service/page.tsx` reads `?type=performer` (inside `Suspense`) and passes `labels`.
5. **Entry points:** "Add Gig / Package" and the Performers empty state open `/foxer/create-service?type=performer`.
6. **Edit page:** `useHostServiceEdit` keeps performer slugs and sets the mode from the loaded category. `ServiceEditClient` passes `labels`.
7. **Tests:** performer mode in `useServicesBuilder` (ids, labels, `category: "dj"` sent); performer prefill in `useHostServiceEdit`; the Add Gig route in `hostPerformersClient.test.tsx`.
8. **Verification:** `pnpm validate`, `pnpm lint`, `pnpm type-check`, `pnpm test` (uppercase `C:\` cwd), `pnpm build`. Then `/code-reviewer`.
9. **Delivery:** PR to `staging` with `Closes #326` (PR mode `auto`). Then a browser check as `servicefoxer@example.com`.

## Acceptance criteria

- [ ] Performers → Add Gig / Package and Create New → Performer Service open the same Studio, titled for a gig, with DJ, Live Band, Photography, Videography and MC.
- [ ] A gig saved there is stored with its performer slug and shows on the Performers page.
- [ ] Services → Add Service still offers Design, Catering, Service Staff and Other.
- [ ] Editing a gig keeps its performer category selected and saved.
