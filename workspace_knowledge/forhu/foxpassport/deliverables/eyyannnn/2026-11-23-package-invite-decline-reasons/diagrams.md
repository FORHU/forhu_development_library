---
title: Package invites — accept or decline with a reason (diagrams)
status: active
updated: 2026-11-23
created_by: eyyannnn
updated_by: []
---

# Package invites: how it works

```mermaid
sequenceDiagram
  participant EF as Event Foxer
  participant API
  participant P as Provider
  EF->>API: Add the Provider's item to a package line
  API-->>P: Invite appears in Package invites (pending)
  alt Join package
    P->>API: Accept
  else Decline
    P->>API: Decline + reason (+ note, required for Other)
  end
  API-->>EF: The line shows accepted, or declined with the reason
```

**In plain words:** an Event Foxer invites a Provider into a package. The Provider either
joins, or says no and picks why — for example "Not available on that day" or "Price too low".
The Event Foxer sees the answer and the reason, so they know whether to find someone else or
change the offer. Each invite is answered once.
