---
title: Listing Studio scroll lock and small-screen layout — deliverables
status: active
created_by: As3l
updated_by: []
updated: 2026-11-25
---

# Listing Studio scroll lock and small-screen layout — deliverables

1. [x] Create `fix/406-listing-studio-scroll-responsive` from `origin/staging` in the app. Link #406 and move it to In progress.
2. [x] `ListingSidebar`: `relative` on the status `<label>`.
3. [x] Stack below `lg`:
   - row classes in the 4 studio pages
   - `ListingSidebar`, `ListingPreviewCard`, `ListingStatusPanel` widths, borders, scrollers, padding
4. [x] `ListingHeader` compact on phones.
5. [x] Test: each status radio sits in a `relative` label.
6. [x] Checks: `pnpm validate`, `pnpm lint`, `pnpm type-check`, `pnpm test`.
7. [ ] Browser check (layout harness passed; in-app check pending):
   - desktop 1280×800: click Paused/Unavailable, and the row stays at the top
   - tablet 768×1024 and phone 390×844: one scroll, no horizontal scroll, no bottom gap
8. [x] `/code-reviewer` passed. Opened PR #436 to `staging` (closes #406); CI passed.

## Steps to reproduce (before the fix)

1. On desktop, use a window short enough that **Initial Status** is below the fold (e.g. 1280×800). Open `/foxer/create-service`.
2. Scroll the left panel down to **Initial Status** and click **Paused** or **Unavailable**.
3. The columns jump up ~85px:
   - the "Details" and "Listing Status" headers are hidden
   - an empty band appears at the bottom
   - scrolling up doesn't bring the top back
4. On a phone or tablet width, the side panels squeeze the preview and the header buttons overflow.

## Acceptance criteria (#406)

- [ ] Users can scroll freely up and down and get back to the top.
- [ ] No empty space below the content.
- [ ] Page height follows its content. No fixed height, overflow or nested-scroller trap.
- [ ] Works on desktop, tablet and phone widths.
