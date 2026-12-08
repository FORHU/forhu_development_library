---
title: Event page shows what's in the package (app#466)
status: active     # active until State is done, then archived
updated: 2026-12-08
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Event page shows what's in the package (app#466)

## Status and resume point

- **State:** in progress (PRs api#624 and app#501 open to `staging`, awaiting CI and review)
- **Done so far:**
  - API `feat/template-item-providers`: item owners `{ id, name, username }` in the package detail; `public-listings.owner-fields` 17/17; template/package/pricing specs 140/140; full suite on the local test database 4,013 passed, 0 failed; validate, rbac, lint (0 errors), build passed. [PR api#624](https://github.com/FORHU/fox-passport-republic-api/pull/624) (rmValdez, 2026-12-08).
  - Web `feat/event-package-contents`: `packageContents` + "What's in this package" (Event Foxer, venue or Place with city, services and gear with what each is, provider, optional tag). New tests 4/4; `pnpm test` 1,672 passed; validate passed (after switching the test to `@/` imports); ESLint 0 errors; tsc no errors in `src`. Browser check: local build against dev's API, `/event/seed-template-bulk-social-makati-2`, section renders as designed. [PR app#501](https://github.com/FORHU/fox-passport-republic-app/pull/501) (`Closes #466`); board `In progress` (rmValdez, 2026-12-08).
- **Next steps:**
  1. Merge api#624, then app#501 (manual); check CI.
  2. On dev after release: a package with services and gear shows "by <provider>".
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-api`: `feat/template-item-providers`; `fox-passport-republic-app`: `feat/event-package-contents`; both pushed, clean.
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-app#466` (https://github.com/FORHU/fox-passport-republic-app/issues/466), board `In progress`; parent app#465.
- **Blockers and open questions:** none.
- **Last verified:** 2026-12-08

## Affected repositories

- `fox-passport-republic-api`: item providers in the package detail.
- `fox-passport-republic-app`: the event page section.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/rmValdez/2026-12-08-event-package-contents/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/rmValdez/2026-12-08-event-package-contents/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/rmValdez/2026-12-08-event-package-contents/diagrams.md)
