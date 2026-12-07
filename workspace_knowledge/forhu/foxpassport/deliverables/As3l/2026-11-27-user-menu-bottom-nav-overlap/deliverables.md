---
title: User menu Log out hidden behind the mobile bottom nav Deliverables
status: active
updated: 2026-11-27
created_by: As3l
updated_by: []
---

# User menu Log out hidden behind the mobile bottom nav Deliverables

## 1. Steps

1. [x] Find the cause: the `80vh` cap combined with the menu's top offset runs under `MobileBottomNav` (As3l, 2026-11-27).
2. [x] Replace `max-h-[80vh]` with caps that end above the bottom nav below `lg`, in `UserMenuButton.tsx` (As3l, 2026-11-27).
3. [x] Checks: `pnpm type-check`, ESLint on the file, the user menu tests, and the compiled Tailwind CSS (As3l, 2026-11-27).
4. [ ] Manual browser check (see §3).
5. [ ] Commit, push, and open the PR to `staging` (PR mode `auto`) once verified.

## 2. Files

- `src/shared/components/layout/UserMenuButton.tsx`: the dropdown's `max-h` classes and a comment explaining them.

## 3. Acceptance criteria

- [ ] At 727×573 (the reported case), 375×667, 390×844 and 900×600, with the user menu open and scrolled to the end, **Log out** is fully visible above the bottom nav and can be clicked.
- [ ] On a creator dashboard page below `md`, the same holds above the dashboard's bottom bar.
- [ ] At ≥ 1024px, the menu looks the same as before.
