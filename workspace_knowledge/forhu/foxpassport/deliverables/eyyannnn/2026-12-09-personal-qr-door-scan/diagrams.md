---
title: My QR and door scan (mobile#580) - plain-language guide
status: draft
created_by: eyyannnn
updated: 2026-12-09
---

# In plain words

Everyone has a QR in their app (My QR). Door staff scan it with the same app and the person is checked in to the event on now. If the person had said they could not come, the app stops and asks them first.

```mermaid
flowchart LR
  A[Staff scan My QR] --> B{API answer}
  B -- checked in --> C[Show name and photo, done]
  B -- two events on --> D[Staff picks one, scan again]
  B -- guest declined --> E[Ask: are you coming?]
  E -- yes --> F[Scan again with changeAnswer, checked in]
  B -- not on an event --> G[Not on an event here today]
```
