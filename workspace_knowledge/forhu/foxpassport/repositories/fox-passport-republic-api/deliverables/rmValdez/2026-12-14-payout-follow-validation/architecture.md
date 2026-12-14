---
title: Payout and follow input validation — architecture
status: active
updated: 2026-12-14
created_by: rmValdez
updated_by: []
---

## How it works

Validate payout pagination before querying the ledger. Map a missing follow target to the existing not-found error.

## Integration

Uses existing authorization and database structures. No new routes or permission grants. [Flow](diagrams.md) · [Acceptance criteria](deliverables.md)
