---
title: Listings take the Provider subcategories (mobile#524)
status: done
updated: 2026-11-26
created_by: eyyannnn
updated_by: [eyyannnn]
owner: eyyannnn
---

# Listings take the Provider subcategories (mobile#524)

## Status and resume point

- **State:** done (merged into `staging` 2026-11-26; waiting for QA)
- **Done so far:**
  - Issue mobile#524; branch `feat/listing-subcategories (stacked on feat/provider-category-groups)` (eyyannnn, 2026-11-25)
  - PR [mobile#525](https://github.com/FORHU/fox-passport-republic-mobile/pull/525) → `staging`, linked, card in Dev - Done (eyyannnn, 2026-11-25)
- **Next steps:**
  1. Merged (mobile#525, 2026-11-26); #524 closed, card in Merged at staging (QA moves it to To QA).
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace` (library#180 merged to `staging`); `fox-passport-republic-mobile`: `feat/listing-subcategories (stacked on feat/provider-category-groups)` (pushed), clean
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** `fox-passport-republic-mobile#524` (https://github.com/FORHU/fox-passport-republic-mobile/issues/524), board status `Merged at staging`, closed (merged to staging)
- **Blockers and open questions:** the category list still needs team agreement (api#503).
- **Last verified:** 2026-11-25

## Objective

Let Providers list gear and services under the new subcategories, with the form offering the right ones by main category.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/eyyannnn/2026-11-25-listing-subcategories/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/eyyannnn/2026-11-25-listing-subcategories/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/eyyannnn/2026-11-25-listing-subcategories/diagrams.md)

## QA outcomes

Run 2026-11-25: format, analyze (no issues), isolation, flutter test 1967 passed, CI build_and_test passed. Not tested on a phone.
