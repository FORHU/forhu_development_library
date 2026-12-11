---
status: in progress
created_by: rmValdez
updated_by: [rmValdez]
---

# Sign-in availability

```mermaid
flowchart LR
  A[Server renders disabled sign-in] --> B[React attaches the sign-in handler]
  B --> C[Account holder submits through the existing handler]
  A --> D[Scripts unavailable: sign-in stays disabled]
```
