---
title: Voice request sheet and chat bubble: diagrams
status: active
updated: 2026-12-18
created_by: Justieean
updated_by: []
---

# In plain words

A citizen finds someone in a public comment and taps to ask them to talk. A sheet slides up: tap or hold to record a short hello, listen to it, then send. The request then shows under "Sent requests" in Messages until the other person answers. Once they accept, the voice chat shows each note as a rounded bubble that tells you when it was sent and when it was heard.

```mermaid
flowchart LR
  A[Voice card] --> B[Sheet: record]
  B --> C[Sheet: review]
  C --> D[Request sent]
  D --> E[Messages: Sent requests]
  E -->|accepted| F[Voice chat with bubbles]
```
