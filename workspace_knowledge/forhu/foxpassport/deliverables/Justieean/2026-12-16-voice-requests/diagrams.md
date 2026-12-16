---
title: Voice comments and voice requests: diagrams
status: active
updated: 2026-12-16
created_by: Justieean
updated_by: []
---

# In plain words

Like knocking before entering: to talk privately with someone, you record a hello and put down a 50-Token deposit. They let you in (deposit is paid) or not (you get it back).

```mermaid
flowchart TD
  A[Tap someone's voice card] --> B[Record a hello, 50 Tokens held]
  B --> C{Their answer}
  C -->|Accept| D[Private voice chat]
  C -->|Decline or 48 h| E[Tokens returned]
```

```mermaid
flowchart LR
  Phone --> Server --> Recordings[(Recordings)]
  Server --> Wallet[(Token wallet)]
```

```mermaid
flowchart TD
  R[New request] --> S{Do they accept requests from you?}
  S -->|No, or blocked| X[Refused, nothing charged]
  S -->|Yes| T[Delivered]
```

| Term | Meaning |
|---|---|
| Hold | Tokens set aside, not yet paid |
| Voice card | A person's short profile with the request button |
| Package | Bundle of voice messages used in chats |
