---
title: HTTP route tests for reviews, chat and the events feed, diagrams
status: in progress
created_by: eyyannnn
updated_by: []
---

# In plain words

The app talks to the server through routes, such as "post a review" or "show me the events feed". Until now the rules behind those routes were tested, but the routes themselves were barely tested. A route could answer with the wrong code, or forget to check who is asking, and nothing would fail.

These tests send the same requests the app sends, to a test copy of the server, and check what comes back: who is allowed, who is refused, and what is saved.

```mermaid
flowchart LR
  T[Test sends a request] --> R[Route]
  R --> G{Signed in? Allowed?}
  G -- no --> E[401 / 403 / 404]
  G -- yes --> S[Rules and database]
  S --> A[Answer checked by the test]
```
