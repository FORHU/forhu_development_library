---
title: Gear and services default to their country's currency (api#668) - deliverables
created_by: rmValdez
updated_by: []
updated: 2026-12-10
---

# Deliverables: Gear and services default to their country's currency

1. [x] Issue api#668 from audit INT-04; board `In progress`.
2. [x] Fix and specs (fail on the old code, pass on the fix).
3. [x] Checks and PR api#669 to `staging` (`Closes #668`).
4. [ ] After merge: deploy the migration, then dry run `pnpm listings:backfill-currency` on dev, check its list and apply it; then book a web-built gear listing.
