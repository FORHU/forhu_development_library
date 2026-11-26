---
title: Service image not displaying in the Services list (app#437)
status: archived
updated: 2026-11-26
created_by: Luwijiiiiiiii
updated_by: []
owner: Luwijiiiiiiii
---

# Service image not displaying in the Services list (app#437)

## Status and resume point

- **State:** done
- **Done so far:** cause traced on `origin/staging` (`59181ece`): `services/page.tsx` and `performers/page.tsx` pass raw API services to their clients without `mapBackendServiceToServiceItem`, so `img`, `icon`, `color` and `priceUnit` are undefined (empty 48px gap in the ticket screenshot). Approach agreed: map in both server pages; pagination and the Assets page left out as known gaps. Conflict check: no open app PR touches these files. Branch created; app#437 moved to `In progress`; deliverables package written (Luwijiiiiiiii, 2026-11-26)
- **Done so far (cont.):** mapping added in `services/page.tsx` and `performers/page.tsx`; `src/__tests__/dashboard/serviceListImages.test.tsx` (4 tests, all fail on the `staging` pages and pass with the fix); CI mirrored (see QA outcomes) (Luwijiiiiiiii, 2026-11-26)
- **Done so far (cont.):** scope widened on the user's request, all in this PR (rule: fixes found during a ticket stay in its PR): (1) Assets tab mapped with `mapBackendAssetToInventoryItem`, `HostAssetsClient` prop typed `InventoryItem[]`, asset tile wrapped in `ListingImage`; (2) Performers nav item removed (desktop nav, mobile listings tabs, mobile bottom nav fallback); Services link shows for `service:manage` or `performer:manage`; `/creator-dashboard/performers` keeps its guard and redirects to `/creator-dashboard/services?tab=performers`; `HostServicesClient` opens the `?tab=` tab; "Add Performer Gig" opens the Gig Studio (`?type=performer`, app#326); `HostPerformersClient` and its test removed (checks moved to the Services page); (3) one card design for Performer Gigs and Operational Services: new `ServiceCard` (the old performer gig card, generalized: "Service Fee"/"Edit Service" for non-performer categories), both sections in a 2-column grid with the same header layout. Tests: `listingTabImages.test.tsx` (13), nav tests in `roleVisibility.test.tsx`, header and fallback tests adjusted. CI mirrored again (Luwijiiiiiiii, 2026-11-26)
- **Done so far (cont.):** banner fades shortened and the status badge given a frosted backing (user's light-theme screenshot); CI mirrored again (same results); commit `e8016012`, PR app#439 to `staging` (`Closes #437`); GitHub CI `Lint, Build & Test` passed (3m35s); rmValdez merged app#439 into `staging` (2026-11-26 02:19 UTC); app#437 closed (completed) and moved to `Merged at staging` (Luwijiiiiiiii, 2026-11-26)
- **Next steps:** after `staging` reaches `main`, move app#437 to `To QA`
- **Working branches:** library: `docs/Luwijiiiiiiii-foxpassport-workspace` (pull request: [library#183](https://github.com/FORHU/forhu_development_library/pull/183), CI green, not merged by us); `fox-passport-republic-app`: `fix/437-service-list-image`, pushed, merged into `staging` via app#439
- **PR mode:** `auto` (visibility: `ready`; project README default). Never merge (owner rule).
- **Issues:** `fox-passport-republic-app#437` (https://github.com/FORHU/fox-passport-republic-app/issues/437), closed, board status `Merged at staging`; PR https://github.com/FORHU/fox-passport-republic-app/pull/439
- **Blockers and open questions:** none
- **Last verified:** 2026-11-26

## Objective

The Services tab must show each service's uploaded picture, matching the dashboard Overview, with the category placeholder when there is no picture or it fails to load.

## Affected repositories

- `fox-passport-republic-app`: Services, Performers and Assets dashboard pages; creator nav (desktop and mobile); service list design.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/Luwijiiiiiiii/2026-11-26-service-list-image/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/Luwijiiiiiiii/2026-11-26-service-list-image/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/Luwijiiiiiiii/2026-11-26-service-list-image/diagrams.md)

## Requirements

- **In scope:** Services, Performers and Assets tab pictures and placeholders; Performers nav item folded into Services (redirect kept); one card design for performer gigs and operational services (Overview and Services page); desktop and mobile widths.
- **Out of scope:** owner-list pagination and the 50-item cap; API changes.

## Acceptance criteria

See [`deliverables.md`](../../deliverables/Luwijiiiiiiii/2026-11-26-service-list-image/deliverables.md) section 3 (AC-1 to AC-6).

## Testing requirements

`pnpm validate`, `lint`, `type-check`, `test`, `build` (mirrors the `Lint, Build & Test` workflow). Browser: Services and Performers tabs, refresh, Overview → View All, mobile width. Test login: `servicefoxer@example.com` (seed password from `prisma/seeder/user.seeder.ts`).

## Dependencies and open questions

None.

## Implementation notes

## QA outcomes

2026-11-26 (second run, after the Assets, nav and card changes), app `fix/437-service-list-image` (uncommitted), from the uppercase `C:` path: `validate` passed; `lint` passed (0 errors, 86 pre-existing warnings); `type-check` passed; `test --run` 1287 passed, 1 failed (the same pre-existing local-only `permissions.test.ts`); `build` passed. New Assets tests: picture and broken-link tests fail on the `staging` Assets page and section, pass with the fix.

First run (image mapping only):

- `pnpm validate`: passed.
- `pnpm lint`: passed (0 errors, 86 pre-existing warnings; changed files clean; Prettier clean).
- `pnpm type-check`: passed.
- `pnpm test --run`: 1281 passed, 1 pre-existing local-only failure: `permissions.test.ts` "same names, same order" compares against the sibling API clone, whose `src/types/permissions.ts` equals API `origin/staging`, so app and API `staging` vocabularies differ; unrelated to this change, and skipped in CI (`runIf` the sibling exists). New `serviceListImages.test.tsx`: 4 passed; 4 failed against the `staging` pages.
- `pnpm build`: passed.
- Browser check: done by the user on their local dev server (light theme screenshot of the card), not run by me.
- GitHub CI on app#439: `Lint, Build & Test` passed.

## Known limitations

- Services and Performers tabs load at most 50 services (API cap); `total` is ignored. Needs API owner-list search and performer filtering before server paging.
- The card shows less per screen than the old rows (two per row on desktop, one on phones); a creator with many services scrolls more.

## Permanent documentation updated
