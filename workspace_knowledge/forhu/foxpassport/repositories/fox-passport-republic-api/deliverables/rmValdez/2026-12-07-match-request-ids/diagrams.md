---
title: Match requests take every record id (api#618) – diagrams
status: active
updated: 2026-12-07
created_by: rmValdez
updated_by: []
owner: rmValdez
---

# Diagrams: api#618

```mermaid
flowchart LR
  A[Citizen sends a request] --> B{id check}
  B -- before: not a UUID --> X[400: must be a valid GUID]
  B -- after: any id --> C{record exists?}
  C -- no --> N[404 not found]
  C -- yes --> D[role checks, then the request]
```

**In plain words:** people who joined FoxPassport by signing up have a different kind of account number than the sample accounts. The server only accepted the sample kind, so nobody could ask a Foxer who had signed up. Now it accepts both, and still says "not found" for a number that doesn't exist.
