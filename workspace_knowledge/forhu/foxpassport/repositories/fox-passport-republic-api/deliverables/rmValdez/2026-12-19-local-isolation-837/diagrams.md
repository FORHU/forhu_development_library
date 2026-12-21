---
status: active
updated: 2026-12-19
created_by: rmValdez
updated_by: []
---

# Local execution safeguards

A local command checks which data store it would use before allowing work. Test commands also require a dedicated test database.

```mermaid
flowchart TD
  A[Load effective environment] --> B{Local database or explicit remote approval?}
  B -->|No| C[Stop before connecting]
  B -->|Yes| D{Test run?}
  D -->|Yes| E{Database name ends in _test?}
  E -->|No| C
  E -->|Yes| F[Run tests]
  D -->|No| G[Run command]
```

Redis cleanup checks its connection index before scanning and deleting. Dev startup leaves other processes running.
