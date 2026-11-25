---
title: Listings take the Provider subcategories (api#506)
status: done
updated: 2026-11-25
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Listings take the Provider subcategories (api#506)

## Status and resume point

- **State:** done (waiting for review and merge)
- **Done so far:**
  - Issue api#506; branch `feat/listing-subcategories (stacked on feat/provider-category-groups)` (eyyannnn, 2026-11-25)
  - PR [api#507](https://github.com/FORHU/fox-passport-republic-api/pull/507) → `staging`, linked, card in Dev - Done, CI passed (eyyannnn, 2026-11-25)
- **Next steps:**
  1. Merge after its base (api#505 / mobile#523); then move api#506 to To QA.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace` (library#180 merged to `staging`); `fox-passport-republic-api`: `feat/listing-subcategories (stacked on feat/provider-category-groups)` (pushed), clean
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** `fox-passport-republic-api#506` (https://github.com/FORHU/fox-passport-republic-api/issues/506), board status `Dev - Done`
- **Blockers and open questions:** the category list still needs team agreement (api#503).
- **Last verified:** 2026-11-25

## Objective

Let Providers list gear and services under the new subcategories, with the form offering the right ones by main category.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/eyyannnn/2026-11-25-listing-subcategories/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/eyyannnn/2026-11-25-listing-subcategories/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/eyyannnn/2026-11-25-listing-subcategories/diagrams.md)

## QA outcomes

Run 2026-11-25: validate, validate:rbac, lint (0 errors), build passed; new/related suites 70 passed; full suite 3266/3268, the two failures timeouts under load (both files pass 37/37 with longer limits).
