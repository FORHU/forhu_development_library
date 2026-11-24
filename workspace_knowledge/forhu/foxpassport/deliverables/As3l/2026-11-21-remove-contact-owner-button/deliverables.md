---
title: Remove Contact Owner button — deliverables
created_by: As3l
updated_by: []
updated: 2026-11-21
---

# Remove Contact Owner button: deliverables

1. [x] Branch `fix/remove-contact-owner-button` from `origin/staging` (`b46c6fd3`); issue #364 moved to `In progress`.
2. [x] Remove the Contact Owner button and its wrapper from `HostBio` (`VenueExtras.tsx`).
3. [x] Remove the trailing bottom margin in the host text column (`[&>*:last-child]:mb-0`).
4. [x] Checks: `pnpm type-check`, `eslint` on the file, `pnpm validate`, `vitest` on `venue/components/detail`.
5. [ ] Visual check on a venue detail page: no button, no gap under "Listed by …", Message Owner still opens messaging.
6. [ ] `/code-reviewer`, then commit, push and open the PR to `staging` (`Closes #364`, PR mode `auto`).
