---
title: Host dashboard card styling (deliverables)
status: in review
updated: 2026-12-03
created_by: Luwijiiiiiiii
updated_by: []
---

# Deliverables: host dashboard card styling

Issue: [app#462](https://github.com/FORHU/fox-passport-republic-app/issues/462). Branch: `fix/host-card-styling`.

## 1. Steps

- [x] D1. Remove the colored left edge from My Venues cards.
- [x] D2. Remove the grayscale (and hover-to-color) from My Venues photos.
- [x] D3. Remove the colored left edge from My Events cards (user's choice, 2026-12-03).
- [x] D4. Visual check in the dev server, then PR to `staging` with `Closes #462`.

## 2. Verification

Mirror `ci.yml`: `pnpm lint`, `pnpm validate`, `pnpm build`, `pnpm test --run` (uppercase `C:` path).

## 3. Acceptance criteria

- [x] My Venues photos show in full color for every status.
- [x] My Venues cards have no colored left edge; same subtle outline on all sides.
- [x] My Events cards have no colored left edge.
- [x] Status chips and the "Pending Admin Review" row unchanged.
- [x] type-check, lint and tests pass.
