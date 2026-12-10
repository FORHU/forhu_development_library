---
title: Included items have no price and are never add-ons (api#494) - deliverables
created_by: rmValdez
updated_by: []
updated: 2026-12-10
---

# Deliverables: included items vs add-ons

1. [x] Web store: one list per item; Included items stored with price 0 (api#495).
2. [x] Web drop zone: no price input or price for Included items (api#495).
3. [x] Web tests: `src/__tests__/venue/includedItemPricing.test.tsx`; old test that expected a price on an Included item updated.
4. [x] API validation on venue create and update (api#496); spec `tests/venue.included-item-pricing.spec.ts`.
5. [x] Repository checks, `/code-reviewer`, PRs to `staging` (`Closes #495`, `Closes #496`): app#525, api#652, CI passed.
6. [ ] After release to dev: in Venue Studio, drag a priced add-on to Standard Features (price disappears, add-on gone), move it back (price can be set), save, reopen the venue.
