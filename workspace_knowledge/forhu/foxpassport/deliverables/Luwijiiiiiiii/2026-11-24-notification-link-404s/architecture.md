---
title: Notification Links That 404 Feature Architecture
status: active
updated: 2026-11-24
created_by: Luwijiiiiiiii
updated_by: []
---

# Notification Links That 404 Feature Architecture

Saved in `workspace_knowledge/forhu/foxpassport/deliverables/Luwijiiiiiiii/2026-11-24-notification-link-404s/architecture.md`.
Issue: `fox-passport-republic-app#383` (FE/BE). Branch `fix/notification-link-404s` in `fox-passport-republic-app` and `fox-passport-republic-api`.

---

## 1. Feature Overview & Objectives

- **Purpose:** Clicking a notification (for example "Booking confirmed" for "Partner Garden Terrace Booking", the QA screenshot on app#383) opens the app's 404 page. The seeded records are fine. The notification's `metadata.link` points at a route the web app does not have.
- **Scope:** `fox-passport-republic-api` (the places that write the link) and `fox-passport-republic-app` (the places that follow it). Nothing in the database changes.

### Root cause

The API stores a path in `notifications.metadata.link`. The app follows it unchanged (`getNotificationLink` in `src/shared/lib/notificationLink.ts`, used by `NotificationBell` and `NotificationListClient`). Three of those paths were never routes:

| Link written by the API | App route | Result |
| :--- | :--- | :--- |
| `/bookings/{id}` (6 places) | `/booking/[id]` | 404 |
| `/partnerships/{proposalId}` (1 place) | `/creator-dashboard/partnerships` (a list, no per-proposal page) | 404 |
| `/invoices/{id}` (1 place) | none | 404 |
| `/host/bookings/{id}` (2 places) | permanent redirect to `/booking/:id` in `next.config.mjs` | works, via the legacy redirect |

`/booking/{id}`, `/booking/fulfillment/{asset,service}/{id}`, `/event/{id}`, `/user/{id}`, `/messages`, `/user/passport` and `/creator-dashboard/events` already resolve.

---

## 2. How The Fix Works

Two layers, because old notifications are already stored with the bad links.

1. **API (new notifications are correct).** One small helper owns the booking, partnership and invoice-refund link shapes, and every emitter calls it, so the paths cannot drift again. The 6 `/bookings/` emitters, the 2 `/host/bookings/` emitters, the `/partnerships/` emitter and the `/invoices/` emitter all use it.
2. **App (already-stored notifications are repaired at click time).** `getNotificationLink` maps the legacy shapes to real routes before returning `href`:
   - `/bookings/{id}` becomes `/booking/{id}`.
   - `/partnerships/{id}` becomes `/creator-dashboard/partnerships`.
   - `/invoices/{id}` has no inferable destination, so the notification opens nothing (`href: null`) instead of a 404.
   - `next.config.mjs` also redirects `/bookings/:id` to `/booking/:id`, so a pasted or bookmarked plural URL works like the existing `/host/bookings/:id` redirect.

No data migration. Stored rows keep their old link and are corrected when read.

### Decisions (2026-11-24)

- **Invoice refunds in the API:** `sourceType: booking` links `/booking/{sourceId}`, `sponsorship` links `/creator-dashboard/partnerships`, and other sources fall back to the bookings list `/booking`. The app has no invoice page, and none is added here.
- **Partnership cancellation:** goes to the partnerships dashboard, since the page has no per-proposal view.
- **Seeded Venues/Gear/Services listings:** no 404 was found in a code trace of the detail routes. A listing page that 404s needs a concrete URL from QA; none is on the board (app#260 and api#189 cover earlier listing 404s and are QA Verified).

---

## 3. How It Collides & Integrates With The Project

- **Affected layers:**
  - API: services only (`booking`, `booking-host-decline`, `event-transaction`, `refund`, `partnership-checkout`) plus one new helper in `src/utils/`. No controller, route, schema or migration change.
  - App: `shared/lib/notificationLink.ts`, `next.config.mjs`, and their tests.
- **Shared dependencies:** `NotificationService.create` is unchanged. The mobile app also reads `metadata.link`. Mobile is not touched here, but it gets correct links for new notifications (see risks).
- **Risks and mitigations:**
  - Mobile may route on the old plural path. Mitigation: check the mobile notification handler before merging; if it matches on `/bookings/`, raise it on the issue rather than fixing it in this task.
  - A test asserting the old link. Mitigation: grep specs for `/bookings/` links and update them with the change.
  - `/host/bookings/{id}` is changed to `/booking/{id}`. It already redirected there, so users see no difference and one hop is removed.
- **Boundary rules:** API helper lives in `utils/` (agnostic, imports no business layer). App normalisation stays in `shared/lib/`.

---

## 4. Data Flow

```mermaid
sequenceDiagram
  autonumber
  actor Guest as Guest
  participant API as API service
  participant DB as notifications table
  participant App as Web app (bell / list)
  participant Next as Next.js routes

  API->>DB: create({ type: BOOKING_CONFIRMED, metadata.link })
  Note over API,DB: before: /bookings/{id}<br/>after: /booking/{id}
  Guest->>App: clicks the notification
  App->>App: getNotificationLink maps legacy shapes
  App->>Next: router.push("/booking/{id}")
  Next-->>Guest: booking detail page (not 404)
```

---

## 5. Contracts

```typescript
// API: src/utils/notification-links.ts
export const bookingLink: (bookingId: string) => string; // "/booking/{id}"
export const partnershipsLink: () => string; // "/creator-dashboard/partnerships"
export const invoiceRefundLink: (item: {
  sourceType: InvoiceSourceType;
  sourceId: string;
}) => string;

// App: unchanged signature
export function getNotificationLink(n: Notification): NotificationLink;
```

`metadata.link` stays an app-relative path string, as today.

---

## 6. Security & Access

- Links are relative paths the app already authorises: the booking page checks the viewer, and the partnerships dashboard needs sign-in.
- The app only ever rewrites a path to another internal path. It never follows a link to another origin.
- No new data is exposed. IDs in the path are the ones already in the link.
