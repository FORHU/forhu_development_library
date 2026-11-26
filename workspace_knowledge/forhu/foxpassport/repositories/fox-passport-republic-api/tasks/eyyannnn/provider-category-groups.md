---
title: Provider categories: main categories with subcategories (api#503)
status: done
updated: 2026-11-25
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Provider categories: main categories with subcategories (api#503)

## Status and resume point

- **State:** done (PR api#505 in review)
- **Done so far:**
  - List agreed with the developer (9 main categories, 38 subcategories; renames and retirements in the architecture) (eyyannnn, 2026-11-25)
  - Issue api#503; branch `feat/provider-category-groups` from `staging` (eyyannnn, 2026-11-25)
  - `categories.isGroup` / `retiredAt`; migration `20261127100000_provider_category_groups` (additive, slugs unchanged), applied to the test DB and checked; picker returns `group`; `GET /categories/provider-groups`; three-level parent rules; approve takes `group`; retired names kept (eyyannnn, 2026-11-25)
  - Catalog and specialty suites: 105 passed; validate, validate:rbac, lint (0 errors, 6 earlier warnings), build, tsc passed (eyyannnn, 2026-11-25)
- **Next steps:**
  1. Review of api#505; on merge, move #503 to To QA.
  2. Mobile picker: done in mobile#523 (mobile#522).
  3. Follow-ups: web picker and admin approve with a main category (As3l); listing categories for the new subcategories; team agreement on the list.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-api`: `feat/provider-category-groups` (pushed, f92224a), PR [api#505](https://github.com/FORHU/fox-passport-republic-api/pull/505)
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** `fox-passport-republic-api#503` (https://github.com/FORHU/fox-passport-republic-api/issues/503), board status `Dev - Done` (PR api#505 linked)
- **Blockers and open questions:** the list still needs agreement from rmValdez, As3l and yzaBellaSP.
- **Last verified:** 2026-11-25

## Objective

Group the Provider specialty catalog into main categories with subcategories, so the app can show which is which, without breaking stored specialties.

## Affected repositories

- `fox-passport-republic-api`: category schema, migration, catalog module, provider specialty service.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/eyyannnn/2026-11-25-provider-category-groups/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/eyyannnn/2026-11-25-provider-category-groups/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/eyyannnn/2026-11-25-provider-category-groups/diagrams.md)

## QA outcomes

Run 2026-11-25: validate, validate:rbac, lint (0 errors), build, tsc passed; catalog suites 105 passed; full `pnpm test` 3256/3257, the one failure `better-auth.brute.spec.ts` timing out at 15s locally (passes 22/22 with a 90s timeout; unrelated). Migration checked on the test DB: 9 main categories, 38 subcategories.
