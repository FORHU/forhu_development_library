---
title: Invitation screens: architecture
status: active
updated: 2026-12-07
created_by: eyyannnn
updated_by: [eyyannnn]
---

# Invitation screens: architecture

- **Web:** `/invite/[token]` (noindex) loads and answers the invitation through `/api/proxy`, so a signed-in guest's answer claims it. Sign-up uses the existing auth forms inside the page; the return path brings the guest back. The API links the invitation once the invited email is verified.
- **Mobile:** a go_router screen reached from the `BOOKING_INVITATION` notification; app links later.
- **Collision check:** shared web files touched are `SignupForm.tsx` (a `compact` mode; the popup is unchanged) and `returnTo.ts`.
- Screen behaviour: [requirement](../../../requirements/guest-invitation-screens.md).

## Mobile screen, as built (2026-12-07)

- **Two ways in, one screen.** The email's link `/invite/<token>` opens it signed out (no welcome or login; `GET /invitations/:token`, answer with `PATCH /invitations/:token/respond`). The guest's own "You're invited" notice opens `/invitation/<guest id>` (signed in; `GET /bookings/attendees/:id/invitation`, a new read for the invited account only, answer with `PATCH /bookings/attendees/:id/respond`). The notice holds no token, which is why the read by guest id exists.
- **Always the latest answer.** The screen asks the server whenever it opens and when the app comes back to the foreground, and keeps the ticket on screen while it reloads. Nothing about the answer is kept on the phone.
- **Android.** `foxpassport://app/invite/...` opens the app (a custom-scheme intent filter on the main activity). The sign-in callback activity is narrowed to `foxpassport://app/auth...` so it no longer takes every `foxpassport://` link. The https App Link waits for the production domain, the signing key's SHA-256 and `assetlinks.json`; iOS needs a Mac and the Apple Team ID.
- **Feature isolation.** The invitation feature imports no other feature. The notification list is refreshed after an answer by a callback the router passes in, and the notice's route is mapped in the notifications feature.
- **Booker's list.** Each invited guest shows where their answer stands (waiting, coming, not coming); a guest who hasn't answered has "Send again" (`POST /bookings/attendees/:id/invitation/resend`).
- **Limits found on a real phone.** This low-RAM phone kills the app in the background, so a return can be a cold start; and other FoxPassport builds on the same phone claim `foxpassport://` too, so Android shows an "Open with" list there (not an issue with one app installed).
