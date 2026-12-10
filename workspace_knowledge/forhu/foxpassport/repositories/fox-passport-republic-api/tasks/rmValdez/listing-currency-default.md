---
title: Gear and services default to their country's currency (api#668, audit INT-04)
status: archived
updated: 2026-12-10
created_by: rmValdez
updated_by: [rmValdez]
owner: rmValdez
---

# Gear and services default to their country's currency (api#668)

## Status and resume point

- **State:** done (PR api#669 merged to `staging` 2026-12-10 08:55 UTC; deploys to dev with the next `staging` → `main` release)
- **IDE:** Claude Code (audit fix track, see [ide-work-split](../../../../tasks/rmValdez/ide-work-split.md)).
- **Done so far:**
  - Payments group of the audit, finished the same day on the owner's request ("lets finish all today", 2026-12-10). Issue api#668, board `In progress`. Worktree `_wt-api-int04`, branch `fix/listing-currency-default` from `staging` `93c758b` (rmValdez, 2026-12-10).
  - New listings default to `currencyForCountry(country)` (PHP by default); schema defaults `PHP` (migration, defaults only); `pnpm listings:backfill-currency` (dry run by default, `CURRENCY_APPLY=<db>` to write) moves `USD` listings to their country's currency without converting prices. New `tests/listing.currency-default.spec.ts` (8; 4 fail on old `staging`); validate, rbac, lint, tsc, build, `prisma validate`, schema-coverage passed; 109 listing specs passed (rmValdez, 2026-12-10).
  - Committed, pushed, PR https://github.com/FORHU/fox-passport-republic-api/pull/669 (`Closes #668`). DB specs don't run locally: the local test DB has migrations not yet applied; CI runs them (rmValdez, 2026-12-10).
- **Next steps:**
  1. After the next release to dev: dry run `pnpm listings:backfill-currency` on dev, check its list, then apply it (`CURRENCY_APPLY=<database>`).
  2. After merge: deploy the migration, then dry run `pnpm listings:backfill-currency` on dev, check its list and apply it; then book a web-built gear listing.
- **Working branches:** library: `docs/rmValdez-foxpassport-workspace`; `fox-passport-republic-api`: `fix/listing-currency-default` (worktree `_wt-api-int04`, committed and pushed; PR api#669).
- **PR mode:** `auto` (visibility: `ready`, from the project README)
- **Issues:** `fox-passport-republic-api#668` (https://github.com/FORHU/fox-passport-republic-api/issues/668), closed (merged to staging), board `Dev - Done`. From the [audit](../../../../tasks/rmValdez/independent-engineering-audit.md), INT-04.
- **Blockers and open questions:** none.
- **Last verified:** 2026-12-10

## Objective

A Gear or Service listing created without a currency (the web builder) can be paid, in its country's currency.

## Affected repositories

- `fox-passport-republic-api`: `asset.service.ts`, `service.service.ts`, `catalog.prisma`, migration `20261210120000_listing_currency_php_default`, `prisma/backfill/listing-currency.ts`, `package.json`, new spec.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/rmValdez/2026-12-10-listing-currency-default/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/rmValdez/2026-12-10-listing-currency-default/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/rmValdez/2026-12-10-listing-currency-default/diagrams.md)
