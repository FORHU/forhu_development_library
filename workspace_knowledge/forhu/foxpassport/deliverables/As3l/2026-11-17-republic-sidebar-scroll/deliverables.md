---
title: Republic left sidebar scroll and investor-only Partner Resource Pool — deliverables
created_by: As3l
updated_by: []
updated: 2026-11-17
---

# Republic left sidebar scroll and investor-only Partner Resource Pool — deliverables

1. [x] Create `fix/republic-sidebar-scroll` from `origin/staging` and move #304 to In progress. Later rebased onto `fix/post-menu-stacking` (stacked, the user's choice).
2. [x] Record the decision: show the card only to investors (`isPartnerUser`).
3. [x] `app/republic/page.tsx`: add `max-h-[calc(100vh-7rem)] overflow-y-auto` to the left aside, and pass `dragPan={false}` to the inline map.
4. [x] `RepublicLeftSidebar.tsx`: render `PartnerEquipmentDepotCard` only for investors, and correct the outdated comment.
5. [x] `PartnerEquipmentDepotCard.tsx`: drop the outdated `w-64` reference.
6. [x] Tests in `__tests__/ui/roleVisibility.test.tsx`: the card shows for an investor and is hidden from a non-investor Foxer and from a guest.
7. [x] `pnpm type-check`, ESLint on the changed files, `pnpm validate` and `pnpm test` (897/897) pass.
8. [ ] Visual check at 1366×768 and 1440×800: as an investor with the map open, the whole sidebar is reachable, and the wheel over the map scrolls instead of zooming. As a Citizen, the card is gone.
9. [x] `/code-reviewer`, then open the stacked PR (base `fix/post-menu-stacking`, `Closes #304`): app#333.
10. [ ] After #332 merges, retarget #333 to `staging` and run `gh pr checks 333`.
