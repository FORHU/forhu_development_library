---
title: Event payouts skip declined and replaced lines (api#660) - deliverables
created_by: rmValdez
updated_by: []
updated: 2026-12-10
---

# Deliverables: event payouts skip declined and replaced lines

1. [x] Issue api#660 from audit INT-01; board `In progress`.
2. [x] Supplier loops pay only lines not `rejected` or `cancelled` (same set as the Event Foxer's commission).
3. [x] Spec `tests/payout.event-unpaid-lines.spec.ts`: fails on the old code, passes on the fix.
4. [x] `/code-reviewer`, PR api#661 to `staging` (`Closes #660`). Local full suite blocked by an unmigrated local test DB; CI decides.
5. [ ] After release to dev: complete a booking where a Supplier was replaced; only the replacement gets a payout row.
