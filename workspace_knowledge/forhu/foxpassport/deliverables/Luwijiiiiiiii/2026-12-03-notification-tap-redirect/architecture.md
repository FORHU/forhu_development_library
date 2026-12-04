---
title: Notification tap redirect Feature Architecture
status: active
updated: 2026-12-03
created_by: Luwijiiiiiiii
updated_by: []
---

# Notification tap redirect Feature Architecture

Saved in `workspace_knowledge/forhu/foxpassport/deliverables/Luwijiiiiiiii/2026-12-03-notification-tap-redirect/architecture.md`.
Issue: [api#600](https://github.com/FORHU/fox-passport-republic-api/issues/600). Branch `fix/600-notification-tap-redirect` in api, app and mobile.

---

## 1. Feature Overview & Objectives

- **Purpose:** Tapping a notification should open the page it is about, where one exists. Today about 20 notification types store only ids, so the tap does nothing on web or mobile. Mobile also drops several links the API already sends.
- **Scope:** `fox-passport-republic-api` (store the link), `fox-passport-republic-mobile` (map more paths to screens), `fox-passport-republic-app` (check only; it already follows any link).
- **Not in scope:** Push notifications. Mobile has none (no Firebase, no device tokens; api#572 covers that). "Tap" means a row in the in-app Notifications list or the web bell.

---

## 2. How It Works Today (origin/staging, 2026-12-03)

- **API:** `NotificationService.create({ userId, type, title, message, metadata })`, 58 call sites. The link is `metadata.link`, an app-relative **web** path. `src/utils/notification-links.ts` holds the shared link builders (`bookingLink`, `partnershipsLink`, `providerRequestsLink`, ...). Its rule: every path must be a route the web app really has (app#383).
- **Web:** `getNotificationLink()` in `src/shared/lib/notificationLink.ts`. Used by the header bell (`src/shared/components/layout/NotificationBell.tsx`) and the `/notifications` list (`NotificationListClient.tsx`). It follows `metadata.link`, repairs old link shapes, and falls back to the Republic post for `feed:*`. Only rows with a link get the pointer cursor.
- **Mobile:** `notificationRoute(link)` in `lib/features/notifications/domain/notification_route.dart` turns the web path into a GoRouter route, or null. `notifications_page.dart` `_open()` marks it read and pushes the route. When the route is null but the row has `eventTemplateId`, it opens that event (the waitlist case).

---

## 3. Gaps

### 3.1 API senders with no link (proposed link)

| Type | Recipient | metadata today | Proposed web link | Mobile screen |
|---|---|---|---|---|
| `PUBLIC_EVENT_REMOVED` | guest taken off a public event | `bookingId` | **Open question**: they no longer have access to the booking. `/booking` (their bookings) or none | Tickets |
| `BOOKING_HOST_DECLINED` (second recipient) | other party | `bookingId` | `bookingLink(id)` | Tickets |
| `EVENT_ITEM_REQUEST` | Supplier asked for a line | `eventId`, `bookingId` | `providerRequestsLink()` `/foxer/marketplace-requests` | to confirm (venue requests or Tickets › Requests) |
| `PACKAGE_INVITE`, `PACKAGE_INVITE_REMINDER`, `PACKAGE_INVITE_EXPIRED` | Supplier | `packageName` / `templateId` | `/user/passport` (opens on the Matches tab, where incoming requests are answered) | Passport (to confirm it lists matches) |
| `PACKAGE_ANSWER`, `PACKAGE_APPLICATION` | the package's Event Foxer | `templateId` | `/creator-dashboard/events/<templateId>/edit` | `packageStatus(templateId)` |
| `PACKAGE_APPLICATION_ANSWERED` | applicant Supplier | `templateId`, `accepted` | `/event/<templateId>` | `eventById(templateId)` |
| `waitlist_spot_available` | citizen first in line | `templateId` | `/event/<templateId>` | `eventById(templateId)` |
| `venue_affiliation_*` (6) | mayor or Event Foxer | `affiliationId`, `venueId` | `/foxer/affiliations` | to confirm (venue Partners screen is mayor-side) |
| `role_request_approved` | applicant | `requestId`, `roleType` | `/creator-dashboard` | Roles |
| `role_request_rejected` | applicant | same | `/foxer/apply` | Roles |
| `role_request_revision_requested` | applicant | same | `/foxer/resubmit/<requestId>` | `roleResubmit(requestId)` |
| `submission_approved`, `submission_rejected` | listing owner | `entity` ("venue", "service", ...) | `/creator-dashboard/<entity>s` when the entity has a page, else none | none (no studio list per entity confirmed) |
| `identity_verification_approved/rejected` | user | `verificationId` | `/kyc` | `identity` |

### 3.2 Links the API already sends that mobile drops

| Web link | Sent by | Mobile today | Proposed |
|---|---|---|---|
| `/event/<id>` | `event_cancelled` | null | `eventById(id)` |
| `/user/<id>` | `follow_request` | null (only `/user/passport`) | `citizen(id)` |
| `/creator-dashboard/partnerships[?tab=investments]` | sponsorship, funding, investment | null | to confirm (`spaceEventPartners`?) |
| `/republic/investments` | `investment_accepted/declined` | Republic feed (wrong) | none unless a mobile screen exists |
| `/creator-dashboard`, `/creator-dashboard/check-in`, `/creator-dashboard/team` | appointments | null | the matching Space screen, per role (to confirm) |
| `/foxer/marketplace-requests` | supplier lines | null | to confirm |
| `/booking/fulfillment/...`, `/booking` | asset/service bookings | Tickets | keep |

### 3.3 Old rows

Rows already in the database keep their missing link. Proposed: the API fills `metadata.link` **when reading** (`NotificationService.getForUser`) for rows that lack one, using the same per-type builder. One fix covers web and mobile, and no data migration is needed.

---

## 4. Design

**As built (2026-12-03).** Decisions from the developer: removed guest gets a message; role-dependent mobile targets stay non-navigating; approved/rejected listings open their list; investments do nothing on mobile.

- **Builders + one mapper** in `src/utils/notification-links.ts`: `packageEditLink`, `eventPageLink`, `passportLink`, `affiliationsLink`, `venueEditLink`, `verificationLink`, `roleResubmitLink`, `roleApplyLink`, `creatorDashboardLink`, `submissionListLink`, and `linkForNotification(type, metadata)` / `withNotificationLink(type, metadata)`.
- **Write side:** `NotificationService.create` runs `withNotificationLink`, so a sender that stored only ids gets its link stored, with no edit at each call site. A link the sender stored always wins. Exception: venue affiliation approved/rejected/cancelled reach either side, so `venue-affiliation.service.ts` passes the link explicitly (`/foxer/affiliations` for the Event Foxer, `/creator-dashboard/venues/<id>/edit` for the mayor).
- **Read side:** `getForUser` applies the same function (`NotificationService.withLink`), so old rows open the same page. Nothing is written back. Old affiliation decisions stay linkless (recipient ambiguous).
- **Supplier copy of `BOOKING_HOST_DECLINED`** and `EVENT_ITEM_REQUEST` → `/foxer/marketplace-requests` (the guest's copy already stores the booking link).
- **`PUBLIC_EVENT_REMOVED`:** no link on purpose. Web (`getNotificationLink` → new `notice` field) and mobile (`_open`) show "You're no longer on this event's guest list."
- **Mobile:** `notificationRoute()` adds `/event/<id>`, `/user/<id>` (and `/user/{rewards,achievements,leaderboard,settings}`), `/kyc`, `/foxer/apply`, `/foxer/resubmit/<id>`, `/creator-dashboard/events/<id>/edit`, `/creator-dashboard/{events,venues}`. Role-dependent links and `/republic/<sub>` (investments) map to null (investments used to open the Republic feed). `_open` switches only to tabs and Space lists and pushes everything else, so Back returns to Notifications (booked-event links were `go`, now `push`). Rows stay tappable so a tap still marks them read.
- **Web:** `NotificationLink.notice` replaces the bell's and list's `unavailable` check (deleted-post message unchanged). The list shows the pointer for rows with a link or a notice.

```mermaid
sequenceDiagram
  autonumber
  participant Svc as API service (booking, package, ...)
  participant Links as notification-links.ts
  participant DB as notifications table
  participant Read as NotificationService.getForUser
  participant Web as Web bell / list
  participant Mob as Mobile Notifications page

  Svc->>Links: builder(ids)
  Links-->>Svc: "/web/path"
  Svc->>DB: create({ metadata: { link } })
  Web->>Read: GET notifications
  Mob->>Read: GET notifications
  Read->>DB: rows
  Read->>Links: linkForNotification(type, metadata) when link missing
  Read-->>Web: rows with link
  Read-->>Mob: rows with link
  Web->>Web: getNotificationLink → router.push(href)
  Mob->>Mob: notificationRoute(link) → context.push(route) or nothing
```

---

## 5. Collisions & Risks

- **API layer rules:** `notification-links.ts` is a util; it must not import services or repositories (`pnpm validate`).
- **Role-dependent targets:** some mobile screens differ by role (venue mayor vs Event Foxer). Where the link alone can't say which, mobile leaves the row non-tappable rather than guess.
- **Access:** a link never grants access. Each target page still checks the session and role, so a stale link shows that page's own empty or denied state.
- **Concurrent work:** api#572 (push notifications, rmValdez) will reuse `metadata.link` for push taps; storing links now helps it. No overlap in the touched files was found on 2026-12-03.
- **Emails:** decision and booking emails build their own URLs; this change does not touch them.

---

## 6. Security

No new endpoints or permissions. Links are app-relative paths built from ids the API already stores. Pages enforce their own auth.
