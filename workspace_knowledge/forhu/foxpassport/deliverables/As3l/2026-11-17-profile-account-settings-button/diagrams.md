---
title: Account settings button on your own passport profile — diagrams
created_by: As3l
updated_by: []
updated: 2026-11-17
---

# Account settings button on your own passport profile — diagrams

## Plain-language summary

On your own passport profile, the only button was "My Dashboard". It had a settings-style icon but opened your Passport page, and you could only reach account settings through the ☰ menu. Now your own profile has two buttons:
- **My Passport**, with the same person icon as the Passport tab;
- **Account settings**, which opens your settings.

Other people's profiles still show Follow, Message and ⋯.

## Before and after

```
Before (your own profile)          After (your own profile)
[⚙ My Dashboard]                   [👤 My Passport] [⚙ Account settings]

Phone (below sm): each button is full width, one per row.
```

## Where each button goes

```mermaid
flowchart LR
  P["Your profile /user/[id]"] --> A["My Passport → /user"]
  P --> B["Account settings → /user/settings"]
  O["Someone else's profile"] --> F["Follow / Message / ⋯ (unchanged)"]
```
