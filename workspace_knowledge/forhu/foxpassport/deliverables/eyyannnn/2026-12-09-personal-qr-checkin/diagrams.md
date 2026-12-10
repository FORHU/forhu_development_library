---
title: Personal QR and check-in by it (api#605) - plain-language guide
status: draft
created_by: eyyannnn
updated: 2026-12-09
---

# In plain words

Every person has one QR in their app. A friend's phone scanning it sees their name and photo. At the door, staff scan it and the person is checked in to the event happening right now. If the QR is shared by mistake, the person taps "replace" and the old one stops working.

```mermaid
flowchart LR
  A[Door team scans QR] --> B{Event given?}
  B -- yes --> C[Check rules]
  B -- no --> D{Open events for this person here}
  D -- one --> C
  D -- two --> E[Staff picks one]
  D -- none --> F[Not on an event here today]
  E --> C
  C -- paid, in window, first time --> G[Checked in, invitation accepted, booking attended]
  C -- otherwise --> H[Refused with reason]
```
