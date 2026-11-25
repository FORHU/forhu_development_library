---
title: Architecture - Names instead of emails in Republic notifications (api#473)
status: active
updated: 2026-11-25
created_by: rmValdez
updated_by: []
---

# Architecture: Names instead of emails in Republic notifications (api#473)

## Current state

`FeedService` put `user.email` in the repost, comment-like and added-photo-tag messages. Photo tags sent with a new post said "Someone".

## Change

All four use the existing `actorName` (name, then username, then "Someone").

## Collision analysis

- No schema, route, RBAC or client change.
- **Saved notifications keep their old text**, email included. A cleanup is a separate decision.
