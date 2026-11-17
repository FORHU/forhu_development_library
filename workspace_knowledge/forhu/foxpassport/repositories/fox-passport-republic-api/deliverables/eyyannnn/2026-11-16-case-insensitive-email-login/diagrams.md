---
title: Case-insensitive email login Diagrams & Plain-Language Guide
status: active
updated: 2026-11-16
created_by: eyyannnn
updated_by: []
---

# Case-insensitive email login: plain-language guide

**Summary.** Email addresses don't care about capital letters, but our login did. Typing `INVESTOR@EXAMPLE.COM` failed even with the right password, like a door that only opens for one spelling of your name. After this fix the email can be typed in any casing. The password still has to match exactly.

```mermaid
flowchart LR
  A[Person types email in any casing] --> B[We treat it as the same address]
  B --> C{Password exactly right?}
  C -- yes --> D[Signed in]
  C -- no --> E[Refused]
```

**Safety.** Two different people can never end up sharing one login because of capital letters.

**Glossary.** *Normalize*: write something in one standard form (all lowercase). *Case-sensitive*: capital and small letters count as different.
