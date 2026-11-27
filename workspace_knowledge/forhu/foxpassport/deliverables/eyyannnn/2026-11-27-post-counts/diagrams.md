---
title: Republic post counts (mobile#541), guide
status: active
updated: 2026-11-27
created_by: eyyannnn
updated_by: []
---

# Republic post counts: plain-language guide

Under each Republic post, the app will show how many times it was reposted, sent to someone in a chat, and shared by link, next to the comments. For example: "3 comments · 2 reposts · 1 sent · 4 shares". Big numbers are shortened (1.5K). Later it will also show how many people have seen the post. The website already does this.

```mermaid
flowchart LR
  A[Share a post] --> B{How?}
  B -->|Repost| C[+1 repost]
  B -->|Send in a chat| D[+1 sent per chat]
  B -->|Copy link| E[+1 share, once per person]
```
