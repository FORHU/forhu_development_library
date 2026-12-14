---
title: Item payout refunds for API 702 — architecture
status: active
updated: 2026-12-14
created_by: rmValdez
updated_by: []
---

## How it works

A completed Gear or Service booking identifies one supplier payout by booking ID and source type. The charge webhook supplies the cumulative refunded amount. A successful direct refund or manual resolution uses the sum of successful item refunds. The API caps the recorded amount at the net payout. Conditional updates ignore repeats and smaller totals.

## Integration and deployment

Apply the nullable decimal column `payouts.itemRefundAmount` before deploying the API. Existing records need no backfill. A paid row retains its transfer reference and carries the supplier debt for manual handling. Unsent rows use the existing non-retryable `source_refunded` reason. A transfer that finishes after cancellation keeps the amount for manual recovery. No new permissions, Stripe reversal, or booking status change.

```mermaid
flowchart LR
  A[Charge or refund event] --> B[Completed item booking]
  B --> C[Match supplier payout]
  C --> D[Update only if the total increases]
```

Rolling back the API leaves the nullable column intact. Before reverting, inspect any new refund amounts and protect cancelled payouts from retries.
