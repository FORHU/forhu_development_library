---
title: Citizen waitlist — architecture
status: active
updated: 2026-12-14
created_by: rmValdez
updated_by: []
---

## Product decision · 14 December 2026

**Partially implemented.** [Web #552](https://github.com/FORHU/fox-passport-republic-app/issues/552) covers Phase 1 only. The approved target is a Citizen journey from joining a full package's waitlist to paying for an available booking. Membership never guarantees availability, reserves a place by itself, charges the Citizen, confirms a booking, or bypasses payment.

## Integration

Web reads `GET /waitlist?templateId=...`, joins with `POST /waitlist` and leaves with `DELETE /waitlist/:id`. The API checks capacity on join and ownership on leave. The web client must isolate cached membership by account, prevent repeat submissions and show loading, non-member, joined, left and retry states. Without a template, direct Citizens to the package browser. Do not simulate a personal list or claim.

Cancellation currently calls `notifyFirstInLine` for an in-app notice and email. That partial implementation does not establish a reservation, an approved channel policy or reliable delivery. No personal list, notification polling or claim route exists on the checked API branch.

```mermaid
flowchart LR
  A[Citizen opens full package] --> B[Check membership]
  B --> C[Join or leave]
  C --> D[Refresh membership for this account]
```

## Remaining decisions

The owner must approve claim duration, capacity reservation policy, notification channels, Citizen eligibility and ordering before related rules are built. FIFO is a proposal only. Apply authorization, duplicate prevention and concurrency controls in every phase. [Dependency map](deliverables.md) · [Citizen journey](diagrams.md)
