---
title: Provider application: one field per link (diagrams)
status: active
updated: 2026-11-25
created_by: eyyannnn
updated_by: []
---

# Diagrams

```mermaid
flowchart LR
  A[Facebook field] --> N[Add https:// if missing]
  B[Instagram field] --> N
  C[TikTok / YouTube / Website] --> N
  N --> V{On this field's site?}
  V -- yes --> S[Sent as portfolioUrls]
  V -- no --> E[Error on that field, Next waits]
```

## In plain words

Instead of typing several links into one box with commas, the Provider fills in a box for each place they post their work (Facebook, Instagram, TikTok, YouTube, their website). The app checks each link is for the right place.
