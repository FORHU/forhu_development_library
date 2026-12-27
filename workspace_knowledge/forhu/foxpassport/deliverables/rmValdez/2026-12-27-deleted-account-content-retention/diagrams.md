---
title: Deleted account content: plain explanation
status: proposed
created_by: rmValdez
updated_by: [rmValdez]
updated: 2026-12-27
---

# What happens when someone deletes their account

```mermaid
flowchart LR
  A[Person deletes account] --> B{Open bookings or money owed?}
  B -- yes --> C[Refused: finish those first]
  B -- no --> D[Identity scrubbed: name, photo, email, codes]
  D --> E[Their posts, comments, voice and tags hidden at once]
  D --> F[Bookings, payments, reviews kept as Deleted User]
  E --> G[30 days hidden, for abuse or legal checks only]
  G --> H{Legal hold?}
  H -- yes --> G
  H -- no --> I[Files and text erased for good]
```

**In short:** what the person said or showed about themselves goes. What other people need, such as their bookings, the money records, a supplier's star rating and the other side of a chat, stays, with the name replaced by "Deleted User".
