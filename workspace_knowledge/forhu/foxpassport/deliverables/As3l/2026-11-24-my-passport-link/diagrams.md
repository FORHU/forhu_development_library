---
title: My Passport button opens the passport page — diagrams
status: active
updated: 2026-11-24
created_by: As3l
updated_by: []
---

# My Passport button opens the passport page — diagrams

## Plain-language summary

On your own public profile, **My Passport** took you to your dashboard instead of your passport. It now opens your passport, like every other "My passport" link in the app.

```mermaid
flowchart LR
  P[Your public profile] -->|My Passport, before| D["/user (dashboard)"]
  P -->|My Passport, after| PP["/user/passport (passport)"]
  P -->|Account settings, unchanged| S["/user/settings"]
```
