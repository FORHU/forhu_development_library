---
title: Event draft without a description — diagrams
status: active
updated: 2026-11-14
created_by: As3l
updated_by: []
---

# Event draft without a description — diagrams

```mermaid
flowchart LR
  A[Studio: Save Draft, no description] --> B[API validator: OK]
  B --> C{Service}
  C -- before --> D[DB refuses: description missing] --> E[Raw Prisma toast]
  C -- after --> F[Store description = empty] --> G[Draft saved]
```

**Plain language:** the form said a description was optional, but the database insisted on one. Now an empty description is saved for drafts, and database errors no longer show up as technical text on screen.
