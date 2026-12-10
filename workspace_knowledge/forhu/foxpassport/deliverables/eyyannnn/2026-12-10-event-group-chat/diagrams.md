---
title: Event group chat, voice only - diagrams
status: in progress
created_by: eyyannnn
updated: 2026-12-10
---

# In plain words

When someone first joins an event, a group chat opens for them and the host. Everyone who joins is added; anyone who stops going is taken out. People talk by sending voice messages. When the event ends or is cancelled, the chat is gone.

```mermaid
flowchart TD
  A[Guest joins or accepts] --> B{Chat exists?}
  B -- no --> C[Make it with the host]
  B -- yes --> D[Add the guest]
  E[Event ends or is cancelled] --> F[Delete the chat]
```
