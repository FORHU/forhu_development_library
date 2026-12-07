---
title: Notifications in tabs by type (mobile#587, app#492)
status: active     # active until State is done, then archived
updated: 2026-12-07
created_by: eyyannnn
updated_by: []
owner: eyyannnn
---

# Notifications in tabs by type (mobile#587, app#492)

## Status and resume point

- **State:** in progress (both PRs open with CI green; web not yet looked at in a browser)
- **Done so far:** (eyyannnn, 2026-12-07)
  - Mobile: tabs All / Invitations / Bookings / Payments / Messages / Social / Account with unread counts, per-tab empty message, icon per kind; the tab comes from the type on the phone. PR [mobile#589](https://github.com/FORHU/fox-passport-republic-mobile/pull/589) (`Closes #587`), commit `9aab54e`, CI green. Analyze, format, isolation scan clean; full suite 2,283 passed (8 new). Tried on a real phone (realme RMX3231): tabs, counts, the Invitations tab, tapping a notice marks it read.
  - Web: the same tabs and rules on `/notifications`, arrow keys between tabs. PR [app#494](https://github.com/FORHU/fox-passport-republic-app/pull/494) (`Closes #492`), commit `2ba32671`, CI green. tsc, eslint, validate clean; full suite 1,711 passed (43 new).
- **Next steps:**
  1. Merge when approved (owner or team lead): #589 and #494 in any order; after the first of mobile #589 / #590 merges, the other needs `flutter gen-l10n` rerun.
  2. Look at the web tabs in a browser.
  3. Decide whether ordinary chat messages should create a notification (API change); the Messages tab shows only message requests and mentions today.
  4. Watch for the one case where every notice showed as read on the phone (not reproduced on refresh; the app marks all read only from its button).
- **Working branches:** library: `docs/eyyannnn-foxpassport-workspace`; `fox-passport-republic-mobile`: `feat/notification-tabs` (pushed `9aab54e`, PR #589, worktree `fox-passport-republic-mobile-notif`, clean); `fox-passport-republic-app`: `feat/notification-tabs` (pushed `2ba32671`, PR #494, worktree `fox-passport-republic-app-notif`, clean)
- **PR mode:** `auto` (visibility: `ready`; from the project README)
- **Issues:** `fox-passport-republic-mobile#587` (https://github.com/FORHU/fox-passport-republic-mobile/issues/587), board status `Dev - Done` (PR open); `fox-passport-republic-app#492` (https://github.com/FORHU/fox-passport-republic-app/issues/492), board status `Dev - Done` (PR open)
- **Blockers and open questions:** a notice per chat message needs an API change (open decision).
- **Last verified:** 2026-12-07

## Objective

Give each kind of notification its own tab in both apps, so people find an invitation, a payment or a booking update quickly.

## Affected repositories

- `fox-passport-republic-mobile`: the notifications page, the category rules, strings.
- `fox-passport-republic-app`: the notifications list, the same rules.

## Deliverables & Architecture Reference

- **Architecture:** [`architecture.md`](../../deliverables/eyyannnn/2026-12-07-notification-tabs/architecture.md)
- **Execution Plan:** [`deliverables.md`](../../deliverables/eyyannnn/2026-12-07-notification-tabs/deliverables.md)
- **Visual Diagrams & Guide:** [`diagrams.md`](../../deliverables/eyyannnn/2026-12-07-notification-tabs/diagrams.md)

## Requirements

- **In scope:** tabs, unread counts, per-tab empty message, the same rules on both apps.
- **Out of scope:** an API change; a notice per chat message.

## Acceptance criteria

See [mobile#587](https://github.com/FORHU/fox-passport-republic-mobile/issues/587) and [app#492](https://github.com/FORHU/fox-passport-republic-app/issues/492).

## Testing requirements

Mobile: gen-l10n, format, analyze, isolation scan, full test suite. Web: validate, lint, type-check, tests.

## Dependencies and open questions

None blocking.

## Implementation notes

Run the mobile format check on `lib` and `test` only: `dart format .` crashes on this Windows machine walking the Gradle `build/` folder. Run web and API vitest from PowerShell on the uppercase `C:\` path.

## QA outcomes

As in the resume point. Not yet checked: the web page in a browser.
