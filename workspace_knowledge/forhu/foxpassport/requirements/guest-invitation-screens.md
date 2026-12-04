---
title: Guest invitation screens (web app#456, mobile#569)
status: active
updated: 2026-12-04
created_by: eyyannnn
updated_by: []
---

# Guest invitation screens (web app#456, mobile#569)

What the invitation page (web) and screen (mobile) show and call. API: [api#569](https://github.com/FORHU/fox-passport-republic-api/issues/569), PR [api#610](https://github.com/FORHU/fox-passport-republic-api/pull/610) (merged into `staging` 2026-12-04). Emails with the link: api#570. Design direction suggested by eyyannnn, 2026-12-04; app#456 and mobile#569 assigned to eyyannnn.

## Where the link opens

The email link is always `FRONTEND_URL/invite/<token>`. The email's two buttons add `?answer=accepted` ("I'm going") or `?answer=declined` ("Can't make it"): open the page with that answer chosen and one tap to confirm. Never answer on load (link scanners open every link in an inbox).

- **App installed: the link opens the app, never the web** (decided by eyyannnn, 2026-12-04): the mobile invitation screen (mobile#569). The phone decides this (Android App Links, iOS Universal Links), not a redirect.
- **App not installed: the web page (app#456), which shows a "Get the app" section** so the guest knows there is an app, plus an "Open in the app" button for in-app browsers (Gmail's) where app links don't fire.
- **Not set up yet (checked 2026-12-04):**
  - Web: serve `/.well-known/assetlinks.json` (package `com.forhu.foxpassport`, SHA-256 of the Play signing key and the upload key) and `/.well-known/apple-app-site-association` (`<TEAM_ID>.com.foxpassport.app`, paths `/invite/*`), both as `application/json`, no redirect.
  - Android: an `autoVerify` https intent filter for `/invite` on the main activity (today only `foxpassport://` exists, for the social sign-in callback activity).
  - iOS: Associated Domains entitlement `applinks:<domain>`.
  - Flutter: a go_router route `/invite/:token` that opens the invitation screen.
  - Values needed from the team: production domain, Android signing SHA-256 (Play Console), Apple Team ID, store links (is the app public yet?).
- Guests with an account mostly answer from the in-app notification `BOOKING_INVITATION` (`metadata.bookingId`, `metadata.attendeeId`), not the link.

## Decided later on 2026-12-04 (replaces anything below that differs)

- **The email's buttons play the page by itself** and send that answer once the page is really being looked at (visible and focused), so a link scanner can't answer.
- **After "I'm going", a new guest gets the sign-up form on the page itself**, with "I'll do it later". Phones may sign up on the web while the app is "Coming soon".
- **The host is told of a yes only once the guest has an account:** right away if they have one, else when they verify the invited email. A no is told right away (api#570).
- **Guests already on FoxPassport** (the invited email has an account, verified or not) get the app notice and the email, and skip sign-up.
- The invitation response also carries `event.photoUrl`, `event.category` and `hostPhotoUrl` (api#570).

## API

| Call | Auth | Use |
| :--- | :--- | :--- |
| `GET /api/v1/invitations/:token` | none (session optional) | Load the invitation |
| `PATCH /api/v1/invitations/:token/respond` `{ status: "accepted" \| "declined" }` | none (session optional) | Answer; signed in, also claims it for the account |
| `PATCH /api/v1/bookings/attendees/:id/respond` `{ status }` | session | Answer from the in-app notification (by `attendeeId`) |
| `POST /api/v1/bookings/attendees/:id/invitation/resend` | session, booker only | Booker's guest list: "Send again" |

Invitation response (`data`), same shape after answering:

```json
{
  "event": { "name": "Beach Sunset Party", "startAt": "2026-12-20T08:00:00.000Z", "city": "Makati", "placeName": "Garden Hall" },
  "hostFirstName": "Rina",
  "guestFirstName": "Ana",
  "status": "pending",          // pending | accepted | declined
  "invitedAt": "…", "respondedAt": null,
  "eventCancelled": false,
  "hasAccount": false,          // an account holds this invitation (their pass)
  "inviteEmail": "a***@company.com", // while hasAccount is false; else null
  "address": null               // only once status is accepted
}
```

Errors: `404 INVITATION_NOT_FOUND` (wrong, replaced or removed link: one message, don't guess which); `409 INVITATION_CLOSED` (event started, or cancelled when answering).

## States

| State | When | Shows |
| :--- | :--- | :--- |
| Opening | First visit, `status: pending` | Envelope opens (about 1.5 s, tap to skip; skipped under reduced motion), card slides out |
| Invitation | `pending` | Card: "Rina invited you to", event name, date and time, city · place, "Hi Ana, are you coming?", **I'm going** (primary), **Can't make it** (text). Note "Address shown after you accept". No address, guests or price |
| Going | `accepted` | "GOING" stamp, address with Directions, then **Get your pass** (below) |
| Not going | `declined` | Grey "NOT GOING" stamp, "We've let Rina know", "Changed your mind?" (answer again, allowed until the start) |
| Started | 409 | "This event has already started", app download |
| Cancelled | `eventCancelled: true` | "Rina cancelled this event" |
| Link not working | 404 | "This invitation link doesn't work any more. Ask the host to send it again." |

Returning to an answered invitation opens on the stamped card, no envelope.

## Get your pass (after "I'm going")

Every attendee needs an account; their pass is their personal QR in the app (api#605, mobile#580).

- `hasAccount: false`: "Sign up with **a\*\*\*@company.com** to get your pass" (from `inviteEmail`), App Store / Play buttons, "Create your free account". Signing up and verifying that email links the invitation automatically.
- Signed up with another email: open the link again in the app, signed in. The app calls `PATCH /invitations/:token/respond` with the guest's current answer; that claims the invitation for the account (decided 2026-12-04; a forwarded link can be claimed, accepted risk). It doesn't notify the host again. Also offer "Have an invitation link?" in the app.
- `hasAccount: true`: "Your pass is in FoxPassport", open the app.

## Look (web design system)

Near-black canvas, one lime accent (`#C4E85A`) for the primary button and the seal, Archivo 900 for the event name, Space Mono for small labels ("ADMIT ONE · FOXPASSPORT"), Plus Jakarta Sans for body. One motion signature (the envelope), skipped under reduced motion. Mobile mirrors it in the app's own theme.
