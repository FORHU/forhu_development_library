---
title: Event page lists exactly the saved package lines, with their status (app#527)
status: archived
updated: 2026-12-10
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# Event page lists exactly the saved package lines, with their status (app#527)

## Status and resume point

- **State:** done (PR app#528 merged to `staging` 2026-12-10; deploys to dev with the next `staging` → `main` release)
- **Done so far:**
  - Review before building (rmValdez, 2026-12-10): "What's in this package" already exists (app#501, merged 12-09, closed app#466); app#467 and app#468 also merged. Three gaps against the owner's rule "the saved package is the authority": lines saved with no Supplier were left out; each line's answer (`matched`, `matchRequestStatus`) was ignored; the builder's Preview replaced the list and price with the builder store's unsaved items. API: `GET /event-templates/:id` already returns every line with `matched`, `matchRequestStatus` and `description`; a replacement reuses the same line and resets it to `pending` (`event-template.service.ts`, `freshInvite`); the Event Foxer's own and partners' listings are accepted at once (`newLineRequest`). No API change needed.
  - Owner decisions (2026-12-10): label unconfirmed lines (open → what's needed, "Provider to be confirmed"; waiting → provider, "Awaiting confirmation"; confirmed → as today; declined and expired → provider hidden, line kept); Preview shows the saved package; new sub-issue app#527 under app#465.
  - Built on `fix/package-lines-status` (worktree `_wt-app-527`, from `staging` `122e57dc`): `lineAnswer` exported from `shared/lib/packageStanding.ts` (the status page's rule, now shared); `packageContents` lists every saved line with a status; `EventInclusions` shows the two labels; `heldVenue` keeps a declined or expired venue out of the header, map and share image; `useEventDetail` no longer reads the builder store. New `EventPackageLineStatus.test.tsx` (14). Checks: validate, type-check, lint (0 errors; 86 warnings already on `staging`), test (251 files / 1,858), build passed. Self-review found the header/map/share-image gap, fixed before commit. Commit `59386b40`; [PR app#528](https://github.com/FORHU/fox-passport-republic-app/pull/528) (`Closes #527`), CI passed (rmValdez, 2026-12-10).
  - Note: the first multi-file Vitest run in a fresh worktree failed with "Cannot read properties of null (reading 'useState')" in unrelated files; the rerun passed. It's Vite pre-bundling dependencies on a cold start, not the change.
- **Next steps:**
  1. After the next release to dev: open an event page with a declined, an awaiting and an open line and check the labels.
  2. After the next release to dev: a package with a waiting, a declined and an open line shows the labels; Preview from the builder matches the Citizen page.
  3. When app#469 (package builder) is built, its "what the package contains" view uses `packageContents`, not its own mapping.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-app`: `fix/package-lines-status` (worktree `_wt-app-527`, pushed, clean).
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-app#527` (https://github.com/FORHU/fox-passport-republic-app/issues/527), closed (merged to staging), board `Dev - Done`; sub-issue of app#465; coordinated with app#469.
- **Blockers and open questions:** Legacy lines with `matched: false` show as confirmed (web rule: "joined at once"), while the API's booking rule `hasAgreed` needs `matched: true`. Seeds and every line since api#459 are `matched: true`, so this only matters for old rows, if any exist on dev.
- **Last verified:** 2026-12-10

## Objective

The Citizen's event page and the builder's Preview show exactly the saved package lines, each with its Supplier's answer, through one mapping and one status rule.

## Affected repositories

- `fox-passport-republic-app`: event page mapping, inclusions component, detail hook, share image, shared answer rule.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/rmValdez/2026-12-10-package-lines-status/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/rmValdez/2026-12-10-package-lines-status/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/rmValdez/2026-12-10-package-lines-status/diagrams.md)
