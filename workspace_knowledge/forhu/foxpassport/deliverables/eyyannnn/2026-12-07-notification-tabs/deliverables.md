---
title: Notifications in tabs by type, deliverables (mobile#587, app#492)
status: active
updated: 2026-12-07
created_by: eyyannnn
updated_by: []
---

# Deliverables (mobile#587, app#492)

## Mobile (PR #589, `feat/notification-tabs`)
- [x] Category rules and tests (every type's tab, case-blind, unknown type under Account).
- [x] Tabs page with unread counts, per-tab empty message, pull-to-refresh on every tab, icon per kind.
- [x] Checks: analyze, format, isolation scan, full suite 2,283.
- [x] Tried on a real phone: tabs, counts, the Invitations tab, tapping a notice marks it read.

## Web (PR #494, `feat/notification-tabs`)
- [x] Category rules and tests (38 cases).
- [x] Tab list with arrow keys, unread counts, per-tab empty message, a kind's icon for a type without its own look.
- [x] Checks: tsc, eslint, validate, full suite 1,711.
- [ ] Look at it in a browser.

## Open
- [ ] Decide on a notification per chat message (API change).
- [ ] The one time every notice showed as read on the phone was not explained; watch for it.
