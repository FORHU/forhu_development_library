---
title: Public page for a personal QR link - diagrams
status: in progress
created_by: eyyannnn
updated: 2026-12-09
---

# In plain words

Someone points their phone camera at a citizen's QR. The phone opens a page that shows only who it is: a name and a photo. If the QR is old, replaced, or the two people have blocked each other, the page just says "This code isn't valid" and never says which.

```mermaid
flowchart LR
  A[Phone camera scans QR] --> B[/u/code page]
  B --> C{FoxPassport knows the code?}
  C -- yes --> D[Name and photo]
  C -- no or blocked --> E[This code isn't valid]
  C -- can't ask --> F[Can't check right now]
```
