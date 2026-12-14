---
title: Item payout refunds for API 702 — deliverables
status: active
updated: 2026-12-14
created_by: rmValdez
updated_by: []
---

## Delivery plan

1. Add an optional refund amount to the existing payout.
2. Reconcile successful refunds for completed items and guard retries.
3. Keep existing client screens and admin workflows.
4. Run the service tests, database webhook tests, architecture checks, RBAC checks, lint and build.
5. Submit a staging PR linking [API #702](https://github.com/FORHU/fox-passport-republic-api/issues/702) for owner review.

## Acceptance

- Unsent payouts cannot be sent after a refund.
- Transferred payouts retain their reference and show the amount owed.
- Replaying a refund or receiving an older event cannot increase the debt twice.
- Check results are tracked in the [Codex queue](../../../../../tasks/rmValdez/codex-issue-fixes.md).
