---
title: Payout and follow input validation — deliverables
status: active
updated: 2026-12-14
created_by: rmValdez
updated_by: []
---

## [api #716](https://github.com/FORHU/fox-passport-republic-api/issues/716)

1. Confirm the issue on staging.
2. Validate payout pagination before querying the ledger. Map a missing follow target to the existing not-found error.
3. Check tests/payout-follow-input.spec.ts.
4. Record evidence in the [release tracker](../../../../../release-tracker.md). Seek owner review for any code changes.

## Acceptance

Bad pagination returns 400. Counts, followers and following for a missing account return 404. Private profiles retain the existing permission checks.
