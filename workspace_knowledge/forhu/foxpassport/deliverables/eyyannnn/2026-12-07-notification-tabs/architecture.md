---
title: Notifications in tabs by type, architecture (mobile#587, app#492)
status: active
updated: 2026-12-07
created_by: eyyannnn
updated_by: []
---

# Notifications in tabs by type (mobile#587, app#492)

## What changes

The notifications page in both apps was one long list. It is now in tabs: **All, Invitations, Bookings, Payments, Messages, Social, Account**, each with its unread count and its own empty message. Opening a notification, marking it read, "Mark all read" and pull-to-refresh are unchanged.

## How a notification gets its tab

- From its `type`, on the device. **No API change.** The same rules are written twice, in `lib/features/notifications/domain/notification_category.dart` (mobile) and `src/features/notifications/lib/notificationCategory.ts` (web), each with a comment to keep them in step.
- The function is total: an unknown type lands under **Account**, so a new API type is never lost (it still shows under All).
- Invitations: guest invitations and their answers, package and venue invites. Bookings: confirmed, cancelled, edits, reschedules, public-event agreements, matches, supplier answers. Payments: payment reminders, payouts, investments, funding, sponsorships. Messages: message requests and mentions. Social: likes, comments, follows. Account: role and ID decisions, venue decisions, system notices.

## Collision analysis

- Mobile edits `app_en.arb` and its generated language files, like the invitation screen (mobile#590): the second to merge regenerates them with `flutter gen-l10n`.
- Web edits only `NotificationListClient.tsx` and adds `lib/`; the existing routing tests are untouched.

## Known limit

Ordinary chat messages create no notification in the API (only message requests and mentions), so the Messages tab shows those two. A notice per chat message needs an API change (open decision).
