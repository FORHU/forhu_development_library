---
title: A booking's status follows its payment and check-in, diagrams
status: active
updated: 2026-12-01
created_by: eyyannnn
updated_by: []
---

# A booking's status follows its payment and check-in: diagrams

```
pending --payment--> confirmed --arrival--> active
confirmed, active --host or owner--> completed (paid out once)
pending, confirmed, active --cancel flows--> cancelled (refunded once)
completed, cancelled -> never change
```

In plain words: a booking moves forward only when it is really paid and the right person says so.
