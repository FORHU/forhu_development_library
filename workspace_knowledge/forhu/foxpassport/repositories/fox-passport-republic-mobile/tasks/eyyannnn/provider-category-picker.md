---
title: Provider application: main categories as headings over subcategories (mobile#522)
status: done
updated: 2026-11-25
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Provider application: main categories as headings over subcategories (mobile#522)

## Status and resume point

- **State:** done (code and automated checks; waiting for review and merge)
- **Done so far:**
  - Issue mobile#522; branch `feat/provider-category-groups` from `staging` (eyyannnn, 2026-11-25)
  - `ProviderSpecialtyGroup`, `groupSpecialties`; step 2 headings with picked counts; flat list kept for an API without groups (eyyannnn, 2026-11-25)
  - PR [mobile#523](https://github.com/FORHU/fox-passport-republic-mobile/pull/523) → `staging`, linked to #522, card in Dev - Done (eyyannnn, 2026-11-25)
- **Next steps:**
  1. Review of mobile#523 (pairs with api#505; conflicts with #521 in the page and ARB, small fix for whichever merges second); on merge, move #522 to To QA.
  2. Follow-ups: grouped list in profile edit and search filters.
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-mobile`: `feat/provider-category-groups` (pushed), clean
- **PR mode:** `auto` (visibility: `ready`), from the project README
- **Issues:** `fox-passport-republic-mobile#522` (https://github.com/FORHU/fox-passport-republic-mobile/issues/522), board status `Dev - Done`
- **Blockers and open questions:** the category list still needs team agreement (see api#503).
- **Last verified:** 2026-11-25

## Objective

Show main categories as headings with their subcategories to pick underneath, so it's clear which is which.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../../../deliverables/eyyannnn/2026-11-25-provider-category-picker/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../../../deliverables/eyyannnn/2026-11-25-provider-category-picker/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../../../deliverables/eyyannnn/2026-11-25-provider-category-picker/diagrams.md)

## QA outcomes

Run 2026-11-25: gen-l10n, format, `flutter analyze` (no issues), feature isolation, `flutter test` 1961 passed. Not tested on a phone.
